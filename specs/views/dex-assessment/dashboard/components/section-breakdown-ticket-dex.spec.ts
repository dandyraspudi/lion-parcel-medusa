import { VueWrapper, mount } from "@vue/test-utils";
import Page from "@/app/ui/views/dex-assessment/dashboard/components/section-breakdown-ticket-dex.vue";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { PodDexController } from "@/app/ui/controllers/PodDexController";
import { ReasonData } from "@/domain/entities/PodDex";
import { getReasonList } from "../../../../mocks/controllers/pod-dex-controller";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

DexAssessmentController.dashboardTabs = [
  {
    path: "mock-1",
    name: "Mock 1",
    title: "Mock 1"
  }
];
DexAssessmentController.dashboardCurrentTabActive = "mock-1";
DexAssessmentController.filter = {
  ...DexAssessmentController.filter,
  startDate: "01/03/2020",
  endDate: "01/03/2020"
};

describe("Dex Assessment - Section Breakdown Ticket DEX", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
      global: {
        stubs: {
          "time-range-picker": true,
          checkbox: true,
          "select-city": true
        }
      }
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("filter", async () => {
    expect(wrapper.vm.filter.startDate).toBe("01/03/2020");
    expect(wrapper.vm.filter.endDate).toBe("01/03/2020");
    expect(wrapper.vm.totalReasonValue).toBe("");
  });

  it("fetch reason", async () => {
    PodDexController.getReasonList = jest.fn().mockResolvedValue(true);
    PodDexController.reasonList = [new ReasonData()];
    DexAssessmentController.filter = {
      ...DexAssessmentController.filter,
      reasonCode: ["RES1", "RES2"],
      city: "CGK"
    };
    wrapper = factory();

    expect(wrapper.vm.totalReasonValue).toBe("2 Alasan DEX");

    await wrapper.vm.fetchReason();
    expect(getReasonList).toHaveBeenCalled();
    expect(wrapper.vm.reasonData.length).toBe(1);
  });

  it("select filter", async () => {
    wrapper.vm.onFetchSummaryBreakdownTicketDex();

    wrapper.vm.refs = {
      "table-expand": {
        fetchSummaryTopDex: jest.fn()
      },
      "total-ticket": {
        fetchTotalTicketPerDay: jest.fn()
      },
      "ticket-based-range-time": {
        fetchSummaryTicketBasedRangeTime: jest.fn()
      },
      "by-reason": {
        fetchData: jest.fn()
      }
    };
    wrapper.vm.fetchSummaryTopDex();
    wrapper.vm.fetchTotalTicketPerDay();
    wrapper.vm.fetchSummaryTicketBasedRangeTime();
  });

  it("download", async () => {
    // success
    DexAssessmentController.getDownload = jest
      .fn()
      .mockResolvedValue(new ResponsePayloadV2());
    wrapper = factory();

    await wrapper.vm.onDownload();

    // error
    DexAssessmentController.getDownload = jest
      .fn()
      .mockRejectedValue(new Error(""));
    wrapper = factory();

    await wrapper.vm.onDownload();
  });
});
