<template>
  <div class="space-y-6">
    <Title label="Detail Pembayaran" />
    <div class="flex gap-x-6">
      <DataWrapper
        label="Biaya Pengiriman"
        class="w-6/12"
        :value="formatPriceRP(detailData.sttShippingSurchargeRate)"
      />
      <DataWrapper
        label="City Rate"
        class="w-6/12"
        :value="formatPriceRP(detailData.sttCityRate)"
      />
    </div>
    <div class="flex gap-x-6">
      <DataWrapper
        label="Forward Rate"
        class="w-6/12"
        :value="formatPriceRP(detailData.sttForwardRate)"
      />
      <DataWrapper
        label="Tambahan Biaya Komoditas"
        class="w-6/12"
        :value="formatPriceRP(detailData.sttCommoditySurchargeRate)"
      />
    </div>
    <div class="flex gap-x-6">
      <DataWrapper
        label="Tambahan Biaya Berat"
        class="w-6/12"
        :value="formatPriceRP(detailData.sttHeavyweightSurchargeRate)"
      />
      <DataWrapper
        label="Tambahan Biaya Dokumen"
        class="w-6/12"
        :value="formatPriceRP(detailData.sttDocumentSurchargeRate)"
      />
    </div>
    <div class="flex gap-x-6">
      <DataWrapper
        label="Asuransi"
        class="w-6/12"
        :value="formatPriceRP(detailData.sttInsuranceRate)"
      />
      <DataWrapper
        label="Estimasi Pajak"
        class="w-6/12"
        :value="formatPriceRP(detailData.sttPpnTaxRate)"
      />
    </div>
    <DataWrapper
      class="w-6/12"
      label="Total Tarif"
      :value="formatPriceRP(detailData.sttTotalAmount)"
    />
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { formatPriceRP } from "@/app/infrastructures/misc/Utils";

@Options({
  components: {
    Title
  },
  props: {
    detailData: {
      type: Object,
      required: true
    }
  }
})
export default class SectionPaymentDetail extends Vue {
  props: any = this.$props;
  formatPriceRP(value: any) {
    return formatPriceRP(Number(value));
  }
}
</script>
