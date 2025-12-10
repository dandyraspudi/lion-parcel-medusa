import ToggleV2 from "@/app/ui/components/toggle-v2/index.vue";
import { shallowMount } from "@vue/test-utils";

describe("Test Component Toggle V1", () => {
  const props = {
    onChange: jest.fn(),
    isActive: false
  };
  const wrapper = shallowMount(ToggleV2, {
    props: {
      onChange: props.onChange,
      isActive: props.isActive
    }
  });
  test("should render component", () => {
    expect(wrapper.vm.onChange).toBeDefined();
    expect(wrapper.vm.disabled).toBeFalsy();
  });
});

describe("Test Component Toggle V2", () => {
  const props = {
    modelValue: false,
    disabled: false,
    title: "",
    textActive: "",
    textInactive: ""
  };
  const wrapper = shallowMount(ToggleV2, {
    props: {
      modelValue: props.modelValue,
      disabled: props.disabled,
      title: props.title,
      textActive: props.textActive,
      textInactive: props.textInactive
    }
  });
  test("should render component", () => {
    expect(wrapper.vm.modelValue).toBeFalsy();
    expect(wrapper.vm.disabled).toBeDefined();
    expect(wrapper.vm.title).toBeDefined();
    expect(wrapper.vm.textActive).toBeDefined();
    expect(wrapper.vm.textInactive).toBeDefined();
  });
  test("on change model value", () => {
    wrapper.vm.onChange();
    expect(wrapper.vm.modelValue).toBeFalsy();
  });
});
