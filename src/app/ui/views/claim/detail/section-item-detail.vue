<template>
  <div class="space-y-6">
    <Title label="Detail Barang" />
    <div class="flex gap-x-6">
      <DataWrapper label="Komoditas" class="w-6/12">
        <Chips
          v-if="detailData.sttCommodityName"
          class="my-2"
          :label="detailData.sttCommodityName"
        />
        <div v-else>
          -
        </div>
      </DataWrapper>
      <DataWrapper label="Produk" class="w-6/12">
        <Chips
          v-if="detailData.sttProductType"
          class="my-2"
          :label="detailData.sttProductType"
        />
        <div v-else>
          -
        </div>
      </DataWrapper>
    </div>
    <div class="flex gap-x-6">
      <DataWrapper
        label="Total Barang (Pieces/Koli)"
        class="w-6/12"
        :value="detailData.sttCounter"
      />
      <DataWrapper
        label="Total Berat Dikenakan Biaya"
        class="w-6/12"
        :value="detailData.sttChargeableWeight"
      />
    </div>
    <div class="flex gap-x-6">
      <DataWrapper
        label="Estimasi Harga Barang"
        class="w-6/12"
        :value="detailData.sttGoodsEstimatePrice"
      />
      <DataWrapper
        label="No. Registrasi Pajak (NPWP)"
        class="w-6/12"
        :value="detailData.sttTaxNumber"
      />
    </div>
    <div class="flex gap-x-6">
      <DataWrapper
        label="Asuransi"
        class="w-6/12"
        :value="detailData.sttInsuranceType"
      />
      <DataWrapper
        label="Resi Dibuat Oleh"
        class="w-6/12"
        :value="detailData.sttCreatedBy"
      />
    </div>
    <div class="flex gap-x-6">
      <DataWrapper
        label="Billed To "
        class="w-6/12"
        :value="detailData.sttBilledTo"
      />
      <DataWrapper
        label="Source"
        class="w-6/12"
        :value="detailData.sttSource"
      />
    </div>
    <div class="flex gap-x-6">
      <DataWrapper
        label="COD"
        class="w-6/12"
        :value="detailData.sttIsCod ? 'Ya' : 'Tidak'"
      />
      <DataWrapper
        label="DO Balikan"
        class="w-6/12"
        :value="detailData.sttIsDo ? 'Ya' : 'Tidak'"
      />
    </div>
    <DataWrapper class="w-6/12" label="Dimensi (P x L x T)">
      <div v-sanitize-html="getDimension"></div>
    </DataWrapper>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { formatDateWithoutTime } from "@/app/infrastructures/misc/Utils";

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
export default class SectionItemDetail extends Vue {
  props: any = this.$props;
  get createdAt() {
    return `${formatDateWithoutTime(this.props.detailData.createdAt, false)}`;
  }

  get updatedAt() {
    return `${formatDateWithoutTime(this.props.detailData.updatedAt, false)}`;
  }
  get getDimension() {
    const dimensions = [];
    for (const item of this.props.detailData.sttPieces) {
      const dimension = `${item.sttPiecesLength} x ${item.sttPiecesWidth} x ${item.sttPiecesHeigth}`;
      dimensions.push(dimension);
    }

    return dimensions.join(" <br>");
  }
}
</script>
