import { App, defineAsyncComponent } from "vue";
import Components from "@/app/ui/components";
import { VueWrapper, mount } from "@vue/test-utils";

jest.mock("vue", () => ({
  defineAsyncComponent: jest.fn().mockImplementation((fn: any) => {
    if (typeof fn === "object") {
      fn.loader();
      expect(typeof fn).toBe("object");
    }
    if (typeof fn === "function") {
      fn();
      expect(typeof fn).toBe("function");
    }
    return fn;
  }),
  reset: jest.fn()
}));

describe("Test Define Global Components Modules", () => {
  let app: any;
  let wrapper: VueWrapper<any>;

  beforeEach(() => {
    app = {
      component(): App<any> {
        return this;
      }
    };
    wrapper = mount(Components);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should mock function", () => {
    wrapper = mount(Components);

    expect(wrapper).toBeTruthy();
    expect((defineAsyncComponent as any)?._isMockFunction).toBeTruthy();
  });

  it("should register components", () => {
    Components.register(app);
    expect(defineAsyncComponent).toHaveBeenCalled();
  });
});
