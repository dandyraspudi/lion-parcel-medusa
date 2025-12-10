import { shallowMount } from "@vue/test-utils";
import Summary from "@/app/ui/views/dashboard/cod-dashboard/component/overall-summary-section.vue";

import { getLastSyncCOD } from "../../../../../mocks/controllers/dashboard-controller";

describe("test overal summary section", () => {
  const factory = () => shallowMount(Summary);

  test("it mounted", () => {
    const wrapper = factory();
    expect(wrapper.vm.listOfSummaryPerStatus).toBeDefined();
    expect(wrapper.vm.totalDataCodDashboard).toBeDefined();
    expect(wrapper.vm.dataDelCollectedCodDashboard).toBeDefined();
    expect(wrapper.vm.dataPodCollectedCodDashboard).toBeDefined();
    expect(wrapper.vm.dataDexCollectedCodDashboard).toBeDefined();
    expect(wrapper.vm.dataCodRejCollectedCodDashboard).toBeDefined();
    expect(wrapper.vm.dataDelOutstandingCodDashboard).toBeDefined();
    expect(wrapper.vm.dataPodOutstandingCodDashboard).toBeDefined();
    expect(wrapper.vm.dataDexOutstandingCodDashboard).toBeDefined();
    expect(wrapper.vm.dataCodRejOutstandingCodDashboard).toBeDefined();
    expect(wrapper.vm.statusDelSection).toBeDefined();
    expect(wrapper.vm.statusTotalPodSection).toBeDefined();
    expect(wrapper.vm.statusOutstandingPodSection).toBeDefined();
    expect(wrapper.vm.statusCollectedPodSection).toBeDefined();
    expect(wrapper.vm.statusTotalFailedSection).toBeDefined();
    expect(wrapper.vm.statusFailedCodrejOutstandingSection).toBeDefined();
    expect(wrapper.vm.statusCollectedCodrejSection).toBeDefined();
    expect(wrapper.vm.statusFailedDexOustandingSection).toBeDefined();
    expect(wrapper.vm.statusCollectedDexSection).toBeDefined();
    expect(wrapper.vm.statusCollectedDexSection).toBeDefined();
  });

  test("it should get last sync data dashboard", async () => {
    const wrapper = factory();
    wrapper.vm.getLastSyncDataDashboard();
    expect(getLastSyncCOD).toBeCalled();
  });
});
