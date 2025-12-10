import { shallowMount, VueWrapper } from "@vue/test-utils";
import CustomDropdown from "@/app/ui/components/custom-dropdown/index.vue";

describe("Test Custom Dropdown Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(CustomDropdown, {
      props: {
        isDisabled: false,
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render custom dropdown successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  test("should set openSelect to true when call expandSelect and isDisabled is false", () => {
    wrapper.vm.expandSelect();
    expect(wrapper.vm.openSelect).toBeTruthy();
  });

  test("should set openSelect to false when call closeSelect and isDisabled is false", () => {
    wrapper.vm.closeSelect();
    expect(wrapper.vm.openSelect).toBeFalsy();
  });

  test("should return correct isActive value", () => {
    const option = {
      value: "value"
    };
    expect(wrapper.vm.isActive(option)).toBeFalsy();
  });

  test("should call closeSelect when call onSelect", () => {
    const option = {
      value: "value"
    };
    wrapper.vm.onSelect(option);
    expect(wrapper.vm.openSelect).toBeFalsy();
  });
});