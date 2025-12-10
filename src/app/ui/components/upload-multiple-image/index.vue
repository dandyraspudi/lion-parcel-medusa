<template>
  <div class="flex flex-col">
    <div class="flex">
      <div v-for="(img, index) in imageTemps" :key="index">
        <div class="relative flex mr-2">
          <img
            :src="img"
            class="h-24 w-24 object-cover rounded my-2"
            alt="result-image"
          />
          <div class="absolute centered-element cursor-pointer">
            <Icons
              @click="removeImg(index)"
              name="white-trash"
              class="w-5 text-white"
            />
          </div>
        </div>
      </div>
      <div
        v-if="imageTemps.length < maxUpload"
        @click="$refs.file.click()"
        @dragover="e => setDragAndDrop(e, true)"
        @dragleave="e => setDragAndDrop(e, false)"
        @drop="e => onSubmitDrag(e)"
        :class="
          `flex justify-center cursor-pointer items-center text-12px border-2 border-dashed rounded-lg my-2 p-8 ${
            isDragFile
              ? 'border-gray-lp-600 bg-gray-lp-100'
              : isDataValidate
              ? 'border-red-lp-1000'
              : 'border-gray-lp-400'
          }`
        "
      >
        <Icons
          :class="!isDataValidate ? 'text-gray-lp-600' : 'text-red-lp-1000'"
          name="grey-plus"
        />
      </div>
    </div>
    <input
      type="file"
      ref="file"
      @change="e => (isDragFile ? onSubmitDrag(e) : onSubmitClick(e))"
      :accept="`image/png, image/jpeg`"
      class="hidden"
      multiple
    />
    <p v-if="isDataValidate" class="text-red-lp-1000">
      {{ captionError }}
    </p>
    <p v-else class="text-gray-lp-500">
      Maks. size: 2 MB, Maks. foto: 5 Foto, Format: .png, .jpg, .jpeg.
    </p>
  </div>
</template>

<script lang="ts">
import { prop, Vue } from "vue-class-component";
class Props {
  modelValue = prop<any[]>({
    required: true
  });
  captionError = prop<string>({
    default: "",
    type: String
  });
  maxSize = prop<number>({
    default: 16,
    type: Number
  });
  maxUpload = prop<number>({
    default: 5,
    type: Number
  });
}
export default class UploadFile extends Vue.with(Props) {
  isDataValidate = false;
  isDragFile = false;
  imageTemps: Array<any> = [];
  fileStores: Array<any> = [];

  $refs!: {
    file: HTMLFormElement;
  };

  setDragAndDrop(e: any, value: boolean) {
    this.isDragFile = value;
    e.preventDefault();
  }

  onUploadImage(file: any) {
    const type = file.name.split(".").pop();

    if (type === "jpg" || type === "png" || type === "jpeg") {
      if (file.size > this.maxSize * 1024 * 1024) this.setError();
      else {
        this.imageTemps.push(URL.createObjectURL(file));
        this.fileStores.push(file);
        this.$emit("update:modelValue", this.fileStores);
        this.isDataValidate = false;
        this.isDragFile = false;
      }
    } else this.setDefault();
  }

  removeImg(index: number) {
    this.imageTemps.splice(index, 1);
    this.fileStores.splice(index, 1);
  }

  onSubmitClick(e: any) {
    if (!e.target.files.length) this.setDefault();

    for (const targetFile of e.target.files) {
      if (this.imageTemps.length < 5) {
        this.onUploadImage(targetFile);
      }
    }
  }

  onSubmitDrag(e: any) {
    if (!e.dataTransfer.files.length) this.setDefault();

    for (const dataTransferFile of e.dataTransfer.files) {
      if (this.imageTemps.length < 5) {
        const file = e.dataTransfer && dataTransferFile;
        this.onUploadImage(file);
      }
    }
  }

  setDefault() {
    this.$emit("update:modelValue", []);
    this.$refs.file.value = "";
    this.isDataValidate = true;
    this.isDragFile = false;
  }

  setError() {
    this.isDataValidate = true;
    this.isDragFile = false;
  }

  resetTempsImage() {
    this.imageTemps = [];
    this.fileStores = [];
    this.isDataValidate = false;
  }
}
</script>
<style scoped>
.centered-element {
  left: 35%;
  top: 40%;
}
</style>
