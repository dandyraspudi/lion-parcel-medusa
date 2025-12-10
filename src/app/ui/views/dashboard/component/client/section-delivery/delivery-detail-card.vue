<template>
  <CardDashboardClient title="Detail">
    <template #top-right>
      <div class="text-10px font-medium text-black-lp-300 flex items-center">
        <bullet-point class="text-green-lp-800 w-2 mr-3"></bullet-point>
        Total Resi
      </div>
    </template>
    <div>
      <div v-if="chart.loading">
        <Skeleton class="mt-2" height="1rem" />
        <Skeleton class="mt-2" height="20rem" />
      </div>
      <ColumnChart
        v-else
        :seriesTitle="chart.title"
        :seriesData="chart.series"
        :categories="chart.categories"
        :tooltip="true"
      />
    </div>
  </CardDashboardClient>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import CardDashboardClient from "@/app/ui/views/dashboard/component/client/component/card-dashboard-client.vue";
import BulletPoint from "@/app/ui/components/icons/modules/bullet-point.vue";
import ColumnChart from "@/app/ui/components/chart/column-bar/index.vue";
import { DashboardController } from "@/app/ui/controllers/DashboardController";

@Options({
  components: {
    BulletPoint,
    CardDashboardClient,
    ColumnChart
  }
})
export default class DeliveryDetailCard extends Vue {
  async mounted() {
    await this.fetchData();
  }

  async fetchData() {
    this.chart.loading = true;
    const response = await DashboardController.getCorporateDashboardDetailAreaBarChart(
      {
        path: "/delivery/detail"
      }
    );
    this.chart.loading = false;
    this.chart.series = response.totalResi.series;
    this.chart.categories = response.totalResi.categories;
  }
  chart: any = {
    loading: false,
    title: "Total Resi",
    series: [],
    categories: []
  };
}
</script>
