<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px text-black-lp-300 overflow-hidden h-screen relative w-full"
  >
    <detail-layout
      title="Laporkan Kendala Baru"
      :fullPage="true"
      :verticalSeparator="false"
      v-model:leavePageConfirmation="leavePageConfirmation"
      :onBack="onBack"
      @leave-page="goBack"
    >
      <template #data>
        <div class="grid grid-cols-1 space-y-6 w-3/5">
          <data-wrapper label="Kategori" asterisk>
            <SelectSearch
              :options="categoryList"
              @filter="filterCategories"
              keyName="name"
              keyValue="name"
              placeholder="Ketik atau pilih kategori kendala pengiriman"
              v-model="form.category"
              @change="onSelectCategory"
              class="w-full whitespace-no-wrap my-2 z-10"
            />
          </data-wrapper>
          <data-wrapper :label="labelStt" asterisk>
            <lp-input
              v-if="isPickupProblem"
              v-model="form.shipment"
              placeholder="Nomor Shipment ID"
              :error="isShipmentValid"
              :errorCaption="reasonShipmentValidate"
              @change="checkValidateShipment"
              :maxLength="25"
              :disabled="!form.category?.value"
            />
            <lp-input
              v-else
              v-model="form.stt"
              placeholder="Nomor STT"
              :error="isSttValid"
              :errorCaption="reasonSttValidate"
              @change="checkValidateStt"
              :maxLength="25"
              :disabled="isQueryParams || !form.category?.value"
            />
          </data-wrapper>
          <data-wrapper label="Deskripsi Tiket" asterisk>
            <lp-input
              v-model="form.description"
              type="textarea"
              :maxLength="1000"
              placeholder="Tulis pesan balasan Anda disini"
              showMaxLength
            />
          </data-wrapper>
          <data-wrapper label="Bukti Foto" optional>
            <div class="flex flex-row gap-3">
              <div v-for="(photo, index) in proofPhotos" :key="index">
                <UploadImageTiny
                  :title="photo"
                  v-model:modelValue="form.attachmentImage[index]"
                  :maxSize="5"
                />
              </div>
            </div>
            <p class="text-12px text-gray-lp-600 mt-3">
              Bukti foto bisa berupa foto paket/resi/chat pelanggan/berat paket saat ditimbang
            </p>
            <p class="text-12px text-gray-lp-600">
              Maks. file: 5 MB, Format: jpg, png. Rekomendasi dimensi 2 : 4 (contoh: 200px X 800px)
            </p>
          </data-wrapper>
          <data-wrapper label="Lampiran" optional>
            <multiple-file
              v-model="form.attachmentFile"
              :maxSize="16"
              :maxFile="2"
              type=".doc, .docx, .pdf, .xlsx, .xls,"
              caption="Dokumen .pdf, word & excel, maks. size: 16 mb, maks. file: 2 Dokumen bisa berupa Surat Karantina, MSDS (Material Safety Data Sheet), SPTJ (Surat Pelepasan Tanggung Jawab) & PTI (Pemberitahuan Tentang Isi)"
            />
          </data-wrapper>
          <data-wrapper>
            <lp-button
              title="Laporkan"
              textColor="white"
              :disabled="isDisabled"
              @click="onSubmitConfirmation"
            />
          </data-wrapper>
        </div>
      </template>
    </detail-layout>
  </div>
  <Modal
    v-show="confirmation"
    :onSubmit="isConfirmationSubmit ? onSubmit : onReport"
    :onClose="cancelCreate"
    :title="isConfirmationSubmit ? 'Laporan Kendala Sudah Sesuai?' : 'Nomor STT Sudah Pernah Dilaporkan'"
    :message="isConfirmationSubmit ? 'Pastikan detail yang Anda kirim sesuai karena Anda hanya bisa melaporkan 1 kendala untuk 1 STT' : 'Lihat status laporan kendala yang sudah Anda kirimkan' "
    :image="isConfirmationSubmit ? 'badge-confirmation-general' : 'image-modal-failed'"
    :textSuccess="isConfirmationSubmit ? 'Ya, Sesuai' : 'Lihat Laporan'"
    :textCancel="isConfirmationSubmit ? 'Batal' : 'kembali'"
    class="px-8"
  />
  <ModalStatusPusatResolusi :noTicket="noTicket" />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import { PusatResolusiController } from "@/app/ui/controllers/PusatResolusiController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { CheckValidationRequest, CreatePusatResolusiRequest } from "@/data/payload/api/PusatResolusiApiRequest";
import { PusatResolusiCategory } from "@/domain/entities/PusatResolusi";
import debounce from "lodash/debounce";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import ModalStatusPusatResolusi from "@/app/ui/views/pusat-resolusi/components/modal-status/index.vue"
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
@Options({
  components: {
    DetailLayout,
    ModalStatusPusatResolusi
  }
})
export default class CreateCargoPage extends Vue {
  mounted() {
    this.filterCategories("");
    this.form.stt = this.sttNo ?? "";
  }

  form = {
    stt: "",
    shipment: "",
    category: {
      name: "",
      value: ""
    },
    description: "",
    attachmentImage: [],
    attachmentFile: []
  };

  
  get sttNo(): any {
    return this.$route.query.sttNo;
  }

  get isDisabled() {
    return (
      this.validateSttOrShipment ||
      !this.form.category.value ||
      !this.form.description ||
      this.disableSttOrShipment
    );
  }

  get validateSttOrShipment() {
    if (this.isPickupProblem) {
      return !this.form.shipment;
    } else {
      return !this.form.stt;
    }
  }

  get disableSttOrShipment() {
    if (this.isPickupProblem) {
      return this.isShipmentValid;
    } else {
      return this.isSttValid;
    }
  }

