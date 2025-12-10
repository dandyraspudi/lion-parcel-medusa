import { shallowMount } from "@vue/test-utils";
import CheckBoxV2 from "./index.vue";
import { nextTick } from "vue";
import Checkbox from "primevue/checkbox";

let warnMock: ReturnType<typeof jest.spyOn>;

beforeAll(() => {
  warnMock = jest.spyOn(console, 'warn').mockImplementation(() => {});
});

describe("component CheckBoxV2/index.vue", () => {
  it("should render with default props", async () => {
    const wrapper = shallowMount(CheckBoxV2, {
      props: {
        value: false
      }
    });
    await nextTick();

    expect(wrapper.find(".p-field-checkbox").exists()).toBe(true);
    expect(wrapper.find(".text-left").exists()).toBe(true);
    expect(wrapper.find(".font-semibold").exists()).toBe(true);
    expect(wrapper.find(".text-px").exists()).toBe(true);
  });

  it("should render with custom props", async () => {
    const props = {
      value: true,
      disabled: true,
      label: "Test Label",
      hint: "Test Hint",
      textSize: 14,
      keyName: "test-key",
      labelWeight: "bold",
      className: "custom-checkbox"
    };

    const wrapper = shallowMount(CheckBoxV2, {
      props
    });
    await nextTick();

    expect(wrapper.find(`.${props.className}`).exists()).toBe(true);
    expect(wrapper.text()).toContain(props.label);
    expect(wrapper.text()).toContain(props.hint);
    expect(wrapper.find(`[id="${props.keyName}"]`).exists()).toBe(true);
    expect(wrapper.find(`[class*="font-${props.labelWeight}"]`).exists()).toBe(true);
    expect(wrapper.find(`[class*="xxl:text-${props.textSize}px"]`).exists()).toBe(true);
  });

  it("should hide hint when not provided", async () => {
    const props = {
      label: "Test Label",
      hint: ""
    };

    const wrapper = shallowMount(CheckBoxV2, {
      props
    });
    await nextTick();

    expect(wrapper.find(".text-gray-lp-500").isVisible()).toBe(false);
  });

  it("should emit update:value event when checkbox is clicked", async () => {
    const props = {
      value: false,
      label: "Test Label"
    };

    const wrapper = shallowMount(CheckBoxV2, {
      props
    });

    await wrapper.findComponent(Checkbox).vm.$emit("change");
    expect(wrapper.emitted("update:value")).toBeTruthy();
  });

  it("should handle disabled state", async () => {
    const props = {
      value: false,
      disabled: true,
      label: "Disabled Checkbox"
    };

    const wrapper = shallowMount(CheckBoxV2, {
      props
    });
    await nextTick();

    const checkbox = wrapper.findComponent(Checkbox);
    expect(checkbox.attributes("disabled")).toBe("true");
  });

  it("should reset to default state when setDefault is called", async () => {
    const wrapper = shallowMount(CheckBoxV2, {
      props: {
        value: true
      }
    });

    await wrapper.vm.setDefault();
    await nextTick();

    expect(wrapper.vm.valueChecked).toBe(false);
  });

  it("should apply custom className with text-left", async () => {
    const props = {
      className: "custom-checkbox-class"
    };

    const wrapper = shallowMount(CheckBoxV2, {
      props
    });
    await nextTick();

    const container = wrapper.find("div");
    expect(container.classes()).toContain(props.className);
    expect(container.classes()).toContain("text-left");
  });

  it("should handle different text sizes for different breakpoints", async () => {
    const props = {
      textSize: 16,
      label: "Test Label"
    };

    const wrapper = shallowMount(CheckBoxV2, {
      props
    });
    await nextTick();

    const label = wrapper.find("label");
    expect(label.classes()).toContain("text-px");
    expect(label.classes()).toContain(`xxl:text-${props.textSize}px`);
  });
});

afterAll(() => {
  warnMock?.mockRestore();
});