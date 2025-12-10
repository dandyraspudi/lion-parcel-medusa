import { VueWrapper, mount } from "@vue/test-utils";
import Page from "@/app/ui/views/dex-assessment/dashboard/dex-assessment-tab/index.vue";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import {
  SummaryTicket,
  SummaryTicketPercentage
} from "@/domain/entities/DexAssessment";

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

describe("Dex Assessment - Dashboard - DEX Assessment", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
      global: {
        stubs: {
          "time-range-picker": true,
          SectionTotalTicket: true,
          SectionFakeDex: true,
          SectionPercentageDonutChart: true,
          SectionBreakdownTicketDex: true,
          Title: true,
          BarCharts: true
        }
      }
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("static data", async () => {
    expect(wrapper.vm.title).toBe("Mock 1");

    for (const item of wrapper.vm.donutChartData) {
      expect(item.key).toBeDefined();

      if (item.detail) {
        expect(item.data.length).toBe(2);
        expect(item.color.length).toBe(2);

        for (const detail of item.detail) {
          expect(detail.key).toBeDefined();
        }
      }
    }
  });

  it("date range", async () => {
    wrapper.vm.refs = {
      "total-ticket-all": {
        fetchData: jest.fn()
      },
      "total-ticket-l1": {
        fetchData: jest.fn()
      },
      "total-ticket-l2": {
        fetchData: jest.fn()
      },
      "breakdown-ticket": {
        onFetchSummaryBreakdownTicketDex: jest.fn()
      },
      fake: {
        fetchData: jest.fn()
      },
      "backlog-l1": {
        fetchData: jest.fn()
      },
      "backlog-l2": {
        fetchData: jest.fn()
      }
    };

    wrapper.vm.setDateRange(["01/03/2020", "01/03/2020"]);
    expect(wrapper.vm.filter.startDate).toBe("01/03/2020");
    expect(wrapper.vm.filter.endDate).toBe("01/03/2020");
    expect(wrapper.vm.donutChartData.length).toBe(4);
    expect(wrapper.vm.backlogType.length).toBe(2);
    expect(wrapper.vm.capitalize("l1")).toBe("l1");
  });

  it("fetch data", async () => {
    // success
    DexAssessmentController.getSummaryTicket = jest.fn().mockResolvedValue(
      new ResponsePayloadV2({
        data: new SummaryTicket()
      })
    );
    DexAssessmentController.getSummaryTicketPercentage = jest
      .fn()
      .mockResolvedValue(
        new ResponsePayloadV2({
          data: new SummaryTicketPercentage()
        })
      );
    wrapper = factory();

    await wrapper.vm.fetchData();

    // error
    DexAssessmentController.getSummaryTicket = jest
      .fn()
      .mockRejectedValue(new Error(""));
    DexAssessmentController.getSummaryTicketPercentage = jest
      .fn()
      .mockRejectedValue(new Error(""));
    wrapper = factory();

    await wrapper.vm.fetchData();
    expect(wrapper.vm.dashboardData.loading).toBeFalsy();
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
