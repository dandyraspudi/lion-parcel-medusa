<template>
  <div>
    <DonutChart typeChart="source-dex" title="Persentase DEX dari asal DEX" />
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import DonutChart from "./charts/donut-chart.vue";

@Options({
  components: {
    DonutChart,
  },
})
export default class SectionDexFromSourceDex extends Vue {}
</script>
