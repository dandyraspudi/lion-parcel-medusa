import { shallowMount } from "@vue/test-utils";
import Summary from "@/app/ui/views/cod-delivery/cod-report-reconcile/tabs/components/overall-summary.vue";

describe("test overal summary reconcile cod", () => {
  const factory = () => shallowMount(Summary);

  test("it mounted", () => {
    const wrapper = factory();
    expect(wrapper.vm.listOfSummaryPerStatus).toBeDefined();
    expect(wrapper.vm.totalDataCodDashboard).toBeDefined();
    expect(wrapper.vm.dataPodCollectedCodDashboard).toBeDefined();
    expect(wrapper.vm.dataPodOutstandingCodDashboard).toBeDefined();
    expect(wrapper.vm.statusTotalPodSection).toBeDefined();
    expect(wrapper.vm.statusOutstandingPodSection).toBeDefined();
    expect(wrapper.vm.statusCollectedPodSection).toBeDefined();
    expect(wrapper.vm.dataDexOutstandingCodDashboard).toBeDefined();
    expect(wrapper.vm.dataDexCollectedCodDashboard).toBeDefined();
    expect(wrapper.vm.dataCodRejOutstandingCodDashboard).toBeDefined();
    expect(wrapper.vm.dataCodRejCollectedCodDashboard).toBeDefined();
    expect(wrapper.vm.statusTotalFailedSection).toBeDefined();
    expect(wrapper.vm.statusFailedCodrejOutstandingSection).toBeDefined();
    expect(wrapper.vm.statusCollectedCodrejSection).toBeDefined();
    expect(wrapper.vm.statusFailedDexOustandingSection).toBeDefined();
    expect(wrapper.vm.statusCollectedDexSection).toBeDefined();
  });

  test("it should calculate percentage", () => {
    const wrapper = factory();
    const result = wrapper.vm.calculatePercentage(10, 100);
    expect(result).toBe("10.00");
  })
});
