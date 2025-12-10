<template>
  <DetailLayout
    :onBack="goBack"
    title="Update STI-SC"
    :vertical-separator="false"
    :is-floating-action="true"
    fullPage
  >
    <template #data>
      <div class="grid gap-6 grid-cols-6">
        <DataWrapper label="Nama Partner" class="col-span-2">
          <lp-input
            v-model="dataProfile.account_type_detail.company_name"
            disabled
          />
        </DataWrapper>
        <DataWrapper label="Tipe User" class="col-span-2">
          <lp-input v-model="typeUser" disabled />
        </DataWrapper>
        <DataWrapper label="Tanggal STI-SC" class="col-span-2">
          <Datepicker
            class="mt-1.5"
            disabled
            v-model="stiScDate"
            placeholder="Pilih atau masukkan No. seri kendaraan"
          />
        </DataWrapper>
        <DataWrapper class="col-span-4" label="No. STT">
          <LpInput
            ref="inputStt"
            @enter="onValidateSttNumber"
            @change="onChangeInputStt"
            sizeInput="24px"
            labelStacked="Contoh : 99LP1234567890123/88-22-12345678"
            v-model="form.sttNumber"
            placeholder="Masukan No. STT atau Scan Barcode/QR Code"
            :bold="!!form.sttNumber"
          />
          <p v-if="!isPaid" class="text-sm text-black-lp-300 mt-1">
            *Terjadi kelebihan berat sehingga customers perlu menyelesaikan
            tagihan kurang bayar
          </p>
        </DataWrapper>
      </div>
      <div class="w-2/12">
        <LpButton
          @click="onAddSttNumber"
          customClass="px-12 py-2.5"
          title="Tambah"
          textColor="white"
          :disabled="isDisableAddSttNumber"
        />
      </div>
      <template v-if="dataSttToBeUpdate.length > 0">
        <div class="py-3">
          <hr />
        </div>
        <div class="flex items-end justify-between">
          <div class="flex gap-x-16">
            <div class="space-y-2">
              <div class="font-semibold text-black-lp-300">
                Total STT
              </div>
              <div class="font-semibold text-20px text-red-lp-300">
                {{ totalStt }}
              </div>
            </div>
            <div class="space-y-2">
              <div class="font-semibold text-black-lp-300">
                Total Koli
              </div>
              <div class="font-semibold text-20px text-red-lp-300">
                {{ totalPieces }}
              </div>
            </div>
            <div class="space-y-2">
              <div class="font-semibold text-black-lp-300">
                Total Gross Weight
              </div>
              <div class="font-semibold text-20px text-red-lp-300">
                {{ isValueDecimal(convertTotalKg(totalGrossWeight)) }} Kg
              </div>
            </div>
            <div class="space-y-2">
              <div class="font-semibold text-black-lp-300">
                Total Volume Weight
              </div>
              <div class="font-semibold text-20px text-red-lp-300">
                {{ isValueDecimal(convertTotalKg(totalVolumeWeight)) }} Kg
              </div>
            </div>
          </div>
          <div class="flex gap-x-4">
            <LpButton
              outline
              iconLeft="delete"
              title="Hapus"
              @click="onShowDelete"
              textColor="red-lp-300"
            />
            <LpButton
              @click="togglePanel"
              :icon="
                $refs.op?.visible ? 'chevron-up-white' : 'chevron-down-white'
              "
              title="Process"
              textColor="white"
            />
            <OverlayPanel ref="op" appendTo="body" style="width: auto;">
              <LpButton
                class="w-60"
                @click="pickupAndPrint(false)"
                flat
                dense
                iconLeft="sti-sc"
                title="Update STI-SC"
              />
              <hr />
              <LpButton
                class="w-full"
                @click="pickupAndPrint(true)"
                flat
                dense
                iconLeft="printer"
                title="Update STI-SC & Print PDF"
              />
            </OverlayPanel>
          </div>
        </div>
        <div class="relative">
          <TableV2
            :data="dataSttToBeUpdate"
            :columns="columns"
            :borderTop="false"
            :pagination="pagination"
            :is-hard-pagination="true"
            :is-quick-search="true"
            :is-sorting="true"
            pagination-style="v2"
            autoHeight
            :isPinnedScrollBottom="false"
          />
        </div>
      </template>
    </template>
  </DetailLayout>

  <!-- Modal Popup -->
  <Modal
    v-show="openSuccess || isErrorTyping || isFailed || isPartial"
    :onSubmit="
      isPartial || isFailed ? alertPopup.onDownload : alertPopup.onClick
    "
    :onClose="isPartial || isFailed ? alertPopup.onClick : () => {}"
    :title="alertPopup.title"
    :message="alertPopup.message"
    :image="alertPopup.image"
    :textSuccess="isPartial || isFailed ? 'Download' : 'OK'"
    :textCancel="isPartial || isFailed ? 'OK' : ''"
    class="px-8"
    :customButton="isPartial || isFailed ? 'px-10' : 'px-6'"
  >
    <template #custom>
      <div
        class="flex-col grid col-gap-2 grid-cols-8 justify-center w-full mt-2"
      >
        <div class="col-span-2"></div>
        <div class="col-span-4 space-y-1">
          <div v-show="isPartial" class="flex flex-row space-x-2 items-center">
            <img
              src="@/app/ui/assets/svg/check-circle.svg"
              class="w-5"
              alt="check-circle"
            />
            <div class="text-12px text-black-lp-300">
              {{ countSuccess }} No. STT Sukses
            </div>
          </div>
          <div
            v-show="isPartial || isFailed"
            class="flex flex-row space-x-2 items-center"
          >
            <img
              src="@/app/ui/assets/svg/x-circle.svg"
              class="w-5"
              alt="x-circle"
            />
            <div class="text-12px text-black-lp-300">
              {{ countFailed }} No. STT Gagal
            </div>
          </div>
        </div>
      </div>
    </template>
  </Modal>

  <!-- Close when changed -->
  <Modal
    v-show="openConfirmationLeave"
    :onSubmit="handlerClose"
    :onClose="handlerCancelClose"
    title="Yakin ingin keluar?"
    message="Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Save data -->
  <Modal
    v-show="openConfirmationSave"
    :onSubmit="onSave"
    :onClose="handleConfirmationSave"
    title="Konfirmasi Pembuatan"
    :message="`Pastikan kembali, seluruh detail STT sudah benar dan sesuai.`"
    image="are-you-sure"
    textSuccess="Process"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Notification -->
  <Notification :data="detailSttNotification" v-model="notification" />

  <!-- Remove Stt Pieces -->
  <Dialog
    v-model="showDeleteSttNumber"
    :persistent="true"
    :onReset="onCloseDelete"
  >
    <div class="flex flex-row">
      <img
        :src="
          require(`@/app/ui/assets/svg/${
            sttNumberSuccessDelete ? 'delete-success' : 'delete-confirm'
          }.svg`)
        "
        class="w-40 mr-12"
        alt="delete"
      />
      <div class="flex flex-col space-y-3">
        <div class="text-20px font-semibold text-black-lp-200">
          Hapus Barang
        </div>
        <div class="space-y-1">
          <div class="text-12px xxl:text-14px text-gray-lp-600 pr-12">
            Masukan No. STT atau Scan Barcode/QR Code <br />
            yang ingin dihapus dari daftar STI-SC.
          </div>
          <LpInput
            :error="!!errorSttNumberDelete"
            :errorCaption="errorSttNumberDelete"
            v-model="sttNumberToDelete"
            @enter="onDeleteSttNumber"
          />
        </div>
        <div v-if="sttNumberListTrash.length > 0" class="space-y-2">
          <div class="text-gray-lp-600 text-12px xxl:text-14px">Terhapus</div>
          <div
            class="flex flex-row"
            v-for="item of sttNumberListTrash"
            :key="item"
          >
            <img
              src="@/app/ui/assets/svg/check-circle.svg"
              class="w-5 mr-2"
              alt="check-circle"
            />
            <div class="text-gray-lp-300 text-12px xxl:text-14px">
              {{ item }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="flex justify-end space-x-3">
      <LpButton
        @click="onCloseDelete"
        customClass="px-10 py-2"
        textColor="red-lp-100"
        outline
        title="Batal"
        class="mt-10"
      />
      <LpButton
        :disabled="!sttNumberToDelete"
        @click="onDeleteSttNumber"
        customClass="px-10 py-2"
        textColor="white"
        title="Hapus"
        class="mt-10"
      />
    </div>
  </Dialog>

  <!-- Update Logo -->
  <img
    id="logo"
    :src="require(`@/app/ui/assets/images/logo-${roleAccount}.png`)"
    class="hidden"
    alt="logo"
  />
</template>

<script lang="ts">
import { mixins, Options } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import Notification from "@/app/ui/components/notification/index.vue";
import OverlayPanel from "primevue/overlaypanel";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { capitalize } from "vue";
import generateManifest, { mappingDataPdf } from "../modules/manifest-pdf-v2";
import { StiSCController } from "@/app/ui/controllers/StiSCController";
import {
  PieceDetail,
  SttPiecesStiScDetail,
  STTToBeUpdate
} from "@/domain/entities/StiSc";
import {
  convertDecimal,
  convertDecimalAfterComma,
  convertDecimalWithComma,
  storeDatatoLocalStorage,
  removeDataLocalStorage
} from "@/app/infrastructures/misc/Utils";
import OutGoingMixins from "@/app/ui/views/out-going-shipment/out-going-mixin";
import { playNotification } from "@/app/infrastructures/misc/UtilsAudio";

@Options({
  components: {
    DetailLayout,
    OverlayPanel,
    Notification
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.openSuccess && !this.isPartial) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      this.setOpenSuccess(false);
      next();
    }
  }
})
export default class CreateFormStiScManifest extends mixins(OutGoingMixins) {
  pagination = {
    page: 1,
    limit: 50
  };
  // delete stt pieces
  sttNumberListTrash: Array<string> = [];
  showDeleteSttNumber = false;
  sttNumberToDelete = "";
  sttNumberSuccessDelete = "";
  errorSttNumberDelete = "";

