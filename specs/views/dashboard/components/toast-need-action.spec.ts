import { DashboardController } from "@/app/ui/controllers/DashboardController";
import Cargo from "@/app/ui/views/dashboard/component/toast-need-action/cargo.vue";
import Sti from "@/app/ui/views/dashboard/component/toast-need-action/sti.vue";
import { mount, VueWrapper } from "@vue/test-utils";

describe("Unit test cargo toast need action", () => {
  window.open = jest.fn();
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(Cargo, {
      props: {
        endKey: "mock",
      },
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render cargo toast need action", () => {
    expect(wrapper).toBeTruthy();

    // set data for next test
    DashboardController.isLoading = true;
    DashboardController.cutOffConsoleOutgoingSttData = [
      { endKey: "mock" },
      {
        endKey: "mock",
        start: new Date().toISOString(),
        end: new Date().toISOString(),
      },
    ];
    DashboardController.getCutOffConsoleOutgoingStt = jest
      .fn()
      .mockResolvedValue(true);
  });

  it("should format price without currency", () => {
    expect(wrapper.vm.formatPriceWithoutCurrency(10000)).toBe("10.000");
  });

  it("should go to detail dashboard", () => {
    wrapper.vm.goToDetailDashboard();
    expect(window.open).toHaveBeenCalled();
  });
});

describe("Unit test Sti toast need action", () => {
  window.open = jest.fn();
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(Sti, {
      props: {
        endKey: "mock",
      },
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render Sti toast need action", () => {
    expect(wrapper).toBeTruthy();

    // set data for next test
    DashboardController.isLoading = true;
    DashboardController.cutOffConsoleOutgoingSttData = [
      { endKey: "mock" },
      {
        endKey: "mock",
        start: new Date().toISOString(),
        end: new Date().toISOString(),
      },
    ];
    DashboardController.getCutOffConsoleOutgoingStt = jest
      .fn()
      .mockResolvedValue(true);
  });

  it("should format price without currency", () => {
    expect(wrapper.vm.formatPriceWithoutCurrency(10000)).toBe("10.000");
  });

  it("should go to detail dashboard", () => {
    wrapper.vm.goToDetailDashboard();
    expect(window.open).toHaveBeenCalled();
  });
});