   get isQueryParams() {
    return this.sttNo;
   }

  // submit
  onSubmitConfirmation() {
    dataLayer("laporkan_pusat_resolusi_clicked", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
    this.confirmation = true;
  }


  async onSubmit() {
    this.confirmation = false;
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    try {
      const save = await PusatResolusiController.createPusatResolusi(new CreatePusatResolusiRequest({
        category: this.form.category.value,
        sttOrShipment: this.isPickupProblem ? this.form.shipment : this.form.stt,
        description: this.form.description,
        imageFile1: this.form.attachmentImage[0],
        imageFile2: this.form.attachmentImage[1],
        imageFile3: this.form.attachmentImage[2],
        attachment1: this.form.attachmentFile[0],
        attachment2: this.form.attachmentFile[1]
      }))

      if (save.data.is_submitted) {
        MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: "Kendala Berhasil Dikirim",
          message: "Tim kami akan memproses kendala Anda",
          textSuccess: "OK",
          onSubmit: () => this.onCloseSuccess(),
          image: "image-modal-success"
        })
      );
      } else {
        this.noTicket = save.data.source === "genesis" ? save.data.ticket_no_genesis : save.data.ticket_no_sf;
        this.sourceTicket = save.data.source;
        this.confirmation = true;
        this.isConfirmationSubmit = false;
      }
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          error,
          "Pelaporan Kendala Gagal",
          () => this.onSubmit()
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  onCloseSuccess() {
    MainAppController.closeMessageModal();
    this.$router.push("/pusat-resolusi")
  }

  cancelCreate() {
    this.confirmation = false;
    this.isConfirmationSubmit = true;
  }

  // goback
  leavePageConfirmation = false;
  onBack() {
    this.leavePageConfirmation = true;
  }
  goBack() {
    MainAppController.closeMessageModal();
    this.$router.push("/pusat-resolusi");
  }

  labelStt = "No. STT";

  // stt validation
  checkValidateStt(value: string) {
    const lengthOfValue = value.length;
    this.resetValidationStt(lengthOfValue);
    this.callValidate(lengthOfValue, "retail");
  }

  isSttValid = false;
  reasonSttValidate =  "";
  resetValidationStt(lengthOfValue: number) {
    if (lengthOfValue <= 0) {
      this.isSttValid = false;
      this.reasonSttValidate =  "";
    }
  }

  // shipment validation
  isShipmentValid = false;
  reasonShipmentValidate =  "";
  resetValidationShipment(lengthOfValue: number) {
    if (lengthOfValue <= 0) {
      this.isShipmentValid = false;
      this.reasonShipmentValidate =  "";
    }
  }

  checkValidateShipment(value: string) {
    const lengthOfValue = value.length;
    this.resetValidationShipment(lengthOfValue);
    const shipment = value?.toLocaleLowerCase();
    const startWithValue = shipment.startsWith("tkp");
    if (startWithValue) {
      this.callValidate(lengthOfValue, "kr");
    } else {
      this.callValidate(lengthOfValue, "shipment");
    }
  }

  async callValidate(lengthOfValue: number, type: string) {
    const typeDigit: any = {
      "kr": 13,
      "shipment": 8,
      "retail": 17
    }

    const bookTypeDigit = typeDigit[type];
    if (lengthOfValue === bookTypeDigit) {
      setTimeout(async () => {
        try {
          const validate = await PusatResolusiController.checkValidationStatus(new CheckValidationRequest({
            sttOrShipment: this.isPickupProblem ? this.form.shipment : this.form.stt,
            category: this.form.category.value
          }));
          if (type === "retail") {
            this.isSttValid = !validate.isValid;
            this.reasonSttValidate = validate.reason;
          } else {
            this.isShipmentValid = !validate.isValid;
            this.reasonShipmentValidate = validate.reason;
          }
        } catch (error) {
          if (type === "retail") {
            this.isSttValid = true;
            this.reasonSttValidate = "Validasi No. STT gagal";
          } else {
            this.isShipmentValid = true;
            this.reasonShipmentValidate = "Validasi No. Shipment gagal";
          }
        } 
      }, 100)
    }
  }

  proofPhotos = ["Foto 1", "Foto 2", "Foto 3"];

  categoryList: any[] = [];
  filterCategories = debounce(async (search: string) => {
   if (!search) {
      const getData = await PusatResolusiController.getCategories();
      this.categoryList = getData.data;
   } else {
      this.categoryList = this.categoryList.filter((item: PusatResolusiCategory) => item.name.toLocaleLowerCase().includes(search));
   }
  }, 250);

  isPickupProblem = false;
  onSelectCategory(item: PusatResolusiCategory) {
    if (item.categoryType === "shipment") {
      this.isPickupProblem = true;
      this.labelStt = "No. Shipment";
      this.clearSttShipment();
    } else {
      this.isPickupProblem = false;
      this.labelStt = "No. STT";
      this.clearSttShipment();
    }
    this.form.category = item;
  }

  clearSttShipment() {
    if (!this.isQueryParams) {
      this.form.stt = "";
      this.form.shipment = "";
      this.isSttValid = false;
      this.isShipmentValid = false;
    }
  }

  confirmation = false;
  isConfirmationSubmit = true;

  noTicket = "";
  sourceTicket = "";
  onReport() {
    dataLayer("lihat_laporan_pusat_resolusi", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
    if (this.sourceTicket === "genesis") {
      this.$router.push(`/pusat-resolusi/detail?params=${this.noTicket}`);
    } else {
      this.confirmation = false;
      this.isConfirmationSubmit = true;
      // show report
      PusatResolusiController.setNoTicket(this.noTicket);
      PusatResolusiController.setModalStatus(true);
    }
  }
}
</script>
