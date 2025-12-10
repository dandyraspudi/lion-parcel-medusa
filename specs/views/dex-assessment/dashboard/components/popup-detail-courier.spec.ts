import { VueWrapper, mount } from "@vue/test-utils";
import Page from "@/app/ui/views/dex-assessment/dashboard/components/popup-detail-courier.vue";
import { getSummaryByReason } from "../../../../mocks/controllers/dex-assesment-controller";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import {
  SummaryBacklog,
  SummaryBacklogDatasets
} from "@/domain/entities/DexAssessment";

DexAssessmentController.filter = {
  ...DexAssessmentController.filter,
  startDate: "01/03/2020",
  endDate: "01/03/2020",
  reasonCode: "RES",
  city: {
    code: "DJB"
  },
  courierPhone: "08123123123"
};

describe("Dex Assessment - Popup detail courier", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
      props: {
        courierPhoneNumber: "089788465",
        courierName: "asep"
      },
      global: {
        stubs: {
          SectionTotalTicket: true,
          Title: true,
          BarCharts: true,
          "lp-button": true,
          TooltipV2: true
        }
      }
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("fetch summary fake", async () => {
    expect(wrapper.vm.byReasonChart).toMatchObject({
      series: [] as any[],
      categories: [] as any[],
      height: 0,
      color: ["#58C5E2", "#ECB888", "#7ACB90", "#D4797C"],
      rounded: false,
      barHeight: "50%",
      total: 0
    });

    // success
    DexAssessmentController.getSummaryByReason = jest.fn().mockResolvedValue(
      new ResponsePayloadV2({
        data: new SummaryBacklog({
          totalTicket: 129,
          labels: ["label1", "label2"],
          datasets: [
            new SummaryBacklogDatasets({
              data: [23, 11],
              label: "data1"
            })
          ]
        })
      })
    );
    wrapper = factory();

    await wrapper.vm.fetchData();
    expect(wrapper.vm.dashboardData.loading).toBeFalsy();
    expect(wrapper.vm.total).toBe("129 Tiket");

    // error
    DexAssessmentController.getSummaryByReason = jest
      .fn()
      .mockRejectedValue(new Error(""));
    wrapper = factory();

    await wrapper.vm.fetchData();
    expect(wrapper.vm.dashboardData.loading).toBeFalsy();
  });
});
