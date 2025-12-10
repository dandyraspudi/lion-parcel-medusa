<template>
  <CardDashboardClient :loading="isLoading" title="Alasan Ditolak">
    <div class="mt-3 grid grid-cols-2 gap-3">
      <template v-for="(rejectedReason, index) in claimReasons" :key="index">
        <div
          class="text-12px text-black-lp-300 font-normal whitespace-nowrap overflow-hidden overflow-ellipsis"
        >
          {{ rejectedReason.reason }}
        </div>
        <ProgressBar
          :value="valueProgressBar(rejectedReason.count, maxValueClaimReasons)"
          :realValue="rejectedReason.count"
          class="w-full mr-2"
          :startValue="0"
          :endValue="maxValueClaimReasons"
          :customColor="claimReasonsColor[index]"
          multipleBar
        />
      </template>
    </div>
  </CardDashboardClient>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import CardDashboardClient from "@/app/ui/views/dashboard/component/client/component/card-dashboard-client.vue";
import ProgressBar from "@/app/ui/components/progress-bar/index.vue";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { ClaimReason } from "@/domain/entities/Dashboard";

@Options({
  components: {
    CardDashboardClient,
    ProgressBar
  }
})
export default class ClaimRejectedReasonCard extends Vue {
  mounted() {
    this.fetchClaimReason();
  }

  isLoading = true;
  claimReasons: ClaimReason[] = [];
  claimReasonsColor: Array<string> = [
    "#51B6D5",
    "#F05C72",
    "#36B37E",
    "#8E78DB",
    "#FAB713"
  ];
  get maxValueClaimReasons() {
    return this.claimReasons.reduce((a, b) => {
      return a + b.count;
    }, 0);
  }
  async fetchClaimReason() {
    this.isLoading = true;
    const response = await DashboardController.getCorporateDashboardDeliveryData(
      {
        path: "/claim/reasons",
        sttCategory: "",
        cache: true
      }
    );
    this.claimReasons = response.claimReasons.slice(0, 5);
    this.isLoading = false;
  }
  valueProgressBar(val: number, maxValue: number) {
    return Math.floor((val / maxValue) * 100);
  }
}
</script>
