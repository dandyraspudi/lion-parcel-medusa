<template>
  <div id="section-upload-photo">
    <Accordion
      @update="onClick"
      ref="accordion-adjustment"
      :modelValue="showViewAdjustment"
      bgColor="bg-red-lp-50"
      borderHeader="border-b"
      mainBorderEdge=""
      borderBody="border-none"
      :defaultOpened="defaultOpened"
      :label="title"
      :chevrons="['chevron-up-red', 'chevron-down-red']"
      :class="
        `text-12px xxl:text-14px ${marginBottom ? 'mb-5' : ''} ${
          isShaking ? 'animate-shaking alerts-border' : 'border-none'
        } rounded-md`
      "
      customLabel
      customWidthHeader="w-19/20"
    >
      <template #custom-label>
        <p
          class="font-semibold text-red-lp-100 label-accordion flex flex-row pt-2"
        >
          {{ title }}
        </p>
        <div class="border my-4" />
        <p class="text-12px font-normal font-montserrat pb-2">
          Anda wajib upload bukti foto barang untuk ubah berat & dimensi.
        </p>
      </template>
      <div class="bg-red-lp-50 p-4">
        <div class="flex flex-row mt-4 w-full gap-x-2">
          <!-- Section Guide Photo -->
          <div class="flex flex-row w-3/5 gap-x-4">
            <card class="px-3" v-for="key in photoGuides" :key="key">
              <div
                class="relative flex flex-col my-3 items-center justify-center"
              >
                <img
                  :src="require(`@/app/ui/assets/svg/${key.source}.svg`)"
                  class="h-28 w-28 object-cover rounded"
                  alt="result-image"
                />
              </div>
              <p
                class="text-10px xxl:text-11px font-montserrat font-normal text-center my-2"
                v-sanitize-html="key.desc"
              ></p>
            </card>
            <div
              class="text-12px w-1/2 border-r pr-4"
              style="border-color: #eabcbe"
            >
              <p class="font-semibold font-montserrat text-gray-lp-300">
                Panduan foto :
              </p>
              <ul class="list-disc pl-5">
                <li class="font-normal xxl:text-13px mt-2">
                  Foto memiliki resolusi bagus.
                </li>
                <li class="font-normal xxl:text-13px w-">
                  Timbangan/pengukuran volume terbaca dengan jelas.
                </li>
                <li class="font-normal xxl:text-13px">
                  Foto barang dengan label STT/label shipment/lainnya terbaca
                  dengan jelas.
                </li>
                <li class="font-normal xxl:text-13px">
                  Keseluruhan paket terlihat.
                </li>
              </ul>
            </div>
          </div>
          <!-- Section Guide Photo -->

          <!-- Section Add Photo -->
          <div class="w-1/2 pl-4 flex flex-row items-center overflow-y-auto">
            <div class="flex flex-row gap-4 mb-3">
              <div v-for="(photo, index) in proofPhotos" :key="index">
                <UploadImageTiny
                  accept="image/png, image/jpg, image/jpeg"
                  :widthContentCard="proofPhotos.length > 2 ? 'w-24' : ''"
                  titleSize="10"
                  @upload="onUpload"
                  @remove="onRemove"
                  :title="photo.desc"
                  v-model:modelValue="attachmentImage[index]"
                  :maxSize="5"
                  :watermark="watermark"
                  :multipleIndex="index"
                  :disabled="getRulePieceDisabled"
                />
              </div>
            </div>
            <img
              v-if="proofPhotos.length < maxPhoto"
              @click="onAddImage"
              src="@/app/ui/assets/svg/plus-circle-red.svg"
              alt="plus-circle-red"
              class="w-5 h-5 ml-4 cursor-pointer"
            />
          </div>
          <!-- Section Add Photo -->
        </div>
      </div>
    </Accordion>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import Accordion from "../accordion/index.vue";
import { flags } from "../../../../feature-flags";
import { SttAdjustmentRule } from "@/domain/entities/ShipmentBooking";
import { ConfigValidationForm } from "@/domain/entities/CreateBookingV3";

class Props {
  modelValue = prop<any>({
    required: true,
  });
  showViewAdjustment = prop<any>({
    default: false,
    type: Boolean,
  });
  defaultOpened = prop<any>({
    default: true,
    type: Boolean,
  });
  title = prop<string>({
    default: "",
    type: String,
  });
  watermark = prop<string>({
    default: "",
    type: String,
  });
  photoGuides = prop<any>({
    default: [
      { source: "guide-photo-one", desc: "Foto timbangan" },
      { source: "guide-photo-two", desc: "Foto barang dengan <br/> identitas" },
    ],
  });
  configPiece = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  marginBottom = prop<boolean>({
    default: true,
    type: Boolean
  })
}
@Options({
  emits: ["onUploadImage", "onDeleteImage", "update:showViewAdjustment"],
  components: {
    Accordion,
  },
})
export default class SectionUploadPhotoForWeightAdjusment extends Vue.with(
  Props
) {
  isShaking = false;
  proofPhotos = [...this.photoGuides];
  attachmentImage: any = [];

  get getRulePieceDisabled() {
    return this.configPiece.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get maxPhoto() {
    return flags.flag_max_photo_for_weight_adjustment.getValue();
  }
  onAddImage() {
    this.proofPhotos.push({ source: "", desc: "Foto tambahan" });
    this.$emit("update:modelValue", this.attachmentImage);
  }

  onUpload(file: any) {
    this.$emit("update:modelValue", this.attachmentImage);
    if (file.file) this.$emit("onUploadImage", file);
  }

  onRemove(index: number) {
    this.deleteFiles(index);
    this.$emit("onDeleteImage", index);
  }

  deleteFiles(index: number) {
    this.attachmentImage[index] = "";
    this.$emit("update:modelValue", this.attachmentImage);
  }

  onClickAccordion() {
    const refs: any = this.$refs;
    if (refs && !this.showViewAdjustment) {
      refs["accordion-adjustment"].toggleAccordion();
      const doc: any = document;
      const element = doc.getElementById("section-upload-photo");
      element.scrollIntoView();
      this.isShaking = true;
      setTimeout(() => {
        this.isShaking = false;
      }, 2000);
    }
  }

  onClick(value: any) {
    this.$emit("update:showViewAdjustment", value);
  }
}
</script>
<style scoped>
.animate-shaking {
  animation: shake 1s;
  animation-iteration-count: 2;
}

.alerts-border {
  border: 1px #b82025 solid;
  animation: blink 2s;
  animation-iteration-count: 2;
}

@keyframes blink {
  50% {
    border-color: #fff;
  }
}

@keyframes shake {
  0% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(5px);
  }
  50% {
    transform: translateX(-5px);
  }
  75% {
    transform: translateX(5px);
  }
  100% {
    transform: translateX(0);
  }
}
</style>
