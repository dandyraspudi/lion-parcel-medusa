import { shallowMount, VueWrapper } from "@vue/test-utils";
import EditCurrentRatePeriode from "@/app/ui/views/sales/clients/client-management/component/edit-current-rate-periode.vue";

describe("Test Client Management", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(EditCurrentRatePeriode);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();
    wrapper.vm.startDateSelected(new Date());
    wrapper.vm.endDateSelected(new Date());
    expect(wrapper.vm.priceRateStartDate).toBeDefined();
    expect(wrapper.vm.priceRateEndDate).toBeDefined();
    expect(wrapper.vm.cachePriceRateEndDate).toBeDefined();
  });
});
