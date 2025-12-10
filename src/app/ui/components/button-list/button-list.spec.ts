import { shallowMount } from "@vue/test-utils";
import ButtonList from "./index.vue";

let warnMock: ReturnType<typeof jest.spyOn>

beforeAll(() => {
  warnMock = jest.spyOn(console, 'warn').mockImplementation(() => {});
});

describe("component ButtonList/index.vue", () => {
  it("renders default button list", async () => {
    const props = {
      menus: [
        { title: "Menu 1", icon: "download" },
        { title: "Menu 2", icon: "printer" }
      ],
      action: jest.fn(),
      isDisabled: false,
      isBottom: false,
      isPrintAble: false
    }
    const wrapper = shallowMount(ButtonList, {
      props,
      global: {
        stubs: {
          OverlayPanel: true
        }
      }
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain("Booking")
    expect(wrapper.find("button").attributes("disabled")).toBeFalsy()
  });

  it("renders disabled state", async () => {
    const wrapper = shallowMount(ButtonList, {
      props: {
        isDisabled: true
      },
      global: {
        stubs: {
          OverlayPanel: true
        }
      }
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.find("button").attributes("disabled")).toBe("")
    expect(wrapper.find(".cursor-not-allowed").exists()).toBe(true)
    expect(wrapper.find(".bg-gray-lp-500").exists()).toBe(true)
  });

  it("renders print mode", async () => {
    const wrapper = shallowMount(ButtonList, {
      props: {
        isPrintAble: true
      },
      global: {
        stubs: {
          OverlayPanel: true
        }
      }
    });
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain("Print")
  });

  it("toggles dropdown on click", async () => {
    const wrapper = shallowMount(ButtonList, {
      props: {
        menus: [
          { title: "Menu 1", icon: "download" }
        ]
      },
      global: {
        stubs: {
          OverlayPanel: {
            template: '<div class="overlay-panel"><slot /></div>',
            methods: {
              toggle: jest.fn(),
              hide: jest.fn()
            }
          }
        }
      }
    });
    await wrapper.vm.$nextTick()

    await wrapper.find("button").trigger("click")
    expect(wrapper.vm.isShow).toBe(true)
  });

  it("handles menu item click", async () => {
    const action = jest.fn()
    const wrapper = shallowMount(ButtonList, {
      props: {
        menus: [
          { title: "Menu 1", icon: "download" }
        ],
        action
      },
      global: {
        stubs: {
          OverlayPanel: {
            template: '<div class="overlay-panel"><slot /></div>',
            methods: {
              toggle: jest.fn(),
              hide: jest.fn()
            }
          }
        },
        mocks: {
          require: () => 'mocked-icon-path'
        }
      }
    });
    await wrapper.vm.$nextTick()

    const menuItem = wrapper.find(".text-gray-lp-300")
    await menuItem.trigger("click")
    expect(action).toHaveBeenCalledWith(0)
  });

  it("renders menu items with icons", async () => {
    const menus = [
      { title: "Download", icon: "download" },
      { title: "Print", icon: "printer" }
    ]
    const wrapper = shallowMount(ButtonList, {
      props: { menus },
      global: {
        stubs: {
          OverlayPanel: {
            template: '<div class="overlay-panel"><slot /></div>',
            methods: {
              toggle: jest.fn(),
              hide: jest.fn()
            }
          }
        },
      }
    });
    await wrapper.vm.$nextTick()

    const menuItems = wrapper.findAll(".text-gray-lp-300")
    expect(menuItems.length).toBe(2)
    expect(wrapper.findAll("img[class='pr-2 h-4 xxl:h-5']").length).toBe(2)
  });
});

afterAll(() => {
  warnMock?.mockRestore();
});