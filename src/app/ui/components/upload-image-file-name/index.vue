<template>
  <div
    :class="
      `border border-gray-lp-400 rounded-md p-3 ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} flex flex-row align-middle font-normal ${
        isImageChange ? 'text-red-lp-100' : 'text-gray-lp-500'
      } text-center`
    "
    style="height:30%;"
    @click="$refs.banner.click()"
  >
    <img
      src="@/app/ui/assets/svg/attachment-black.svg"
      class="max-w-none w-6"
      alt="total-dex"
    />
    <div class="pl-2">{{ !isImageChange ? title : fileName }}</div>
  </div>
  <input
    type="file"
    ref="banner"
    @change="e => onUploadImage(e)"
    :accept="`.jpg,.png`"
    class="hidden"
    :disabled="disabled"
  />
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";

class Props {
  modelValue = prop<any>({
    required: true
  });
  title = prop<string>({
    default: "Klik Untuk Upload",
    type: String
  });
  isClear = prop<boolean>({
    default: true,
    type: Boolean
  })
  disabled = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
   emits: ["update:modelValue", "change"],
   watch: {
    "props.isClear"() {
      if (this.props.isClear) this.setDefault();
    }
  }
})
export default class UploadImageFileName extends Vue.with(Props) {
  isDataValidate = false;
  isDragFile = false;
  fileOriginal = "";
  isType = "";

  $refs!: {
    file: HTMLFormElement;
  };
  imagePreview: any = "";
  changeBannerImage: any = "";
  isImageChange = false;
  fileName = "";

  onUploadImage(file: any) {
    const files = file.target.files[0];
    if (files && files.size < 5000001) {
      this.$emit('update:modelValue', files);
      this.$emit('change', file);
      this.imagePreview = URL.createObjectURL(files);
      this.fileName = file.target.files[0].name;
      this.isImageChange = true;
    } else {
      this.isImageChange = false;
      this.$emit("update:modelValue", "");
    }
  }

  setDefault() {
    this.$emit("update:modelValue", "");
    this.$refs.file.value = "";
    this.fileName = "";
    this.imagePreview = "";
    this.isDataValidate = false;
    this.isImageChange = false;
    this.isDragFile = false;
  }

}
</script>
