/* eslint-disable @typescript-eslint/camelcase */
import DashboardDetailList from "@/app/ui/views/dashboard/component/detail/index.vue";
import { config, mount } from "@vue/test-utils";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { fetchDashboardDetailList } from "../../mocks/controllers/dashboard-controller";
import { DashboardDetailListData } from "@/domain/entities/Dashboard";

config.global.config.warnHandler = () => "";

describe("Test Dashboard Detail List Page", () => {
  const factory = () => mount(DashboardDetailList);
  DashboardController.dashboardDetailData.title = "STT DEX";
  DashboardController.dashboardDetailData.type = "incoming-not-finished";
  DashboardController.dashboardDetailData.status = "DEX";
  DashboardController.dashboardDetailData.total = 20;
  DashboardController.dashboardDetailData.description =
    "Paket tidak terkirim ke alamat tujuan karena alasan tertentu.";
  DashboardController.dashboardDetailList.data = [
    new DashboardDetailListData({ sttNo: "STT-DUMMY" })
  ];
  DashboardController.error = false;
  DashboardController.errorCause = "";
  DashboardController.activeMenuTabs = {
    main: "all-stt",
    child: "outgoing"
  };
  it("should call api when mounted", () => {
    factory();
    expect(fetchDashboardDetailList).toBeCalled();
  });
  it("Should render dashboard list if data is not empty", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain("No. STT");
    expect(wrapper.text()).toContain("Origin");
    expect(wrapper.text()).toContain("Destination");
    expect(wrapper.text()).toContain("Status Terakhir");
    expect(wrapper.text()).toContain("Dibuat Oleh");
    expect(wrapper.text()).toContain("Terakhir Diubah");
    expect(wrapper.text()).toContain("Koli");
    expect(wrapper.text()).toContain("Total Berat");
  });
  test("Dashboard detail methods", () => {
    const wrapper = factory();
    wrapper.vm.onRequest();
    wrapper.vm.goBack();
    expect(wrapper).toBeTruthy();
  });
});
