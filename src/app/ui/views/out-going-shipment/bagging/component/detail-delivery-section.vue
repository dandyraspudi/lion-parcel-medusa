<template>
  <div class="space-y-6 ml-4">
    <Title :label="$t('Detail Pengiriman')" />
    <div class="flex gap-y-6 flex-row flex-wrap">
      <DataWrapper
        class="w-6/12"
        :label="$t('Kota Asal')"
        :value="detailData.originCity"
      />
      <DataWrapper
        class="w-6/12"
        :label="$t('Kota Tujuan')"
        :value="detailData.destinationCity"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";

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
export default class DetailDeliverySection extends Vue {}
</script>
