<template>
  <div>
    <BarChart
      type="dex"
      title="Total DEX berdasarkan alasan"
      placeholderStatus="Pilih status DEX"
    />
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import BarChart from "./charts/bar-chart.vue"
@Options({
  components: {
    BarChart
  },
})
export default class SectionTotalDexBasedOnReason extends Vue {}
</script>