  get parsedValueSttForDelete() {
    return this.sttNumberToDelete.split("#")[0]?.toUpperCase();
  }
  onDeleteSttNumber() {
    if (this.sttNumberToDelete) {
      this.errorSttNumberDelete = "";
      this.sttNumberSuccessDelete = "";

      // find index no. stt
      const indexSttNumber = this.dataSttToBeUpdate.findIndex((data: any) => {
        return (
          data.sttNumber.toUpperCase() === this.parsedValueSttForDelete ||
          data.sttElexysNumber.toUpperCase() === this.parsedValueSttForDelete
        );
      });

      // no. stt not found
      if (indexSttNumber < 0) {
        this.errorSttNumberDelete = "No. STT tidak ditemukan/sudah terhapus";
      } else {
        this.dataSttToBeUpdate.splice(indexSttNumber, 1);
        this.sttNumberListTrash.push(this.parsedValueSttForDelete);
        this.sttNumberSuccessDelete = this.parsedValueSttForDelete;
        this.sttNumberToDelete = "";
        this.showAlertInsufficientPayment = false;
      }
    }
  }
  onShowDelete() {
    this.errorSttNumberDelete = "";
    this.showDeleteSttNumber = true;
    this.sttNumberToDelete = "";
    this.sttNumberSuccessDelete = "";
  }
  onCloseDelete() {
    this.showDeleteSttNumber = false;
    this.sttNumberListTrash = [];
  }

