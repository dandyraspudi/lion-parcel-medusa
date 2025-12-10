import { VueWrapper, mount } from "@vue/test-utils";
import Page from "@/app/ui/views/dex-assessment/dashboard/index.vue";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { setDashboardCurrentTabActive } from "../../../mocks/controllers/dex-assesment-controller";

DexAssessmentController.dashboardTabs = [
  {
    path: "mock-1",
    name: "Mock 1",
    title: "Mock 1"
  },
  {
    path: "mock-2",
    name: "Mock 2",
    title: "Mock 2"
  }
];

describe("Dex Assessment - Dashboard Tabs", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
      global: {
        mocks: {
          $route: {
            name: "mock-1"
          }
        }
      }
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("mounted", () => {
    expect(wrapper.vm.tabs.length).toBe(2);
    expect(wrapper.vm.isTabActive("mock-1")).toBeTruthy();
    expect(wrapper.vm.isTabActive("mock-2")).toBeFalsy();

    wrapper.vm.changeTabs("mock-2");
    expect(setDashboardCurrentTabActive).toHaveBeenCalled();
  });
});
