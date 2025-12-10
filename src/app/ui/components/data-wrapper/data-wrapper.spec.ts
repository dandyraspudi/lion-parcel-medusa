import { shallowMount } from "@vue/test-utils";
import DataWrapper from "./index.vue";
import { nextTick } from "vue";

let warnMock: ReturnType<typeof jest.spyOn>;

beforeAll(() => {
  warnMock = jest.spyOn(console, 'warn').mockImplementation(() => { });
});

// Add OverlayPanel mock component
const OverlayPanelStub = {
  name: 'OverlayPanel',
  template: '<div class="overlay-panel" :style="$attrs.style"><slot /></div>',
  methods: {
    toggle: jest.fn()
  }
};

describe("component DataWrapper/index.vue", () => {
  const mockT = jest.fn((key) => key);

  it("should render with default props", async () => {
    const wrapper = shallowMount(DataWrapper, {
      global: {
        mocks: {
          $t: mockT
        }
      }
    });
    await nextTick();

    expect(wrapper.find(".text-gray-lp-300").exists()).toBe(true);
    expect(wrapper.find(".text-12px").exists()).toBe(true);
    expect(wrapper.find(".font-normal").exists()).toBe(true);
  });

  it("should render with custom styling props", async () => {
    const props = {
      customClass: "custom-wrapper",
      customStyleValue: "custom-value",
      fontSize: 14,
      value: "Test Value",
      caption: "Test Caption",
      label: "Test Label"
    };

    const wrapper = shallowMount(DataWrapper, {
      props,
      global: {
        mocks: {
          $t: mockT
        }
      }
    });
    await nextTick();

    expect(wrapper.find(`.${props.customClass}`).exists()).toBe(true);
    expect(wrapper.find(`.${props.customStyleValue}`).exists()).toBe(true);
    expect(wrapper.text()).toContain(props.value);
    expect(wrapper.text()).toContain(props.caption);
    expect(wrapper.text()).toContain(props.label);
  });

  it("should handle optional and suffix display", async () => {
    const props = {
      optional: true,
      suffix: "Test Suffix",
      label: "Test Label"
    };

    const wrapper = shallowMount(DataWrapper, {
      props,
      global: {
        mocks: {
          $t: mockT
        }
      }
    });
    await nextTick();

    const optionalText = wrapper.find(".text-gray-lp-500");
    expect(optionalText.exists()).toBe(true);
    expect(optionalText.text()).toContain(props.suffix);
  });

  it("should handle tooltip functionality", async () => {
    const props = {
      tooltipTitle: "Tooltip Title",
      tooltipDescription: "Tooltip Description"
    };

    const wrapper = shallowMount(DataWrapper, {
      props,
      global: {
        mocks: {
          $t: mockT
        },
        stubs: {
          OverlayPanel: OverlayPanelStub
        }
      }
    });
    await nextTick();

    const tooltipTrigger = wrapper.find("img[alt='info']");
    expect(tooltipTrigger.exists()).toBe(true);

    await tooltipTrigger.trigger("mouseenter");
    expect(wrapper.vm.isActiveTooltip).toBe(true);
    expect(wrapper.findComponent(OverlayPanelStub).exists()).toBe(true);

    await tooltipTrigger.trigger("mouseleave");
    expect(wrapper.vm.isActiveTooltip).toBe(false);
  });

  it("should handle dark mode", async () => {
    const props = {
      isDarkMode: true,
      tooltipDescription: "Test Description",
      tooltipTitle: "Test Title"
    };

    const wrapper = shallowMount(DataWrapper, {
      props,
      global: {
        mocks: {
          $t: mockT
        },
        stubs: {
          OverlayPanel: OverlayPanelStub
        }
      }
    });
    await nextTick();

    const overlayPanel = wrapper.findComponent('.overlay-panel');
    expect(overlayPanel.attributes('style')).toContain('rgb(77, 77, 77)');
  });

  it("should handle border failed state", async () => {
    const props = {
      borderFailed: true,
      padded: true
    };

    const wrapper = shallowMount(DataWrapper, {
      props,
      global: {
        mocks: {
          $t: mockT
        }
      }
    });
    await nextTick();

    expect(wrapper.find(".border-red-lp-100").exists()).toBe(true);
    expect(wrapper.find(".border-dashed").exists()).toBe(true);
    expect(wrapper.find(".pt-2").exists()).toBe(true);
    expect(wrapper.find(".px-3").exists()).toBe(true);
  });

  it("should handle chip display", async () => {
    const props = {
      chip: "New",
      label: "Test Label"
    };

    const wrapper = shallowMount(DataWrapper, {
      props,
      global: {
        mocks: {
          $t: mockT
        }
      }
    });
    await nextTick();

    const chipElement = wrapper.find(".bg-green-lp-100");
    expect(chipElement.exists()).toBe(true);
    expect(chipElement.text()).toBe(props.chip);
  });

  it("should handle asterisk display", async () => {
    const props = {
      asterisk: true,
      label: "Required Field"
    };

    const wrapper = shallowMount(DataWrapper, {
      props,
      global: {
        mocks: {
          $t: mockT
        }
      }
    });
    await nextTick();

    const asteriskElement = wrapper.find(".text-red-lp-300");
    expect(asteriskElement.exists()).toBe(true);
    expect(asteriskElement.text()).toBe("*");
  });

  it("should handle custom slots", async () => {
    const slots = {
      label: '<div class="custom-label">Custom Label</div>',
      default: '<div class="custom-content">Custom Content</div>'
    };

    const wrapper = shallowMount(DataWrapper, {
      slots,
      global: {
        mocks: {
          $t: mockT
        }
      }
    });
    await nextTick();

    expect(wrapper.find(".custom-label").exists()).toBe(true);
    expect(wrapper.find(".custom-content").exists()).toBe(true);
  });
});

afterAll(() => {
  warnMock?.mockRestore();
});