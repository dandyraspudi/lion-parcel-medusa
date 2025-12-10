import { config, mount } from "@vue/test-utils";
import IntegrationMonitoringIndex from "@/app/ui/views/integration-monitoring/index.vue";
import ElexysFailedBookingTab from "@/app/ui/views/integration-monitoring/elexys-failed-booking/index.vue";
import LogSttTab from "@/app/ui/views/integration-monitoring/log-stt/index.vue";
import {
  getElexysFailedBookingList,
  retryBooking
} from "../../mocks/controllers/integration-monitoring-controller";
import { IntegrationMonitoringController } from "@/app/ui/controllers/IntegrationMonitoringController";

config.global.config.warnHandler = () => "";

describe("Test Integration Monitoring Index", () => {
  const factory = () => mount(IntegrationMonitoringIndex);
  it("Should render integration monitoring tabs", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain("Elexys's Failed Booking");
    expect(wrapper.text()).toContain("Log STT");
  });
  test("Integration Monitoring method", () => {
    const wrapper = factory();
    wrapper.vm.changeTabs();
    wrapper.vm.isTabActive();
    expect(wrapper).toBeTruthy();
  });
});

describe("Test Elexys's Failed Booking Tab", () => {
  const factory = () => mount(ElexysFailedBookingTab);
  it("Should fetch list when mounted", () => {
    factory();
    expect(getElexysFailedBookingList).toBeCalled();
  });
  it("Should render Elexys's Failed Booking tab", () => {
    IntegrationMonitoringController.elexysFailedBookingList.data = [
      new getElexysFailedBookingList({
        id: 0,
        suffix: 0,
        sttElexysNumber: "11LPMOCK",
        elexysRequest: "MOCK",
        failedReasons: "MOCK",
        latestRetryStatus: "MOCK",
        firstFailedAt: "MOCK",
        updatedAt: "MOCK"
      })
    ];
    const wrapper = factory();
    expect(wrapper.text()).toContain("Error ID");
    expect(wrapper.text()).toContain("Suffix");
    expect(wrapper.text()).toContain("No. STT Elexys");
    expect(wrapper.text()).toContain("Alasan gagal");
    expect(wrapper.text()).toContain("Action");
    expect(wrapper.text()).toContain("Status Terakhir");
    expect(wrapper.text()).toContain("Tanggal gagal");
    expect(wrapper.text()).toContain("Tanggal diperbarui");
  });
  test("Elexys's Failed Booking tab methods", () => {
    const wrapper = factory();
    wrapper.vm.setModalRetryBooking(true, {
      sttElexysNumber: "",
      elexysRequest: ""
    });
    wrapper.vm.retryBookingElexys();
    expect(retryBooking).toBeCalled();
    wrapper.vm.onSearch();
    wrapper.vm.clearSearch();
    wrapper.vm.onOpenSortSelect();
    wrapper.vm.onCloseSortSelect();
    wrapper.vm.onSelectSort();
    wrapper.vm.onRequest();
    wrapper.vm.goToCreate();
    wrapper.vm.onChangeAdvancedFilter();
    wrapper.vm.onOpenedAdvancedFilter();
    wrapper.vm.openModalDownloadFailedBooking();
    wrapper.vm.downloadFailedElexysBooking();
    wrapper.vm.onSuccessDownloadFailed();
    wrapper.vm.onDownload();
    wrapper.vm.chipsStatusStyle();
    wrapper.vm.setNotification();
    wrapper.vm.onSuccessRetryBooking();
    expect(wrapper).toBeTruthy();
  });
});

describe("Test Log STT tab", () => {
  const factory = () => mount(LogSttTab);
  it("Should render no data if data empty", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain(
      "Belum ada data STT yang dapat ditampilkan"
    );
  });
  it("Should render data if data not empty", () => {
    IntegrationMonitoringController.logStt.sttNo = "11LP16DUMMY743";
    IntegrationMonitoringController.logStt.partnerlogHydra = [
      {
        id: 0,
        action: "MOCK",
        refId: "MOCK",
        request: "MOCK",
        response: "MOCK"
      }
    ];
    IntegrationMonitoringController.logStt.partnerlogGober = [
      {
        id: 0,
        action: "MOCK",
        refId: "MOCK",
        request: "MOCK",
        response: "MOCK"
      }
    ];
    IntegrationMonitoringController.showSttDetail = true;
    const wrapper = factory();
    expect(wrapper.text()).toContain("11LP16DUMMY743");
    expect(wrapper.text()).toContain("Partner Log Hydra");
    expect(wrapper.text()).toContain("Partner Log Gober");
  });
  test("Log STT method", () => {
    const wrapper = factory();
    wrapper.vm.handleError();
    wrapper.vm.trackStt();
    expect(wrapper).toBeTruthy();
  });
});
