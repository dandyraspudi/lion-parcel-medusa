import { shallowMount } from "@vue/test-utils";
import Summary from "@/app/ui/views/cod-delivery/cod-report-reconcile/tabs/report-pic-shuttle.vue";

describe("test report pic shuttle", () => {
  const factory = () => shallowMount(Summary);

  test("it mounted", () => {
    const wrapper = factory();
    expect(wrapper.vm.dataProfile).toBeDefined();
    expect(wrapper.vm.accountType).toBeDefined();
    expect(wrapper.vm.cityCodes).toBeDefined();
  });

});