  // get profile account
  get dataProfile() {
    return AccountController.accountData;
  }
  get detailDistrict() {
    return LocationController.districtDetail;
  }
  get typeUser() {
    return capitalize(this.dataProfile.account_type_detail.type);
  }
  get stiScDate() {
    return new Date();
  }

  // handle stt pieces
  isPaid = true;
  isScan = false;
  errorSttNumber = "";
  showAlertInsufficientPayment = false;
  async onValidateSttNumber(val: any) {
    this.isScan = true;
    const splitVal = val.split("#");
    this.form.sttNumber = splitVal[0];
    await this.addSttNumber();
  }
  get isDisableAddSttNumber() {
    return !this.form.sttNumber || this.totalStt >= 500;
  }
  onChangeInputStt() {
    this.isPaid = true;
  }
  onAddSttNumber() {
    this.isScan = false;
    this.addSttNumber();
  }
  async addSttNumber() {
    if (this.isDisableAddSttNumber) {
      return;
    }
    if (this.form.sttNumber) {
      this.errorSttNumber = "";
      await StiSCController.getDetailSttNumber({
        sttNumber: this.form.sttNumber,
        callback: this.addSttPieceToUpdate
      });
    }
  }

  addSttPieceToUpdate(detailSTT: any) {
    if (
      !detailSTT.isAllowUpdateStatus ||
      !detailSTT.piece ||
      !detailSTT.piece?.length
    ) {
      this.isErrorTyping = true;
      this.errorSttNumber = detailSTT.errorMessage || detailSTT.message.id;
      playNotification("error");
    } else {
      const indexCurrentSttNumber = this.dataSttToBeUpdate.findIndex(
        (data: any) => {
          return data.sttNumber === detailSTT.sttNumber;
        }
      );
      if (indexCurrentSttNumber > -1) {
        playNotification("error");
        this.errorSttNumber = "No. STT sudah di input";
        this.isErrorTyping = true;
        return;
      } else {
        this.isPaid = detailSTT?.isPaid;

        this.dataSttToBeUpdate.push(
          new STTToBeUpdate(
            detailSTT.sttNumber,
            detailSTT.sttElexysNumber,
            detailSTT.piece,
            detailSTT.product,
            detailSTT.totalPieces,
            detailSTT.grossWeight,
            detailSTT.volumeWeight,
            detailSTT.origin,
            detailSTT.destination
          )
        );
      }
      playNotification("success");
      this.detailSttNotification = {
        sttNumber: detailSTT.sttNumber,
        sttElexysNumber: detailSTT.sttElexysNumber,
        totalPieces: detailSTT.piece.length,
        ...detailSTT.piece[0]
      };
      this.form.sttNumber = "";
      this.notification = true;
      this.showAlertInsufficientPayment = true;
      // re focus
      const inputStt: any = this.$refs.inputStt;
      inputStt.focus();

      // remove notification after 5 second
      setTimeout(() => {
        this.notification = false;
      }, 15000);
    }
  }
  get totalStt() {
    return this.dataSttToBeUpdate.length;
  }
  get calculatedStt() {
    return this.dataSttToBeUpdate.reduce(
      (a: any, b: any) => {
        return {
          totalPieces: a.totalPieces + b.sttPieces.length,
          totalGrossWeight:
            a.totalGrossWeight +
            b.sttPieces.reduce((c: any, d: any) => {
              return c + d.grossWeight;
            }, 0),
          totalVolumeWeight:
            a.totalVolumeWeight +
            b.sttPieces.reduce((c: any, d: any) => {
              return c + d.volumeWeight;
            }, 0)
        };
      },
      {
        totalPieces: 0,
        totalGrossWeight: 0,
        totalVolumeWeight: 0
      }
    );
  }
  get totalPieces() {
    return this.calculatedStt.totalPieces;
  }
  get totalGrossWeight() {
    return this.calculatedStt.totalGrossWeight;
  }
  get totalVolumeWeight() {
    return this.calculatedStt.totalVolumeWeight;
  }

