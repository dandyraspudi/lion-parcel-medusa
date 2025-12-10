<template>
  <card
    class="px-2 py-1 relative"
    :class="{ 'bg-gray-lp-1000': disabled }"
    style="width: 120px; height: 158px;"
  >
    <div class="flex flex-col h-full">
      <div
        v-if="modelValue || defaultImage"
        class="flex-grow w-full overflow-hidden relative"
        @click="onPreview"
      >
        <!-- Image preview -->
        <div
          v-if="previewFileData.type && !previewFileData.isVideo"
          class="w-full h-full flex items-center justify-center relative"
        >
          <svg
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M9.69462 0H24L36 12V34.7926C36 37.6711 33.5088 40 30.4403 40H9.57031C6.49114 40 4 37.6711 4 34.7926V5.20733C3.99995 2.32878 6.61539 0 9.69462 0Z"
              :fill="previewFileData.color"
            />
            <path
              d="M24.0257 8.16V0L36 12H28.0171C24.4248 12 23.8593 9.44 24.0257 8.16Z"
              fill="white"
              fill-opacity="0.3"
            />
          </svg>

          <span
            class="font-bold text-base absolute bottom-3 transform left-1/2 -translate-x-1/2"
            :class="{ 'text-white': !previewFileData?.text }"
            :style="`color: ${previewFileData?.text}`"
          >
            {{ previewFileData.type }}
          </span>
        </div>
        <div v-else>
          <div
            v-if="previewFileData.isVideo"
            class="w-full h-full flex items-center justify-center relative"
          >
            <img
              :src="videoThumbnail"
              class="w-full object-cover flex-grow overflow-hidden rounded-md"
              style="height: 110px"
              alt="video-thumbnail"
            />
            <div
              class="absolute bottom-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs"
            >
              {{ videoDuration }}
            </div>
          </div>
          <img
            v-else
            :src="originalFile || defaultImage"
            class="w-full object-cover flex-grow overflow-hidden rounded-md"
            style="height: 110px"
            alt="result-image"
          />
        </div>
        <div
          class="absolute transform top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2"
        >
          <Icons
            @click="setDefault"
            name="white-trash"
            class="w-5 text-gray-lp-600 cursor-pointer"
          />
        </div>
      </div>
      <div
        v-else
        @click="disabled ? null : $refs.file.click()"
        @dragover="(e) => setDragAndDrop(e, true)"
        @dragleave="(e) => setDragAndDrop(e, false)"
        @drop="(e) => onSubmitDrag(e)"
        :class="
          `h-full flex-grow overflow-hidden flex justify-center ${
            disabled ? 'cursor-not-allowed' : 'cursor-pointer'
          } items-center text-12px border-2 border-dashed rounded-lg p-8 ${
            isDragFile
              ? 'border-gray-lp-600 bg-gray-lp-100'
              : erroreMessage
              ? 'border-red-lp-1000'
              : 'border-gray-lp-400'
          }`
        "
      >
        <Icons
          :class="!erroreMessage ? 'text-gray-lp-600' : 'text-red-lp-1000'"
          :name="icon"
        />
      </div>
      <input
        :id="String($attrs.id)"
        type="file"
        ref="file"
        @change="(e) => (isDragFile ? onSubmitDrag(e) : onSubmitClick(e))"
        :accept="accept"
        class="hidden"
        multiple
      />

      <div class="flex flex-col mt-1">
        <p v-show="erroreMessage" class="text-12px text-red-lp-1000">
          {{ erroreMessage }}
        </p>
        <div v-if="title" class="text-center text-sm">
          {{ title }}
        </div>

        <div
          v-if="modelValue || defaultImage"
          class="w-full flex justify-center"
        >
          <button
            type="button"
            class="text-red-lp-100 underline text-10px cursor-pointer"
            @click="() => previewFileData.action()"
          >
            {{ previewFileData.actionLabel }}
          </button>
        </div>
      </div>
    </div>
    <ImagePreview
      v-if="showImagePreview && modelValue"
      title="Lampiran"
      :images="[modelValue instanceof File ? URL.createObjectURL(modelValue) : modelValue]"
      :title-images="[modelValue?.name || 'Image' || 'Video']"
      :initial-index="selectedImage"
      @close="closeImagePreview"
    />
    <img
      v-if="showDeleteIcon"
      src="@/app/ui/assets/svg/x-circle.svg"
      class="absolute w-5 top-0 right-0 cursor-pointer"
      alt="x-circle"
      @click="onDeleteImage"
    />
  </card>
  <ImagePreview
    v-if="showImagePreview"
    title="Lampiran"
    :images="images"
    :title-images="imageNames"
    :initial-index="selectedImage"
    @close="closeImagePreview"
  />
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import ModalShowImage from "@/app/ui/components/modal-show-image/index.vue";
import downloadFile from "@/app/infrastructures/misc/common-library/DownloadFile";
import fileNameFromUrl from "@/app/infrastructures/misc/common-library/FileNameFromUrl";
import fileExtensionFromUrl from "@/app/infrastructures/misc/common-library/FileExtensionFromUrl";
  
