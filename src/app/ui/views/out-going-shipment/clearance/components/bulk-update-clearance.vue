<template>
  <Dialog
    :onReset="onReset"
    v-model="showFormUpdate"
    persistent
    title="Bulk Clearance"
    customBody="py-3"
  >
    <div
      style="width: 45rem; max-width: 80vw; max-height: 25rem"
      class="relative edit-body overflow-y-auto px-6 pt-4 pb-6"
    >
      <p class="text-14px xxl:text-14px text-gray-lp-800">
        Pastikan selalu data yang Anda masukkan benar dan sesuai dengan filenya. Ikuti
        langsung cara mengisi template bulk upload
        <span
          class="text-red-lp-100 font-bold cursor-pointer"
          @click="
            downloadTemplate(
              'https://prd-genesis.s3.ap-southeast-1.amazonaws.com/bulk/template/update_clearance.csv',
              'update_clearance',
              ''
            )
          "
        >
          disini
        </span>
      </p>

      <DataWrapper label="Berkas STT Clearance" class="mt-4">
        <UploadFile
          v-model:modelValue="archiveFile"
          v-model:isClear="isClearFile"
          :statusReset="statusReset"
          type="csv"
          titleChange="Ubah Berkas"
          :maxRows="100000"
        />
      </DataWrapper>
      <div class="flex flex- justify-end mt-4">
        <button-outline
          custom="bg-white px-4 border border-red-lp-100 text-red-lp-200 mr-4"
          title="Kembali"
          @click="onReset"
        />
        <button-fill
          custom="px-4 bg-red-lp-200"
          title="Upload File"
          :isDisabled="isDisabled"
          :onClick="popupConfirmation"
        />
      </div>
    </div>
  </Dialog>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { ClearanceController } from "@/app/ui/controllers/ClearanceController";
import { mixins, Options } from "vue-class-component";
import DownloadCsv from "@/app/ui/views/out-going-shipment/out-going-mixin";
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import { downloadFile, parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import { BulkUpdateClearanceRequest } from "@/data/payload/api/BulkUpdateClearanceRequest";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

@Options({
  components: {
    UploadFile,
  },
  emits: [
    "request"
  ]
})
export default class BulkUpdateClearance extends mixins(DownloadCsv) {
  mounted() {
    this.onReset();
  }
  // Handle File
  archiveFile = "";
  isClearFile = false;
  statusReset = false;

  get showFormUpdate() {
    return ClearanceController.showFormUpdate;
  }
  get isDisabled() {
    return !this.archiveFile;
  }
  onReset() {
    ClearanceController.setShowFormUpdate(false);
    this.statusReset = true;
    this.archiveFile = "";
    this.isClearFile = true;
  }
  onDownloadCsvFailed(listSttFailed: any) {
    listSttFailed = listSttFailed.map((key: any) => ({ stt_no: key.stt_or_bag_no }));
    this.downloadCsvFailedStt({
      fileName: "clearance_stt_failed.csv",
      listStt: listSttFailed,
    });
    MainAppController.closeMessageModal();
  }
  popupConfirmation() {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        image: "are-you-sure",
        title: "Konfirmasi Pembuatan",
        message: "Pastikan kembali, seluruh detail STT sudah benar dan sesuai.",
        textSuccess: "Proses",
        textCancel: "Kembali",
        onClose: () => {
          MainAppController.closeMessageModal();
          ClearanceController.setShowFormUpdate(true);
        },
        onSubmit: () => {
          MainAppController.closeMessageModal();
          this.onAdd();
        },
      })
    );
  }
  onMappingResponse(resp: ResponsePayloadV2) {
    if (resp.data.totalSTTSuccess > 0 && resp.data.totalSTTFailed > 0) {
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          image: "image-modal-warning",
          title: "Pembaruan Berhasil !",
          message:
            "Beberapa status STT berhasil diperbarui clearance, namun terdapat kegagalan pada beberapa STT. Silahkan hapus STT bermasalah untuk melanjutkan pembaruan.",
          textSuccess: "Download",
          textCancel: "OK",
          totalSuccess: resp.data.totalSTTSuccess,
          totalFailed: resp.data.totalSTTFailed,
          onSubmit: () => {
            this.onDownloadCsvFailed(resp.data.listSTTFailed)
            this.onReset()
            this.$emit("request");
          },
          onClose: () => {
            MainAppController.closeMessageModal()
            this.onReset()
            this.$emit("request");
          },
        })
      );
    } else if (resp.data.totalSTTFailed > 0 || resp.data.listSTTFailed.length) {
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          image: "image-modal-failed",
          title: "Pembuatan Bulk Clearance Gagal !",
          message: "Status Clearance gagal diperbarui.",
          textSuccess: "Download",
          textCancel: "OK",
          totalFailed: resp.data.totalSTTFailed,
          onSubmit: () => {
          this.onDownloadCsvFailed(resp.data.listSTTFailed)
          this.onReset()
          this.$emit("request");
          },
          onClose: () => {
            MainAppController.closeMessageModal() 
            this.onReset();
            this.$emit("request");
          },
        })
      );
    } else {
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          image: "image-modal-success",
          title: "Pembuatan Bulk Clearance Berhasil !",
          message: "Bulk clearance berhasil dibuat.",
          textSuccess: "OK",
          onSubmit: () => {
            MainAppController.closeMessageModal();
            this.onReset();
            this.$emit("request");
          },
        })
      );
    }
  }
  async onAdd() {
    MainAppController.closeErrorMessage();
    try {
      MainAppController.showLoading();
      const resp = await ClearanceController.updateBulkUpdateClearance(
        new BulkUpdateClearanceRequest({ attachment: this.archiveFile })
      );
      this.onMappingResponse(resp);
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Pembuatan Bulk Clearance Gagal !", () =>
          this.onAdd()
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }
  downloadTemplate(url: string, fileName: string, extension: string) {
    downloadFile(url, fileName, extension);
  }
}
</script>