  // alert popup
  isErrorTyping = false;
  isPartial = false;
  isFailed = false;
  get sttFailedUpdate() {
    return StiSCController.failedStt;
  }
  onResetIsAlreadyExist() {
    this.form.sttNumber = "";
    this.errorSttNumber = "";
    this.isErrorTyping = false;
    // re focus
    const inputStt: any = this.$refs.inputStt;
    inputStt.focus();
  }
  get alertPopup() {
    // if success
    if (this.openSuccess)
      return {
        onClick: () => this.onCloseSuccess(),
        title: "Perubahan Status STT Berhasil !",
        message: "Status STT berhasil diupdate menjadi STI-SC.",
        image: "image-modal-success"
      };
    // if error typing not found
    if (this.isErrorTyping)
      return {
        onClick: () => this.onResetIsAlreadyExist(),
        title: `${this.isScan ? "Scan" : "Tambah"} No. STT Gagal`,
        message: this.errorSttNumber,
        image: "image-modal-failed"
      };
    // if error typing not found
    if (this.isPartial)
      return {
        onClick: () => this.onCloseSuccess(),
        onDownload: () => this.onDownloadCsvFailedStt(this.sttFailedUpdate),
        title: "Perubahan Status Berhasil !",
        message:
          "Beberapa status STT berhasil diupdate menjadi STI-SC, namun terdapat kegagalan pada beberapa STT. Silahkan download untuk mengetahui kesalahan.",
        image: "image-modal-warning"
      };
    // default is failed
    return {
      onClick: () => (this.isFailed = false),
      onDownload: () => this.onDownloadCsvFailedStt(this.sttFailedUpdate),
      title: "Perubahan Status Gagal !",
      message: "Perubahan status STI-SC gagal dibuat.",
      image: "image-modal-failed"
    };
  }