// First, import ImagePreview component
import ImagePreview from "@/app/ui/views/pusat-resolusi-v2/components/image-preview.vue";
import { MainAppController } from "../../controllers/MainAppController";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import { ErrorForm } from "./entities";
import { VideoUtils } from './entities';

// In the Props class, add any necessary props
class Props {
  modelValue = prop<any>({
    required: true
  });
  title = prop<string>({
    default: "",
    type: String
  });
  maxSize = prop<number>({
    default: 256,
    type: Number
  });
  defaultImage = prop<string>({
    default: "",
    type: String
  });
  customStyle = prop<string>({
    default: "",
    type: String
  });
  accept = prop<string>({
    default: "image/png, image/jpg, image/jpeg, application/pdf",
    type: String
  });
  disabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  icon = prop<string>({
    default: "attachment-v2",
    type: String
  });
  showDeleteIcon = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  emits: ["upload", "preview", "delete"],
  components: {
    ModalShowImage,
    ImagePreview // Add ImagePreview to components
  }
})
// Add to data properties in the class
// In the class properties, update the type to allow null
export default class FilePicker extends Vue.with(Props) {
  isDragFile = false;
  isType = "";
  showImagePreview = false;
  selectedImage: number | null = 0;
  videoThumbnail = "";
  videoDuration = "";

  declare $refs: {
    file: HTMLFormElement;
  };

  get originalFile() {
    return this.modelValue ? URL.createObjectURL(this.modelValue) : "";
  }

  setDragAndDrop(e: any, value: boolean) {
    this.isDragFile = value;
    e.preventDefault();
  }

  onUpload(file: any) {
    this.errorForm = new ErrorForm();
    const extension = this.getExtension(file.name);

    if (!this.validateFileType(extension)) {
      this.setErrorUnsupportedType();
      return;
    }

    const isVideo =
      file.type === "video/mp4" || file.type === "video/webm" || file.type === "video/quicktime";

    const maxSize = isVideo ? 200 : 5;

    if (file.size > maxSize * 1024 * 1024) {
      this.setErrorMaxSize(maxSize);
      return;
    }


    this.$emit("update:modelValue", file);
    // Create blob URL for download
    this.isDragFile = false;
  }

  validateFileType(type: string) {
    // Map of file extensions to their MIME types
    const extensionToMime = {
      png: ["image/png"],
      jpg: ["image/jpg"],
      jpeg: ["image/jpeg"],
      pdf: ["application/pdf"],
      doc: ["application/doc", "application/ms-doc", "application/msword"],
      docx: [
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ],
      xls: [
        "application/excel",
        "application/vnd.ms-excel",
        "application/x-excel",
        "application/x-msexcel"
      ],
      xlsx: [
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      ],
      csv: ["text/csv"],
      mp4: ["video/mp4"],
      mov: ["video/quicktime"],
      webm: ["video/webm"]
    };

    // Get all accepted MIME types
    const acceptedMimes = this.accept
      .split(",")
      .map((mime: string) => mime.trim());

    // Get valid MIME types for the given extension
    const validMimes =
      extensionToMime[type as keyof typeof extensionToMime] || [];

    // Check if any of the valid MIME types for this extension are accepted
    return validMimes.some((mime: string) => acceptedMimes.includes(mime));
  }

  onSubmitClick(e: any) {
    if (!e.target.files?.length) {
      this.setDefault();
      return;
    }

    const file = e.target.files[0];
    this.onUpload(file);
  }

  onSubmitDrag(e: any) {
    if (!e.target.files?.length) {
      this.setDefault();
      return;
    }

    const file = e.dataTransfer && e.dataTransfer.files[0];
    this.onUpload(file);
  }

  setDefault(e?: any) {
    e?.preventDefault();
    e?.stopPropagation();
    this.$emit("update:modelValue", "");

    const refValue = this.$refs?.file;
    if (refValue) {
      refValue.value = "";
    }
    this.isDragFile = false;
  }

  onPreview() {
    this.$emit(
      "preview",
      this.originalFile || this.defaultImage
    );
  }

  getExtension(fileName: string): string {
    return (
      fileName
        ?.split(".")
        ?.pop()
        ?.toLowerCase() || ""
    );
  }
  get images(): string[] {
    if (Array.isArray(this.modelValue)) {
      return this.modelValue.map(file => this.getImageUrl(file));
    }
    return [this.getImageUrl(this.modelValue)];
  }

