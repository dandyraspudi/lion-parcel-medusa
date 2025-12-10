<template>
  <div v-if="isLoading">
    <Skeleton class="w-full rounded-2xl" height="2rem"></Skeleton>
  </div>
  <div v-else class="w-full rounded-2xl bg-white flex flex-row items-center border">
    <div class="flex items-center justify-center relative">
      <DonutChart
        :chartSeries="chartData"
        :chartColor="chartColor"
        chartHeight="80"
        size="70%"
        :showPercentage="true"
        chartWidth="70px"
      />
      <div class="text-center absolute font-bold" style="font-size: 9.5px;">
        {{ progress }}%
      </div>
    </div>
    <span class="text-xl font-bold flex">
      Selesaikan <p class="text-red-lp-100 px-1">{{ totalPending || 0 }}</p> Aktivitas hari ini
    </span>
  </div>
</template>

<script lang="ts">
import { Vue, prop, Options } from "vue-class-component";
import DonutChart from "@/app/ui/components/donut-chart/index.vue";
import Skeleton from "@/app/ui/components/skeleton/index.vue";

class Prop {
  totalCompleted = prop({
    type: Number,
    default: 0
  });
  totalActivities = prop({
    type: Number,
    default: 0
  });
  totalPending = prop({
    type: Number,
    default: 0
  });
  isLoading = prop({
    type: Boolean,
    default: false
  });
}

@Options({
  name: "CardProgress",
  components: {
    Skeleton,
    DonutChart
  }
})
export default class CardProgress extends Vue.with(Prop) {
  get progress() {
    if (this.totalPending === 0) {
      return 100;
    }
    return Math.round(this.totalCompleted / this.totalActivities * 100);
  }
  get chartData() {
    if (this.totalPending === 0) {
      return [1, 0];
    }
    return [this.totalCompleted,this.totalPending];
  }
  chartColor = ["#36B37E", "#F00"];
}
</script>
