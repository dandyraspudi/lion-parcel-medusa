<template>
  <div class="space-y-6 overflow-hidden">
    <div
      v-if="formattedLastSyncDataDashboard"
      class="fixed flex right-6 text-gray-lp-800 text-10px md:text-12px font-normal italic"
      style="top: 3.5rem;"
    >
      <Refresh class="text-red-lp-300 mr-2" />
      Sinkronisasi Data Terakhir {{ formattedLastSyncDataDashboard }}
    </div>
    <section-filter-dashboard @onFilter="reRenderDashboard" />
    <div
      class="overflow-y-auto space-y-6"
      style="height: calc(calc(100vh / var(--viewport-scale)) - 165px)"
      v-if="isShowDashboard"
    >
      <section-delivery-dashboard
        v-if="
          checkActiveSectionDashboard('delivery') && showDashboardPerSection[0]
        "
      />
      <section-cod-dashboard
        v-if="checkActiveSectionDashboard('cod') && showDashboardPerSection[1]"
      />
      <section-shipping-cost-dashboard
        v-if="
          checkActiveSectionDashboard('shipping_cost') &&
            showDashboardPerSection[2]
        "
      />
      <section-claim-dashboard
        v-if="
          checkActiveSectionDashboard('claim') && showDashboardPerSection[3]
        "
      />
      <section-delivery-performance-dashboard
        v-if="
          checkActiveSectionDashboard('performance') &&
            showDashboardPerSection[4]
        "
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { defineAsyncComponent } from "@vue/runtime-core";
import SectionFilterDashboard from "@/app/ui/views/dashboard/component/client/section-filter-dashboard.vue";
import Refresh from "@/app/ui/components/icons/modules/refresh.vue";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
const SectionDeliveryDashboard = defineAsyncComponent(() =>
  import("@/app/ui/views/dashboard/component/client/section-delivery/index.vue")
);
const SectionCodDashboard = defineAsyncComponent(() =>
  import("@/app/ui/views/dashboard/component/client/section-cod/index.vue")
);
const SectionShippingCostDashboard = defineAsyncComponent(() =>
  import(
    "@/app/ui/views/dashboard/component/client/section-shipping-cost/index.vue"
  )
);
const SectionClaimDashboard = defineAsyncComponent(() =>
  import("@/app/ui/views/dashboard/component/client/section-claim/index.vue")
);
const SectionDeliveryPerformanceDashboard = defineAsyncComponent(() =>
  import(
    "@/app/ui/views/dashboard/component/client/section-delivery-performance/index.vue"
  )
);
@Options({
  components: {
    Refresh,
    SectionDeliveryPerformanceDashboard,
    SectionClaimDashboard,
    SectionShippingCostDashboard,
    SectionCodDashboard,
    SectionDeliveryDashboard,
    SectionFilterDashboard
  }
})
export default class DashboardClient extends Vue {
  mounted() {
    this.getLastSyncDataDashboard();
  }
  checkActiveSectionDashboard(section: string) {
    const configCorporateDashboard =
      process.env.VUE_APP_CONFIG_CORPORATE_DASHBOARD;
    if (!configCorporateDashboard) return false;
    return configCorporateDashboard.includes(section);
  }

  loadLastSyncCorporateDashboard = true;
  lastSyncCorporateDashboard = "";
  async getLastSyncDataDashboard() {
    this.loadLastSyncCorporateDashboard = true;
    const response = await DashboardController.getCorporateDashboardLastSyncData();
    this.lastSyncCorporateDashboard = response.lastUpdatedAt;
    this.loadLastSyncCorporateDashboard = false;
  }
  get formattedLastSyncDataDashboard() {
    if (!this.lastSyncCorporateDashboard) return "";
    return this.$moment(this.lastSyncCorporateDashboard).format(
      "DD MMMM YYYY, HH:mm"
    );
  }

  isShowDashboard = false;
  showDashboardPerSection: Array<boolean> = [false, false, false, false, false];
  reRenderDashboard() {
    this.isShowDashboard = false;
    this.$nextTick(() => {
      this.isShowDashboard = true;
    });
    for (const index in this.showDashboardPerSection) {
      setTimeout(() => {
        this.showDashboardPerSection[Number(index)] = true;
      }, 150 * Number(index));
    }
  }
}
</script>
