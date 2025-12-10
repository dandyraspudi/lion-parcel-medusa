import { shallowMount } from "@vue/test-utils";
import Dialog from "./index.vue";
import { nextTick } from "vue";

let warnMock: ReturnType<typeof jest.spyOn>;

beforeAll(() => {
  warnMock = jest.spyOn(console, 'warn').mockImplementation(() => {});
});

describe("component Dialog/index.vue", () => {
  it("should not render when modelValue is false", async () => {
    const wrapper = shallowMount(Dialog, {
      props: {
        modelValue: false
      }
    });
    await nextTick();

    expect(wrapper.find(".bg-overlay").exists()).toBe(false);
  });

  it("should render with default props when modelValue is true", async () => {
    const wrapper = shallowMount(Dialog, {
      props: {
        modelValue: true
      }
    });
    await nextTick();

    expect(wrapper.find(".bg-overlay").exists()).toBe(true);
    expect(wrapper.find(".bg-white").exists()).toBe(true);
    expect(wrapper.find(".rounded-lg").exists()).toBe(true);
    expect(wrapper.find(".px-8").exists()).toBe(true);
    expect(wrapper.find(".py-3").exists()).toBe(true);
    expect(wrapper.find(".overflow-hidden").exists()).toBe(true);
    expect(wrapper.find(".font-semibold").exists()).toBe(true);
    expect(wrapper.find(".rounded-b-md").exists()).toBe(false);
  });

  it("should render with title", async () => {
    const props = {
      modelValue: true,
      title: "Test Dialog"
    };

    const wrapper = shallowMount(Dialog, {
      props
    });
    await nextTick();

    expect(wrapper.find(".font-semibold").text()).toBe(props.title);
    expect(wrapper.find(".border-b").exists()).toBe(true);
    expect(wrapper.find(".border-gray-lp-400").exists()).toBe(true);
  });

  it("should handle custom body class", async () => {
    const props = {
      modelValue: true,
      customBody: "custom-body-class px-10 py-5"
    };

    const wrapper = shallowMount(Dialog, {
      props
    });
    await nextTick();

    const bodyDiv = wrapper.find(".dialog");
    expect(bodyDiv.classes()).toContain("custom-body-class");
    expect(bodyDiv.classes()).toContain("px-10");
    expect(bodyDiv.classes()).toContain("py-5");
  });

  it("should handle custom height", async () => {
    const props = {
      modelValue: true,
      customHeight: "500px"
    };

    const wrapper = shallowMount(Dialog, {
      props
    });
    await nextTick();

    const bodyDiv = wrapper.find(".dialog");
    expect(bodyDiv.attributes("style")).toContain(props.customHeight);
    expect(bodyDiv.classes()).toContain("scroll-height-modal");
  });

  it("should render footer when enabled", async () => {
    const props = {
      modelValue: true,
      footer: true
    };
    const slots = {
      footer: "Footer content"
    };

    const wrapper = shallowMount(Dialog, {
      props,
      slots
    });
    await nextTick();

    const footerDiv = wrapper.find(".rounded-b-md");
    expect(footerDiv.exists()).toBe(true);
    expect(footerDiv.text()).toBe(slots.footer);
    expect(footerDiv.classes()).toContain("bg-gray-lp-700");
  });

  it("should handle showOverflow prop", async () => {
    const props = {
      modelValue: true,
      showOverflow: true
    };

    const wrapper = shallowMount(Dialog, {
      props
    });
    await nextTick();

    expect(wrapper.find(".overflow-hidden").exists()).toBe(false);
    expect(wrapper.find(".overflow-y-auto").exists()).toBe(true);
  });

  it("should hide header when disabled", async () => {
    const props = {
      modelValue: true,
      header: false
    };

    const wrapper = shallowMount(Dialog, {
      props
    });
    await nextTick();

    expect(wrapper.find(".font-semibold").exists()).toBe(false);
    expect(wrapper.find("img[alt='close']").exists()).toBe(false);
  });

  it("should emit update:modelValue when close button is clicked", async () => {
    const props = {
      modelValue: true
    };

    const wrapper = shallowMount(Dialog, {
      props
    });
    await nextTick();

    await wrapper.find("img[alt='close']").trigger("click");
    expect(wrapper.emitted("update:modelValue")).toBeTruthy();
    expect(wrapper.emitted("update:modelValue")[0]).toEqual([false]);
  });

  it("should emit update:modelValue when clicking outside", async () => {
    const props = {
      modelValue: true
    };

    const wrapper = shallowMount(Dialog, {
      props
    });
    await nextTick();

    await wrapper.find(".bg-overlay").trigger("click");
    expect(wrapper.emitted("update:modelValue")).toBeTruthy();
    expect(wrapper.emitted("update:modelValue")[0]).toEqual([false]);
  });

  it("should not close when persistent is true", async () => {
    const props = {
      modelValue: true,
      persistent: true
    };

    const wrapper = shallowMount(Dialog, {
      props
    });
    await nextTick();

    await wrapper.find(".bg-overlay").trigger("click");
    expect(wrapper.emitted("update:modelValue")).toBeFalsy();
  });

  it("should call onReset when dialog is closed", async () => {
    const onResetMock = jest.fn();
    const props = {
      modelValue: true,
      onReset: onResetMock
    };

    const wrapper = shallowMount(Dialog, {
      props
    });
    await nextTick();

    await wrapper.find("img[alt='close']").trigger("click");
    expect(onResetMock).toHaveBeenCalled();
  });

  it("should handle ESC key to close dialog", async () => {
    const props = {
      modelValue: true
    };

    const wrapper = shallowMount(Dialog, {
      props
    });
    await nextTick();

    await wrapper.find("[tabindex='0']").trigger("keyup.esc");
    expect(wrapper.emitted("update:modelValue")).toBeTruthy();
    expect(wrapper.emitted("update:modelValue")[0]).toEqual([false]);
  });

  it("should render custom content in slot", async () => {
    const props = {
      modelValue: true
    };
    const slots = {
      default: "Dialog content"
    };

    const wrapper = shallowMount(Dialog, {
      props,
      slots
    });
    await nextTick();

    expect(wrapper.find(".dialog").text()).toBe(slots.default);
  });
});

afterAll(() => {
  warnMock?.mockRestore();
});