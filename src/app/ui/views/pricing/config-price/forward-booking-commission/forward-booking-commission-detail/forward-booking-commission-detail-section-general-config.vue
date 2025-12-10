<template>
  <div class="space-y-6">
    <div class="px-4 space-y-6">
      <DataWrapper
        label="ID Configurable"
        class="w-6/12"
        :value="detailData.id"
      />
      <DataWrapper
        label="Nama Harga"
        class="w-6/12"
        :value="detailData.configurablePriceName"
      />
      <DataWrapper
        label="Deskripsi"
        class="w-8/12"
        :value="detailData.configurablePriceDescription"
      />
    </div>
    <div class="pr-6">
      <hr />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";
import { ForwardBookingCommissionController } from "@/app/ui/controllers/ForwardBookingCommissionController";

export default class ForwardBookingCommissionDetailSectionGeneralConfig extends Vue {
  get detailData() {
    return ForwardBookingCommissionController.forwardBookingCommissionDetail;
  }
}
</script>
