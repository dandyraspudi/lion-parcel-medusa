<template>
  <div>
    <BarChart
      type="courier"
      title="Total kurir DEX invalid"
      placeholderStatus="Pilih status"
    />
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import BarChart from "./charts/bar-chart.vue"
@Options({
  components: {
    BarChart
  }
})
export default class SectionTotalCourierInvalidDex extends Vue {}
</script>