  onDownloadCsvFailedStt(data: any) {
    this.downloadCsvFailedStt({
      fileName: "sti_sc_stt_failed.csv",
      listStt: data
    });
  }

  // form model
  form = {
    sttNumber: "",
    removeSttNumber: ""
  };

  // convert value decimal
  isValueDecimal(value: number): number | string {
    return convertDecimal(value);
  }

  // format total kg
  convertTotalKg(value: number) {
    return convertDecimalAfterComma(value, 1);
  }

  // panel pickup
  togglePanel(event: any) {
    const refs: any = this.$refs;
    refs.op.toggle(event);
  }

  // notification handler
  notification = false;
  detailSttNotification = new PieceDetail(
    "",
    "",
    "",
    0,
    "",
    "",
    "",
    "",
    "",
    "",
    0,
    0,
    "",
    "",
    ""
  );

  // table
  sourceSttFromLocalStorage: any = JSON.parse(
    localStorage.getItem("sti-sc") || "[]"
  );
  get dataSttToBeUpdate() {
    storeDatatoLocalStorage("sti-sc", this.sourceSttFromLocalStorage);
    return this.sourceSttFromLocalStorage;
  }
  get columns() {
    return [
      {
        name: "No.",
        styleHead: "w-1/12 text-left whitespace-nowrap",
        styleCustom: "align-top",
        render: (_: SttPiecesStiScDetail, index: number) => {
          return `<div class="text-black-lp-300">${index +
            1 +
            this.pagination.limit * (this.pagination.page - 1)}</div>`;
        }
      },
      {
        name: "No. STT",
        styleHead: "w-2/12 text-left whitespace-nowrap",
        render: (item: SttPiecesStiScDetail) => {
          return `<div class="text-black-lp-300">${item.sttNumber}</div>`;
        }
      },
      {
        name: "Produk",
        styleHead: "w-1/12 text-left whitespace-nowrap",
        render: (item: SttPiecesStiScDetail) => {
          return `<div class="text-black-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                      ${item.product}
                  </div>
                </div>`;
        }
      },
      {
        name: "Total Koli",
        styleHead: "w-2/12 text-center whitespace-nowrap",
        styleCustom: "justify-center",
        render: (item: SttPiecesStiScDetail) => {
          return `<div class="text-black-lp-300">${item.totalPieces}</div>`;
        }
      },
      {
        name: "Berat Kotor",
        styleHead: "w-2/12 text-left whitespace-nowrap",
        render: (item: SttPiecesStiScDetail) => {
          return `<div class="text-black-lp-300">${convertDecimalWithComma(
            item.grossWeight,
            2
          )} Kg</div>`;
        }
      },
      {
        name: "Berat Dimensi",
        styleHead: "w-2/12 text-left whitespace-nowrap",
        render: (item: SttPiecesStiScDetail) => {
          return `<div class="text-black-lp-300">${convertDecimalWithComma(
            item.volumeWeight,
            2
          )} Kg</div>`;
        }
      },
      {
        name: "Dest.",
        styleHead: "w-2/12 text-left whitespace-nowrap",
        render: (item: SttPiecesStiScDetail) => {
          return `<div class="text-black-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                      ${item.destination}
                  </div>
                </div>`;
        }
      }
    ];
  }

