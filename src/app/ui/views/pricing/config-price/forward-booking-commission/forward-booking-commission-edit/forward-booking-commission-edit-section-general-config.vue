<template>
  <div class="space-y-6">
    <div class="px-4 space-y-6">
      <DataWrapper label="Nama Harga" class="w-10/12">
        <LpInput v-model="detailData.configurablePriceName" :disabled="true" />
      </DataWrapper>
      <DataWrapper label="Deskripsi" class="w-10/12">
        <LpInput
          v-model="detailData.configurablePriceDescription"
          type="textarea"
          :maxLength="500"
          showMaxLength
        />
      </DataWrapper>
    </div>
    <div class="pr-6">
      <hr />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";
import { ForwardBookingCommissionController } from "@/app/ui/controllers/ForwardBookingCommissionController";

export default class ForwardBookingCommissionEditSectionGeneralConfig extends Vue {
  get detailData() {
    return ForwardBookingCommissionController.forwardBookingCommissionDetail;
  }
}
</script>
