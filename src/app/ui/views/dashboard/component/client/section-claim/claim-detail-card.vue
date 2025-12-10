<template>
  <CardDashboardClient
    title="Detail"
    tooltipTitle="Data yang ditampilkan dimulai dari September 2022"
  >
    <div class="responsive-chart-container">
      <div v-if="isLoading" class="responsive-chart-width">
        <Skeleton height="75%" />
      </div>
      <div v-else class="responsive-chart-width">
        <DonutChart
          :chartSeries="chartData"
          :chartColor="chartColor"
          :chartHeight="chartHeight"
          isShowTotal
          fontSizeValue="16px"
          fontSizeName="10px"
          chartTitle="Total Klaim"
          :class="ableToViewDetail ? 'container-chart' : ''"
          @click="onClickDetail('claim-total')"
        />
      </div>
      <div class="responsive-detail">
        <DetailStatusCardDashboardClient
          class="responsive-width-detail"
          :class="`${index > 0 && 'border-l'}`"
          v-for="(claim, index) in claimPerStatus"
          :key="claim"
          :title="claim.title"
          :loading="isLoading"
          :value="claim.value"
          :color="claim.color"
          :ableToClick="claim.ableToClick"
          @click="onClickDetail(`claim-${claim.type}`)"
        >
          <ProgressBar
            :value="valueProgressBar(claim.value, totalClaim)"
            class="w-full mr-2"
            :startValue="0"
            :endValue="totalClaim"
            :customColor="claim.color"
          />
        </DetailStatusCardDashboardClient>
        <div
          v-if="!isLoading"
          class="col-span-4 px-3 text-12px font-medium text-gray-lp-800"
        >
          *Anda telah berhasil klaim MBG sebesar
          <span class="font-bold">{{ formattedClaimMbg }}</span>
        </div>
      </div>
    </div>
  </CardDashboardClient>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import CardDashboardClient from "@/app/ui/views/dashboard/component/client/component/card-dashboard-client.vue";
import DetailStatusCardDashboardClient from "@/app/ui/views/dashboard/component/client/component/detail-status-card-dashboard-client.vue";
import {
  formatPrice,
  IS_SENDER_ACCOUNT
} from "@/app/infrastructures/misc/Utils";
import ProgressBar from "@/app/ui/components/progress-bar/index.vue";
import DonutChart from "@/app/ui/components/donut-chart/index.vue";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import { CLAIM } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {
    DetailStatusCardDashboardClient,
    CardDashboardClient,
    ProgressBar,
    DonutChart
  }
})
export default class ClaimDetailCard extends Vue {
  mounted() {
    this.fetchClaimDataCorporateDashboard();
    this.checkScreenSize();
    window.addEventListener('resize', this.checkScreenSize)
  }
  async fetchClaimDataCorporateDashboard() {
    this.isLoading = true;
    const response = await DashboardController.getCorporateDashboardDeliveryData(
      {
        path: "/claim/total",
        sttCategory: "",
        cache: true
      }
    );
    this.claimPerStatus[0].value = response.totalClaimSubmitted;
    this.claimPerStatus[1].value = response.totalClaimApproved;
    this.claimPerStatus[2].value = response.totalClaimRejected;
    this.claimPerStatus[3].value = response.totalClaimCompleted;
    this.claimMbg = response.totalClaimMbg;
    this.totalClaim = response.totalClaim;
    this.isLoading = false;
  }

  isLoading = true;
  totalClaim = 0;
  claimPerStatus: Array<any> = [
    {
      title: "Diajukan",
      type: "on_request",
      value: 0,
      loading: false,
      color: "#FFCB01",
      ableToClick: this.ableToViewDetail
    },
    {
      title: "Disetujui",
      type: "on_approved",
      value: 0,
      loading: false,
      color: "#7ACB90",
      ableToClick: this.ableToViewDetail
    },
    {
      title: "Ditolak",
      type: "on_rejected",
      value: 0,
      loading: false,
      color: "#F05C72",
      ableToClick: this.ableToViewDetail
    },
    {
      title: "Selesai",
      type: "on_done",
      value: 0,
      loading: false,
      color: "#8E78DB",
      ableToClick: this.ableToViewDetail
    }
  ];

  // claim mbg
  claimMbg = 0;
  get formattedClaimMbg() {
    return formatPrice(this.claimMbg);
  }
  get chartData() {
    return this.claimPerStatus.map((item: any) => {
      return item.value;
    });
  }
  get chartColor() {
    return this.claimPerStatus.map((item: any) => {
      return item.color;
    });
  }
  valueProgressBar(val: number, maxValue: number) {
    return (val / maxValue) * 100;
  }

  get ableToViewDetail() {
    if (IS_SENDER_ACCOUNT) return true;
    return checkRolePermission(CLAIM.ENABLE);
  }
  onClickDetail(dashboardInfo: string) {
    if (!this.ableToViewDetail) return;
    DashboardController.openNewPageFromDashboardCorporate(dashboardInfo);
  }

  chartHeight = "150"
  checkScreenSize() {
    if (window.innerWidth >= 599) {
      this.chartHeight = "150";
    } else {
      this.chartHeight = "250";
    }
  }
}
</script>
<style scoped>
.container-chart {
  border-radius: 50%;
  width: 128px;
  margin: 2rem auto;
  cursor: pointer;
  @media (max-width: 599px) {
    width: 100%;
    @apply flex justify-center;
  }

  @media (max-width: 700px) {
    width: 100%;
    @apply flex justify-center;
  }

  @media (max-width: 975px) {
    width: 100%;
    @apply flex justify-center;
  }
}
.container-chart:hover {
  background-color: white;
  box-shadow: 0 0 10px #e0e0e0;
  transform: scale(1.05);
}
.responsive-chart-container {
  @apply flex flex-row mt-3;
  @media (max-width: 599px) {
    @apply flex-col;
  }

  @media (max-width: 700px) {
    @apply flex-col;
  }

  @media (max-width: 975px) {
    @apply flex-col;
  }
}
.responsive-chart-width {
  @apply w-52;
  @media (max-width: 599px) {
    @apply w-full flex justify-center;
  }

  @media (max-width: 700px) {
    @apply w-full flex justify-center;
  }

  @media (max-width: 975px) {
    @apply w-full flex justify-center;
  }
}
.responsive-detail {
  @apply grid grid-cols-4 w-full gap-y-6;
  @media (max-width: 599px) {
    display: flex;
    flex-wrap: wrap;
    flex-direction: row;
    @apply grid-cols-2;
  }

  @media (max-width: 700px) {
    display: flex;
    flex-wrap: wrap;
    flex-direction: row;
    @apply grid-cols-2;
  }

  @media (max-width: 975px) {
    display: flex;
    flex-wrap: wrap;
    flex-direction: row;
    @apply grid-cols-2;
  }
}
.responsive-width-detail {
  @apply px-3;
  @media (max-width: 599px) {
    width: 50%;
  }

  @media (max-width: 700px) {
    width: 100%;
  }

  @media (max-width: 975px) {
    width: 100%;
  }
}
.responsive-width-detail:nth-child(odd) {
  @media (max-width: 599px) {
    border: 0;
  }

  @media (max-width: 700px) {
    border: 0;
  }

  @media (max-width: 975px) {
    border: 0;
  }
}
</style>
