<template>
  <div class="flex flex-row w-full gap-4">
    <Card class="w-full">
      <div class="p-4 flex flex-col gap-6">
        <TooltipV2 :text="title" :fontSize="14" fontWeight="semibold" />
        <div class="grid grid-cols-3 divide-x">
          <div class="px-8" v-if="dashboardData.loading">
            <Skeleton class="mt-2" height="1rem" />
            <Skeleton class="mt-2" height="1rem" />
          </div>
          <div v-else class="flex flex-col">
            <TooltipV2
              text="Total Customer Service"
              :fontSize="12"
              fontWeight="semibold"
              textColor="gray-lp-800"
            />
            <div class="text-24px font-semibold">
              {{ totalCsData.totalCs }}
            </div>
          </div>
          <div class="px-8" v-if="dashboardData.loading">
            <Skeleton class="mt-2" height="1rem" />
            <Skeleton class="mt-2" height="1rem" />
          </div>
          <div v-else class="px-8">
            <TooltipV2
              text="Total Customer Service L1"
              :fontSize="12"
              fontWeight="semibold"
              textColor="gray-lp-800"
            />
            <div class="text-24px font-semibold">
              {{ totalCsData.totalCsL1 }}
            </div>
            <ProgressBar
              :value="totalCsData.totalCsL1"
              class="w-full mr-2"
              :startValue="0"
              :endValue="totalCsData.totalCs"
              customColor="#FFCB01"
            />
          </div>
          <div class="px-8" v-if="dashboardData.loading">
            <Skeleton class="mt-2" height="1rem" />
            <Skeleton class="mt-2" height="1rem" />
          </div>
          <div v-else class="pl-8">
            <TooltipV2
              text="Total Customer Service L2"
              :fontSize="12"
              fontWeight="semibold"
              textColor="gray-lp-800"
            />
            <div class="text-24px font-semibold">
              {{ totalCsData.totalCsL2 }}
            </div>
            <ProgressBar
              :value="totalCsData.totalCsL2"
              class="w-full mr-2"
              :startValue="0"
              :endValue="totalCsData.totalCs"
              customColor="#7ACB90"
            />
          </div>
        </div>
      </div>
    </Card>
  </div>
  <Card>
    <div class="grid grid-cols-4 divide-x p-4">
      <div class="px-8 text-aqua-lp-500" v-if="dashboardData.loading">
        <Skeleton class="mt-2 bg-aqua-lp-400" height="1rem" />
        <Skeleton class="mt-2" height="1rem" />
      </div>
      <div v-else class="pr-4 flex flex-col">
        <TooltipV2
          text="Penyelesaian Tercepat"
          :fontSize="14"
          fontWeight="semibold"
        />
        <div class="flex flex-row gap-x-2">
          <Chips
            class="my-2"
            weight="semibold"
            color="aqua-lp-200"
            textColor="aqua-lp-500"
            :label="
              totalCsData.fastestDexAssessment.csName !== ''
                ? totalCsData.fastestDexAssessment.csName
                : '-'
            "
            rounded
          />
          <div class="text-14px font-semibold mt-2">
            {{ convertMinutesToHoursAndMinutes(totalCsData.fastestDexAssessment.timeMinute) }}
          </div>
        </div>
      </div>
      <div class="px-8" v-if="dashboardData.loading">
        <Skeleton class="mt-2" height="1rem" />
        <Skeleton class="mt-2" height="1rem" />
      </div>
      <div v-else class="px-4 flex flex-col">
        <TooltipV2
          text="Penyelesaian Terlama"
          :fontSize="14"
          fontWeight="semibold"
        />
        <div class="flex flex-row gap-x-2">
          <Chips
            class="my-2"
            weight="semibold"
            color="aqua-lp-200"
            textColor="aqua-lp-500"
            :label="
              totalCsData.slowestDexAssessment.csName !== ''
                ? totalCsData.slowestDexAssessment.csName
                : '-'
            "
            rounded
          />
          <div class="text-14px font-semibold mt-2">
            {{ convertMinutesToHoursAndMinutes(totalCsData.slowestDexAssessment.timeMinute) }}
          </div>
        </div>
      </div>
      <div class="px-8" v-if="dashboardData.loading">
        <Skeleton class="mt-2" height="1rem" />
        <Skeleton class="mt-2" height="1rem" />
      </div>
      <div v-else class="px-4 flex flex-col">
        <TooltipV2
          text="Persentase Selesai Terbanyak"
          :fontSize="14"
          fontWeight="semibold"
        />
        <div class="flex flex-row gap-x-2">
          <Chips
            class="my-2"
            weight="semibold"
            color="aqua-lp-200"
            textColor="aqua-lp-500"
            :label="
              totalCsData.highestDoneDexAssessment.csName !== ''
                ? totalCsData.highestDoneDexAssessment.csName
                : '-'
            "
            rounded
          />
          <Chips
            class="my-2"
            weight="semibold"
            color="aqua-lp-400"
            textColor="white"
            :label="`${totalCsData.highestDoneDexAssessment.percentage}%`"
          />
          <div class="text-14px font-semibold mt-2">
            {{ totalCsData.highestDoneDexAssessment.total }} Tiket
          </div>
        </div>
      </div>
      <div class="px-8" v-if="dashboardData.loading">
        <Skeleton class="mt-2" height="1rem" />
        <Skeleton class="mt-2" height="1rem" />
      </div>
      <div v-else class="px-4 flex flex-col">
        <TooltipV2
          text="Persentase Selesai Tersedikit"
          :fontSize="14"
          fontWeight="semibold"
        />
        <div class="flex flex-row gap-x-2">
          <Chips
            class="my-2"
            weight="semibold"
            color="aqua-lp-200"
            textColor="aqua-lp-500"
            :label="
              totalCsData.lowestDoneDexAssessment.csName !== ''
                ? totalCsData.lowestDoneDexAssessment.csName
                : '-'
            "
            rounded
          />
          <Chips
            class="my-2"
            weight="semibold"
            color="aqua-lp-400"
            textColor="white"
            :label="`${totalCsData.lowestDoneDexAssessment.percentage}%`"
          />
          <div class="text-14px font-semibold mt-2">
            {{ totalCsData.lowestDoneDexAssessment.total }} Tiket
          </div>
        </div>
      </div>
    </div>
  </Card>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import DetailStatusCardDashboardClient from "@/app/ui/views/dashboard/component/client/component/detail-status-card-dashboard-client.vue";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { ApiRequestList } from "@/domain/entities/MainApp";
