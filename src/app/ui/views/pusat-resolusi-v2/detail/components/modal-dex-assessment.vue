<template>
  <div
    ref="modal"
    tabindex="0"
    @keyup.esc="closeDialog"
    v-if="openDialog"
    @click.self="closeDialog"
    class="justify-center items-center flex bg-overlay fixed inset-0 z-40 background-modal"
  >
    <div class="relative bg-white max-w-full m-auto flex-col flex rounded-2xl w-700px">
      <div class="border-b border-gray-lp-400">
        <div class="px-4 py-3 inline-flex justify-between w-full">
          <div class="font-semibold text-16px text-gray-lp-300">
            Detail Validasi DEX
          </div>
          <img
            :src="require(`@/app/ui/assets/svg/x-gray-24.svg`)"
            class="w-5 cursor-pointer"
            @click="closeDialog"
            alt="close"
          />
        </div>
      </div>

      <div
        style="max-height: 400px;"
        class="px-3 py-3 dialog gap-y-4 flex flex-col overflow-y-auto scroll-height-modal"
      >
        <div 
          v-for="(dex, index) in dexData"
          :key="index.toString()"
        >
          <div class="border border-gray-lp-1400 rounded-2xl flex flex-col">
            <div class="flex flex-row justify-between items-center px-3 pt-3 pb-2 border-b border-gray-lp-1400">
              <div class="flex flex-row items-center gap-1">
                <img
                  src="@/app/ui/assets/svg/ill_calendar.svg"
                  alt="calendar"
                />
                <div class="flex flex-col gap-0.5">
                  <span class="font-semibold text-gray-lp-2700 text-sm">{{ formatDateFormatting(dex.daDeliveryDexDate) }}</span>
                  <span class="font-semibold text-gray-lp-600 text-xs">{{ dex.daAssignedPartnerName }}</span>
                </div>
              </div>
              <div 
                v-if="dex.daStatus"
                :class="`py-1 px-1.5 rounded-2xl font-bold text-xs border ${mapStatus(dex.daStatus).style}`"
              >
                {{ mapStatus(dex.daStatus).label }}
              </div>
            </div>
            <div class="w-full flex flex-row items-center px-3 pt-2 pb-3 gap-4">
              <div 
                class="w-full flex flex-col gap-0.5 px-3 pt-2 pb-3 rounded-2xl"
                style="background: linear-gradient(90.47deg, rgba(216, 238, 251, 0.3) 0.4%, rgba(173, 225, 255, 0.3) 80.08%);"
              >
                <span class="font-bold text-black text-base">Alasan</span>
                <span class="font-normal text-black-lp-100 text-sm">{{ dex.daDeliveryReasonTitle }}</span>
              </div>
              <div 
                v-if="dex.daDeliveryProofPhotoDex" 
                class="inline-flex flex-row gap-x-2 overflow-auto w-full scroll-photo"
                style="max-width: 150px;"
              >
                <div
                  v-for="(photo, photoIndex) in proofPhoto(index)"
                  :key="photoIndex.toString()" 
                  class="flex h-full w-auto"
                >
                  <card class="relative p-1 rounded-lg border border-gray-lp-1500 bg-white" style="max-height: max-content;">
                    <div
                      :class="`relative flex`"
                      @click="onPreview(index, photoIndex)"
                    >
                      <img
                        :src="photo"
                        :class="`object-cover rounded-lg`"
                        style="width: 58px; height: 58px; min-width: 58px; min-height: 58px;"
                        alt="result-image"
                      />
                    </div>
                  </card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <ImagePreview
    v-if="previewPhoto"
    @close="() => (previewPhoto = false)"
    :data="proofPhoto(dexIndex)"
    :initialIndex="previewPhotoIndex"
  />
</template>
<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import { formatDate } from '@/app/infrastructures/misc/Utils';
import ImagePreview from "./image-preview.vue";
import { DexAssessment } from "@/domain/entities/PusatResolusiV2";

class Props {
  modelValue = prop<boolean>({
    type: Boolean,
    default: false
  });
  dexData = prop<DexAssessment[]>({
    type: Array,
    required: true
  })
}

@Options({
  emits: ["update:modelValue"],
  components: {
    ImagePreview
  }
})
export default class ModalDexAssessment extends Vue.with(Props) {
  previewPhoto = false;
  previewPhotoIndex = 0;
  dexIndex = 0;

  set openDialog(value: boolean) {
    this.$emit("update:modelValue", value);
  }

  get openDialog() {
    return this.modelValue;
  }

  closeDialog() {
    this.$emit("update:modelValue", false);
  }

  formatDateFormatting(date: string) {
    return formatDate(date, "DD MMMM YYYY, HH:mm");
  }

  mapStatus(daStatus: string) {
    const label: any = {
      "valid": "Sesuai",
      "invalid": "Tidak sesuai"
    }

    const style: any = {
      "valid": "bg-green-lp-500 border-green-lp-200 text-green-lp-400",
      "invalid": "bg-red-lp-1300 border-red-lp-600 text-red-lp-2400"
    }

    return {
      label: label[daStatus] ?? "-",
      style: style[daStatus] ?? ""
    }
  }

  proofPhoto(index: number) {
    return this.dexData[index].daDeliveryProofPhotoDex.split(',')
  }

  onPreview(index: number, photoIndex: number) {
    this.dexIndex = index;
    this.previewPhotoIndex = photoIndex;
    this.previewPhoto = !this.previewPhoto;
  }
}
</script>
<style scoped>
.background-modal {
  margin-top: 0 !important;
  margin-bottom: 0 !important;
}
.scroll-height-modal {
  margin-right: 5px;
  margin-left: 5px;
}
.scroll-height-modal::-webkit-scrollbar {
  background: transparent;
  width: 8px;
}
.scroll-height-modal::-webkit-scrollbar-track {
  background: transparent;
}
.scroll-height-modal::-webkit-scrollbar-thumb {
  width: 8px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.scroll-height-modal::-webkit-scrollbar-corner {
  background-color: transparent;
}
.scroll-photo::-webkit-scrollbar {
  height: 0px;
}
</style>