  // role account user
  get roleAccount() {
    return (
      (this.dataProfile.account_type.toLowerCase() === "partner"
        ? this.dataProfile.account_type_detail.type
        : this.dataProfile.account_type) || "internal"
    );
  }

  // save data
  withPrint = false;
  countSuccess = 0;
  countFailed = 0;
  async onSave() {
    this.handleConfirmationSave(false);
    const resp = await StiSCController.onGenerateStiSc({
      sttNumber: this.dataSttToBeUpdate.map((item: any) => {
        return item.sttNumber;
      })
    });
    if (resp.data) {
      if (resp.data.total_stt_failed > 0 && resp.data.total_stt_success === 0) {
        this.countFailed = resp.data.total_stt_failed;
        this.isFailed = true;
        StiSCController.setSttFailed(resp.data.stt_failed);
      } else if (
        resp.data.total_stt_failed > 0 &&
        resp.data.total_stt_success > 0
      ) {
        this.countFailed = resp.data.total_stt_failed;
        this.countSuccess = resp.data.total_stt_success;
        this.isPartial = true;
        StiSCController.setSttFailed(resp.data.stt_failed);
      } else {
        StiSCController.setOpenSuccess(true);
        if (this.withPrint) {
          await this.print(StiSCController.stiScIdToGeneratePdf);
        }
      }
      this.sourceSttFromLocalStorage = [];
    }
    this.handleConfirmationSave(false);
  }

  async print(id: number) {
    MainAppController.showLoading();
    // logo
    const element: any = document;
    const logo = element.getElementById("logo").src;

    const printManifest = await StiSCController.getStiSCManifestDetail({ id });
    if (printManifest) {
      const dataHead = StiSCController.stiSCManifestData;
      const data = mappingDataPdf(dataHead);
      generateManifest(dataHead, data, logo);
    }
    MainAppController.closeLoading();
  }

  pickupAndPrint(withPrint: boolean) {
    const refs: any = this.$refs;
    refs.op.hide();
    this.withPrint = withPrint;
    this.handleConfirmationSave(true);
  }

  // handle route leave and modal
  // navigation
  get openSuccess(): boolean {
    return StiSCController.isOpenSuccess;
  }
  setOpenSuccess(value: boolean) {
    StiSCController.setOpenSuccess(value);
  }
  openConfirmationLeave = false;
  openConfirmationSave = false;
  answer = false;
  newPath = "";
  handleConfirmationLeave(value: boolean) {
    this.openConfirmationLeave = value;
  }
  handleConfirmationSave(value: boolean) {
    this.openConfirmationSave = value;
  }
  goBack() {
    this.$router.push("/sti-sc");
  }
  onOpenClosePage(to: any) {
    this.handleConfirmationLeave(true);
    this.newPath = to.path;
  }
  handlerClose() {
    removeDataLocalStorage("sti-sc");
    this.handleConfirmationLeave(false);
    this.answer = true;
    this.$router.push(this.newPath);
  }
  handlerCancelClose() {
    this.answer = false;
    this.handleConfirmationLeave(false);
  }
  onCloseSuccess() {
    this.goBack();
  }
}
</script>
