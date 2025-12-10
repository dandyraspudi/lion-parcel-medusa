import { LocationController } from "@/app/ui/controllers/LocationController";
import AdvancedFilter from "@/app/ui/views/sales/partner-management/advanced-filter.vue";
import { CityData } from "@/domain/entities/Location";
import { mount } from "@vue/test-utils";
import { getCityList } from "../../../mocks/controllers/location-controller";
import { getConsolidatorList } from "../../../mocks/controllers/consolidator-controller";

const elem = document.createElement("div");
if (document.body) {
  document.body.appendChild(elem);
}

describe("Test Partner Management Advance Filter", () => {
  const factory = () =>
    mount(AdvancedFilter, {
      props: {
        modelValue: {},
        isDisabled: false,
      },
      attachTo: elem,
    });
  it("should render advance filter", () => {
    LocationController.cityData.cityData = [new CityData()];
    const wrapper = factory();
    expect(wrapper.text()).toContain("Filter");
  });

  it("should reset filter", () => {
    const wrapper = factory();
    wrapper.vm.resetFilter();
    expect(wrapper.emitted().filter).toBeDefined();
    expect(wrapper.emitted()["update:modelValue"]).toBeDefined();
  });

  it("should fetch origin destination", async () => {
    const wrapper = factory();
    await wrapper.trigger("click");
    await wrapper.vm.fetchOriginDestination("cgk", "code");
    await wrapper.vm.fetchOriginDestination("12", "code");
    await wrapper.vm.fetchOriginDestination("", "name");
    expect(getCityList).toHaveBeenCalled();
    wrapper.unmount();
  });
  it("should fetch consolidator", async () => {
    const wrapper = factory();
    await wrapper.trigger("click");
    await wrapper.vm.fetchListConsolidator("cgk", "code");
    await wrapper.vm.fetchListConsolidator("12", "code");
    await wrapper.vm.fetchListConsolidator("", "name");
    expect(getConsolidatorList).toHaveBeenCalled();
    wrapper.unmount();
  });
});
