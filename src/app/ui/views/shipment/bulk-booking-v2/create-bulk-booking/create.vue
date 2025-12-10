<template>
  <DetailLayout
    :onBack="goBack"
    title="Upload Bulk Booking"
    :vertical-separator="false"
    fullPage
    :usePaddingVertical="false"
    customClass="pr-0"
  >
    <template #top-right>
      <LpButton
        title="Upload"
        text-color="white"
        id="button_upload_bulk_booking"
        :disabled="isBulkUploadValid"
        :onClick="_onAdd"
      />
    </template>
    <template #data>
      <!-- main -->
      <div class="pt-4 flex flex-row gap-4">
        <div class="w-full flex flex-col gap-3">
          <div class="border border-gray-lp-1300 rounded-xl p-3">
            <div
              class="bg-sky-400 rounded-md flex flex-row gap-1 items-center info-badge"
              style="padding-left: 6px; padding-right: 6px; padding-top: 2px; padding-top: 2px;"
            >
              <img src="@/app/ui/assets/svg/ics_f_announce.svg" class="w-5" />
              <p>
                Saat ini belum tersedia untuk jenis pengiriman
                <b>INTERPACK</b> dan <b>Free Trade Zone.</b>
              </p>
            </div>

            <DataWrapper
              label="Nama aktivitas"
              class="w-full"
              style="margin-top: 11px;"
            >
              <LpInput
                type="text"
                :errorIcon="false"
                placeholder="Masukkan Nama Aktivitas"
                maxLength="56"
                minLength="3"
                v-model="form.activityName"
                @change="onChangeActivityName"
                errorMessageMinLength="karakter"
                showMaxLength
              />
            </DataWrapper>
            <DataWrapper
              v-if="
                utilsBulkBooking().permissionPos ||
                  utilsBulkBooking().permissionClient ||
                  utilsBulkBooking().permissionInternal ||
                  utilsBulkBooking().permissionPosClient
              "
              label="Tipe berkas"
              class="w-full mt-4"
              style="margin-top: 11px;"
            >
              <div class="flex flex-row gap-4 mt-2">
                <div v-if="utilsBulkBooking().permissionPos" class="w-1/2">
                  <ButtonOutline
                    style="cursor:pointer; height: 48px;"
                    colorTextButton="border-red-lp-100 text-gray"
                    :class="
                      `${
                        form.type === 'retail'
                          ? 'selected-type-document'
                          : ''
                      } rounded-xl`
                    "
                    title="Retail"
                    @click="getBookingType('retail')"
                    id="button_retail"
                  />
                </div>
                <div
                  v-if="
                    utilsBulkBooking().permissionClient ||
                      utilsBulkBooking().permissionInternal ||
                      utilsBulkBooking().permissionPosClient
                  "
                  class="w-1/2"
                >
                  <ButtonOutline
                    style="cursor:pointer; height: 48px;"
                    colorTextButton="border-red-lp-100 text-gray"
                    :class="
                      `${
                        form.type === 'client'
                          ? 'selected-type-document'
                          : ''
                      } rounded-xl`
                    "
                    title="Klien"
                    @click="getBookingType('client')"
                    id="klien_bulk_booking"
                  />
                </div>
              </div>
            </DataWrapper>
            <SectionFilterClient
              v-if="
                form.type === 'client' && !utilsBulkBooking().permissionClient
              "
              v-model="form"
            />
          </div>

          <div class="border border-gray-lp-1300 rounded-xl p-3">
            <data-wrapper>
              <template #label>
                <div class="flex flex-row gap-3 items-center font-semibold">
                  <img class="w-6" src="@/app/ui/assets/svg/file.svg" />
                  Upload Berkas
                </div>
              </template>
              <upload-file
                id="upload-file"
                type="xlsx"
                titleChange="Ubah"
                :captionHtml="`Format .xlsx. Maksimum ${maximumStt} STT dan file ${maximumFileSize} MB.<br/>Hanya 500 data row pertama yang akan diproses.`"
                :isDraggable="false"
                v-model:modelValue="form.archiveFile"
                errorMessage="Format berkas tidak sesuai"
                draggable="xlsx"
                customClass="border border-solid"
              />
            </data-wrapper>
          </div>
        </div>
        <div class="flex-shrink-0" style="width: 398px;">
          <div class="border border-gray-lp-1300 rounded-md p-3">
            <!-- download template booking -->
            <download-template
              title="Download Template"
              description="Mulai download template, isi kolom data, cek format pengisian, & upload disini!"
              :dataComponent="templateBookingData"
            />

            <hr class="my-5 border-gray-lp-400" />

            <!-- download comodity/district booking -->
            <download-template
              title="Cek format pengisian data di setiap kolom"
              description="Pastikan sebelum upload bulk booking, seluruh data kolom yang Anda isi sesuai dengan data dibawah ini!"
              :dataComponent="templateComodityData"
            />
          </div>
        </div>
      </div>
    </template>
  </DetailLayout>

  <!-- Modal Success -->
  <Modal
    v-show="resultUpload"
    title="Bulk booking sedang di proses!"
    :onSubmit="closePageUploadBulkBooking"
    :message="messageModalBookingOnProcess"
    image="image-modal-on-process"
    textSuccess="OK"
    class="px-8"
    customButton="w-full"
    customParentButton="w-full"
    customWrapperButton="w-80"
  />

  <!-- Modal Failed -->
  <Modal
    v-show="resultErrorUpload"
    :title="errorTitle"
    :onSubmit="onSubmitFailedUploadBulkBooking"
    :onClose="onCloseUploadBulkBooking"
    :message="errorSubtitle"
    image="ill_badge_failed"
    :textSuccess="btnModalFailed"
    :textCancel="btnModalCancel"
    class="px-8"
    customButton="w-full"
    customParentButton="w-full"
    customWrapperButton="w-80"
  />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import DownloadTemplate from "../components/DownloadTemplate.vue";
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import { BulkBookingController } from "@/app/ui/controllers/BulkBookingController";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";
import { permissionBulkBooking } from "./modules/utils";
import SectionFilterClient from "@/app/ui/views/shipment/booking/create-booking-v2/components/section-filter-client.vue";
import { FlagsPermissionBulkBookingV2 } from "@/feature-flags/flags-bulk-booking-v2";

