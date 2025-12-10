import CodReconcile from "@/app/ui/views/cod-delivery/cod-reconcile/index.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import { mockRouter } from "../../mocks/general";
import { FlagsPermissionCodReconcile } from "@/feature-flags/cod-reconcile";
import { Flag } from "rox-browser";

describe("Test COD reconcile", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(CodReconcile, {
      global: {
        mocks: {
          $router: mockRouter,
        },
      },
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render cod reconcile", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should change tab", () => {
    FlagsPermissionCodReconcile.permission_cod_reconcile_pic_enable = new Flag(false)
    wrapper = factory()
    wrapper.vm.onChangeTabs("cod-courier");
    expect(wrapper.vm.activeMenu).toBe("cod-courier");
    expect(mockRouter.push).toHaveBeenCalled();
  });
});
