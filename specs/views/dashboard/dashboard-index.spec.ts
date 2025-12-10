import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Constants";
import { AccountController } from "@/app/ui/controllers/AccountController";
import DashboardIndex from "@/app/ui/views/dashboard/index.vue";
import { mount, shallowMount } from "@vue/test-utils";
import { onGetListDownloadReport } from "../../mocks/controllers/report-controller";

const mockRouter = {
  push: jest.fn()
};

describe("Test dashboard page", () => {
  const factory = () =>
    mount(DashboardIndex, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  it("should handle dashboard mounted", () => {
    const wrapper = factory();
    wrapper.vm.getDashboardData();
    wrapper.vm.onSeeMore();
    wrapper.vm.handleError();
    expect(wrapper.vm.activeMenuTab).toBeDefined();
    expect(wrapper.vm.listDownloadReport).toBeDefined();
    expect(wrapper.vm.profileData).toBeDefined();
    expect(wrapper.vm.role).toBeDefined();
    expect(wrapper.vm.dashboardDeliveryData).toBeDefined();
    expect(wrapper.vm.dashboardConsoleData).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.dataProfile).toBeDefined();
    expect(wrapper.vm.accountType).toBeDefined();
    expect(wrapper.vm.accountTypeDetail).toBeDefined();
    expect(wrapper.vm.columnCount).toBeDefined();
    expect(wrapper.vm.isEmpty).toBeDefined();
    expect(wrapper.vm.isCreateManualAble).toBeDefined();
    expect(wrapper.vm.isCreateForCorporateAble).toBeDefined();
    expect(wrapper.vm.isAbleToCreateShipmentId).toBeDefined();
    expect(wrapper.vm.isAbleToCreateInstantBooking).toBeDefined();
    expect(wrapper.vm.isShortcutEnable).toBeDefined();
    expect(wrapper.vm.isDashboardCorporate).toBeDefined();
    expect(wrapper.vm.lastSycnCODDashboard).toBeDefined();
  });
  it("should handle get data when account type console", () => {
    const wrapper = factory();
    AccountController.accountData.account_type_detail.type = "console";
    wrapper.vm.getDashboardData();
    expect(wrapper.vm.dashboardConsoleData).toBeDefined();
  });
  it("should handle get data when account type sub-console", () => {
    const wrapper = factory();
    AccountController.accountData.account_type_detail.type = "sub-console";
    wrapper.vm.getDashboardData();
    expect(wrapper.vm.dashboardConsoleData).toBeDefined();
  });
  it("should handle get data when account type other", () => {
    const wrapper = factory();
    AccountController.accountData.account_type_detail.type = "other";
    wrapper.vm.getDashboardData();
    expect(wrapper.vm.dashboardDeliveryData).toBeDefined();
  });
  it("should handle unmount", () => {
    const wrapper = factory();
    wrapper.unmount();
  });
  it("should handle widget request download", () => {
    const wrapper = factory();
    wrapper.vm.initiateGetListDownloadReport();
    wrapper.vm.findWaitingAndToday();
    expect(onGetListDownloadReport).toBeCalled();
  });
});
