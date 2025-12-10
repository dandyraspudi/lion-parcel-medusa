import { shallowMount } from "@vue/test-utils";
import ButtonOutline from "./index.vue";

let warnMock: ReturnType<typeof jest.spyOn>

beforeAll(() => {
  warnMock = jest.spyOn(console, 'warn').mockImplementation(() => {});
});

describe("component ButtonOutline/index.vue", () => {

  it("renders default button", async () => {
    const props = {
      id: "test-button",
      title: "Click me",
      custom: "custom-button-class",
      colorTextButton: "custom-color-class",
      icon: "search",
      iconLeft: "arrow-left",
      isLoading: false,
      isDisabled: false
    }
    const wrapper = shallowMount(ButtonOutline, {
      props,
      global: {
        stubs: {
          DownloadDocument: true
        },
        mocks: {
          require: () => 'mocked-icon-path'
        }
      }
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain(props.title)
    expect(wrapper.find(".custom-button-class").exists()).toBe(true)
    expect(wrapper.find(".custom-color-class").exists()).toBe(true)
    expect(wrapper.find("button").attributes("type")).toBe("submit")
    expect(wrapper.find("button").attributes("disabled")).toBeFalsy()
  });

  it("renders disabled button", async () => {
    const wrapper = shallowMount(ButtonOutline, {
      props: {
        title: "Disabled Button",
        isDisabled: true
      },
      global: {
        stubs: {
          DownloadDocument: true
        }
      }
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.find("button").attributes("disabled")).toBe("")
  });

  it("renders loading state", async () => {
    const wrapper = shallowMount(ButtonOutline, {
      props: {
        title: "Loading",
        isLoading: true
      },
      global: {
        stubs: {
          DownloadDocument: true
        }
      }
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.find(".loader").exists()).toBe(true)
    expect(wrapper.find("span").exists()).toBe(false)
  });

  it("renders with regular icons", async () => {
    const wrapper = shallowMount(ButtonOutline, {
      props: {
        title: "Icon Button",
        icon: "search",
        iconLeft: "arrow-left"
      },
      global: {
        stubs: {
          DownloadDocument: true
        },
        mocks: {
          require: () => 'mocked-icon-path'
        }
      }
    });
    await wrapper.vm.$nextTick()

    const icons = wrapper.findAll("img")
    expect(icons.length).toBe(2)
    expect(icons[0].attributes("alt")).toBe("arrow-left")
    expect(icons[1].attributes("alt")).toBe("search")
  });

  it("renders with document download icon", async () => {
    const wrapper = shallowMount(ButtonOutline, {
      props: {
        title: "Download Button",
        icon: "document-download"
      },
      global: {
        stubs: {
          DownloadDocument: true
        }
      }
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.findComponent({ name: 'DownloadDocument' }).exists()).toBe(true)
  });

  it("handles click event", async () => {
    const onClick = jest.fn()
    const wrapper = shallowMount(ButtonOutline, {
      props: {
        title: "Click Test",
        onClick
      },
      global: {
        stubs: {
          DownloadDocument: true
        }
      }
    });

    await wrapper.find("button").trigger("click")
    expect(onClick).toHaveBeenCalled()
  });

  it("doesn't trigger click when disabled", async () => {
    const onClick = jest.fn()
    const wrapper = shallowMount(ButtonOutline, {
      props: {
        title: "Disabled Test",
        isDisabled: true,
        onClick
      },
      global: {
        stubs: {
          DownloadDocument: true
        }
      }
    });

    await wrapper.find("button").trigger("click")
    expect(onClick).not.toHaveBeenCalled()
  });

  it("renders with custom classes", async () => {
    const wrapper = shallowMount(ButtonOutline, {
      props: {
        title: "Custom Class",
        custom: "my-special-class",
        colorTextButton: "my-color-class"
      },
      global: {
        stubs: {
          DownloadDocument: true
        }
      }
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.find(".my-special-class").exists()).toBe(true)
    expect(wrapper.find(".my-color-class").exists()).toBe(true)
  });
});

afterAll(() => {
  warnMock?.mockRestore();
});