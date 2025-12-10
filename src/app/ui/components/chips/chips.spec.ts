import { shallowMount } from "@vue/test-utils";
import Chips from "./index.vue";
import { nextTick } from "vue";

let warnMock: ReturnType<typeof jest.spyOn>;

beforeAll(() => {
  warnMock = jest.spyOn(console, 'warn').mockImplementation(() => {});
});

describe("component Chips/index.vue", () => {
  it("should render with default props", async () => {
    const wrapper = shallowMount(Chips);
    await nextTick();

    expect(wrapper.find(".flex").exists()).toBe(true);
    expect(wrapper.find('[class*="text-12px"]').exists()).toBe(true);
    expect(wrapper.find('[class*="bg-gray-lp-200"]').exists()).toBe(true);
    expect(wrapper.find('[class*="text-black-lp-300"]').exists()).toBe(true);
    expect(wrapper.find('[class*="font-normal"]').exists()).toBe(true);
    expect(wrapper.find(".rounded").exists()).toBe(true);
    expect(wrapper.find(".px-2.py-0").exists()).toBe(true);
  });

  it("should render with custom props", async () => {
    const props = {
      label: "Test Chip",
      color: "red-lp-100",
      textColor: "white-lp-100",
      textSize: 16,
      weight: "bold",
      icon: "printer",
      rounded: true,
      shadow: true,
      padding: "px-4 py-2"
    };

    const wrapper = shallowMount(Chips, {
      props,
      global: {
        stubs: {
          img: true
        }
      }
    });
    await nextTick();

    expect(wrapper.text()).toContain(props.label);
    expect(wrapper.find(`[class*="bg-${props.color}"]`).exists()).toBe(true);
    expect(wrapper.find(`[class*="text-${props.textColor}"]`).exists()).toBe(true);
    expect(wrapper.find(`[class*="text-${props.textSize}px"]`).exists()).toBe(true);
    expect(wrapper.find(`[class*="font-${props.weight}"]`).exists()).toBe(true);
    expect(wrapper.find(".rounded-full").exists()).toBe(true);
    expect(wrapper.find(".border.border-black").exists()).toBe(true);
    expect(wrapper.find(`[class*="${props.padding}"]`).exists()).toBe(true);
    expect(wrapper.find("img").exists()).toBe(true);
  });

  it("should handle disabled state", async () => {
    const props = {
      label: "Disabled Chip",
      disabled: true,
      shadow: true
    };

    const wrapper = shallowMount(Chips, {
      props
    });
    await nextTick();

    expect(wrapper.find('[class*="bg-gray-lp-600"]').exists()).toBe(true);
    const shadowDiv = wrapper.find(".capitalize");
    expect(shadowDiv.attributes("style")).toContain("text-shadow: 1px 1px 0px #000000, 2px 2px 0px #78787A");
  });

  it("should handle text color with 'text-' prefix", async () => {
    const props = {
      textColor: "text-blue-500"
    };

    const wrapper = shallowMount(Chips, {
      props
    });
    await nextTick();

    expect(wrapper.find('[class*="text-blue-500"]').exists()).toBe(true);
  });

  it("should handle background color with 'bg-' prefix", async () => {
    const props = {
      color: "bg-green-500"
    };

    const wrapper = shallowMount(Chips, {
      props
    });
    await nextTick();

    expect(wrapper.find('[class*="bg-green-500"]').exists()).toBe(true);
  });

  it("should render custom slot content", async () => {
    const wrapper = shallowMount(Chips, {
      slots: {
        default: '<div class="custom-content">Custom Content</div>'
      }
    });
    await nextTick();

    expect(wrapper.find(".custom-content").exists()).toBe(true);
    expect(wrapper.text()).toContain("Custom Content");
  });

  it("should apply box shadow when shadow prop is true", async () => {
    const props = {
      shadow: true
    };

    const wrapper = shallowMount(Chips, {
      props
    });
    await nextTick();

    const chipDiv = wrapper.find(".border.border-black");
    expect(chipDiv.attributes("style")).toContain("box-shadow: 2px 2px 0px #000000");
  });
});

afterAll(() => {
  warnMock?.mockRestore();
});