@Options({
  components: {
    DownloadTemplate,
    UploadFile,
    SectionFilterClient
  }
})
export default class BulkBooking extends Vue {
  mounted() {
    this.resetForm();
    this.form.type = this.utilsBulkBooking().permissionClient || this.utilsBulkBooking().permissionInternal ? 'client' : '';
  }

  // route navigation
  goBack() {
    this.$router.push("/shipment/bulk/bulk-v2");
  }

  templateBookingData = [
    {
      title: "Template booking retail",
      isButton: true,
      url:
        "https://prd-genesis.s3.ap-southeast-1.amazonaws.com/bulk-booking-template-retail.xlsx",
      permission: this.utilsBulkBooking().permissionPos,
      id: "button_download_template_booking_retail",
      type: ""
    },
    {
      title: "Template booking klien",
      isButton: true,
      url:
        "https://prd-genesis.s3.ap-southeast-1.amazonaws.com/bulk-booking-template-client.xlsx",
      permission:
        this.utilsBulkBooking().permissionClient ||
        this.utilsBulkBooking().permissionInternal ||
        this.utilsBulkBooking().permissionPosClient,
      id: "button_download_template_booking_klien",
      type: ""
    }
  ];
  templateComodityData = [
    {
      title: "Data komoditas",
      isButton: false,
      permission:
        this.utilsBulkBooking().permissionPos ||
        this.utilsBulkBooking().permissionClient ||
        this.utilsBulkBooking().permissionInternal,
      id: "field_download_data_komoditas",
      type: "commodity/export_csv"
    },
    {
      title: "Data kecamatan",
      isButton: false,
      permission:
        this.utilsBulkBooking().permissionPos ||
        this.utilsBulkBooking().permissionClient ||
        this.utilsBulkBooking().permissionInternal,
      id: "field_download_data_kecamatan",
      type: "district/export_csv?status=ACTIVE"
    }
  ];

  get maximumStt() {
    return FlagsPermissionBulkBookingV2.config_bulk_booking_v2_max_stt.getValue();
  }
  
  get maximumFileSize() {
    return FlagsPermissionBulkBookingV2.config_bulk_booking_v2_max_file_MB.getValue();
  }

  get form(): any {
    return BulkBookingController.form;
  }

  get utilsBulkBooking() {
    return permissionBulkBooking;
  }

  get isValidateType() {
    const isArchiveType =
      !this.form.type ||
      this.form.type === "Bulk Booking" ||
      (this.form.type === "client" &&
        !this.form.clientName &&
        !this.utilsBulkBooking().permissionClient);
    return isArchiveType;
  }

