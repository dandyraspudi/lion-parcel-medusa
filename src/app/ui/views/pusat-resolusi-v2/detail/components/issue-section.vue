<template>
  <section class="rounded-lg border border-gray-lp-1400 p-4">
    <div class="space-y-2">
      <div class="text-sm text-gray-lp-300 font-semibold">Kendala</div>
      <div class="text-sm text-gray-lp-300 font-medium">{{ issueName }}</div>
      <div class="relative">
        <div
          class="text-sm text-gray-lp-300"
          :style="{
            display: '-webkit-box',
            overflow: !isExpanded ? 'hidden' : 'visible',
            textOverflow: 'ellipsis',
            '-webkit-line-clamp': !isExpanded ? '3' : 'unset',
            '-webkit-box-orient': 'vertical',
            maxHeight: !isExpanded ? '4em' : 'none'
          }"
          :class="{
            'whitespace-pre-wrap': isExpanded
          }"
        >
          {{ description }}
        </div>

        <div v-if="shouldShowToggle" class="mt-2">
          <button
            @click="toggleExpand"
            class="text-red-lp-100 text-sm font-medium hover:underline"
          >
            {{ isExpanded ? "Lebih sedikit" : "Selengkapnya" }}
          </button>
        </div>
      </div>

      <!-- Attachment Section -->
      <div v-if="attachment && attachment.length > 0" class="mt-4 space-y-2">
        <div
          class="flex flex-row flex-wrap gap-1 max-w-[calc((40px+0.25rem)*6)]"
        >
          <div
            v-for="(item, index) in attachment"
            :key="index"
            class="relative"
          >
            <!-- Image Preview -->
            <div class="relative border border-gray-lp-1400 rounded-lg p-1">
              <!-- Image & Video Thumbnail Preview -->
              <div v-if="isImageFile(item.ext.replace('.', ''))">
                <template
                  v-if="
                    ['mp4', 'webm'].includes(
                      item.ext.replace('.', '').toLowerCase()
                    )
                  "
                >
                  <div class="relative h-10 w-10">
                    <video
                      :src="item.url"
                      class="h-10 w-10 object-cover rounded-lg cursor-pointer relative"
                      preload="metadata"
                      @click="openImagePreview(index)"
                    ></video>
                    <!-- Play Icon Overlay -->
                    <img
                      src="@/app/ui/assets/svg/icon-play-video.svg"
                      alt="Play"
                      class="absolute  left-1/4 top-1/4 mt-1 ml-2px -translate-x-1/2 -translate-y-1/2 h-4 w-4 cursor-pointer pointer-events-none"

                    />
                  </div>
                </template>
                <img
                  v-else
                  :src="item.url"
                  :alt="item.name"
                  class="h-10 w-10 object-cover rounded-lg cursor-pointer"
                  @click="openImagePreview(index)"
                />
              </div>
              <!-- MOV File Icon -->
              <div
                v-else-if="item.ext.replace('.', '').toLowerCase() === 'mov'"
              >
                <img
                  :src="require(`@/app/ui/assets/svg/play-mov.svg`)"
                  alt="MOV"
                  class="h-10 w-10 object-cover rounded-lg cursor-pointer"
                  @click="() => openInNewTab(item.url)"
                />
              </div>
              <img
                v-else
                :src="
                  'data:image/svg+xml;utf8,' +
                    encodeURIComponent(
                      `<svg viewBox='0 0 40 40' fill='none' xmlns='http://www.w3.org/2000/svg'><path fill-rule='evenodd' clip-rule='evenodd' d='M9.69462 0H24L36 12V34.7926C36 37.6711 33.5088 40 30.4403 40H9.57031C6.49114 40 4 37.6711 4 34.7926V5.20733C3.99995 2.32878 6.61539 0 9.69462 0Z' fill='${getFileColor(
                        item.ext.replace('.', '')
                      )}'/><path d='M24.0257 8.16V0L36 12H28.0171C24.4248 12 23.8593 9.44 24.0257 8.16Z' fill='white' fill-opacity='0.3'/></svg>`
                    )
                "
                :alt="item.name"
                class="h-10 w-10 object-cover rounded-lg cursor-pointer"
                @click="() => downloadFile(item.url)"
              />

              <div v-if="!isImageFile(item.ext.replace('.', '')) && item.ext.replace('.', '').toLowerCase() !== 'mov'" class="">
                <span
                  class=" text-10px font-bold absolute bottom-3 transform left-1/2 -translate-x-1/2 cursor-pointer"
                  :style="{
                    color: item.ext.replace('.', '') === 'csv' ? '#626262' : '#ffffff'
                  }"
                  @click="() => downloadFile(item.url)"
                >
                  {{ item.ext.replace('.', '').toUpperCase() }}
                </span>
              </div>
            </div>

            <!-- File Preview -->
          </div>
        </div>
      </div>
    </div>

    <!-- Image Preview Modal -->
    <ImagePreview
      v-if="showImagePreview"
      title="Lampiran"
      :images="
        attachment
          .filter((item) => isImageFile(item.ext.replace('.', '')))
          .map((item) => item.url)
      "
      :title-images="
        attachment
          .filter((item) => isImageFile(item.ext.replace('.', '')))
          .map((item) => item.fileName)
      "
      :initial-index="selectedImage"
      @close="closeImagePreview"
    />
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import ImagePreview from "@/app/ui/views/pusat-resolusi-v2/components/image-preview.vue";
import downloadFile from "@/app/infrastructures/misc/common-library/DownloadFile";
import fileNameFromUrl from "@/app/infrastructures/misc/common-library/FileNameFromUrl";
import fileExtensionFromUrl from "@/app/infrastructures/misc/common-library/FileExtensionFromUrl";
import { AttachmentData } from '@/domain/entities/PusatResolusiV2';

