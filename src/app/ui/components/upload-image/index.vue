<template>
  <div class="flex flex-col">
    <div
      v-if="fileOriginal && !isDataValidate"
      @dragover="e => setDragAndDrop(e, true)"
      @dragleave="e => setDragAndDrop(e, false)"
      @drop="e => onSubmitDrag(e)"
      :class="
        `my-2 flex flex-row justify-between items-center ${
          pdfName ? 'border-2 border-dashed rounded px-4 py-2' : ''
        }`
      "
    >
      <img
        v-if="!pdfName"
        :src="fileOriginal"
        @click="() => onOpenShowImage(true)"
        class="
          h-40 w-3/4 object-cover rounded mr-2 cursor-pointer
        "
        alt=""
      />
      <div v-else class="w-4/5 text-gray-lp-300">
        {{ ellipsisString(pdfName) }}
      </div>
      <div>
        <button
          @click="$refs.file.click()"
          class="text-12px xxl:text-14px rounded border border-gray-lp-400 text-black-lp-300 font-semibold whitespace-no-wrap px-4 py-2 mr-2 hover:text-white hover:bg-gray-lp-500 focus:outline-none"
        >
          Ubah File
        </button>
      </div>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="w-5 cursor-pointer text-gray-lp-600 hover:text-gray-lp-800"
        fill="none"
        viewBox="0 0 20 20"
        @click="setDefault"
      >
        <path
          fill="currentColor"
          fill-rule="evenodd"
          d="M7.155 2.155c.312-.313.736-.488 1.178-.488h3.334c.442 0 .866.175 1.178.488.313.312.488.736.488 1.178V5h3.334c.46 0 .833.373.833.833 0 .46-.373.834-.833.834h-.058l-.667 9.344c-.045.63-.327 1.22-.79 1.652-.462.43-1.071.67-1.704.67H6.552c-.633 0-1.241-.24-1.704-.67-.463-.431-.745-1.021-.79-1.652l-.667-9.344h-.058c-.46 0-.833-.373-.833-.834 0-.46.373-.833.833-.833h3.334V3.333c0-.442.175-.866.488-1.178zM8.333 5h3.334V3.333H8.333V5zM5.062 6.667l.658 9.225c.015.21.11.407.264.551.154.144.357.224.568.224h6.896c.211 0 .414-.08.568-.224.155-.144.249-.34.264-.55l.658-9.226H5.062zm3.271 1.666c.46 0 .834.373.834.834v5c0 .46-.373.833-.834.833-.46 0-.833-.373-.833-.833v-5c0-.46.373-.834.833-.834zm3.334 0c.46 0 .833.373.833.834v5c0 .46-.373.833-.833.833-.46 0-.834-.373-.834-.833v-5c0-.46.373-.834.834-.834z"
          clip-rule="evenodd"
        />
      </svg>
    </div>
    <div v-else class="flex">
      <div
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
        <svg
          class="w-8"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            :fill="!isDataValidate ? '#D4D5D8' : '#e71c1c'"
            fill-rule="evenodd"
            d="M12 5c.552 0 1 .448 1 1v5h5c.552 0 1 .448 1 1s-.448 1-1 1h-5v5c0 .552-.448 1-1 1s-1-.448-1-1v-5H6c-.552 0-1-.448-1-1s.448-1 1-1h5V6c0-.552.448-1 1-1z"
            clip-rule="evenodd"
          />
        </svg>
      </div>
    </div>
    <input
      type="file"
      ref="file"
      @change="e => (isDragFile ? onSubmitDrag(e) : onSubmitClick(e))"
      :accept="
        `image/png, image/jpeg, ${
          typeCustom === 'pdf' ? 'application/pdf' : ''
        }`
      "
      class="hidden"
    />
    <p
      :class="
        `py-2 text-12px ${
          isDataValidate ? 'text-red-lp-1000' : 'text-gray-lp-500'
        }`
      "
    >
      {{ caption }}
    </p>
    <p v-show="isDataValidate" class="text-12px text-red-lp-1000">
      Pastikan kembali format file sesuai dan ukuran file tidak lebih dari
      {{ maxSize }} MB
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
import { Options, Vue } from "vue-class-component";
import ModalShowImage from "@/app/ui/components/modal-show-image/index.vue";

@Options({
  components: {
    ModalShowImage
  },
  props: {
    modelValue: {
      required: true
    },
    caption: {
      default: "",
      type: String
    },
    isClear: {
      default: false,
      type: Boolean
    },
    maxSize: {
      default: 256, // size in MB
      type: Number
    },
    typeCustom: {
      default: "",
      type: String
    }
  }
})
export default class UploadFile extends Vue {
  props: any = this.$props;
  isDataValidate = false;
  isDragFile = false;
  fileOriginal = "";
  pdfName = "";

  $refs!: {
    file: HTMLFormElement;
  };

  setDragAndDrop(e: any, value: boolean) {
    this.isDragFile = value;
    e.preventDefault();
  }

  onUploadImage(file: any) {
    const type = file.name.split(".").pop();
    this.pdfName = "";

    if (type === "jpg" || type === "png") {
      if (file.size > this.props.maxSize * 1024 * 1024) this.setError();
      else {
        this.fileOriginal = URL.createObjectURL(file);
        this.$emit("update:modelValue", file);
        this.isDataValidate = false;
        this.isDragFile = false;
      }
    } else if (type === "pdf") {
      this.pdfName = file.name;
      this.$emit("update:modelValue", file);
      this.isDataValidate = false;
      this.isDragFile = false;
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
    if (this.props.isClear) this.setDefault();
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
}
</script>
