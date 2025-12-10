import { shallowMount } from "@vue/test-utils";
import AdvancedFilter from "@/app/ui/views/integration-monitoring/component/advanced-filter/index.vue";
import CustomDropdown from "@/app/ui/components/custom-dropdown/index.vue";

const factory = (values = {}) => {
    return shallowMount(AdvancedFilter, {
        props: {
          ...values
        }
    });
}

describe("AdvancedFilter", () => {
    
  it("should toggle filter on click", async () => {
    const wrapper = factory();

    // the filter is closed by default
    expect(wrapper.vm.openFilter).toBe(false);

    // click on the filter header to open it
    await wrapper.find(".bg-white").trigger("click");
    expect(wrapper.vm.openFilter).toBe(true);

    // click again to close the filter
    await wrapper.find(".bg-white").trigger("click");
    expect(wrapper.vm.openFilter).toBe(false);
  })

  it("should emit opened event when filter is toggled", async () => {
    const wrapper = factory();

    // the filter is closed by default
    expect(wrapper.vm.openFilter).toBe(false);

    // click on the filter header to open it
    await wrapper.find(".bg-white").trigger("click");
    expect(wrapper.emitted("opened")?.[0]).toEqual([true]);

    // click again to close the filter
    await wrapper.find(".bg-white").trigger("click");
    expect(wrapper.emitted("opened")?.[1]).toEqual([false]);
  })

  it("when isDisabled prop is true", async () => {
    const wrapper = factory({
        isDisabled: true
    });

    // check that filter is disabled
    expect(wrapper.vm.isDisabled).toBe(true);
    expect(wrapper.find(".opacity-50").exists()).toBe(true);

    // try to open filter
    await wrapper.find(".bg-white").trigger("click");
    expect(wrapper.find(".bg-white").classes()).toContain("rounded");
    expect(wrapper.vm.openFilter).toBe(true);
  });

  it("when isDisabled prop is false", async () => {
    const wrapper = factory({
        isDisabled: false
    });

    // mock filterData
    wrapper.vm.filterData = {
        suffix: ["test1", "test2"],
        status: []
    }

    // mount custom dropdown
    const wrapperCustomDropdown = shallowMount(CustomDropdown);

    // check that filter is enable
    expect(wrapper.vm.isDisabled).toBe(false);
    expect(wrapper.find(".opacity-50").exists()).toBe(false);

    
    await wrapper.find(".bg-white").trigger("click");
    expect(wrapper.find(".bg-white").classes()).toContain("rounded-t");
    expect(wrapper.vm.openFilter).toBe(true);
    expect(wrapper.vm.isScroll).toBe(false);
    expect(wrapper.find(".select").isVisible()).toBe(true);
    expect(wrapperCustomDropdown.exists()).toBe(true);
    expect(wrapper.vm.suffixOptions.length).toBe(10);
    expect(wrapperCustomDropdown.exists()).toBe(true);
    expect(wrapper.vm.statusOptions.length).toBe(3);
    expect(wrapper.vm.sumFilter).toBe(wrapper.vm.filterData.suffix.length + wrapper.vm.filterData.status.length);
    expect(wrapper.find(".text-red-lp-100").element.innerHTML).toBe(`(${wrapper.vm.filterData.suffix.length + wrapper.vm.filterData.status.length})`);
    expect(wrapper.find(".inset-y-0").find("img").element.className).toContain("arrow-red");
    
    // onChange function 
    await wrapper.vm.onChange();
    expect(wrapper.emitted("change")?.[0]).toEqual([wrapper.vm.filterData]);
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([wrapper.vm.filterData]);

    // resetfilter function 
    await wrapper.vm.resetfilter();
    expect(wrapper.vm.filterData.suffix).toEqual([]);
    expect(wrapper.vm.filterData.status).toEqual([]);
    expect(wrapper.vm.resetSelectSearch).toEqual(1);
    expect(wrapper.emitted("reset")?.[0]).toEqual([""]);
  });

  it("when isDisabled prop is false and isScroll is true", async () => {
    const wrapper = factory({
        isDisabled: false,
        isScroll: true
    });

    expect(wrapper.find(".select").classes()).toContain("overflow-y-auto");
  })

  it("shows the reset button when there are filters selected and function on click to make isChevron is true", async () => {
    const wrapper = factory({
        sumFilter: 2,
    });
    wrapper.vm.openFilter = false;
    expect(wrapper.vm.openFilter).toBe(false);
    expect(wrapper.find(".inset-y-0").find("img").element.alt).toBe("down")
    
    // turn isChevron into true
    await wrapper.find(".inset-y-0").find("img").trigger("click");
    expect(wrapper.vm.isChevron).toBe(true);

    await wrapper.trigger("click");
    expect(wrapper.vm.openFilter).toBe(true);
    expect(wrapper.emitted("opened")?.[0]).toEqual([true]);

    await wrapper.find(".bg-white").trigger("click");
    expect(wrapper.find(".text-red-lp-100").isVisible()).toBe(true);
  });
})