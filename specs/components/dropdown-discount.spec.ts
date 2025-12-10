import { shallowMount, VueWrapper } from "@vue/test-utils";
import DiscountDropdown from "@/app/ui/components/dropdown-discount/index.vue";

describe("Test Dropdown Discount Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(DiscountDropdown, {
      props: {
        modelValue: [{
          name: "default",
          discount: 0
        }]
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render dropdown discount successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should return correct selectedValue value", () => {
    const selectedValue = {
      name: "Custom"
    };
    expect(JSON.stringify(wrapper.vm.selectedValue)).toBe(JSON.stringify([selectedValue]));
  });

  test("should return correct parseDefaultValue value", () => {
    expect(wrapper.vm.parseDefaultValue).toBe("Default");
  });

  test("should return correct watchModelValue value", () => {
    expect(wrapper.vm.watchModelValue).toBe("");
  });

  test("should emit change when call onChange", () => {
    const selectedValue = {
      name: "Custom"
    };
    wrapper.vm.onChange();
    expect(JSON.stringify(wrapper.emitted().change)).toBe(JSON.stringify([[[selectedValue]]]));
  });

  test("should emit change when call onChangeValueDiscount", () => {
    const selectedValue = {
      name: "Custom"
    };
    wrapper.vm.onChangeValueDiscount(selectedValue);
    expect(JSON.stringify(wrapper.emitted().change)).toBe(JSON.stringify([[selectedValue]]));
  });
});