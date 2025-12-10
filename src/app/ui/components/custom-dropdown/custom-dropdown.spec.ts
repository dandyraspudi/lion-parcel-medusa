import { shallowMount } from "@vue/test-utils";
import CustomDropdown from "./index.vue";
import { nextTick } from "vue";

let warnMock: ReturnType<typeof jest.spyOn>;

beforeAll(() => {
  warnMock = jest.spyOn(console, 'warn').mockImplementation(() => { });
});

describe("component CustomDropdown/index.vue", () => {
  it("should render with default props", async () => {
    const wrapper = shallowMount(CustomDropdown, {
      props: {
        modelValue: { name: "", value: "" }
      }
    });
    await nextTick();

    expect(wrapper.find(".w-full").exists()).toBe(true);
    expect(wrapper.find(".h-10").exists()).toBe(true);
    expect(wrapper.find(".rounded").exists()).toBe(true);
    expect(wrapper.find(".text-gray-lp-600").exists()).toBe(true);
  });

  it("should render with custom styles and classes", async () => {
    const props = {
      modelValue: { name: "", value: "" },
      customValueStyle: "custom-value",
      customChevronStyle: "custom-chevron",
      customOptionStyle: "custom-option",
      customClassHeight: "custom-height",
      customClassExpand: "custom-expand"
    };

    const wrapper = shallowMount(CustomDropdown, {
      props
    });
    await nextTick();

    expect(wrapper.find(`.${props.customValueStyle}`).exists()).toBe(true);
    expect(wrapper.find(`.${props.customClassHeight}`).exists()).toBe(true);
  });

  it("should handle disabled state", async () => {
    const props = {
      modelValue: { name: "", value: "" },
      isDisabled: true
    };

    const wrapper = shallowMount(CustomDropdown, {
      props
    });
    await nextTick();

    expect(wrapper.find(".cursor-not-allowed").exists()).toBe(true);
    expect(wrapper.find(".text-gray-lp-600").exists()).toBe(true);
  });

  it("should render options and handle selection", async () => {
    const props = {
      modelValue: { name: "", value: "" },
      options: [
        { name: "Option 1", value: "1" },
        { name: "Option 2", value: "2" }
      ]
    };

    const wrapper = shallowMount(CustomDropdown, {
      props
    });

    // Open dropdown
    await wrapper.find(".cursor-pointer").trigger("click");
    await nextTick();

    const options = wrapper.findAll(".options > div");
    expect(options).toHaveLength(2);
    expect(options[0].text()).toBe("Option 1");

    // Select option
    await options[0].trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]?.[0]).toEqual(props.options[0]);
  });

  it("should handle custom width and height", async () => {
    const props = {
      modelValue: { name: "", value: "" },
      isCustomWidth: true,
      customClassHeight: "custom-height"
    };

    const wrapper = shallowMount(CustomDropdown, {
      props
    });
    await nextTick();

    expect(wrapper.find(`.${props.customClassHeight}`).exists()).toBe(true);
  });

  it("should show error state", async () => {
    const props = {
      modelValue: { name: "", value: "" },
      error: true,
      errorCaption: "Error message"
    };

    const wrapper = shallowMount(CustomDropdown, {
      props
    });
    await nextTick();

    const errorDiv = wrapper.find(".text-red-lp-100");
    expect(errorDiv.exists()).toBe(true);
    expect(errorDiv.text()).toBe(props.errorCaption);
  });

  it("should handle expand upwards", async () => {
    const props = {
      modelValue: { name: "", value: "" },
      expandUpwards: true
    };

    const wrapper = shallowMount(CustomDropdown, {
      props
    });

    await wrapper.find(".cursor-pointer").trigger("click");
    await nextTick();

    expect(wrapper.find(".border-b-0.rounded-t").exists()).toBe(true);
  });

  it("should prevent unselect when configured", async () => {
    const props = {
      modelValue: { name: "Option 1", value: "1" },
      preventUnselect: true,
      selectedItem: { name: "Option 1", value: "1" },
      options: [{ name: "Option 1", value: "1" }]
    };

    const wrapper = shallowMount(CustomDropdown, {
      props
    });

    await wrapper.find(".cursor-pointer").trigger("click");
    await nextTick();

    await wrapper.find(".options > div").trigger("click");
    expect(wrapper.emitted("update:modelValue")?.[0]?.[0]).toStrictEqual(props.selectedItem)
  });

  it("should show counter when provided", async () => {
    const props = {
      modelValue: { name: "", value: "" },
      counter: 5
    };

    const wrapper = shallowMount(CustomDropdown, {
      props
    });
    await nextTick();

    const counterSpan = wrapper.find(".text-red-lp-100");
    expect(counterSpan.exists()).toBe(true);
    expect(counterSpan.text()).toBe(`(${props.counter})`);
  });
});

afterAll(() => {
  warnMock?.mockRestore();
});