import AdvancedFilter from "@/app/ui/views/incoming-process/delivery/components/advance-filter.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import { OptionsClass } from "@/domain/entities/MainApp";

const elem = document.createElement("div");
if (document.body) {
  document.body.appendChild(elem);
}

describe("Test POD Advance Filter", () => {
  const factory = () =>
    mount(AdvancedFilter, {
      props: {
        modelValue: {},
        isDisabled: false
      },
      attachTo: elem,
      global: {
        stubs: {
          CustomDropdown: true
        }
      }
    });
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("static data", () => {
    const wrapper = factory();
    expect(wrapper.vm.filterData).toMatchObject({
      sttType: "",
      paymentMethod: ""
    });
    expect(wrapper.vm.isChevron).toBeFalsy();
    expect(wrapper.vm.openFilter).toBeFalsy();
    expect(wrapper.vm.customDropdownOptions.sttType.length).toBe(3);
    expect(wrapper.vm.customDropdownOptions.paymentMethod.length).toBe(3);
  });

  it("select filter", () => {
    wrapper.vm.onSelectCustomDropdown(
      new OptionsClass({ value: "cod", name: "COD" }),
      "sttType"
    );
    expect(wrapper.vm.customDropdownOpened.sttType).toBeFalsy();
    expect(wrapper.vm.filterData.sttType?.value).toBe("cod");
    expect(wrapper.vm.sumFilter).toBe(1);
    expect(wrapper.emitted()["change"]).toBeDefined();

    wrapper.vm.onSelectCustomDropdown(
      new OptionsClass({ value: "qris", name: "QRIS" }),
      "paymentMethod"
    );
    expect(wrapper.vm.customDropdownOpened.paymentMethod).toBeFalsy();
    expect(wrapper.vm.filterData.paymentMethod?.value).toBe("qris");
    expect(wrapper.vm.sumFilter).toBe(2);
    expect(wrapper.emitted()["change"]).toBeDefined();
  });

  it("reset", () => {
    wrapper.vm.resetFilter();
    expect(wrapper.vm.filterData.sttType).toBe("");
    expect(wrapper.vm.filterData.paymentMethod).toBe("");
    expect(wrapper.emitted()["change"]).toBeDefined();

    wrapper.unmount();
  });
});
