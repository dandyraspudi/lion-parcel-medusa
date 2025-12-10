<template>
  <div class="font-montserrat">
    <div
      class="justify-end items-center flex fixed inset-0 z-40 outline-none focus:outline-none"
      :class="{'pb-4': isShowRunningText}"
    >
      <div
        class="relative w-5/12 h-screen flex flex-col justify-between bg-white"
      >
        <div>
          <div class="border-b border-gray-lp-400 py-4">
            <div class="px-8 inline-flex justify-between w-full">
              <div class="font-semibold text-20px mr-4">Upload Berkas</div>
              <img
                src="@/app/ui/assets/svg/x.svg"
                class="w-4 cursor-pointer"
                @click="onClose"
                alt="x"
              />
            </div>
          </div>
          <div class="px-8 py-4 overflow-auto h-screen pb-32">
            <div class="text-12px xxl:text-14px text-gray-lp-500">
              Pastikan seluruh data yang Anda masukan telah benar dan sesuai
              <br />
              dengan berkas yang akan diupload. Pelajari cara mengisi template
              <br />
              bulk booking
              <span
                @click="goToBulkDownload"
                class="text-red-lp-100 cursor-pointer hover:underline"
                >disini</span
              >
            </div>
            <DataWrapper label="Tipe Berkas" class="w-1/2 mt-5">
              <lp-input
                placeholder="Tipe Berkas"
                v-model="form.type"
                :disabled="true"
              />
            </DataWrapper>
            <DataWrapper label="Nama Client / Partner" class="w-1/2 mt-5">
              <SelectSearch
                @filter="fetchPosClient"
                :options="posClientList"
                :isLoading="isLoadingPosClient"
                keyName="name"
                :isShowErrorIndicator="form.clientName.isBanned"
                errorCaption="Partner atau Client Sedang Tidak Aktif"
                keyValue="id"
                v-model="form.clientName"
                placeholder="Cari client / partner"
              />
            </DataWrapper>
            <DataWrapper label="Template Format" class="mt-5">
              <Select
                class="w-56"
                :onOpenSelect="onOpenSelectTemplate"
                :onCloseSelect="onCloseSelectTemplate"
                :isOpenMenu="isOpenSelectTemplate"
                :value="form.formatTemplate"
                :onChooseSelect="onSelectTemplate"
                :dataSelect="listTemplate"
              />
            </DataWrapper>
            <DataWrapper label="Nama Aktivitas" class="mt-5">
              <lp-input
                v-model="form.activityName"
                placeholder="Masukan nama aktivitas"
                maxLength="56"
                show-max-length
              />
            </DataWrapper>
            <DataWrapper label="Berkas Lampiran" class="my-5">
              <UploadFile
                v-model:modelValue="form.archiveFile"
                v-model:isClear="isClearFile"
                type="xlsx"
                :maxRows="maxRow"
                :isDraggable="false"
              >
              </UploadFile>
            </DataWrapper>
          </div>
        </div>
        <div
          class="w-full z-20 absolute bottom-0 items-center flex flex-row rounded-b-md text-xs bg-gray-lp-700 justify-end px-8 py-4"
        >
          <button-outline
            custom="bg-white px-12 border border-red-lp-100 text-red-lp-200 mr-4"
            title="Cancel"
            @click="onClose"
          />
          <button-fill
            custom="px-12 bg-red-lp-200"
            title="Upload"
            :isDisabled="isDisabled"
            :onClick="_onAdd"
          />
        </div>
      </div>
    </div>
    <div class="opacity-50 fixed inset-0 z-30 bg-black"></div>
  </div>

  <!-- Modal Success -->
  <Modal
    v-show="resultUpload === 'success' || resultUpload === 'uploading'"
    title="Upload Berkas Berhasil !"
    :onSubmit="onCloseUploadBulkBooking"
    :message="`Data pada berkas pengiriman berhasil terbooking`"
    image="image-modal-success"
    textSuccess="OK"
    class="px-8"
  />

  <!-- Modal Error Partial -->
  <Modal
    v-show="resultUpload === 'partially'"
    title="Upload Berkas Berhasil !"
    :onSubmit="onCloseUploadBulkBooking"
    :message="
      `Beberapa data pengiriman berhasil terbooking menjadi STT, namun terdapat kegagalan pada beberapa data. Silahkan download untuk mengatahui kesalahan.`
    "
    image="image-modal-warning"
    textSuccess="OK"
    class="px-8"
  />

  <!-- Modal Error Failed -->
  <Modal
    v-show="resultUpload === 'failed'"
    title="Upload Berkas Gagal !"
    :onSubmit="onCloseUploadBulkBooking"
    :message="`Data pada berkas pengiriman gagal terbooking.`"
    image="image-modal-failed"
    textSuccess="OK"
    class="px-8"
  />

  <ErrorMessage
    :onTryAgain="_onAdd"
    :onCancel="onCloseErrorUpload"
    v-if="isUploadFailed"
    modal
    :errorType="resultUpload"
  />
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { PropType } from "vue";
import { Vue, Options } from "vue-class-component";
import debounce from "lodash/debounce";
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import { PosClientController } from "@/app/ui/controllers/PosClientController";
import { BulkBookingController } from "@/app/ui/controllers/BulkBookingController";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";
import { FlagsMedusa } from '@/feature-flags/flags-misc-medusa';