import {
  formatDateNumber,
  parsingErrorResponse,
} from "@/app/infrastructures/misc/Utils";
import {
  DoneDexAssessment,
  SpeedDexAssessment,
  SummaryTotalCs,
} from "@/domain/entities/DexAssessment";
import convertMinutesToHoursAndMinutes from "@/app/infrastructures/misc/common-library/ConvertMinutesToHoursAndMinutes";

class Props {
  title = prop<string>({
    default: "",
    type: String,
  });
}
@Options({
  components: {
    DetailStatusCardDashboardClient,
  },
})
export default class SectionTotalCSDex extends Vue.with(Props) {
  get filter() {
    return DexAssessmentController.filter;
  }

  totalCsData: SummaryTotalCs = new SummaryTotalCs({
    highestDoneDexAssessment: new DoneDexAssessment(),
    lowestDoneDexAssessment: new DoneDexAssessment(),
    fastestDexAssessment: new SpeedDexAssessment(),
    slowestDexAssessment: new SpeedDexAssessment(),
  });

  convertMinutesToHoursAndMinutes(val: any) {
    return convertMinutesToHoursAndMinutes(val)
  }

  dashboardData: ResponsePayloadV2 = new ResponsePayloadV2();
  async fetchData() {
    const { startDate, endDate } = this.filter;

    try {
      this.dashboardData.loading = true;
      const { data: summaryTicket } =
        await DexAssessmentController.getSummaryTotalCs(
          new ApiRequestList({
            startDate: formatDateNumber(startDate),
            endDate: formatDateNumber(endDate),
          })
        );
      this.onMappingSummaryTotalCs(summaryTicket);
    } catch (error) {
      this.dashboardData.message = parsingErrorResponse(error).type;
    } finally {
      this.dashboardData.loading = false;
    }
  }
  onMappingSummaryTotalCs(data: any): void {
    this.totalCsData = data;
  }
}
</script>