  get isBulkUploadValid() {
    return (
      !this.form.activityName ||
      this.form.activityName.length < 3 ||
      typeof this.form.archiveFile !== "object" ||
      this.isValidateType
    );
  }

  get messageModalBookingOnProcess() {
    return `Proses booking "${this.activityNameBooking}" sedang berlangsung. Tunggu beberapa saat.`;
  }

  get messageModalBookingFailedUpload() {
    return `Proses booking "${this.activityNameBooking}" belum berhasil, upload ulang file anda.`;
  }

  modalMessageSuccess(data: any) {
    return data?.success && data?.message === "uploading";
  }

  activityNameBooking = "";
  onChangeActivityName(value: string) {
    this.activityNameBooking = value;
  }

  getBookingType(value: string) {
    this.form.type = value;
    this.form.clientName = "";
  }

  resultUpload = false;
  resultErrorUpload = false;
  errorTitle = "";
  errorSubtitle = "";
  btnModalFailed = "";
  btnModalCancel = "";
  errorCode = 0;
  async _onAdd() {
    const resp = await BulkBookingController.uploadBulkBooking({
      activityName: this.form.activityName,
      archiveFile: this.form.archiveFile,
      posClientId:
        this.form.type === "client" && !this.utilsBulkBooking().permissionClient
          ? this.form.clientName.id
          : this.utilsBulkBooking().idAccount,
      posClientType: this.form.type === "client" ? "client" : "pos",
      templateFormat:
        this.form.type === "client" ? "client_template" : "genesis_template",
      versionType: "stt-v2"
    });

    if (this.modalMessageSuccess(resp)) {
      this.resultUpload = true;
      this.resetForm();
    } else {
      const statusCode = resp.response.data?.code;
      this.errorConditionModal(statusCode);
    }
    GTMCommonEvent("upload_bulk_booking_upload_clicked");
  }

  errorConditionModal(codeResp: number) {
    const statusCode = codeResp >= 100 && codeResp <= 104;
    const titleError: any = {
      "100": "Ada baris yang kosong!",
      "101": "Data booking melebihi batas!",
      "102": "Header berkas tidak valid!",
      "103": "Ada baris yang kosong!",
      "104": "Antrian bulk booking penuh",
      "105": `Ukuran file bulk booking melebihi ${this.maximumFileSize} MB`,
      "default": "Terjadi kendala sistem"
    };

    const subtitleError: any = {
      "100": "Cek berkas, lengkapi semua baris & upload ulang.",
      "101": "Data maksimal 100 baris. Silahkan hapus beberapa data yang diupload.",
      "102": "Cek berkas & upload ulang sesuai format template",
      "103": "Cek berkas, lengkapi semua baris & upload ulang.",
      "104": "Tunggu beberapa saat dan coba lagi.",
      "105": "Ubah file dan upload ulang file Anda.",
      "default": 'Klik "Muat ulang" atau tunggu beberapa saat lagi.'
    }

    this.errorTitle = titleError[`${codeResp}`] || titleError["default"];
    this.errorSubtitle = subtitleError[`${codeResp}`] || subtitleError["default"];
    const btnError = codeResp === 105 ? "Upload ulang" : "Muat ulang";
    this.btnModalFailed =
        statusCode
        ? "Ok, mengerti"
        : btnError;
    this.btnModalCancel = codeResp === 105 ? "Kembali" : "";

    this.resultErrorUpload = true;
    this.errorCode = codeResp;
  }

  resetForm() {
    const reset = {
      type: "Bulk Booking",
      activityName: "",
      archiveFile: "",
      clientName: "",
      formatTemplate: "",
    };
    BulkBookingController.setFormAddBulkBooking(reset);
    BulkBookingController.setStatusClearFile(false);
  }

  closePageUploadBulkBooking() {
    this.$router.push("/shipment/bulk/bulk-v2");
  }

  onCloseUploadBulkBooking() {
    this.resultErrorUpload = false;
  }

  onSubmitFailedUploadBulkBooking() {
    this.resultErrorUpload = false;

    if (this.errorCode === 105) {
      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement | null;
      fileInput?.click();
    }
  }
}
</script>

<style scoped>
.selected-type-document {
  background-color: rgba(248, 233, 233, 1);
}
.info-badge {
  background-color: rgba(216, 238, 251, 1);
  color: rgba(27, 72, 160, 1);
}
</style>
