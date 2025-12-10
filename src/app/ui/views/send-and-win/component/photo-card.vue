<template>
  <skeleton class="w-auto" height="400px" v-if="isLoading" />
  <div v-else>
    <div class="flex flex-col rounded-lg mt-4">
      <div>
        <div class="relative overflow-hidden">
          <img
            alt="Gold Digital Photocard"
            :class="`w-full z-0 ${modelValue && !isImageError ? 'rounded-t-lg' : 'rounded-lg'}`"
            :src="
              `${
                isImageError
                  ? require(`@/app/ui/assets/images/collectible-card-error-image.png`)
                  : modelValue
                  ? require(`@/app/ui/assets/images/collectible-card-background.png`)
                  : require(`@/app/ui/assets/svg/collectible-card-lp-back.svg`)
              }`
            "
          />
          <div
            class="absolute inset-0 flex z-10"
            v-if="modelValue && !isImageError"
          >
            <div class="flex flex-col justify-center items-center">
              <img
                :src="localPhotoCard"
                :class="customClass"
                @error="onImageError"
                @load="onImageLoaded"
                @click="goToDetailPage"
              />
              <div
                class="relative"
                v-if="isUsingTotal && !isImageStillLoading && !isImageError"
              >
                <img
                  src="@/app/ui/assets/svg/collectible-card-total-background.svg"
                />
                <div
                  class="absolute inset-0 z-20 text-8px font-montserrat text-white text-shadow-border text-center mt-0.5"
                >
                  X{{ modelValue?.total }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="modelValue && !isImageError"
      class="flex flex-row px-3 py-4 justify-center items-center border border-gray-lp-200 rounded-b-lg cursor-pointer"
    >
      <img src="@/app/ui/assets/svg/ics_o_download_2.svg" />
      <div
        class="font-montserrat text-12px font-semibold text-black-lp-200"
        @click="downloadImage"
      >
        Download
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { prop, Vue } from "vue-class-component";
import { downloadFile } from "@/app/infrastructures/misc/Utils";

class Props {
  modelValue = prop<any>({
    required: true
  });
  customClass = prop<string>({
    default: "",
    type: String
  });
  isUsingTotal = prop<boolean>({
    default: false,
    type: Boolean
  });
  isLoading = prop<boolean>({
    default: false,
    type: Boolean
  });
}

export default class PhotoCard extends Vue.with(Props) {
  isImageStillLoading = true;
  isImageError = false;

  onImageLoaded() {
    this.isImageStillLoading = false;
    this.isImageError = false;
  }

  onImageError() {
    this.isImageStillLoading = false;
    this.isImageError = true;
  }

  async downloadImage() {
    const imageUrl = this.modelValue?.imageUrl;
    if (imageUrl) {
      if (imageUrl) {
          if (this.modelValue?.grade === 'SILVER') {
              downloadFile(this.localPhotoCard, `CEOCARD_${this.modelValue?.grade}_${this.modelValue?.imageId}`, ".jpg");
          } else {
              downloadFile(this.localPhotoCard, `CEOCARD_${this.modelValue?.grade}`, ".jpg");
          }
      }
    }
  }

  goToDetailPage() {
    this.$router.push(`/send-and-win/${this.modelValue?.imageId}`);
  }

  get localPhotoCard() {
    switch (this.modelValue?.imageUrl) {
      case "gold":
        return `/img/icons/gold.jpg`;
      case "hologram":
        return `/img/icons/hologram.jpg`;
      case "silver_01":
        return `/img/icons/silver_01.jpg`;
      case "silver_02":
        return `/img/icons/silver_02.jpg`;
      case "silver_03":
        return `/img/icons/silver_03.jpg`;
      case "silver_04":
        return `/img/icons/silver_04.jpg`;
      case "silver_05":
        return `/img/icons/silver_05.jpg`;
      case "silver_06":
        return `/img/icons/silver_06.jpg`;
      case "silver_07":
        return `/img/icons/silver_07.jpg`;
      case "silver_08":
        return `/img/icons/silver_08.jpg`;
      case "silver_09":
        return `/img/icons/silver_09.jpg`;
      case "silver_10":
        return `/img/icons/silver_10.jpg`;
      default: {
        return "";
      }
    }
  }

}
</script>
<style scoped>
/* Custom class untuk text shadow (border effect) */
.text-shadow-border {
  -webkit-text-stroke-width: 0.1px;
  -webkit-text-stroke-color: black;
  text-shadow: 0 0 1px #000, 0 0 1px #000;
}
</style>
