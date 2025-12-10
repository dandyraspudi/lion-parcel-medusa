import { shallowMount } from "@vue/test-utils";
import Title from "./title.vue";
import { nextTick } from "vue";

let warnMock: ReturnType<typeof jest.spyOn>;

beforeAll(() => {
  warnMock = jest.spyOn(console, 'warn').mockImplementation(() => {});
});

describe("component Title/title.vue", () => {
  it("should render with default props", async () => {
    const wrapper = shallowMount(Title);
    await nextTick();

    expect(wrapper.find(".text-16px").exists()).toBe(true);
    expect(wrapper.find(".text-black-lp-300").exists()).toBe(true);
    expect(wrapper.find(".font-semibold").exists()).toBe(true);
  });

  it("should render with custom styling props", async () => {
    const props = {
      label: "Test Title",
      bold: "bold",
      fontSize: 18,
      fontColor: "text-red-lp-100"
    };

    const wrapper = shallowMount(Title, {
      props
    });
    await nextTick();

    expect(wrapper.find(".text-18px").exists()).toBe(true);
    expect(wrapper.find(`.${props.fontColor}`).exists()).toBe(true);
    expect(wrapper.find(`.font-${props.bold}`).exists()).toBe(true);
    expect(wrapper.text()).toContain(props.label);
  });

  it("should render with hint text", async () => {
    const props = {
      label: "Main Label",
      hint: "(Optional field)"
    };

    const wrapper = shallowMount(Title, {
      props
    });
    await nextTick();

    expect(wrapper.find(".text-gray-lp-500").exists()).toBe(true);
    expect(wrapper.text()).toContain(props.hint);
    expect(wrapper.text()).toContain(props.label);
  });

  it("should show required asterisk", async () => {
    const props = {
      label: "Required Field",
      required: true
    };

    const wrapper = shallowMount(Title, {
      props
    });
    await nextTick();

    const asterisk = wrapper.find(".text-red-lp-300");
    expect(asterisk.exists()).toBe(true);
    expect(asterisk.text()).toBe("*");
    expect(wrapper.text()).toContain(props.label);
  });

  it("should handle all props together", async () => {
    const props = {
      label: "Complete Title",
      bold: "medium",
      fontSize: 24,
      hint: "(With hint)",
      required: true,
      fontColor: "text-blue-lp-100"
    };

    const wrapper = shallowMount(Title, {
      props
    });
    await nextTick();

    expect(wrapper.find(".text-24px").exists()).toBe(true);
    expect(wrapper.find(`.${props.fontColor}`).exists()).toBe(true);
    expect(wrapper.find(`.font-${props.bold}`).exists()).toBe(true);
    expect(wrapper.find(".text-red-lp-300").exists()).toBe(true);
    expect(wrapper.find(".text-gray-lp-500").exists()).toBe(true);
    expect(wrapper.text()).toContain(props.label);
    expect(wrapper.text()).toContain(props.hint);
    expect(wrapper.text()).toContain("*");
  });

  it("should handle responsive text size", async () => {
    const props = {
      fontSize: 14
    };

    const wrapper = shallowMount(Title, {
      props
    });
    await nextTick();

    const titleDiv = wrapper.find("div");
    expect(titleDiv.classes()).toContain("text-14px");
    expect(titleDiv.classes()).toContain("xxl:text-20px");
  });
});

afterAll(() => {
  warnMock?.mockRestore();
});