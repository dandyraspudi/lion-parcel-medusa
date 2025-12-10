<template>
  <div>
    <Title label="Ongkos Kirim" />
    <CardDashboardClient class="mt-4" title="Detail">
      <div class="flex flex-row mt-3">
        <div class="w-64">
          <DonutChart
            :chartSeries="chartData"
            :chartColor="chartColor"
            chartHeight="150"
          />
        </div>
        <DetailStatusCardDashboardClient
          class="w-56 pr-4"
          :title="totalShippingCost.title"
          :loading="totalShippingCost.loading"
          :value="totalShippingCost.amount"
          :subValue="totalShippingCost.resi"
          isValueCurrency
        />
        <div class="grid grid-cols-3 w-full">
          <DetailStatusCardDashboardClient
            class="px-4 border-l"
            v-for="shippingCost in shippingCostPerStatus"
            :key="shippingCost"
            :title="shippingCost.title"
            :loading="shippingCost.loading"
            :value="shippingCost.amount"
            :subValue="shippingCost.resi"
            :color="shippingCost.color"
            :tooltipTitle="shippingCost.tooltipTitle"
            isValueCurrency
          >
            <ProgressBar
              :value="
                valueProgressBar(shippingCost.amount, totalShippingCost.amount)
              "
              class="w-full mr-2"
              :startValue="0"
              :endValue="totalShippingCost.amount"
              isFormatMoney
              :customColor="shippingCost.color"
            />
          </DetailStatusCardDashboardClient>
        </div>
      </div>
    </CardDashboardClient>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import CardDashboardClient from "@/app/ui/views/dashboard/component/client/component/card-dashboard-client.vue";
import DetailStatusCardDashboardClient from "@/app/ui/views/dashboard/component/client/component/detail-status-card-dashboard-client.vue";
import BulletPoint from "@/app/ui/components/icons/modules/bullet-point.vue";
import ProgressBar from "@/app/ui/components/progress-bar/index.vue";
import DonutChart from "@/app/ui/components/donut-chart/index.vue";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { DataCorporateDashboard } from "@/domain/entities/Dashboard";

@Options({
  components: {
    BulletPoint,
    DetailStatusCardDashboardClient,
    CardDashboardClient,
    ProgressBar,
    DonutChart
  }
})
export default class SectionShippingCostDashboard extends Vue {
  mounted() {
    this.initCorporateShippingCostPerStatus();
  }
  // total shipping cost
  get totalShippingCost() {
    let amount = 0;
    let resi = 0;
    let loading = 0;
    this.shippingCostPerStatus.forEach((item: any) => {
      amount += item.amount;
      resi += item.resi;
      loading += item.loading;
    });
    return {
      title: "Total",
      type: "total_shippping_cost",
      amount: amount,
      resi: resi,
      loading: !!loading
    };
  }
  async initCorporateShippingCostPerStatus() {
    let delay = 0;
    const delayIncrement = 250;
    const requestCorporateDashboardShippingCost = this.shippingCostPerStatus.map(
      (delivery: any) => {
        delivery.loading = true;
        delay += delayIncrement;
        return new Promise(resolve => {
          setTimeout(resolve, delay);
        }).then(() => {
          DashboardController.getCorporateDashboardDeliveryData({
            path: "/delivery/amount/status",
            sttCategory: delivery.type,
            cache: true
          }).then((resp: DataCorporateDashboard) => {
            delivery.loading = false;
            setTimeout(() => {
              delivery.resi = resp.totalStt;
              delivery.amount = resp.totalTariffAmount;
            }, 100);
          });
        });
      }
    );
    await Promise.all(requestCorporateDashboardShippingCost);
  }

  donutChartTotal = 0;
  get chartData() {
    this.donutChartTotal++;
    return [
      this.shippingCostPerStatus[0].resi,
      this.shippingCostPerStatus[1].resi,
      this.shippingCostPerStatus[2].resi
    ];
  }
  chartColor = ["#F05C72", "#FFCB01", "#7ACB90"];

  // shipping cost per status
  shippingCostPerStatus: Array<any> = [
    {
      title: "Akan Ditagihkan",
      type: "IN_PROGRESS",
      amount: 0,
      resi: 0,
      loading: false,
      color: "#F05C72"
    },
    {
      title: "Ditagihkan",
      type: "SUCCESS",
      amount: 0,
      resi: 0,
      loading: false,
      color: "#FFCB01",
      tooltipTitle: this.tooltipTitleBilled
    },
    {
      title: "Telah Dibayar",
      type: "PAID",
      amount: 0,
      resi: 0,
      loading: false,
      color: "#7ACB90",
      tooltipTitle: this.tooltipTitlePaid
    }
  ];
  valueProgressBar(val: number, maxValue: number) {
    return (val / maxValue) * 100;
  }

  get tooltipTitleBilled() {
    return `Data yang ditagihkan merupakan data yang masih belum dibayar atau sedang dalam proses pembayaran (unpaid ataupun partially paid)`;
  }
  get tooltipTitlePaid() {
    return `Data yang telah dibayar merupakan data yang sudah sukses dibayar (paid)`;
  }
}
</script>
