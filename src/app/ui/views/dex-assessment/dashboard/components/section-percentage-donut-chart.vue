<template>
  <Card>
    <div class="p-4 flex flex-col gap-4">
      <div class="flex flex-row gap-4 justify-between items-center">
        <TooltipV2 :text="data.title" :fontSize="14" fontWeight="semibold" />
      </div>
      <div v-if="data.detail?.length" class="flex flex-wrap items-center gap-4">
        <skeleton v-if="loading" height="5rem" width="8rem" />
        <DonutChart
          v-else-if="data.data && data.color"
          :chartSeries="seriesData"
          :chartColor="data.color"
          isShowTotal
          chartTitle="Tiket"
          chartHeight="150"
          chartWidth="150"
        />
        <div class="flex flex-col gap-3">
          <template v-for="item in data.detail" :key="item">
            <div class="flex flex-col gap-1">
              <div class="flex flex-wrap items-center gap-1">
                <bullet-point :style="`color: ${item.color}`" class="w-2" />
                <skeleton v-if="loading" height="2rem" width="7rem" />
                <div
                  v-else
                  class="text-12px text-gray-lp-800 font-medium capitalize"
                >
                  {{ item.origin }}
                </div>
              </div>
              <div class="flex flex-row items-center gap-1">
                <skeleton v-if="loading" height="2rem" width="1.5rem" />
                <div v-else class="text-16px text-black-lp-300 font-semibold">
                  {{ formatDecimal(item.percentage.value) }}%
                </div>
                <skeleton v-if="loading" height="2rem" width="2.5rem" />
                <div
                  v-else
                  class="text-16px text-gray-lp-800 font-medium capitalize"
                >
                  ({{ item.value }} Tiket)
                </div>
              </div>
            </div>
          </template>
        </div>
      </div>
      <div v-else class="flex flex-col gap-2">
        <skeleton v-if="loading" height="2rem" width="8rem" />
        <div v-else class="flex flew-row items-center gap-1">
          <span class="text-24px text-black-lp-300 font-semibold">
            {{ formatDecimal(data.total?.value) }}
          </span>
          <span class="text-16px text-black-lp-300">
            Tiket
          </span>
        </div>
        <skeleton v-if="loading" height="2rem" width="5rem" />
        <div v-else class="flex flew-row items-center gap-1">
          <div
            class="rounded flex text-16px px-1 bg-orange-lp-100 text-orange-lp-200"
          >
            {{ formatDecimal(data.percentage?.value) }}%
          </div>
        </div>
      </div>
    </div>
  </Card>
</template>

<script lang="ts">
import { Vue, prop } from "vue-class-component";
import { formatPriceWithoutCurrency } from "@/app/infrastructures/misc/Utils";

class Props {
  data = prop<any>({
    default: null,
    type: Object
  });
  loading = prop<boolean>({
    default: true,
    type: Boolean
  });
}
export default class SectionPercentageDonutChart extends Vue.with(Props) {
  get total() {
    return this.seriesData.reduce((pv: number, cv: number) => pv + cv, 0);
  }
  get seriesData(): number[] {
    return this.data.data;
  }
  formatDecimal(value: number) {
    return formatPriceWithoutCurrency(value);
  }
}
</script>
