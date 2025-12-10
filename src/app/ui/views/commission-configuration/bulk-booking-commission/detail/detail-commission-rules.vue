<template>
  <div class="space-y-6">
    <Title class="px-4" label="Aturan Komisi" />
    <div class="flex flex-wrap gap-y-4 px-4">
      <DataWrapper
        label="Acuan Komisi"
        class="capitalize w-6/12"
        :value="commissionTierBase"
      />
      <DataWrapper
        label="Harga Acuan Tier"
        class="capitalize w-6/12"
        :value="commissionPriceTierReference"
      />
      <DataWrapper
        label="Tipe Komisi"
        class="capitalize w-6/12"
        :value="commissionType"
      />
      <DataWrapper
        label="Harga Acuan Komisi"
        class="capitalize w-6/12"
        :value="commissionPriceReference"
      />
      <DataWrapper
        label="Parameter Perhitungan"
        class="capitalize w-full"
        :value="commissionQuantifier"
      />
    </div>
    <div class="pr-6">
      <hr />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { BulkBookingCommissionController } from "@/app/ui/controllers/BulkBookingCommissionController";
import {
  COMMISSION_QUANTIFIER_OPTIONS,
  COMMISSION_TYPE_OPTIONS,
  PRICE_REFERENCE_OPTIONS,
  PRICE_TIER_REFERENCE_OPTIONS,
  TIER_BASE_OPTIONS
} from "@/app/ui/views/commission-configuration/booking-commission/BookingCommissionUtils";

@Options({
  components: {
    Title
  }
})
export default class DetailCommissionRules extends Vue {
  get detailData() {
    return BulkBookingCommissionController.bulkBookingCommissionDetail;
  }

  get commissionTierBase() {
    if (!this.detailData.commissionTierBase) {
      return "";
    }
    return TIER_BASE_OPTIONS.find((item: any) => {
      return item.value == this.detailData.commissionTierBase;
    })?.name;
  }

  get commissionPriceTierReference() {
    if (!this.detailData.commissionPriceTierReference) {
      return "";
    }
    return PRICE_TIER_REFERENCE_OPTIONS.find((item: any) => {
      return item.value == this.detailData.commissionPriceTierReference;
    })?.name;
  }

  get commissionPriceReference() {
    if (!this.detailData.commissionPriceReference) {
      return "";
    }
    return PRICE_REFERENCE_OPTIONS.find((item: any) => {
      return item.value == this.detailData.commissionPriceReference;
    })?.name;
  }

  get commissionType() {
    if (!this.detailData.commissionType) {
      return "";
    }
    return COMMISSION_TYPE_OPTIONS.find((item: any) => {
      return item.value == this.detailData.commissionType;
    })?.name;
  }

  get commissionQuantifier() {
    if (!this.detailData.commissionQuantifier) {
      return "";
    }
    return COMMISSION_QUANTIFIER_OPTIONS.find((item: any) => {
      return item.value == this.detailData.commissionQuantifier;
    })?.name;
  }
}
</script>