@Options({
  components: {
    UploadFile
  },
  emits: ["request"],
  props: {
    onClose: {
      default: Function as PropType<() => void>,
      type: Function
    },
    pagination: {
      type: Object,
      default: () => {
        return {
          page: 1,
          limit: 5
        };
      }
    }
  }
})
export default class ModalBulkBooking extends Vue {
  props: any = this.$props;
  get form(): any {
    return BulkBookingController.form;
  }
  maxRow = 100;

  mounted() {
    BulkBookingController.setStatusClearFile(false);
  }

  get isClearFile() {
    return BulkBookingController.isClearFile;
  }

  //  Is disabled
  get isDisabled() {
    return (
      !this.form.activityName ||
      typeof this.form.archiveFile !== "object" ||
      !this.form.clientName.name ||
      this.form.clientName.isBanned ||
      !this.form.formatTemplate
    );
  }

  get isShowRunningText() {
    return !!FlagsMedusa.information_running_text.getValue().replace(" | ", "");
  }

  resultUpload = "";
  async _onAdd() {
    const resp = await BulkBookingController.uploadBulkBooking({
      activityName: this.form.activityName,
      posClientId: this.form.clientName.id,
      posClientType: this.form.clientName.type,
      archiveFile: this.form.archiveFile,
      templateFormat: this.form.formatTemplate,
      versionType: "stt"
    });
    this.resultUpload = resp?.message;
    this.resetForm();
    GTMCommonEvent("upload_bulk_booking_upload_clicked");
  }

  resetForm() {
    const reset = {
      type: "Bulk Booking",
      activityName: "",
      archiveFile: "",
      clientName: "",
      formatTemplate: ""
    };
    BulkBookingController.setFormAddBulkBooking(reset);
    BulkBookingController.setStatusClearFile(false);
  }
  get isUploadFailed() {
    return this.resultUpload === "internet" || this.resultUpload === "server";
  }
  onCloseErrorUpload() {
    this.resultUpload = "";
  }

  get isOpenBulkBooking() {
    return BulkBookingController.IsOpenUploadBulkBooking;
  }

  goToBulkDownload() {
    this.$router.push("/bulk-action/bulk-download");
  }

  onCloseUploadBulkBooking() {
    this.props.pagination.page = 1;
    this.$emit("request");
    BulkBookingController.setIsOpenUploadBulkBooking(false);
  }

  created() {
    BulkBookingController.setClientName("");
  }

  isOpenSelect = false;
  onOpenSelect() {
    this.isOpenSelect = true;
  }

  onCloseSelect() {
    this.isOpenSelect = false;
  }

  get posClientList() {
    const list = [
      {
        id: 0,
        name: "Pilih client / partner",
        status: "",
        isBanned: false,
        type: ""
      }
    ];
    PosClientController.posList.list.forEach((item: any) => {
      if (item.type !== "pos")
        list.push({
          id: item.id,
          name: item.name,
          status: item.status,
          isBanned: item.isBanned,
          type: item.type
        });
    });
    return list;
  }

  fetchPosClient = debounce((search: string) => {
    if (search.length > 2 || !search) {
      PosClientController.getPosClientList(search);
    }
  });

  get isLoadingPosClient() {
    return PosClientController.isLoading;
  }

  get listTemplate() {
    return [
      {
        name: "Pilih Template Format",
        value: ""
      },
      {
        name: "Genesis Template",
        value: "genesis_template"
      },
      {
        name: "Client Template",
        value: "client_template"
      }
    ];
  }
  isOpenSelectTemplate = false;
  get filterTemplate() {
    return this.form.formatTemplate;
  }

  onOpenSelectTemplate() {
    this.isOpenSelectTemplate = true;
  }
  onCloseSelectTemplate() {
    this.isOpenSelectTemplate = false;
  }
  onSelectTemplate(name: string, value: string) {
    BulkBookingController.setFormatTemplate(value);
    this.onCloseSelectTemplate();
  }
}
</script>
