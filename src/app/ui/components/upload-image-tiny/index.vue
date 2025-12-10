<template>
  <div class="flex mt-2 h-full w-auto">
    <card class="px-2" style="max-height: max-content;">
      <div
        v-if="modelValue || defaultImage"
        :class="`relative ${widthContentCard} flex my-3`"
        @click="onPreview"
        tabindex="0"
        role="button"
        @keydown.enter="onPreview"
        @keydown.space.prevent="onPreview"
      >
        <img
          v-if="isTypePdf || typeFileDefaultIsPdf"
          :src="require(`@/app/ui/assets/images/default-pdf.jpeg`)"
          class="h-24 w-24 object-cover rounded"
          alt="result-image"
        />
        <img
          v-else
          :src="fileOriginal || defaultImage"
          :class="`h-24 ${widthImage} object-cover rounded`"
          alt="result-image"
        />
        <div class="absolute centered-element cursor-pointer">
          <Icons
            v-if="!disabled"
            @click="setDefault"
            name="white-trash"
            class="w-5 text-white"
          />
        </div>
      </div>

      <div
        v-else
        tabindex="0"
        role="button"
        @click="disabled ? null : $refs.file.click()"
        @keydown.enter="disabled ? null : $refs.file.click()"
        @keydown.space.prevent="disabled ? null : $refs.file.click()"
        @dragover="e => setDragAndDrop(e, true)"
        @dragleave="e => setDragAndDrop(e, false)"
        @drop="e => onSubmitDrag(e)"
        :class="
          `flex justify-center ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} items-center text-12px border-2 border-dashed rounded-lg my-2 p-8 ${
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
      <input
        :id="String($attrs.id)"
        type="file"
        ref="file"
        @change="e => (isDragFile ? onSubmitDrag(e) : onSubmitClick(e))"
        :accept="accept"
        class="hidden"
        multiple
      />
      <p
        v-show="isDataValidate && showErrorMessage"
        class="text-12px text-red-lp-1000"
      >
        Maks. {{ maxSize }}MB
      </p>

      <div
        :class="`text-center pb-1 text-${titleSize}px`"
        v-sanitize-html="
          `${title}<br />${
            optional
              ? `
            <div
              class='text-center text-sm text-gray-lp-500'
              :class='text-${titleSize}px'
            >
              (${$t('optional')})
            </div>`
              : ''
          }`
        "
      />
    </card>
  </div>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import ModalShowImage from "@/app/ui/components/modal-show-image/index.vue";
import { UploadMultiple } from "@/domain/entities/MainApp";
import watermark from "watermarkjs";
import { MainAppController } from "../../controllers/MainAppController";
import {
  resizeImageToDataUrl,
  calculateTextWidth
} from "@/app/infrastructures/misc/common-library/Watermark";
import { ProofPickup } from "@/domain/entities/ShipmentBooking";

class Props {
  modelValue = prop<any>({
    required: true
  });
  title = prop<string>({
    default: "Klik",
    type: String
  });
  maxSize = prop<number>({
    default: 256,
    type: Number
  });
  multipleIndex = prop<number>({
    default: 0,
    type: Number
  });
  defaultImage = prop<string>({
    default: "",
    type: String
  });
  watermark = prop<string>({
    default: "",
    type: String
  })
  titleSize = prop<string>({
    default: '14',
    type: String
  })
  widthContentCard = prop<string>({
    default: "",
    type: String
  })
  accept = prop<string>({
    default: "image/png, image/jpg, image/jpeg, application/pdf",
    type: String
  })
  widthImage = prop<string>({
    default: "w-24",
    type: String
  })
  disabled= prop<boolean>({
    default: false,
    type: Boolean
  });
  isShipmentBooking = prop<boolean>({
    default: false,
    type: Boolean
  });
  optional = prop<boolean>({
    default: false,
    type: Boolean
  });
  shipmentData = prop<ProofPickup>({
    type: Object,
    required: true,
    default: new ProofPickup()
  });
  latLon = prop<string>({
    default: "",
    type: String
  });
  showErrorMessage = prop<boolean>({
    default: true,
    type: Boolean
  });
  customWatermark = prop<string[]>({
    default: [],
    type: Array
  });
}

@Options({
  emits: ["upload", "remove", "preview", "error"],
  components: {
    ModalShowImage
  },
})
export default class UploadImageTiny extends Vue.with(Props) {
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

  get isTypePdf() {
    return this.isType === "pdf";
  }

  onUploadImage(file: any) {
    const type = file.name.split(".").pop().toLowerCase();
    this.isType = type;
    if (this.validateFileType(type)) {
      if (file.size > this.maxSize * 1024 * 1024) this.setError(file);
      else {
        this.fileOriginal = type === "pdf" ? "" : URL.createObjectURL(file);
        this.$emit("update:modelValue", file);
        this.isDataValidate = false;
        this.isDragFile = false;

        // watermark for shipment booking
        if (this.isShipmentBooking || this.customWatermark.length) {
          this.onShipmentWatermark(file);
          return;
        }

        if (this.watermark) {
          MainAppController.showLoading();
          const img = new Image();
          img.src = this.fileOriginal;

          // Wait for the image to load to get its dimensions
          img.onload = () => {
            const dynamicFontSize = `${img.width * 0.1}px`; // Set font size to 15% of the image width

            watermark([this.fileOriginal])
              .image(
                watermark.text.center(
                  this.watermark,
                  `${dynamicFontSize} Montserrat extrabold`,
                  "#a7a8aa"
                )
              )
              .then((img: any) => {
                fetch(img.src)
                  .then(res => res.blob())
                  .then(async blob => {
                    const fileWatermark = new File([blob], file.name, blob);
                    const compressedFileWatermarkBlob = await this.imageCompression(
                      fileWatermark
                    );
                    const compressedFileWatermark = new File(
                      [compressedFileWatermarkBlob],
                      file.name,
                      compressedFileWatermarkBlob
                    );
                    this.fileOriginal = URL.createObjectURL(
                      compressedFileWatermark
                    );
                    MainAppController.closeLoading();
                    this.uploadIntoStorage(compressedFileWatermark);
                  });
              });
          };
        } else {
          this.uploadIntoStorage(file);
        }
      }
    } else this.setDefault();
  }
  imageCompression(image: any): any {
            return new Promise((resolve, reject) => {
                const reader = new FileReader()
                reader.readAsDataURL(image)
                reader.onload = (event: any) => {
                const img = new Image()
                img.src = event.target.result
                img.onload = (e: any) => {
                    const elem = document.createElement('canvas');
                    const scaleFactor = 0.65;
                    elem.height = scaleFactor * e.target.height
                    elem.width = e.target.width * scaleFactor
                    const ctx = elem.getContext('2d')
                    ctx?.drawImage(e.target, 0, 0, e.target.width * scaleFactor, e.target.height * scaleFactor)
                    ctx?.canvas.toBlob(
                        (blob) => {
                            resolve(blob)
                        },
                        'image/webp',
                        1
                    )
                }
                }
            })
        }

  validateFileType(type: string) {
    return type === "jpg" || type === "png" || type === "jpeg" || type === "pdf";
  }

  onSubmitClick(e: any) {
    if (e.target.files.length > 0) {
      const file = e.target.files[0];
      this.onUploadImage(file);
    } else this.setDefault();
  }

  onSubmitDrag(e: any) {
    if (e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer && e.dataTransfer.files[0];
      this.onUploadImage(file);
    } else this.setDefault();
  }

  setDefault(e?: any) {
    e?.preventDefault();
    e?.stopPropagation();
    this.$emit("update:modelValue", "");
    this.uploadIntoStorage("");
    this.deleteFromStorage();
    const refValue = this.$refs.file;
    if (refValue) {
      refValue.value = "";
    }
    this.isDragFile = false;
  }

  setError(file: any) {
    this.isDataValidate = true;
    this.isDragFile = false;
    this.$emit("error", file);
  }

  uploadIntoStorage(file: any) {
    if (file.size > this.maxSize * 1024 * 1024) return;

    this.$emit("upload", new UploadMultiple({
      index: this.multipleIndex,
      file: file
    }))
  }

  deleteFromStorage() {
    this.$emit("remove", this.multipleIndex)
  }

  get typeFileDefaultIsPdf() {
    if (typeof this.defaultImage !== "string") return false;

    const formatSplited = this.defaultImage.split(".")
    return formatSplited[formatSplited.length - 1]?.toLowerCase() === "pdf";
  }

  onPreview() {
    this.$emit("preview", this.fileOriginal || this.defaultImage);
  }

  onShipmentWatermark(file: any) {
    MainAppController.showLoading();

    const img = new Image();
    img.src = this.fileOriginal;

    const logoImg = new Image();
    logoImg.src = require("@/app/ui/assets/svg/logo-lion-parcel.svg");

    // Wait for both images to load
    Promise.all([
      new Promise((resolve) => {
        img.onload = resolve;
      }),
      new Promise((resolve) => {
        logoImg.onload = resolve;
      })
    ]).then(async () => {
      const smaller = img.width < img.height ? img.width : img.height;

      // Create watermark chain
      const centerFontSize = `${img.width * 0.12}px`;

      let watermarkChain = watermark([this.fileOriginal]).image(
        watermark.text.center(
          this.shipmentData?.shipmentId,
          `${centerFontSize} Montserrat extrabold`,
          "#fff",
          0.4
        )
      );

      // Add logo right after the text
      const newWidth = smaller * 0.3;

      const resizedLogoUrl = await resizeImageToDataUrl(logoImg, newWidth);

      // Calculate center position of watermark
      const centerLogoX = img.width / 2 - newWidth / 2;
      const centerLogoY = img.height * 0.6;

      watermarkChain = watermarkChain.load([resizedLogoUrl]).image(
        watermark.image.atPos(
          () => centerLogoX,
          () => centerLogoY,
          1
        )
      );

      const bottomFontSize = `${smaller * 0.035}px`;
      const customText = this.customWatermark.length ? this.customWatermark : [
        this.$moment(new Date()).format("dddd, DD MMMM YYYY"),
        this.$moment(new Date()).format("HH:mm"),
        ...(this.latLon ? [this.latLon] : []),
        "Uploaded via web Genesis"
      ];
      const font = `${bottomFontSize} Montserrat bold`;

      // Calculate the text width
      const gap = smaller * 0.05;

      customText.forEach((text, index) => {
        const textWidth = calculateTextWidth(text, font);

        // Calculate the center X position of the text
        const centerTextX = img.width / 2 - textWidth / 2;

        watermarkChain = watermarkChain.load([this.fileOriginal]).image(
          watermark.text.atPos(
            () => centerTextX,
            () => img.height - gap * (customText.length - index),
            text,
            font,
            "#ffffff",
            1
          )
        );
      });

      // Process final image
      watermarkChain.then((img: any) => {
        fetch(img.src)
          .then(res => res.blob())
          .then(async blob => {
            const fileWatermark = new File([blob], file.name, blob);
            const compressedFileWatermarkBlob = await this.imageCompression(
              fileWatermark
            );
            const compressedFileWatermark = new File(
              [compressedFileWatermarkBlob],
              file.name,
              compressedFileWatermarkBlob
            );
            this.fileOriginal = URL.createObjectURL(compressedFileWatermark);

            const reader = new FileReader();
            reader.readAsDataURL(compressedFileWatermark);
            reader.onload = () => {
              const base64File = reader.result as string; // This will be base64
              this.uploadIntoStorage(this.isShipmentBooking ? base64File : compressedFileWatermark);
              MainAppController.closeLoading();
            };
          });
      });
    });
  }
}
</script>
<style scoped>
.centered-element {
  left: 35%;
  top: 40%;
}
</style>