  getImageUrl(file: any): string {
    if (file instanceof File) {
      if (VideoUtils.isVideoFile(file.name)) {
        return this.videoThumbnail || URL.createObjectURL(file);
      }
      return URL.createObjectURL(file);
    }
    return file?.url || file;
  }

  get imageNames(): string[] {
    if (Array.isArray(this.modelValue)) {
      return this.modelValue.map(file => file.name || 'Image');
    }
    return [this.modelValue?.name || 'Image'];
  }

  downloadFile(fileOrUrl: string | File): void {
    if (fileOrUrl instanceof File) {
      const url = URL.createObjectURL(fileOrUrl);
      downloadFile(url, fileOrUrl.name, "");
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  }
  // Helper for default preview file data
  getDefaultPreviewFileData() {
    return {
      type: "",
      color: "",
      actionLabel: "Lihat file",
      action: () => this.onActionFile("image", 0)
    };
  }

  // Helper for video preview file data
  getVideoPreviewFileData(type: string) {
    VideoUtils.generateVideoThumbnail(this.modelValue).then(thumbnail => {
      this.videoThumbnail = thumbnail;
    });
    VideoUtils.getVideoDuration(this.modelValue).then(duration => {
      const minutes = Math.floor(duration / 60);
      const seconds = Math.floor(duration % 60);
      this.videoDuration = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    });

    return {
      type,
      color: "#4B5563",
      actionLabel: "Download file",
      action: () => this.downloadFile(this.modelValue),
      isVideo: true
    };
  }

  // Helper for document preview file data
  getDocumentPreviewFileData(type: string, extension: string, actionLabel: string) {
    const file = this.modelValue.url || this.modelValue;
    switch (extension) {
      case "pdf":
        return {
          type,
          color: "#AD0C00",
          actionLabel,
          action: () => this.downloadFile(file)
        };
      case "doc":
      case "docx":
        return {
          type,
          color: "#155EEF",
          actionLabel,
          action: () => this.downloadFile(file)
        };
      case "csv":
        return {
          type,
          color: "#EDEDED",
          text: "#626262",
          actionLabel,
          action: () => this.downloadFile(file)
        };
      case "xls":
        return {
          type,
          color: "#079455",
          actionLabel,
          action: () => this.downloadFile(file)
        };
      case "xlsx":
        return {
          type,
          color: "#016F3E",
          actionLabel,
          action: () => this.downloadFile(file)
        };
      default:
        return this.getDefaultPreviewFileData();
    }
  }

  // Refactored previewFileData getter
  get previewFileData() {
    if (!this.modelValue) return this.getDefaultPreviewFileData();

    const extension = this.getExtension(this.modelValue.name);
    const type = extension.toUpperCase();
    const actionLabel = "Download file";

    if (VideoUtils.isVideoFile(this.modelValue.name)) {
      return this.getVideoPreviewFileData(type);
    }

    return this.getDocumentPreviewFileData(type, extension, actionLabel);
  }

  onActionFile(type = "", index?: number) {
    if (!this.modelValue) return;

    if (!type) {
      try {
        MainAppController.showLoading();

        // Create and configure download link
        const link = document.createElement("a");
        link.href = this.originalFile || this.videoThumbnail;
        link.download = this.modelValue.name;
        link.style.display = "none";

        // Add to DOM, trigger download and cleanup
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(this.originalFile);
        return;

        // Handle image preview
      } catch (error) {
        MainAppController.showErrorMessage(
          parsingErrorResponse(error, "Gagal download file!")
        );
      } finally {
        MainAppController.closeLoading();
      }
    }

    this.$emit("preview", this.originalFile || this.defaultImage);
    this.showImagePreview = true;
    this.selectedImage = index ?? 0;
  }

  onReset() {
    this.isDragFile = false;
    this.setDefault();
    this.errorForm = new ErrorForm();
    this.$emit("reset");
  }

  mounted() {
    this.onReset();
  }

  closeImagePreview(): void {
    this.showImagePreview = false;
    this.selectedImage = 0;
  }

  get previewUrl(): string {
    if (this.modelValue instanceof File) {
      return URL.createObjectURL(this.modelValue);
    }
    return this.modelValue || this.defaultImage;
  }

  // error
  errorForm = new ErrorForm();
  setErrorMaxSize(max: number) {
    this.errorForm.maxSize = `Maks. ${max}MB`;
    this.isDragFile = false;
  }
  setErrorUnsupportedType() {
    this.errorForm.unsupportedType = "File tidak sesuai";
    this.setDefault();
  }

  get erroreMessage(): string {
    const { maxSize, unsupportedType } = this.errorForm;
    return unsupportedType || maxSize;
  }

  onDeleteImage() {
    this.$emit("delete");
  }
} // End of class
</script>
