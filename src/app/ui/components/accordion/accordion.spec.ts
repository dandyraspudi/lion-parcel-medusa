import { shallowMount, config } from "@vue/test-utils";
import Accordion from "./index.vue";
import { nextTick } from "vue";

let warnMock: ReturnType<typeof jest.spyOn>

beforeAll(() => {
  warnMock = jest.spyOn(console, 'warn').mockImplementation(() => {});
});

describe("component Accordion/index.vue", () => {

  it("should render with default props when only modelValue is provided", async () => {
    const wrapper = shallowMount(Accordion, {
      props: {
        modelValue: false
      }
    });
    await nextTick();

    // Check default prop values are applied correctly
    expect(wrapper.find(".bg-white").exists()).toBe(true)
    expect(wrapper.find(".font-semibold").exists()).toBe(true)
    expect(wrapper.find('[class*="w-11/12"]').exists()).toBe(true)
    expect(wrapper.find(".px-6").exists()).toBe(true)
    
    // Check default state
    expect(wrapper.find(".border").exists()).toBe(true)
    expect(wrapper.find(".rounded-t-md").exists()).toBe(false)
    expect(wrapper.find(".border-r.border-l.border-b").exists()).toBe(true)
    
    // Check chevron default
    const chevron = wrapper.find("img").attributes("src")
    expect(chevron).toContain("chevron-right")
    
    // Verify no footer is rendered by default
    expect(wrapper.find(".rounded-b-md").exists()).toBe(true)
    expect(wrapper.find("div[name='footer']").exists()).toBe(false)
  });

  it("should use default chevrons for toggle states", async () => {
    const wrapper = shallowMount(Accordion, {
      props: {
        modelValue: false
      }
    });

    // Initial state
    let chevron = wrapper.find("img").attributes("src")
    expect(chevron).toContain("chevron-right")

    // Toggle open
    await wrapper.find(".leading-tight").trigger("click")
    await nextTick()
    
    chevron = wrapper.find("img").attributes("src")
    expect(chevron).toContain("chevron-down")
  });
  
  it("render default not opened", async () => {
    const props = {
      bgColor: "custom-bg-class",
      titleFontWeight: "custom-title-font-weight",
      defaultOpened: false,
      label: "hello label",
      caption: "hello caption",
      disabled: false,
      customLabel: false,
      footer: true,
      borderHeader: "custom-border-header",
      roundedHeader: "custom-rounded-header",
      mainBorderEdge: "custom-main-border-edge",
      chevrons: ['chevron-down', 'chevron-up'],
      customWidthHeader: "custom-width-header",
      modelValue: false,
      customClass: "custom-class",
    }
    const slots = {
      default: "hello body",
      footer: "hello footer",
    }
    const wrapper = shallowMount(Accordion, {
      props,
      slots,
    });
    await nextTick() // wait for render
    expect(wrapper.text()).toContain(props.label)
    expect(wrapper.text()).toContain(props.caption)
    expect(wrapper.text()).toContain(slots.default)
    expect(wrapper.text()).toContain(slots.footer)
    expect(wrapper.find("."+props.bgColor).exists()).toBe(true)
    expect(wrapper.find("."+props.titleFontWeight).exists()).toBe(true)
    expect(wrapper.find("."+props.borderHeader).exists()).toBe(false)
    expect(wrapper.find("."+props.roundedHeader).exists()).toBe(false)
    expect(wrapper.find("."+props.mainBorderEdge).exists()).toBe(true)
    const chevron = wrapper.find("img").attributes("src")
    expect(chevron).toContain(props.chevrons[1])
    expect(wrapper.find("."+props.customWidthHeader).exists()).toBe(true)
    expect(wrapper.find("."+props.customClass).exists()).toBe(true)
  });

  it("render default opened", async () => {
    const props = {
      bgColor: "custom-bg-class",
      titleFontWeight: "custom-title-font-weight",
      defaultOpened: true,
      label: "hello label",
      caption: "hello caption",
      disabled: false,
      customLabel: false,
      footer: true,
      borderHeader: "custom-border-header",
      roundedHeader: "custom-rounded-header",
      mainBorderEdge: "custom-main-border-edge",
      chevrons: ['chevron-down', 'chevron-up'],
      customWidthHeader: "custom-width-header",
      modelValue: false,
      customClass: "custom-class",
    }
    const slots = {
      default: "hello body",
      footer: "hello footer",
    }
    const wrapper = shallowMount(Accordion, {
      props,
      slots,
    });
    await nextTick() // wait for render
    expect(wrapper.text()).toContain(props.label)
    expect(wrapper.text()).toContain(props.caption)
    expect(wrapper.text()).toContain(slots.default)
    expect(wrapper.text()).toContain(slots.footer)
    expect(wrapper.find("."+props.bgColor).exists()).toBe(true)
    expect(wrapper.find("."+props.titleFontWeight).exists()).toBe(true)
    expect(wrapper.find("."+props.borderHeader).exists()).toBe(true)
    expect(wrapper.find("."+props.roundedHeader).exists()).toBe(true)
    expect(wrapper.find("."+props.mainBorderEdge).exists()).toBe(true)
    const chevron = wrapper.find("img").attributes("src")
    expect(chevron).toContain(props.chevrons[0])
    expect(wrapper.find("."+props.customWidthHeader).exists()).toBe(true)
    expect(wrapper.find("."+props.customClass).exists()).toBe(true)
  });

  it("render disabled", () => {
    const wrapper = shallowMount(Accordion, {
      props: {
        label: "hello label",
        caption: "hello caption",
        defaultOpened: false,
        disabled: true
      },
      slots: {
        default: "hello body",
      },
    });
    expect(wrapper.find(".cursor-not-allowed").exists()).toBe(true)
    expect(wrapper.find(".text-gray-lp-600").exists()).toBe(true)
  });

  it("handle toggle", async () => {
    const props = {
      label: "hello label",
      caption: "hello caption",
      defaultOpened: false,
      footer: true,
      disabled: false,
      mainBorderEdge: "custom-main-border-edge",
    }
    const wrapper = shallowMount(Accordion, {
      props,
      slots: {
        default: "hello body",
        footer: "hello footer",
      },
    });
    const header = wrapper.find(".leading-tight")
    let content = wrapper.find("."+props.mainBorderEdge)
    expect(content.attributes("style")).toContain("none")
    await header.trigger("click")
    await nextTick() // wait for render
    expect(content.attributes("style")).not.toContain("none")
  });
});

afterAll(() => {
  warnMock?.mockRestore()
});