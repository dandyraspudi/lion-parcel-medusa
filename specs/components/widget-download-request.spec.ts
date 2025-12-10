import { VueWrapper, mount } from "@vue/test-utils";
import WidgetDownloadRequest from "@/app/ui/components/widget-download-request/index.vue";
import { ReportController } from "@/app/ui/controllers/ReportController";
import { ReportListDownloadData } from "@/domain/entities/Report";
import { onGetListDownloadReport, setOpenDownloadRequest } from "../mocks/controllers/report-controller";

describe("Test Widget Download Request Component", () => {
  jest.useFakeTimers();
  let wrapper: VueWrapper<any>;

  const factory = () => mount(WidgetDownloadRequest);


  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render widget download request", () => {
    expect(wrapper).toBeDefined();
    expect(wrapper.text()).toContain("Pencarian laporan");
  });

  it("should initiate get list download report", () => {
    wrapper.vm.initiateGetListDownloadReport();
    jest.runOnlyPendingTimers();
    expect(onGetListDownloadReport).toHaveBeenCalled();

    ReportController.listDownloadReport.data = [
      new ReportListDownloadData(),
      new ReportListDownloadData({
        status: "waiting",
        createdAt: new Date().toISOString(),
        url: "https://dev-genesis.lionparcel.com/",
      }),
    ];
    wrapper = factory();
    wrapper.vm.onDownload(ReportController.listDownloadReport.data[1])
    wrapper.vm.initiateGetListDownloadReport();
    jest.runOnlyPendingTimers();
    expect(onGetListDownloadReport).toHaveBeenCalled();
  });
  

  it("should initiate infinite scroll", () => {
    const mockEntries = [{isIntersecting: true}, {isIntersecting: false}]
    const mockIntersectionObserver: any = jest.fn((callback) => {
      callback(mockEntries)
      return {
        observe: jest.fn()
      }
    });
    window.IntersectionObserver = mockIntersectionObserver;
    wrapper.vm.initiateInfiniteScroll();
    expect(onGetListDownloadReport).toHaveBeenCalled()
  });

  it("should toggle menu", () => {
    wrapper.vm.onToggleMenu()
    expect(setOpenDownloadRequest).toHaveBeenCalled()
  });
});
