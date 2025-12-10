<template>
  <CardDashboardClient title="COD VS Non COD">
    <Skeleton class="mt-4" v-if="isLoading" height="75%" />
    <div v-else class="grid grid-cols-2 gap-x-4 mt-4">
      <DonutChart
        :chartSeries="chartData"
        :chartColor="chartColor"
        chartHeight="150"
      />
      <div class="flex flex-col gap-y-4">
        <div>
          <div class="flex items-center text-black-lp-300">
            <bullet-point style="color: #36B37E" class="w-2 mr-1" />
            <div class="text-12px text-gray-lp-800 font-medium capitalize">
              COD
            </div>
          </div>
          <div
            class="flex items-center mt-1 gap-1 flex-wrap text-20px text-black-lp-300 font-semibold"
          >
            {{ dataCodVsNonCod.cod.percentage }}% Resi
            <div class="text-12px font-medium">
              ({{ dataCodVsNonCod.cod.resi }} Resi)
            </div>
          </div>
        </div>
        <div>
          <div class="flex items-center text-black-lp-300">
            <bullet-point style="color: #C0EBCF" class="w-2 mr-1" />
            <div class="text-12px text-gray-lp-800 font-medium capitalize">
              Non COD
            </div>
          </div>
          <div
            class="flex items-center mt-1 gap-1 flex-wrap text-20px text-black-lp-300 font-semibold"
          >
            {{ dataCodVsNonCod.nonCod.percentage }}% Resi
            <div class="text-12px font-medium">
              ({{ dataCodVsNonCod.nonCod.resi }} Resi)
            </div>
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
import DonutChart from "@/app/ui/components/donut-chart/index.vue";
import { DashboardController } from "@/app/ui/controllers/DashboardController";

@Options({
  components: {
    BulletPoint,
    CardDashboardClient,
    DonutChart
  }
})
export default class CodVsNonCodCard extends Vue {
  mounted() {
    this.fetchDataCodNonCod();
  }
  async fetchDataCodNonCod() {
    this.isLoading = true;
    const response = await DashboardController.getCorporateDashboardDeliveryData(
      {
        path: "/cod/ratio",
        sttCategory: "",
        cache: true
      }
    );
    this.dataCodNonCod.cod = response.totalSttCod;
    this.dataCodNonCod.nonCod = response.totalSttNonCod;
    this.dataCodNonCod.total = response.totalStt;
    this.isLoading = false;
  }

  isLoading = true;
  dataCodNonCod = {
    total: 0,
    cod: 0,
    nonCod: 0
  };
  get dataCodVsNonCod() {
    return {
      cod: {
        percentage:
          this.dataCodNonCod.total === 0
            ? 0
            : (
                (this.dataCodNonCod.cod / this.dataCodNonCod.total) *
                100
              ).toLocaleString("id", { maximumFractionDigits: 2 }),
        resi: this.dataCodNonCod.cod
      },
      nonCod: {
        percentage:
          this.dataCodNonCod.total === 0
            ? 0
            : (
                (this.dataCodNonCod.nonCod / this.dataCodNonCod.total) *
                100
              ).toLocaleString("id", { maximumFractionDigits: 2 }),
        resi: this.dataCodNonCod.nonCod
      }
    };
  }
  get chartData() {
    return [this.dataCodVsNonCod.cod.resi, this.dataCodVsNonCod.nonCod.resi];
  }
  chartColor = ["#36B37E", "#C0EBCF"];
}
</script>
