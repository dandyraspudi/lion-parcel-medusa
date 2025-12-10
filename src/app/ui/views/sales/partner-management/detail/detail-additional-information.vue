<template>
  <div class="space-y-6 ml-4">
    <Title label="Informasi Tambahan" />
    <div class="flex gap-y-6 flex-row flex-wrap">
      <div class="w-6/12 space-y-6">
        <DataWrapper
          class="w-full"
          label="Saldo Deposit"
          :value="convertCurrency(detailData.partnerPosSaldoDeposit)"
        />
      </div>
      <div class="w-6/12 space-y-6">
        <DataWrapper
          class="w-full"
          label="Top Up Pertama"
          :value="convertDate(detailData.partnerPosFirstDateTopup)"
        />
      </div>
      <div class="w-6/12 space-y-6">
        <DataWrapper
          class="w-full"
          label="Transaksi Pertama"
          :value="convertDate(detailData.partnerPosFirstTransaction)"
        />
      </div>
      <div class="w-6/12 space-y-6">
        <DataWrapper
          class="w-full"
          label="Pick Up Manifest Pertama"
          :value="convertDate(detailData.partnerPosPickupManifest)"
        />
      </div>
    </div>
  </div>
  <ImagePreview v-model="photoPreview" :data="photoPreviews" :image="photo" />
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { formatDate, formatPrice } from "@/app/infrastructures/misc/Utils";

class Props {
  detailData = prop<any>({
    type: Object,
    required: true,
  });
}

@Options({
  components: {
    Title,
  },
  props: {
    detailData: {
      type: Object,
      required: true,
    },
  },
})
export default class DetailContractInformation extends Vue.with(Props) {
  convertDate(date: string) {
    return formatDate(date);
  }

  convertCurrency(value: number) {
    return formatPrice(value);
  }
}
</script>
