import { VueWrapper, mount } from "@vue/test-utils";
import Page from "@/app/ui/views/dex-assessment/dashboard/components/section-attempt.vue";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { SummaryTicket } from "@/domain/entities/DexAssessment";

DexAssessmentController.filter = {
  ...DexAssessmentController.filter,
  startDate: "01/03/2020",
  endDate: "01/03/2020"
};

describe("Dex Assessment - Section Attempt", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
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
    expect(wrapper.vm.attemptChart).toMatchObject({
      series: [],
      categories: [],
      height: 200,
      color: ["#58C5E2"],
      rounded: false,
      barHeight: "40%"
    });

    // success
    DexAssessmentController.getSummaryAttempt = jest.fn().mockResolvedValue(
      new ResponsePayloadV2({
        data: new SummaryTicket({
          ticketTotal: 5,
          ticketAssigned: 5
        })
      })
    );
    wrapper = factory();

    await wrapper.vm.fetchData();
    expect(wrapper.vm.dashboardData.loading).toBeFalsy();

    // error
    DexAssessmentController.getSummaryAttempt = jest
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