export default defineComponent({
  components: {
    ImagePreview
  },
  props: {
    issueName: {
      type: String as () => string,
      required: true
    },
    description: {
      type: String as () => string,
      required: true
    },
    attachment: {
      type: Array as () => AttachmentData[],
      default: () => []
    }
  },
  data() {
    return {
      isExpanded: false,
      showImagePreview: false,
      selectedImage: null as number | null,
    }
  },

  computed: {
    shouldShowToggle(): boolean {
      if (!this.description) return false;
      return this.description.length > 100;
    }
  },

  methods: {
    toggleExpand(): void {
      this.isExpanded = !this.isExpanded;
    },
    
    openImagePreview(index: number): void {
      this.selectedImage = index;
      this.showImagePreview = true;
    },

    closeImagePreview(): void {
      this.showImagePreview = false;
      this.selectedImage = null;
    },

    isImageFile(ext?: string): boolean {
      return ["png", "jpg", "jpeg", "gif", "webp", "mp4", "webm"].includes(
        ext?.toLowerCase() ?? ""
      );
    },

    isPdfFile(ext?: string): boolean {
      return ext?.toLowerCase() === "pdf";
    },

    getFileColor(ext?: string): string {
      if (!ext) return "#EDEDED";

      const lowerExt = ext.toLowerCase();
      switch (lowerExt) {
        case "doc":
        case "docx":
          return "#155EEF";
        case "pdf":
          return "#AD0C00";
        case "xlsx":
          return "#016F3E";
        case "xls":
          return "#079455";
        case "csv":
          return "#EDEDED";
        default:
          return "#EDEDED";
      }
    },

    getFileExtension(filename: string): string {
      return filename.split('.').pop() || '';
    },

    downloadFile(url: string): void {
      downloadFile(url, fileNameFromUrl(url), fileExtensionFromUrl(url));
    },
    openInNewTab(url: string): void {
      const newWindow = window.open(url, '_blank');
      if (newWindow) newWindow.opener = null;
    }
  }
});
</script>
<style>
.line-clamp {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
}
</style>
