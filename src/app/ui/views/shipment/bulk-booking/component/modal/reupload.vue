<template>
  <div class="font-montserrat">
    <div
      @keydown.esc="onCloseUploadBulkBooking"
      class="justify-end items-center flex overflow-hidden fixed inset-0 z-40 outline-none focus:outline-none"
    >
      <div
        class="relative w-5/12 h-screen flex flex-col justify-between bg-white"
      >
        <div>
          <div class="border-b border-gray-lp-400 py-4">
            <div class="px-8 inline-flex justify-between w-full">
              <div class="font-semibold text-20px mr-4">
                Upload Ulang Berkas
              </div>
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
                keyName="name"
                class="mt-2"
                keyValue="id"
                placeholder="Pilih client / partner"
                v-model="clientName"
                :isDisabled="true"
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
            <DataWrapper label="Berkas Lampiran" class="mt-5">
              <UploadFile
                v-model:modelValue="form.archiveFile"
                v-model:isClear="isClearFile"
                type="xlsx"
                :maxRows="101"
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
    v-show="isOpenModalSuccess"
    title="Upload Berkas Berhasil !"
    :onSubmit="onCloseUploadBulkBooking"
    :message="`Data pada berkas pengiriman berhasil dibooking ulang`"
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />
</template>

<script lang="ts">
import { PropType } from "vue";
import { Vue, Options } from "vue-class-component";
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import { BulkBookingController } from "@/app/ui/controllers/BulkBookingController";

@Options({
  name: "UploadForm",
  components: {
    UploadFile
  },
  props: {
    onClose: {
      default: Function as PropType<() => void>,
      type: Function
    }
  }
})
export default class ReuploadModal extends Vue {
  // State Value
  checked = false;
  typeName = "";
  typeSTT = [
    { name: "Pilih Jenis STT", value: "" },
    { name: "Client", value: "client" },
    { name: "Partner", value: "partner" }
  ];

  form = {
    type: "Bulk Booking",
    activityName: "",
    archiveFile: ""
  };

  isClearFile = false;

  //  Is disabled
  get isDisabled() {
    return !this.form.activityName || typeof this.form.archiveFile !== "object";
  }

  _onAdd() {
    this.openTheModalSuccess();
  }

  mounted() {
    this.closeTheModalSuccess();
  }

  goToBulkDownload() {
    this.$router.push("/bulk-action/bulk-download");
  }

  onCloseUploadBulkBooking() {
    BulkBookingController.setIsOpenReUploadBulkBooking(false);
  }

  openTheModalSuccess() {
    BulkBookingController.setOpenModalSuccess(true);
  }

  closeTheModalSuccess() {
    BulkBookingController.setOpenModalSuccess(false);
  }

  get isOpenModalSuccess() {
    return BulkBookingController.openModalSuccess;
  }

  get clientName() {
    return BulkBookingController.clientName;
  }
}
</script>
