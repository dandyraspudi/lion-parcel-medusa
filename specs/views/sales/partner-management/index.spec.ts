import PartnerManagementIndex from "@/app/ui/views/sales/partner-management/index.vue";
import PartnerManagementDetail from "@/app/ui/views/sales/partner-management/detail.vue";
import { mount, shallowMount } from "@vue/test-utils";

describe("Test Partner Management Index", () => {
  const wrapper = mount(PartnerManagementIndex);

  it("should render partner management", () => {
    expect(wrapper.text()).toContain("Consolidator");
    expect(wrapper.text()).toContain("Sub Consolidator");
    expect(wrapper.text()).toContain("POS");
  });

  it("should push router when change tabs", () => {
    wrapper.vm.changeTabs("consolidator");
    expect(wrapper.vm.$router.push).toHaveBeenCalledWith({
      name: "consolidator",
    });
    wrapper.vm.changeTabs("sub-consolidator");
    expect(wrapper.vm.$router.push).toHaveBeenCalledWith({
      name: "sub-consolidator",
    });
    wrapper.vm.changeTabs("pos");
    expect(wrapper.vm.$router.push).toHaveBeenCalledWith({
      name: "pos",
    });
  });
});

describe("Test Partner Management Detail", () => {
  const mockRoute = {
    params: {
      id: 12,
    },
  };
  const wrapper = shallowMount(PartnerManagementDetail, {
    global: {
      mocks: {
        $route: mockRoute,
      },
    },
  });
  it("should render Partner Management Detail", () => {
    expect(wrapper.vm.id).toBe(mockRoute.params.id);
  });
});
