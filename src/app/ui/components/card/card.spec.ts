import { shallowMount } from "@vue/test-utils";
import Card from "./index.vue";

let warnMock: ReturnType<typeof jest.spyOn>

beforeAll(() => {
  warnMock = jest.spyOn(console, 'warn').mockImplementation(() => {});
});

describe("component Card/index.vue", () => {
  it("renders with default props", async () => {
    const wrapper = shallowMount(Card);
    await wrapper.vm.$nextTick()

    expect(wrapper.find(".border").exists()).toBe(true)
    expect(wrapper.find(".border-gray-lp-400").exists()).toBe(true)
    expect(wrapper.find(".bg-white").exists()).toBe(true)
    expect(wrapper.find(".rounded-md").exists()).toBe(true)
    expect(wrapper.find(".shadow").exists()).toBe(true)
  });

  it("renders with custom props", async () => {
    const props = {
      customClass: "custom-border custom-padding",
      color: "custom-color",
      rounded: "custom-rounded",
      isShadow: false,
      isDisabled: true
    }
    const wrapper = shallowMount(Card, {
      props
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.find(".custom-border").exists()).toBe(true)
    expect(wrapper.find(".custom-padding").exists()).toBe(true)
    expect(wrapper.find(".bg-"+props.color).exists()).toBe(true)
    expect(wrapper.find(".rounded-"+props.rounded).exists()).toBe(true)
    expect(wrapper.find(".shadow").exists()).toBe(false)
    expect(wrapper.find(".cursor-not-allowed").exists()).toBe(true)
  });

  it("renders slot content", async () => {
    const slotContent = '<div class="test-content">Test Content</div>'
    const wrapper = shallowMount(Card, {
      slots: {
        default: slotContent
      }
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.find(".test-content").exists()).toBe(true)
    expect(wrapper.text()).toBe("Test Content")
  });

  it("renders with loading state", async () => {
    const wrapper = shallowMount(Card, {
      props: {
        isLoading: true
      }
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.classes()).toContain("border")
    expect(wrapper.classes()).toContain("border-gray-lp-400")
  });

  it("combines multiple custom classes", async () => {
    const props = {
      customClass: "custom-class",
      color: "custom-color",
      rounded: "custom-rounded"
    }
    const wrapper = shallowMount(Card, {
      props
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.find("."+props.customClass).exists()).toBe(true)
    expect(wrapper.find(".bg-"+props.color).exists()).toBe(true)
    expect(wrapper.find(".rounded-"+props.rounded).exists()).toBe(true)
  });
});

afterAll(() => {
  warnMock?.mockRestore();
});