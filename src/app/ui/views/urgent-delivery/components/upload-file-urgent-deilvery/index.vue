<template>
  <div>
    <div>
      <UploadFile
        v-model:modelValue="attachmentImage"
        caption=".png, jpeg up to 5 MB"
        :showInfoDraggable="false"
        :showFileDetail="false"
        allowed="image/jpeg, image/jpg, image/png"
        class="w-full my-2 mb-4"
        :maxSize="5"
        :disabled="attachments.length === maxPhoto"
        @change="attachments.length === maxPhoto ? null : onUpload()"
        type="image"
        isShowRemarkError
      />
    </div>
    <p
      v-if="attachments.length === maxPhoto"
      class="text-12px font-normal font-poppins mb-4"
      style="color: #A7A8AA;"
    >
      Maksimal upload {{ maxPhoto }} bukti foto. Anda tidak bisa upload lagi
    </p>
    <div class="flex flex-col gap-y-2">
      <div
        class="p-2 flex flex-row items-center rounded border border-solid border-gray-lp-400"
        v-for="(detailData, index) in attachments"
        :key="index"
      >
        <div class="w-6 mr-3 rounded">
          <img
            :src="detailData.image"
            class="w-full h-full object-contain rounded"
            alt="img-upload-delivery"
          />
        </div>
        <div class="flex flex-col cursor-pointer w-full">
          <p class="text-12px font-normal font-montserrat text-gray-lp-300">
            {{ detailData.name }}
          </p>
          <p class="text-12px font-normal font-montserrat text-gray-lp-300">
            {{ detailData.size }} -
            <span
              :class="
                `font-medium ${
                  detailData.status === 'success'
                    ? 'text-green-lp-100'
                    : 'text-red-lp-100'
                }`
              "
            >
              {{
                detailData.status === "success"
                  ? "Upload sukses"
                  : "Upload gagal"
              }}
            </span>
          </p>
        </div>
        <!-- BUTTON DELETE -->
        <div class="cursor-pointer" @click="onRemove(index)">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M5.72386 1.72378C5.97391 1.47373 6.31304 1.33325 6.66667 1.33325H9.33333C9.68696 1.33325 10.0261 1.47373 10.2761 1.72378C10.5262 1.97382 10.6667 2.31296 10.6667 2.66659V3.99992H13.3333C13.7015 3.99992 14 4.2984 14 4.66659C14 5.03478 13.7015 5.33325 13.3333 5.33325H13.2874L12.7537 12.8086C12.7536 12.8086 12.7537 12.8085 12.7537 12.8086C12.7177 13.3131 12.4919 13.7854 12.1218 14.1302C11.7516 14.4749 11.2645 14.6666 10.7587 14.6666H5.24135C4.73549 14.6666 4.24842 14.4749 3.87823 14.1302C3.50809 13.7854 3.28231 13.3133 3.24636 12.8087C3.24636 12.8087 3.24636 12.8088 3.24636 12.8087L2.71257 5.33325H2.66667C2.29848 5.33325 2 5.03478 2 4.66659C2 4.2984 2.29848 3.99992 2.66667 3.99992H5.33333V2.66659C5.33333 2.31296 5.47381 1.97382 5.72386 1.72378ZM6.66667 3.99992H9.33333V2.66659H6.66667V3.99992ZM4.0493 5.33325L4.57631 12.7138C4.58828 12.882 4.66355 13.0395 4.78695 13.1544C4.91034 13.2694 5.0727 13.3333 5.24133 13.3333H10.7587C10.9273 13.3333 11.0897 13.2694 11.2131 13.1544C11.3364 13.0395 11.4117 12.8821 11.4237 12.7139L11.9507 5.33325H4.0493ZM6.66667 6.66659C7.03486 6.66659 7.33333 6.96506 7.33333 7.33325V11.3333C7.33333 11.7014 7.03486 11.9999 6.66667 11.9999C6.29848 11.9999 6 11.7014 6 11.3333V7.33325C6 6.96506 6.29848 6.66659 6.66667 6.66659ZM9.33333 6.66659C9.70152 6.66659 10 6.96506 10 7.33325V11.3333C10 11.7014 9.70152 11.9999 9.33333 11.9999C8.96514 11.9999 8.66667 11.7014 8.66667 11.3333V7.33325C8.66667 6.96506 8.96514 6.66659 9.33333 6.66659Z"
              fill="#B82025"
            />
          </svg>
        </div>
        <!-- BUTTON DELETE -->
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import formatBytes from "@/app/infrastructures/misc/common-library/FormatBytes";
import {
  ellipsisString,
  parsingErrorResponse,
} from "@/app/infrastructures/misc/Utils";
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { RequestPriorityDeliveryController } from "@/app/ui/controllers/RequestPriorityDeliveryController";
import {
  DeleteHydraFileRequest,
  UploadHydraFileRequest,
} from "@/data/payload/api/BookingRequest";
import { Options, prop, Vue } from "vue-class-component";
class Props {
  maxPhoto = prop<number>({
    default: 1,
    type: Number,
  });
}
@Options({
  components: {
    UploadFile,
  },
})
export default class UploadFileUrgentDelivery extends Vue.with(Props) {
  attachmentImage: any = "";

  get attachments() {
    return RequestPriorityDeliveryController.attachments;
  }

  mounted() {
    this.attachmentImage = "";
  }

  async onUpload() {
    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    try {
      if (this.attachmentImage) {
        const fileLink = await BookingController.uploadHydraFile(
          new UploadHydraFileRequest({
            attachFile: this.attachmentImage,
            folderPath: "urgent-delivery-requests/",
          })
        );
        RequestPriorityDeliveryController.addAttachment({
          image: URL.createObjectURL(this.attachmentImage),
          source: fileLink.data,
          size: formatBytes(this.attachmentImage.size),
          name: this.ellipsisString(this.attachmentImage.name),
          status: "success",
        });
      }
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, this.$t("bookingShipment.error.uploadPhoto"))
      );
    } finally {
      MainAppController.closeLoading();
      this.attachmentImage = "";
    }
  }

  ellipsisString(value: string) {
    return ellipsisString(value, 50);
  }

  async onRemove(indexArr: number) {
    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    try {
      const del = await BookingController.deleteHydraFile(
        new DeleteHydraFileRequest({
          attachFiles: [this.attachments[indexArr].source],
        })
      );
      const statusDel = del.data[this.attachments[indexArr].source];
      if (statusDel) {
        RequestPriorityDeliveryController.deleteAttachment(
          this.attachments.filter((_: any, index: any) => index !== indexArr)
        );
      }
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, "Gagal menghapus Foto ke storage!")
      );
    } finally {
      MainAppController.closeLoading();
    }
  }
}
</script>
