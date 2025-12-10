<template>
  <div class="flex flex-row mt-2 gap-x-4">
    <div class="w-11/20">
      <template v-if="!!data.daDeliveryProofPhoto && data.daDeliveryProofPhoto.length">
        <img
          :src="data.daDeliveryProofPhoto[0]"
          class="rounded-md cursor-pointer"
          style="height: 460px; width: 400px"
          alt="proof-photo"
          @click="() => actionModalPreview(true)"
        />
      </template>
    </div>
    <div class="w-14/20 h-full">
      <Card class="px-4 py-3 rounded-xl mb-2">
        <div class="flex flex-row gap-x-4 items-center justify-between">
          <div class="flex flex-row gap-x-4 items-center">
            <p class="font-normal text-16px text-gray-lp-600">Foto Bukti</p>
            <div class="flex flex-row items-center">
              <img
                v-if="!data.daPhotoProofAssessment"
                src="@/app/ui/assets/svg/success-status.svg"
                class="max-w-none w-4"
                alt="success"
              />
              <img
                v-else
                src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                class="max-w-none w-4"
                alt="success"
              />
              <span
                :class="
                  `text-14px pl-2 ${
                    !data.daPhotoProofAssessment
                      ? 'text-green-lp-400'
                      : 'text-red-lp-1200'
                  }`
                "
                >{{
                  !data.daPhotoProofAssessment ? "Sesuai" : "Tidak Sesuai"
                }}</span
              >
            </div>
          </div>
          <div class="text-gray-lp-600 italic text-12px">
            {{ data.daPhotoProofAssessBy }}
          </div>
        </div>
      </Card>
      <Card class="px-4 py-3 rounded-xl mb-2">
        <div class="flex flex-row gap-x-4 items-center justify-between">
          <div class="flex flex-row gap-x-4 items-center">
            <p class="font-normal text-16px text-gray-lp-600">Alasan DEX</p>
            <div class="flex flex-row items-center">
              <img
                v-if="!data.daReasonDexAssessment"
                src="@/app/ui/assets/svg/success-status.svg"
                class="max-w-none w-4"
                alt="success"
              />
              <img
                v-else
                src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                class="max-w-none w-4"
                alt="success"
              />
              <span
                :class="
                  `text-14px pl-1 ${
                    !data.daReasonDexAssessment
                      ? 'text-green-lp-400'
                      : 'text-red-lp-1200'
                  }`
                "
                >{{
                  !data.daReasonDexAssessment ? "Sesuai" : "Tidak Sesuai"
                }}</span
              >
            </div>
          </div>
          <div class="text-gray-lp-600 italic text-12px">
            {{ data.daReasonDexAssessBy }}
          </div>
        </div>
        <div class="w-full font-normal text-16px text-black-lp-100">
          {{ data.daDeliveryReasonTitle }} -
          {{ data.daDeliveryReasonCode }}
        </div>
      </Card>
      <Card class="px-4 py-3 rounded-xl mb-2">
        <div class="flex flex-row gap-x-4 items-center justify-between">
          <div class="flex flex-row gap-x-4 items-center">
            <p class="font-normal text-16px text-gray-lp-600">Lokasi DEX</p>
            <div class="flex flex-row items-center">
              <img
                v-if="!data.daLocationDexAssessment"
                src="@/app/ui/assets/svg/success-status.svg"
                class="max-w-none w-4"
                alt="success"
              />
              <img
                v-else
                src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                class="max-w-none w-4"
                alt="success"
              />
              <span
                :class="
                  `text-14px pl-1 ${
                    !data.daLocationDexAssessment
                      ? 'text-green-lp-400'
                      : 'text-red-lp-1200'
                  }`
                "
                >{{
                  !data.daLocationDexAssessment ? "Sesuai" : "Tidak Sesuai"
                }}</span
              >
            </div>
          </div>
          <div class="text-gray-lp-600 italic text-12px">
            {{ data.daLocationDexAssessBy }}
          </div>
        </div>
        <span
          v-if="data.daDeliveryAddressDex"
          class="underline text-16px text-blue-600 cursor-pointer mb-2"
          @click="
            () =>
              data.daDeliveryAddressDex
                ? openLink(data.daDeliveryGeolocationDex)
                : {}
          "
        >
          {{ data.daDeliveryAddressDex }}
        </span>
        <span v-else class="text-16px text-black-lp-100 mb-2">
          -
        </span>
        <p class="font-normal text-16px text-gray-lp-600 mb-2">
          Alamat Penerima
        </p>
        <div class="w-full mb-2">
          <p class="font-normal text-16px text-black-lp-100">
            {{ data.daSttRecipientAddress }}
            {{ data.daDestinationDistrictName }}
          </p>
        </div>
      </Card>
      <Card class="px-4 py-3 rounded-xl mb-2">
        <div class="flex flex-row gap-x-4 items-center justify-between">
          <div class="flex flex-row gap-x-4 items-center">
            <p class="font-normal text-16px text-gray-lp-600">Asal DEX</p>
            <div class="flex flex-row items-center">
              <img
                v-if="!data.daSourceDexAssessment"
                src="@/app/ui/assets/svg/success-status.svg"
                class="max-w-none w-4"
                alt="success"
              />
              <img
                v-else
                src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                class="max-w-none w-4"
                alt="success"
              />
              <span
                :class="
                  `text-14px pl-1 ${
                    !data.daSourceDexAssessment
                      ? 'text-green-lp-400'
                      : 'text-red-lp-1200'
                  }`
                "
                >{{
                  !data.daSourceDexAssessment ? "Sesuai" : "Tidak Sesuai"
                }}</span
              >
            </div>
          </div>
          <div class="text-gray-lp-600 italic text-12px">
            {{ data.daSourceDexAssessBy }}
          </div>
        </div>
        <div class="w-full">
          <p class="font-normal text-16px text-black-lp-100">
            {{ data.daSourceDex }}
          </p>
        </div>
      </Card>
    </div>
  </div>

  <PreviewImage
    :onClose="() => actionModalPreview(false)"
    v-if="showPreviewImage"
    :data="data.daDeliveryProofPhoto"
  />
</template>
<script lang="ts">
import { DexAssessmentData } from "@/domain/entities/DexAssessment";
import { Vue, prop, Options } from "vue-class-component";
import PreviewImage from "@/app/ui/views/shipment/tracking-stt-cargo/tracking-stt-tab/component/preview-image-pod.vue";

class Props {
  data = prop<any>({
    default: new DexAssessmentData()
  });
}
@Options({
  components: { PreviewImage }
})
export default class DexInformationSection extends Vue.with(Props) {
  showPreviewImage = false;
  actionModalPreview(boolean: boolean) {
    this.showPreviewImage = boolean;
  }

  openLink(location: string) {
    window.open(`https://www.google.com/maps/search/?api=1&query=${location}`);
  }
}
</script>
