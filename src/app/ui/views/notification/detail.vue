<template>
  <div
    class="py-4 mb-4 flex flex-row justify-start items-center border-b border-gray-lp-400"
  >
    <img
      src="@/app/ui/assets/svg/arrow-left.svg"
      @click="goBack"
      class="w-5 mr-3 cursor-pointer"
      alt="left"
    />
    <div class="font-semibold text-20px mr-4 text-black-lp-200 capitalize">
      {{ detailData.title }}
    </div>
  </div>
  <div class="flex flex-row h-screen overflow-auto">
    <div v-if="isLoading" class="flex flex-col mx-auto w-700px xxl:w-1100px">
      Loading...
    </div>
    <div
      v-if="isError && !isLoading"
      class="flex flex-col mx-auto w-700px xxl:w-1100px"
    >
      <ErrorMessage :errorType="errorCause" :onTryAgain="() => getDetail(id)" />
    </div>
    <div v-else class="flex flex-col mx-auto w-700px xxl:w-1100px">
      <img
        v-show="detailData.bannerImage"
        :src="detailData.bannerImage"
        class="w-full h-48 cursor-pointer object-cover"
        @click="onOpenShowImage"
        alt=""
      />

      <div class="px-20 py-4">
        <div class="text-20px text-black-lp-200 font-semibold capitalize">
          {{ detailData.title }}
        </div>
        <div v-if="!isLoading" class="flex flex-row py-4 items-center">
          <div class="w-8 mr-2">
            <div
              :class="
                `${initialNameNotification.color} w-8 h-8 font-semibold text-12px items-center tracking-wider flex flex-col justify-center text-white rounded-full`
              "
            >
              {{ initialNameNotification.initial }}
            </div>
          </div>
          <div
            class="font-medium text-black-lp-200 text-12px xxl:text-14px whitespace-no-wrap mr-2"
          >
            {{ detailData.createdBy }}
          </div>
          <div
            class="font-normal text-12px xxl:text-14px text-gray-lp-500 whitespace-no-wrap flex flex-row items-center"
          >
            {{ formatDate(detailData.releasedAt) }}
          </div>
        </div>
        <div
          v-sanitize-html="detailData.description"
          class="font-normal leading-loose text-gray-lp-300 text-12px xxl:text-14px mr-4 ql-editor"
        ></div>
        <div
          v-show="detailData.attachment"
          class="w-400px flex flex-row justify-between rounded-md text-12px xxl:text-14px py-4 px-4 items-center border border-gray-lp-400 my-8"
        >
          <div class="flex flex-row items-start">
            <img
              src="@/app/ui/assets/svg/attachment.svg"
              class="w-4 mr-3"
              alt="attachment"
            />
            <div class="text-gray-lp-300">
              {{ fileName(detailData.attachment) }}
            </div>
          </div>
          <a
            target="_blank"
            :href="detailData.attachment"
            class="text-red-lp-100 font-bold cursor-pointer"
            >Download</a
          >
        </div>
      </div>
    </div>
  </div>
  <modal-show-image
    v-show="isShow"
    :onClose="onCloseShowImage"
    :image="detailData.bannerImage"
  />
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import {
  initialName,
  dateToDateString,
  dateToTime
} from "@/app/infrastructures/misc/Utils";
import { NotificationController } from "@/app/ui/controllers/NotificationController";
import ModalShowImage from "@/app/ui/components/modal-show-image/index.vue";
import "@/app/ui/assets/css/quill.core.css";

@Options({
  components: {
    ModalShowImage
  }
})
export default class Detail extends Vue {
  isShow = false;

  get id() {
    return this.$route.params.id;
  }

  get isLoading() {
    return NotificationController.isLoading;
  }

  created() {
    this.getDetail(this.id);
  }

  getDetail(id: any) {
    NotificationController._getDetail(id);
  }

  get detailData() {
    return NotificationController.detailNotification;
  }

  get isError() {
    return NotificationController.isError;
  }

  get errorCause() {
    return NotificationController.errorCause;
  }

  onOpenShowImage() {
    this.isShow = true;
  }

  onCloseShowImage() {
    this.isShow = false;
  }

  get initialNameNotification() {
    return initialName(`${this.detailData.createdBy}`);
  }

  formatDate(date: string) {
    return `${dateToDateString(new Date(date))}, ${dateToTime(
      new Date(date)
    )} WIB`;
  }

  fileName(name: string) {
    const shortName = `${name.substr(0, 28)}...`;
    return name.length > 10 ? shortName : name;
  }

  goBack() {
    this.$router.push(`/notifications`);
  }
}
</script>
<style lang="css" scoped>
::v-deep a {
  @apply text-red-lp-100;
}
</style>
