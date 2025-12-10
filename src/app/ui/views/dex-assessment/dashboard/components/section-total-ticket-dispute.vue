<template>
  <div class="flex flex-row w-full gap-4">
    <Card class="w-full">
      <div class="p-4 flex flex-col gap-4">
        <TooltipV2 :text="title" :fontSize="14" fontWeight="semibold" />
        <div class="grid grid-cols-4 divide-x">
          <template v-for="(item, index) in progress" :key="item">
            <DetailStatusCardDashboardClient
              :class="
                `${!index ? '' : 'pl-5'} ${
                  index === progress.length - 1 ? '' : 'pr-5'
                }`
              "
              :title="item.title"
              :tooltipTitle="item.tooltip"
              :loading="loading"
              :value="item.value"
              :point="false"
              :color="item.color"
              classContainer=""
              classTitle="font-normal"
              classValue="text-20px"
            >
              <template #suffix>
                <div
                  class="text-white rounded flex text-10px px-1"
                  :style="`background-color: ${item.color}`"
                >
                  {{ item.percentage.value }}%
                </div>
              </template>
              <ProgressBar
                v-if="index"
                :value="item.percentage.value"
                class="w-full mr-2"
                :startValue="0"
                :endValue="endValue"
                :customColor="item.color"
              />
            </DetailStatusCardDashboardClient>
          </template>
        </div>
      </div>
    </Card>
  </div>
</template>

<script lang="ts">
import DetailStatusCardDashboardClient from "@/app/ui/views/dashboard/component/client/component/detail-status-card-dashboard-client.vue";
import { SectionTotalTicketData } from "@/domain/entities/DexAssessment";
import { Options, prop, Vue } from "vue-class-component";
// import { countPercentage } from "./misc";
class Props {
  progress = prop<SectionTotalTicketData[]>({
    default: [],
    type: Array
  });
  duration = prop<SectionTotalTicketData[]>({
    default: [],
    type: Array
  });
  title = prop<string>({
    default: "",
    type: String
  });
  loading = prop<boolean>({
    default: true,
    type: Boolean
  });
}
@Options({
  components: {
    DetailStatusCardDashboardClient
  }
})
export default class SectionTotalTicketDispute extends Vue.with(Props) {
  get endValue(): number {
    return Number(this.progress.find(e => e.key === "ticketTotal")?.value) || 0;
  }
  get durationData() {
    const newArray1 = this.duration.slice(0, 2);
    const newArray2 = this.duration.slice(2, 4);

    return [newArray1, newArray2];
  }
}
</script>
