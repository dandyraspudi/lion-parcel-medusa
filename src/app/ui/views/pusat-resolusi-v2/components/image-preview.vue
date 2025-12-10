<template>
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-black-lp-50"
  >
    <div class="relative bg-white rounded-lg w-700px">
      <!-- Header -->
      <div
        class="flex items-center justify-between p-4 border-b border-gray-lp-1300"
      >
        <h3 class=" text-base text-gray-lp-300 font-semibold">{{ title }}</h3>
        <div class="flex items-center gap-4">
          <button
            class="flex flex-row space-x-1 items-center cursor-pointer"
            @click="handleDownload"
          >
            <img
              src="@/app/ui/assets/svg/ics_o_download.svg"
              class="w-5 h-5"
              alt="download"
            />
            <span
              class="text-red-lp-100 font-semibold text-14px border-b border-red-lp-100"
              >Download</span
            >
          </button>
          <button
            id="button_close_image_preview"
            class="text-gray-500 hover:text-gray-700"
            @click="$emit('close')"
          >
            <img
              src="@/app/ui/assets/svg/x-gray.svg"
              class="w-5 h-5"
              alt="close"
            />
          </button>
        </div>
      </div>

      <!-- Image Container -->
      <div class="relative">
        <div class="flex items-center justify-center p-4">
          <template v-if="isVideo(images[currentIndex])">
            <video
              v-if="isAllowedVideo(images[currentIndex])"
              :src="images[currentIndex]"
              class="h-80 object-cover rounded-xl w-full"
              controls
            ></video>
          </template>
          <template v-else>
            <img
              :src="images[currentIndex]"
              class="h-80 object-cover rounded-xl w-full"
              alt="preview"
            />
          </template>
        </div>

        <!-- Navigation Buttons -->
        <button
          id="button_prev_image_preview"
          class="absolute left-0 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md"
          @click="previousImage"
          :disabled="currentIndex === 0"
          v-show="images.length > 1"
        >
          <img
            src="@/app/ui/assets/svg/chevron-prev.svg"
            class="w-6 h-6"
            alt="previous"
          />
        </button>

        <button
          id="button_next_image_preview"
          class="absolute right-0 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md"
          @click="nextImage"
          :disabled="currentIndex === images.length - 1"
          v-show="images.length > 1"
        >
          <img
            src="@/app/ui/assets/svg/chevron-next.svg"
            class="w-6 h-6"
            alt="next"
          />
        </button>
      </div>

      <!-- Image Indicators -->
      <div class="flex justify-center gap-1 pb-3" v-if="images.length > 1">
        <button
          v-for="(_, index) in images"
          :key="index"
          class="w-2 h-2 rounded-full"
          :class="index === currentIndex ? 'bg-red-lp-100' : 'bg-gray-lp-1400'"
          @click="currentIndex = index"
        ></button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";

interface ImagePreviewProps {
  title: string;
  images: string[];
  titleImages: string[];
  initialIndex: number;
}

@Options({
  props: {
    title: {
      type: String,
      required: true
    },
    images: {
      type: Array as () => string[],
      required: true
    },
    titleImages: {
      type: Array as () => string[],
      required: true
    },
    initialIndex: {
      type: Number,
      default: 0
    }
  },
  emits: ["close"]
})
export default class ImagePreview extends Vue {
  declare $props: ImagePreviewProps;

  private currentIndex = 0;
  private isDownloading = false;

  created() {
    this.currentIndex = this.$props.initialIndex;
  }

  previousImage() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  nextImage() {
    if (this.currentIndex < this.$props.images.length - 1) {
      this.currentIndex++;
    }
  }

  async handleDownload() {
    try {
      this.isDownloading = true;

      const currentUrl = this.$props.images[this.currentIndex];
      if (this.isVideo(currentUrl)) {
        // If it's a video, open in new tab
        window.open(currentUrl, "_blank");
        return;
      }

      const response = await fetch(currentUrl);
      if (!response.ok) throw new Error("Gagal mengunduh gambar");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;

      const fileName =
        this.$props.titleImages[this.currentIndex] ||
        `image-${this.currentIndex + 1}`;
      link.download = fileName;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading image:", error);
    } finally {
      this.isDownloading = false;
    }
  }

  isVideo(url: string): boolean {
    const videoExtensions = ["mp4", "webm"];
    const ext = url
      .split(".")
      .pop()
      ?.toLowerCase();
    return !!ext && videoExtensions.includes(ext);
  }

  isAllowedVideo(url: string): boolean {
    // Add allowed video extensions here
    const allowedExtensions = ["mp4", "webm"];
    const ext = url
      .split(".")
      .pop()
      ?.toLowerCase();
    return !!ext && allowedExtensions.includes(ext);
  }
}
</script>
