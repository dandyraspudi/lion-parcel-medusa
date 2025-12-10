import { mount } from "@vue/test-utils";
import DashboardClient from "@/app/ui/views/dashboard/component/client/index.vue";
import { getCorporateDashboardLastSyncData } from "../../../../mocks/controllers/dashboard-controller";

import SectionDeliveryDashboard from "@/app/ui/views/dashboard/component/client/section-delivery/index.vue";
import SectionCodDashboard from "@/app/ui/views/dashboard/component/client/section-cod/index.vue";
import SectionShippingCostDashboard from "@/app/ui/views/dashboard/component/client/section-shipping-cost/index.vue";
import SectionClaimDashboard from "@/app/ui/views/dashboard/component/client/section-claim/index.vue";
import SectionDeliveryPerformanceDashboard from "@/app/ui/views/dashboard/component/client/section-delivery-performance/index.vue";

describe('Test Dashboard Client Component', () => {
  const factory = () => mount(DashboardClient);

  test("should render dashboard client component", () => {
    factory();
    expect(getCorporateDashboardLastSyncData).toHaveBeenCalled();
  });

  test("should mount SectionDeliveryDashboard", () => {
    process.env = Object.assign(process.env, {
      VUE_APP_CONFIG_CORPORATE_DASHBOARD: "delivery"
    });
    const wrapper = factory();
    wrapper.vm.checkActiveSectionDashboard('delivery');
    wrapper.vm.showDashboardPerSection = [true, false, false, false, false];
    expect(SectionDeliveryDashboard).toBeDefined();
  });

  test("should mount SectionCodDashboard", () => {
    process.env = Object.assign(process.env, {
      VUE_APP_CONFIG_CORPORATE_DASHBOARD: "cod"
    });
    const wrapper = factory();
    wrapper.vm.checkActiveSectionDashboard('cod');
    wrapper.vm.showDashboardPerSection = [false, true, false, false, false];
    expect(SectionCodDashboard).toBeDefined();
  });

  test("should mount SectionShippingCostDashboard", () => {
    process.env = Object.assign(process.env, {
      VUE_APP_CONFIG_CORPORATE_DASHBOARD: "shipping_cost"
    });
    const wrapper = factory();
    wrapper.vm.checkActiveSectionDashboard('shipping_cost');
    wrapper.vm.showDashboardPerSection = [false, false, true, false, false];
    expect(SectionShippingCostDashboard).toBeDefined();
  });

  test("should mount SectionClaimDashboard", () => {
    process.env = Object.assign(process.env, {
      VUE_APP_CONFIG_CORPORATE_DASHBOARD: "claim"
    });
    const wrapper = factory();
    wrapper.vm.checkActiveSectionDashboard('claim');
    wrapper.vm.showDashboardPerSection = [false, false, false, true, false];
    expect(SectionClaimDashboard).toBeDefined();
  });

  test("should mount SectionDeliveryPerformanceDashboard", () => {
    process.env = Object.assign(process.env, {
      VUE_APP_CONFIG_CORPORATE_DASHBOARD: "performance"
    });
    const wrapper = factory();
    wrapper.vm.checkActiveSectionDashboard('performance');
    wrapper.vm.showDashboardPerSection = [false, false, false, false, true];
    expect(SectionDeliveryPerformanceDashboard).toBeDefined();
  });
});
