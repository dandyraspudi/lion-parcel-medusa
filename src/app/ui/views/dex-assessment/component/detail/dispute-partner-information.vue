<template>
  <Card class="p-4">
    <Title label="Informasi Sanggahan Konsol" />
    <div
      v-if="
        !!data.daProofPhotoDisputePartner?.length &&
        !!data.daRemarksPartner
      "
      class="flex flex-row gap-x-4 mt-4"
    >
      <div class="w-6/20">
        <Card class="w-full" style="min-height: 350px">
          <p class="text-14px font-semibold w-full px-4 py-3">Foto DEX</p>
          <img
            :src="data.daProofPhotoDisputePartner[0]"
            class="w-full rounded-b-md cursor-pointer"
            alt="dex-photo"
            style="height: 310px"
            @click="() => actionModalPreview(true)"
          />
        </Card>
      </div>
      <div class="w-14/20">
        <Card style="min-height: 350px">
          <div
            class="w-full px-4 py-3 rounded-t-md"
            style="background: #f5f5f5"
          >
            <p class="text-14px font-semibold">Catatan Dari Konsol</p>
          </div>
          <div class="h-full px-4 py-3">
            <p class="text-14px font-normal text-gray-lp-300 text-justify">
              {{ data.daRemarksPartner }}
            </p>
          </div>
        </Card>
      </div>
    </div>
    <div v-else class="text-14px font-normal text-gray-lp-300">-</div>
  </Card>
  <PreviewImage
    :onClose="() => actionModalPreview(false)"
    v-if="showPreviewImage"
    :data="data.daProofPhotoDisputePartner"
  />
</template>
<script lang="ts">
import { DexAssessmentData } from "@/domain/entities/DexAssessment";
import { Options, prop, Vue } from "vue-class-component";
import PreviewImage from "@/app/ui/views/shipment/tracking-stt-cargo/tracking-stt-tab/component/preview-image-pod.vue";

class Props {
  data = prop<any>({
    default: new DexAssessmentData()
  });
}
@Options({
  components: { PreviewImage }
})
export default class DisputePartnerInformationSection extends Vue.with(Props) {
  showPreviewImage = false;
  actionModalPreview(boolean: boolean) {
    this.showPreviewImage = boolean;
  }
}
</script>
