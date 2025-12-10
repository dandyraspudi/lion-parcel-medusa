<template>
  <div class="flex flex-col">
    <div
      v-if="files.length < maxFile"
      @click="$refs.file.click()"
      @dragover="e => setDragAndDrop(e, true)"
      @dragleave="e => setDragAndDrop(e, false)"
      @drop="e => onSubmitDrag(e)"
      :class="
        `${customClass} flex flex-col justify-center cursor-pointer items-center text-12px border-2 border-dashed rounded-lg my-2 ${
          isDragFile
            ? 'border-gray-lp-600 bg-gray-lp-100'
            : isDataValidate
            ? 'border-red-lp-1000'
            : 'border-gray-lp-400'
        }`
      "
    >
      <Icons name="cloud-upload" class="w-12 mb-2 text-gray-lp-1300" />
      <div class="flex flex-row items-center">
        <span class="text-red-lp-100 font-semibold">
          {{ loadingUpload ? "Loading..." : "Klik Untuk Upload" }}
        </span>
        <span
          v-show="!loadingUpload && isDraggable"
          class="text-gray-lp-500 ml-1"
          >atau drag and drop</span
        >
      </div>
      <div v-if="caption" class="text-gray-lp-300 text-center px-20">{{ caption }}</div>
      <div v-else class="text-gray-lp-500">
        {{ fileCaption }} maks. size:
        <span>{{ maxSize }} MB, maks. file : {{ maxFile }}</span>
      </div>
    </div>
    <p v-show="isDataValidate" class="text-12px text-red-lp-1000">
      {{ captionError }}
      <span v-show="maxSize">
        dan ukuran file tidak lebih dari
        <span>{{ maxSize }} MB</span>
      </span>
    </p>
    <div v-for="(key, index) in modelValue" :key="index">
      <div
        :class="
          `
      ${isDragFile ? 'border-gray-lp-600 bg-gray-lp-100' : 'border-gray-lp-400'}
      items-center text-12px justify-between flex flex-row border-2 border-dashed py-2 px-4 rounded my-2`
        "
      >
        <div class="flex flex-row">
          <Icons name="attachment" class="w-3 mr-3 text-gray-lp-600" />
          <div class="text-gray-lp-300">
            {{ ellipsisString(key.name.toString()) }}
          </div>
        </div>
        <div class="text-red-lp-100 font-semibold whitespace-no-wrap">
          <span v-if="loadingUpload">Loading...</span>
          <span v-else @click="removeFile(index)" class="w-4 cursor-pointer">
            Hapus
          </span>
        </div>
      </div>
    </div>

    <input
      type="file"
      ref="file"
      @change="e => (isDragFile ? onSubmitDrag(e) : onSubmitClick(e))"
      :accept="`${type}`"
      class="hidden"
      multiple
    />
  </div>
</template>

<script lang="ts">
import { ellipsisString } from "@/app/infrastructures/misc/Utils";
import { Options, Vue, prop } from "vue-class-component";

class Props {
  modelValue = prop<any>({
    required: true
  });
  type = prop<string>({
    default:
      ".doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document, .pdf, .xlsx, .csv, .xls,", // csv, xlsx
    type: String
  });
  isDraggable = prop<boolean>({
    default: true,
    type: Boolean
  });
  maxSize = prop<number>({
    default: 2, // size in MB
    type: Number
  });
  customClass = prop<string>({
    default: "py-16",
    type: String
  });
  caption = prop<string>({
    default: "",
    type: String
  });
  fileCaption = prop<string>({
    default: "File",
    type: String
  });
  captionError = prop<string>({
    default: "Pastikan kembali format file sesuai",
    type: String
  });
  maxFile = prop<number>({
    default: 1,
    type: Number
  });
}

@Options({
  emits: ["update:modelValue"]
})
export default class MultipleUploadFile extends Vue.with(Props) {
  isDataValidate = false;
  loadingUpload = false;
  isDragFile = false;
  isFileImage = false;
  files: any = [];

  $refs!: {
    file: HTMLFormElement;
  };

  setDragAndDrop(e: any, value: boolean) {
    this.isDragFile = value;
    e.preventDefault();
  }

  setError() {
    this.isDataValidate = true;
    this.isDragFile = false;
  }

  setValue(file: any) {
    this.files.push(file);
    this.isDataValidate = false;
    this.$emit("update:modelValue", this.files);
    this.isDragFile = false;
  }

  onUploadFile(file: any) {
    const format = file && file.name.split(".").pop();
    if (this.type.includes(format) && file.size < 1024 * 1024 * this.maxSize) {
      this.setValue(file);
      return;
    }
    this.setError();
  }

  tempIndexToRemove = -1;
  removeFile(index: number) {
    this.tempIndexToRemove = index;
    if (this.tempIndexToRemove > -1) {
      this.files.splice(this.tempIndexToRemove, 1);
      this.tempIndexToRemove = -1;
    }
  }

  onSubmitClick(e: any) {
    try {
      if (e.target.files.length) {
        const obj = Object.keys(e.target.files);
        obj.forEach((item: any) => {
          const fileExist = this.modelValue.find((el: any) => el['name'] === e.target.files[item]['name']);
          if (!fileExist) {
            if (this.files.length < this.maxFile) {
              this.onUploadFile(e.target.files[item]);
            }
          } else {
            this.isDataValidate = false;
          }
        });
        return;
      }
    } catch (err) {
      this.$emit("update:modelValue", []);
      this.setError();
    }
  }

  // Drag File
  onSubmitDrag(e: any) {
    e.preventDefault();
    try {
      if (e.dataTransfer.files.length) {
        const obj = Object.keys(e.dataTransfer.files);
        obj.forEach((item: any) => {
          const fileExist = this.modelValue.find((el: any) => el['name'] === e.dataTransfer.files[item]['name']);
          if (!fileExist) {
            if (this.files.length < this.maxFile) {
              this.onUploadFile(e.dataTransfer.files[item]);
            }
          } else {
            this.isDataValidate = false;
          }
        });
        return;
      }
    } catch (err) {
      this.$emit("update:modelValue", []);
      this.setError();
    } finally {
      this.isDragFile = false;
    }
  }

  setDefault() {
    this.$emit("update:modelValue", []);
    this.files = [];
    this.$refs.file.value = "";
    this.isDataValidate = false;
    this.loadingUpload = false;
    this.isDragFile = false;
  }

  // Ellipsis String
  ellipsisString(value: string) {
    return ellipsisString(value, 50);
  }

  resetTempsFile() {
    this.files = [];
    this.$emit("update:modelValue", []);
    this.isDataValidate = false;
  }
}
</script>
