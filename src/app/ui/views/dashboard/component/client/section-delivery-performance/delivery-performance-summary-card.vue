<template>
  <CardDashboardClient :loading="isLoading" title="Ringkasan">
    <div class="flex flex-col justify-between h-full pb-4">
      <DonutChart
        :chartSeries="chartData"
        :chartColor="chartColor"
        isShowTotal
        chartTitle="Tepat Waktu"
        showPercentage
        :class="ableToViewDetail ? 'container-chart' : ''"
        @click="onClickDetail('performance-summary')"
      />
      <div class="flex flex-row justify-around px-6">
        <div
          class="px-4 py-2 w-1/2 rounded"
          :class="ableToViewDetail ? 'section-legend cursor-pointer ' : ''"
          @mouseover="onHover('onTime')"
          @mouseleave="onLeaveHover"
          @click="onClickDetail('performance-onTime')"
        >
          <div class="flex items-center text-black-lp-300">
            <bullet-point style="color: #7ACB90" class="w-2 mr-1" />
            <div class="text-12px text-gray-lp-800 font-medium capitalize">
              Tepat Waktu
            </div>
          </div>
          <div :style="styleOnTimePerformance" class="text-20px font-semibold">
            {{ formattedNumber(dataPerformance.onTime) }} Resi
          </div>
        </div>
        <div
          class="px-4 py-2 w-1/2"
          :class="ableToViewDetail ? 'section-legend cursor-pointer ' : ''"
          @mouseover="onHover('late')"
          @mouseleave="onLeaveHover"
          @click="onClickDetail('performance-late')"
        >
          <div class="flex items-center text-black-lp-300">
            <bullet-point style="color: #F05C72" class="w-2 mr-1" />
            <div class="text-12px text-gray-lp-800 font-medium capitalize">
              Terlambat
            </div>
          </div>
          <div :style="styleLatePerformance" class="text-20px font-semibold">
            {{ formattedNumber(dataPerformance.late) }} Resi
          </div>
        </div>
      </div>
    </div>
  </CardDashboardClient>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import CardDashboardClient from "@/app/ui/views/dashboard/component/client/component/card-dashboard-client.vue";
import BulletPoint from "@/app/ui/components/icons/modules/bullet-point.vue";
import {
  formatPriceWithoutCurrency,
  IS_SENDER_ACCOUNT
} from "@/app/infrastructures/misc/Utils";
import DonutChart from "@/app/ui/components/donut-chart/index.vue";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import { TRACK_DELIVERY } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {
    BulletPoint,
    CardDashboardClient,
    DonutChart
  }
})
export default class DeliveryPerformanceSummaryCard extends Vue {
  mounted() {
    this.fetchSummaryDeliveryPerformance();
  }
  async fetchSummaryDeliveryPerformance() {
    this.isLoading = true;
    const response = await DashboardController.getCorporateDashboardDeliveryData(
      {
        path: "/performance/summary",
        sttCategory: "",
        cache: true
      }
    );
    this.dataPerformance.late = response.totalSttLate;
    this.dataPerformance.onTime = response.totalSttOnTime;
    this.isLoading = false;
  }

  formattedNumber(value: number) {
    return formatPriceWithoutCurrency(value);
  }

  // performance data
  isLoading = true;
  dataPerformance = {
    onTime: 0,
    late: 0
  };
  get chartData() {
    return [this.dataPerformance.onTime, this.dataPerformance.late];
  }
  chartColor = ["#7ACB90", "#F05C72"];

  styleOnTimePerformance: any = "";
  styleLatePerformance: any = "";
  onHover(section: string) {
    if (!this.ableToViewDetail) return;
    if (section === "late") {
      this.styleLatePerformance = {
        color: this.chartColor[1]
      };
    }
    if (section === "onTime") {
      this.styleOnTimePerformance = {
        color: this.chartColor[0]
      };
    }
  }
  onLeaveHover() {
    this.styleOnTimePerformance = "";
    this.styleLatePerformance = "";
  }
  get ableToViewDetail() {
    if (IS_SENDER_ACCOUNT) return true;
    return checkRolePermission(TRACK_DELIVERY.ENABLE);
  }
  onClickDetail(dashboardInfo: string) {
    if (!this.ableToViewDetail) return;
    DashboardController.openNewPageFromDashboardCorporate(dashboardInfo);
  }
}
</script>
<style scoped>
.section-legend:hover {
  background-color: #f5f5f5;
}
.container-chart {
  border-radius: 50%;
  width: 228px;
  margin: 2rem auto;
  cursor: pointer;
}
.container-chart:hover {
  background-color: white;
  box-shadow: 0 0 10px #e0e0e0;
  transform: scale(1.05);
}
</style>
