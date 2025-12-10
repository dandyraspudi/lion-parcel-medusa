import { shallowMount } from "@vue/test-utils";
import ButtonFill from "./index.vue";

let warnMock: ReturnType<typeof jest.spyOn>

beforeAll(() => {
  warnMock = jest.spyOn(console, 'warn').mockImplementation(() => {});
});

describe("component ButtonFill/index.vue", () => {
  it("renders with default prop values", async () => {
    const wrapper = shallowMount(ButtonFill);
    await wrapper.vm.$nextTick()

    expect(wrapper.find(".w-full").exists()).toBe(true)
    expect(wrapper.find(".bg-red-lp-200").exists()).toBe(true)
    expect(wrapper.find(".font-medium").exists()).toBe(true)
    expect(wrapper.find("button").attributes("disabled")).toBeFalsy()
  });

  it("hides icons when loading", async () => {
    const wrapper = shallowMount(ButtonFill, {
      props: {
        title: "Loading State",
        icon: "search",
        iconLeft: "arrow-left",
        isLoading: true
      }
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.findAll("img").length).toBe(0)
    expect(wrapper.find(".loader").exists()).toBe(true)
    expect(wrapper.text()).not.toContain("Loading State")
  });
  it("renders default button", async () => {
    const props = {
      id: "test-button",
      title: "Click me",
      custom: "custom-button-class",
      icon: "search",
      iconLeft: "arrow-left",
      isLoading: false,
      isDisabled: false,
      fontBold: false
    }
    const wrapper = shallowMount(ButtonFill, {
      props
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain(props.title)
    expect(wrapper.find(".custom-button-class").exists()).toBe(true)
    expect(wrapper.find("button").attributes("type")).toBe("button")
    expect(wrapper.find("button").attributes("disabled")).toBeFalsy()
  });

  it("renders disabled button", async () => {
    const wrapper = shallowMount(ButtonFill, {
      props: {
        title: "Disabled Button",
        isDisabled: true
      }
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.find("button").attributes("disabled")).toBe("")
    expect(wrapper.find(".cursor-not-allowed").exists()).toBe(true)
    expect(wrapper.find(".bg-gray-lp-600").exists()).toBe(true)
  });

  it("renders loading state", async () => {
    const wrapper = shallowMount(ButtonFill, {
      props: {
        title: "Loading",
        isLoading: true
      }
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.find(".loader").exists()).toBe(true)
    expect(wrapper.find("button").attributes("disabled")).toBe("")
  });

  it("renders with icons", async () => {
    const wrapper = shallowMount(ButtonFill, {
      props: {
        title: "Icon Button",
        icon: "search",
        iconLeft: "arrow-left"
      }
    });
    await wrapper.vm.$nextTick()

    const icons = wrapper.findAll("img")
    expect(icons.length).toBe(2)
    expect(icons[0].attributes("alt")).toBe("arrow-left")
    expect(icons[1].attributes("alt")).toBe("search")
  });

  it("renders with font bold", async () => {
    const wrapper = shallowMount(ButtonFill, {
      props: {
        title: "Bold Text",
        fontBold: true
      }
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.find(".font-bold").exists()).toBe(true)
  });

  it("handles click event", async () => {
    const onClick = jest.fn()
    const wrapper = shallowMount(ButtonFill, {
      props: {
        title: "Click Test",
        onClick
      }
    });

    await wrapper.find("button").trigger("click")
    expect(onClick).toHaveBeenCalled()
  });

  it("doesn't trigger click when disabled", async () => {
    const onClick = jest.fn()
    const wrapper = shallowMount(ButtonFill, {
      props: {
        title: "Disabled Test",
        isDisabled: true,
        onClick
      }
    });

    await wrapper.find("button").trigger("click")
    expect(onClick).not.toHaveBeenCalled()
  });

  it("renders with custom classes", async () => {
    const wrapper = shallowMount(ButtonFill, {
      props: {
        title: "Custom Class",
        custom: "my-special-class"
      }
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.find(".my-special-class").exists()).toBe(true)
  }); 
});

afterAll(() => {
  warnMock?.mockRestore();
});