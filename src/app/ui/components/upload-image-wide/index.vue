<template>
  <div class="flex flex-col">
    <div
      v-if="modelValue"
      @dragover="e => setDragAndDrop(e, true)"
      @dragleave="e => setDragAndDrop(e, false)"
      @drop="e => onSubmitDrag(e)"
      :class="
        `
      ${isDragFile ? 'border-gray-lp-600 bg-gray-lp-100' : 'border-gray-lp-400'}
      items-center text-12px justify-between flex flex-row cursor-pointer border-2 border-dashed py-2 px-4 rounded my-2`
      "
    >
      <img
        :src="fileOriginal"
        @click="() => onOpenShowImage(true)"
        class="w-3/4 h-40 object-cover rounded mr-2 cursor-pointer"
        alt=""
      />
      <div>
        <button
          @click="$refs.file.click()"
          class="text-10px xxl:text-12px rounded bg-red-lp-300 text-white font-semibold whitespace-no-wrap px-4 py-2 mr-2 focus:outline-none"
        >
          {{ buttonCaption }}
        </button>
      </div>
      <Icons name="white-trash" color="#B82025" @click="removeFile" />
    </div>
    <div
      v-else
      @click="$refs.file.click()"
      @dragover="e => setDragAndDrop(e, true)"
      @dragleave="e => setDragAndDrop(e, false)"
      @drop="e => onSubmitDrag(e)"
      :class="
        `flex flex-col justify-center cursor-pointer items-center text-12px border-2 border-dashed rounded-lg my-2 py-10 ${
          isDragFile
            ? 'border-gray-lp-600 bg-gray-lp-100'
            : isDataValidate || isDataValidate
            ? 'border-red-lp-1000'
            : 'border-gray-lp-400'
        }`
      "
    >
      <img
        src="@/app/ui/assets/svg/cloud-upload.svg"
        class="w-12 mb-2"
        alt="upload"
      />
      <div class="flex flex-row items-center">
        <span class="text-red-lp-100 font-semibold">{{ title }}</span>
      </div>
      <div class="text-gray-lp-500">{{ caption }}</div>
    </div>
    <input
      type="file"
      ref="file"
      @change="e => (isDragFile ? onSubmitDrag(e) : onSubmitClick(e))"
      accept="image/*"
      class="hidden"
    />
    <p v-show="isDataValidate" class="text-12px text-red-lp-1000">
      Pastikan kembali format file sesuai dan ukuran file tidak lebih dari
      {{ maxSize }}MB
    </p>
    <p v-show="isWarning" class="text-12px text-gray-lp-600">
      {{ warningCaption }}
    </p>
  </div>

  <!-- Zoom out banner image -->
  <ModalShowImage
    v-show="isShow"
    :onClose="() => onOpenShowImage(false)"
    :image="fileOriginal"
  />
</template>

<script lang="ts">
import { ellipsisString } from "@/app/infrastructures/misc/Utils";
import { Options, Vue, prop } from "vue-class-component";
import ModalShowImage from "@/app/ui/components/modal-show-image/index.vue";

class Props {
  modelValue = prop<any>({
    required: true
  });
  title = prop<string>({
    default: "Klik Untuk Upload",
    type: String
  });
  buttonCaption = prop<string>({
    default: "Ubah File",
    type: String
  });
  caption = prop<string>({
    default: "",
    type: String
  });
  isClear = prop<boolean>({
    default: false,
    type: Boolean
  });
  maxSize = prop<number>({
    default: 256, // size in MB
    type: Number
  });
  isWarning = prop<boolean>({
    default: false,
    type: Boolean
  });
  warningCaption = prop<string>({
    default: "",
    type: String
  });
}

@Options({
  components: {
    ModalShowImage
  }
})
export default class UploadFile extends Vue.with(Props) {
  isDataValidate = false;
  isDragFile = false;
  fileOriginal = "";
  isType = "";

  $refs!: {
    file: HTMLFormElement;
  };

  setDragAndDrop(e: any, value: boolean) {
    this.isDragFile = value;
    e.preventDefault();
  }

  onUploadImage(file: any) {
    const type = file.name.split(".").pop();
    this.isType = type;
    if (type === "jpg" || type === "png" || type === "jpeg") {
      if (file.size > this.maxSize * 1024 * 1024) this.setError();
      else {
        this.fileOriginal = URL.createObjectURL(file);
        this.$emit("update:modelValue", file);
        this.isDataValidate = false;
        this.isDragFile = false;
        this.$refs.file.value = null;
      }
    } else this.setDefault();
  }

  onSubmitClick(e: any) {
    if (e.target.files.length > 0) {
      const file = e.target.files[0];
      this.onUploadImage(file);
    } else this.setDefault();
  }

  // Drag File
  onSubmitDrag(e: any) {
    if (e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer && e.dataTransfer.files[0];
      this.onUploadImage(file);
    } else this.setDefault();
  }

  setDefault() {
    this.$emit("update:modelValue", "");
    this.$refs.file.value = "";
    this.isDataValidate = true;
    this.isDragFile = false;
  }

  setError() {
    this.isDataValidate = true;
    this.isDragFile = false;
  }

  // Watch isClear changed
  updated() {
    if (this.isClear) this.setDefault();
  }

  // Ellipsis String
  ellipsisString(value: string) {
    return ellipsisString(value, 50);
  }

  // Show image
  isShow = false;
  onOpenShowImage(value: boolean) {
    this.isShow = value;
  }

  removeFile() {
    this.$emit("update:modelValue", "");
    this.$refs.file.value = null;
    this.isDragFile = false;
  }
}
</script>
