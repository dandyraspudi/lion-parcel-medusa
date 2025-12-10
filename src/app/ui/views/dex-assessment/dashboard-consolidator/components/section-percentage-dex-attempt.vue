<template>
  <div>
    <DonutChart typeChart="dex-attempt" title="Persentase percobaan DEX" />
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DonutChart from "./charts/donut-chart.vue";

@Options({
  components: {
    DonutChart,
  },
})
export default class SectionPercentageDexAttempt extends Vue {}
</script>
