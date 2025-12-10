<template>
  <div class="font-montserrat">
    <div
      class="justify-end items-center flex overflow-hidden fixed inset-0 z-40 outline-none focus:outline-none"
      :class="{'pb-4': isShowRunningText}"
    >
      <div class="relative md:w-8/12 lg:w-5/12 flex flex-col h-screen bg-white">
        <div class="border-b py-4 border-gray-lp-400">
          <div class="px-8 inline-flex justify-between w-full">
            <div class="font-semibold text-20px mr-4">
              Upload Berkas
            </div>
            <img
              src="@/app/ui/assets/svg/x.svg"
              class="w-4 cursor-pointer"
              @click="onCloseWithReset"
              alt="x"
            />
          </div>
        </div>
        <div class="px-8 pt-4 overflow-auto pb-20">
          <div class="text-12px xxl:text-14px text-gray-lp-500">
            Pastikan seluruh data yang Anda masukan benar dan sesuai dengan
            berkas yang akan diunggah. Pelajari cara mengisi template bulk
            upload
            <span class="text-red-lp-200 cursor-pointer" @click="directTemplate"
              >disini</span
            >.
          </div>
          <div class="flex flex-col my-4">
            <div class="font-semibold text-12px xxl:text-14px text-gray-lp-300">
              Nama Aktivitas
            </div>
            <div class="inline-block relative z-10 w-full my-2 mr-4">
              <input
                v-model="activityName"
                class="block appearance-none text-12px xxl:text-14px w-full bg-white border border-gray-lp-400 px-4 py-2 xxl:py-2.5 pr-16 rounded shadow leading-tight focus:outline-none"
                :maxlength="maxActivityNameLength"
                placeholder="Masukkan nama aktivitas upload"
              />
              <div
                class="cursor-pointer absolute inset-y-0 right-0 flex items-center px-2 text-gray-lp-500 mr-2 text-12px"
                @click="
                  {
                  }
                "
              >
                {{ activityName.length }}/{{ maxActivityNameLength }}
              </div>
            </div>
          </div>
          <div class="flex flex-col my-4">
            <div class="font-semibold text-12px xxl:text-14px text-gray-lp-300">
              Upload file
            </div>
            <UploadFile
              v-model:modelValue="archiveFile"
              v-model:isClear="isClearFile"
              :statusReset="statusReset"
              v-bind="configUploadFile"
              :archiveType="archiveType"
              :showInfoDraggable="false"
              caption=".csv hingga 25.000 baris data"
            />
          </div>
          <div class="flex flex-col my-4">
            <div
              class="font-semibold text-12px xxl:text-14px text-gray-lp-300 mb-2"
            >
              Riwayat upload file
            </div>
            <div v-if="bulkListData.length > 0">
              <div class="flex flex-col gap-2 overflow-auto h-full">
                <RiwayatUploadFile
                  v-for="(item, index) in bulkListData"
                  :key="index"
                  :data="item"
                />
              </div>
            </div>
            <div
              v-if="bulkListData.length === 0"
              class="flex flex-col w-full py-20 items-center gap-4"
            >
              <img
                src="@/app/ui/assets/svg/notebook-slash-gray.svg"
                class="w-10"
              />
              <div class="font-semibold text-12px">
                Belum ada riwayat upload file
              </div>
            </div>
          </div>
        </div>
        <div
          class="w-full z-20 absolute bottom-0 items-center flex flex-row rounded-b-md text-xs bg-gray-lp-700 justify-center md:justify-end px-8 py-4"
        >
          <button-outline
            custom="bg-white px-12 border border-red-lp-100 text-red-lp-200 mr-4"
            title="Cancel"
            @click="onCloseWithReset"
          />
          <button-fill
            custom="px-12 bg-red-lp-200"
            title="Upload"
            @click="onSubmit"
            :isLoading="isLoading"
            :isDisabled="isDisabled"
          />
        </div>
      </div>
    </div>
    <div class="opacity-50 fixed inset-0 z-30 bg-black"></div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { BulkController } from "@/app/ui/controllers/BulkController";
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import RiwayatUploadFile from "./riwayat-upload-file.vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { FlagsMedusa } from '@/feature-flags/flags-misc-medusa';

@Options({
  name: "UploadForm",
  components: {
    UploadFile,
    RiwayatUploadFile,
  },
  emits:["onCloseForm"],
})
export default class extends Vue {
  mounted() {
    this.getBulkList();
  }
  props: any = this.$props;
  // State Value
  archiveType = "customer-management";
  activityName = "";
  versionName = "";

  // Handle File
  archiveFile: any = "";
  isClearFile = false;

  statusReset = false;

  maxActivityNameLength = 56;

  get isOpenUpload() {
    return BulkController.isOpenUpload;
  }

  get isLoading() {
    return BulkController.isLoading;
  }

  get message() {
    return BulkController.message;
  }

  get type() {
    return BulkController.type;
  }

  public get bulkListData() {
    return BulkController.bulkData.bulkData;
  }

  //  Is disabled
  get isDisabled() {
    return !this.activityName || !this.archiveFile;
  }

  get isShowRunningText() {
    return !!FlagsMedusa.information_running_text.getValue().replace(" | ", "");
  }

  onResetForm() {
    this.activityName = "";
    this.archiveFile = "";
    this.isClearFile = true;
  }

  getBulkList() {
    BulkController.getBulkList({
      activityName: "",
      archiveType: "customer-management",
      status: "",
      page: 1,
      limit: 10,
    });
  }

  async onSubmit() {
    MainAppController.showLoading();
    const resp = await BulkController._onBulkCustomerUploadCsv({
      activityName: this.activityName,
      archiveFile: this.archiveFile,
      isBulkUploadForm: false,
    });
    if (resp) {
      this.onResetForm();
      BulkController.searchActivity("");
      BulkController.selectStatus("");
      BulkController.selectType("");
      BulkController.setFirstPage();
      this.getBulkList();
    } else {
      this.showErrorMessage();
    }
    MainAppController.closeLoading();
  }

  directTemplate() {
    this.$router.push("/bulk-action/bulk-download/template");
  }

  showErrorMessage(){
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        image: "new-badge-failed",
        title: `Aktivitas Upload Gagal`,
        message:`Aktivitas “${this.archiveFile?.name}” gagal terupload`,
        textSuccess: "OK",
        onSubmit: () => MainAppController.closeMessageModal()
      })
    );
  }

  onCloseWithReset() {
    this.onResetForm();
    BulkController.setIsOpenUpload(false);
    this.$emit("onCloseForm");
  }

  get configUploadFile() {
    return {
      type: "csv",
      maxRows: 25000,
    };
  }
}
</script>

<style scoped>
.overflow-auto.h-full {
  height: calc(
    calc(100vh / var(--viewport-scale)) - 4rem
  ); /* Adjust this value based on your padding/margin */
}
</style>
