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
        <div
          class="text-sm font-normal text-red-lp-100 label-accordion flex flex-row pt-2"
        >
          Wajib upload bukti foto jika perbedaan antara
          <div class="font-semibold">
            &nbsp;berat kargo dan berat timbang ulang mencapai 1 kg atau lebih
          </div>
        </div>
      </template>
      <div class="bg-red-lp-50 p-4">
        <div class="flex flex-row mt-4 w-full gap-x-2">
          <!-- Section Guide Photo -->
          <div class="flex flex-row gap-x-4" style="width: 380px;">
            <card class="px-2" v-for="key in photoGuides" :key="key">
              <div
                class="relative flex flex-col my-2 items-center justify-center"
                style="width: 120px;"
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
              class="text-12px border-r pr-4"
              style="border-color: #eabcbe"
            >
              <p class="font-semibold font-montserrat text-gray-lp-300">
                Ketentuan foto:
              </p>
              <ul class="list-disc pl-5">
                <li class="font-normal xxl:text-13px mt-2">
                  Foto harus memiliki resolusi bagus.
                </li>
                <li class="font-normal xxl:text-13px w-">
                  Berat aktual pada timbangan harus terbaca jelas.
                </li>
                <li class="font-normal xxl:text-13px">
                  Semua paket yang ditimbang harus terlihat jelas. 
                </li>
                <li class="font-normal xxl:text-13px">
                  Minimal 1 foto
                </li>
              </ul>
            </div>
          </div>
          <!-- Section Guide Photo -->

          <!-- Section Add Photo -->
          <div class="pl-4 flex flex-row items-center overflow-y-auto">
            <div class="flex flex-row gap-4 mb-3">
              <div v-for="(photo, index) in proofPhotos" :key="index">
                <UploadImageTiny
                  accept="image/png, image/jpg, image/jpeg"
                  :widthContentCard="proofPhotos.length > 2 ? 'w-24' : ''"
                  titleSize="10"
                  @upload="onUpload"
                  @remove="onRemove"
                  :title="photo?.desc"
                  v-model:modelValue="attachmentImage[index]"
                  :defaultImage="generateDefaultImage(index)"
                  :maxSize="5"
                  :watermark="watermark"
                  :multipleIndex="index"
                  :disabled="getRulePieceDisabled"
                  :customWatermark="customWatermark"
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
import { SttAdjustmentRule } from "@/domain/entities/ShipmentBooking";
import { ConfigValidationForm } from "@/domain/entities/CreateBookingV3";
import { flags } from "@/feature-flags";
import Accordion from "@/app/ui/components/accordion/index.vue";
import { CargoController } from "@/app/ui/controllers/CargoController";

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
      { source: "guide-photo-one", desc: "Foto timbangan <br /> dengan barang" }
    ]
  });
  configPiece = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  marginBottom = prop<boolean>({
    default: true,
    type: Boolean
  });
  showDefault = prop<boolean>({
    default: false,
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
  proofPhotos: { source: string; desc: string }[] = [];
  attachmentImage: string[] = [];

  mounted() {
    const defaultPhotos = [
      {
        source: "guide-photo-one",
        desc: "Foto timbangan <br /> dengan barang"
      },
      { source: "guide-photo-two", desc: "Foto ukuran <br /> dengan barang" }
    ];
    const hasDefault = this.modelValue.length && this.showDefault;

    // tampilkan foto dari modelValue jika hasDefault,
    this.proofPhotos = hasDefault
      ? this.modelValue.map((item: string, index: number) => ({
          source: item,
          desc: defaultPhotos[index]?.desc || "Foto tambahan"
        }))
      : [...defaultPhotos];


    this.attachmentImage = hasDefault ? [...this.modelValue] : [""];

    if (this.modelValue.length === 1 && hasDefault) {
      this.proofPhotos.push(defaultPhotos[1]);
      this.attachmentImage.push("");
    }
  }

  get getRulePieceDisabled() {
    return this.configPiece.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get maxPhoto() {
    return flags.flag_max_photo_for_weight_adjustment.getValue();
  }
  onAddImage() {
    this.proofPhotos.push({ source: "", desc: "Foto tambahan" });
    this.attachmentImage.push("");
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
    this.proofPhotos[index] = {
      source: "",
      desc: this.photoGuides?.[index]?.desc || "Foto tambahan"
    };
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

  generateDefaultImage(index: number) {
    const previewImage = this.attachmentImage[index];

    if (!previewImage) return "";
    if (typeof previewImage === "string") return previewImage;
    return URL.createObjectURL(previewImage);
  }

  get dataProfile() {
    return CargoController.dataProfile;
  }

  get customWatermark() {
    return [
      this.$moment(new Date()).format("dddd, DD MMMM YYYY"),
      this.$moment(new Date()).format("HH:mm"),
      `${this.dataProfile.account_location?.city_code} - ${this.dataProfile.account_location?.city_name}`,
      `Uploaded by ${this.dataProfile.username}`
    ];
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
