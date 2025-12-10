import { shallowMount } from "@vue/test-utils";
import CommissionConfigurationTab from "@/app/ui/views/commission-configuration/index.vue";

describe("Commission Configuration Tab", () => {
  test("successfully rendered commission configuraiton tab", () => {
    const wrapper = shallowMount(CommissionConfigurationTab);
    expect(wrapper).toBeTruthy();
  });
});
