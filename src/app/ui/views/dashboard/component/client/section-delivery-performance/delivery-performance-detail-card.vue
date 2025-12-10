<template>
  <CardDashboardClient title="Detail">
    <template #top-right>
      <div class="text-10px font-medium text-black-lp-300 flex items-center">
        <bullet-point class="text-green-lp-800 w-2 mr-3"></bullet-point>
        Performa
      </div>
    </template>
    <div class="mt-3">
      <div v-if="chart.loading">
        <Skeleton class="mt-2" height="1rem" />
        <Skeleton class="mt-2" height="20rem" />
      </div>
      <AreaChart
        v-else
        :seriesData="chart.series"
        :categoriesData="chart.categories"
        :tooltip="true"
      />
    </div>
  </CardDashboardClient>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import CardDashboardClient from "@/app/ui/views/dashboard/component/client/component/card-dashboard-client.vue";
import BulletPoint from "@/app/ui/components/icons/modules/bullet-point.vue";
import AreaChart from "@/app/ui/components/chart/area-bar/index.vue";
import { DashboardController } from "@/app/ui/controllers/DashboardController";

@Options({
  components: {
    BulletPoint,
    CardDashboardClient,
    AreaChart
  }
})
export default class DeliveryPerformanceDetailCard extends Vue {
  async mounted() {
    await this.fetchData();
  }

  async fetchData() {
    this.chart.loading = true;
    const response = await DashboardController.getCorporateDashboardDetailAreaBarChart(
      {
        path: "/performance/detail"
      }
    );
    this.chart.loading = false;
    this.chart.series = response.performaDelivery.series;
    this.chart.categories = response.performaDelivery.categories;
  }
  chart: any = {
    loading: false,
    title: "Performa",
    series: [],
    categories: []
  };
}
</script>
