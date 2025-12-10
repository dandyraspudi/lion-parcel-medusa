<template>
  <div id="section-upload-photo">
    <!-- Section Add Photo -->
    <div class="flex flex-col">
      <div class="flex flex-row gap-3 items-center">
        <img
          v-if="iconTitle"
          src="@/app/ui/assets/svg/icon_camera.svg"
          alt="camera-image"
        />
        <p class="font-semibold text-sm text-gray-lp-300">Foto</p>
      </div>
      <div class="flex flex-row gap-3">
        <div v-for="(photo, index) in attachmentImage" :key="index">
          <UploadPhotoCodReconcile
            accept="image/png, image/jpg, image/jpeg, image/webp"
            @upload="onUpload"
            @remove="onRemove"
            @preview="onPreview"
            @error="onError"
            :modelValue="attachmentImage[index]"
            :maxSize="5"
            :multipleIndex="index"
          />
        </div>
      </div>
      <div v-if="!isError" class="flex flex-row gap-1 items-center mt-2">
        <img src="@/app/ui/assets/svg/ics_o_info_circle.svg" alt="info-image" />
        <p class="text-xs text-gray-lp-300">
          Maksimum 5 MB, dan format pastikan .JPG, .PNG, .JPEG, .WEBP
        </p>
      </div>
      <div
        v-else
        class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2 mt-2"
      >
        <img
          src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
          class="w-4.5 max-w-none"
          alt="exclamation tiangle red"
        />
        <span>Upload foto gagal pastikan ukuran foto dan format benar</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import UploadPhotoCodReconcile from "./upload-photo-cod-reconcile.vue";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import {
  DeleteHydraFileRequest,
  UploadHydraFileRequest
} from "@/data/payload/api/BookingRequest";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";

class Props {
  modelValue = prop<any>({
    required: true
  });
  iconTitle = prop<boolean>({
    default: true,
    type: Boolean
  });
  reconcileFor = prop<string>({
    default: "",
    type: String
  });
}

@Options({
  emits: ["onSuccessUploadImage", "onSuccessDeleteImage", "preview"],
  components: {
    UploadPhotoCodReconcile
  }
})
export default class SectionUploadPhotoCodReconcile extends Vue.with(Props) {
  attachmentImage: string[] = [];
  isError = false;

  mounted() {
    this.attachmentImage = [...this.modelValue];
  }

  async onUpload(file: any) {
    if (!file.file) return;
    this.isError = false;

    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    try {
      const fileLink = await BookingController.uploadHydraFile(
        new UploadHydraFileRequest({
          attachFile: file.file,
          folderPath: "cod_reconcile_courier_note/",
          reconcileFor: this.reconcileFor
        })
      );
      this.attachmentImage[file.index] = fileLink.data;
      this.$emit("update:modelValue", this.attachmentImage);
      this.$emit("onSuccessUploadImage", {
        url: this.attachmentImage[file.index],
        index: file.index
      });
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, this.$t("bookingShipment.error.uploadPhoto"))
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  async onRemove(index: number) {
    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    try {
      const res = await BookingController.deleteHydraFile(
        new DeleteHydraFileRequest({
          attachFiles: [this.attachmentImage[index]],
          folderPath: "cod_reconcile_courier_note/"
        })
      );
      const statusDel = res.data[this.attachmentImage[index]];

      if (statusDel) {
        const statusDel = res.data[this.attachmentImage[index]];

        if (statusDel) {
          this.attachmentImage[index] = "";
          this.$emit("update:modelValue", this.attachmentImage);
          this.$emit("onSuccessDeleteImage", {
            url: this.attachmentImage[index],
            index
          });
        }
      }
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, "Gagal menghapus Foto ke storage!")
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  onPreview(index: number) {
    this.$emit("preview", index);
  }

  onError() {
    this.isError = true;
  }
}
</script>
