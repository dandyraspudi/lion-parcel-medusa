import { VueWrapper, mount } from "@vue/test-utils";
import Page from "@/app/ui/views/dex-assessment/dashboard/components/section-total-ticket.vue";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { SummaryTicket } from "@/domain/entities/DexAssessment";

DexAssessmentController.filter = {
  ...DexAssessmentController.filter,
  startDate: "01/03/2020",
  endDate: "01/03/2020"
};
let type = "all";

describe("Dex Assessment - Section Total Ticket", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
      props: {
        type
      },
      slots: {
        default: "Default Slots"
      },
      global: {
        stubs: {
          ProgressBar: true
        }
      }
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("fetch data", async () => {
    expect(wrapper).toBeTruthy();

    expect(wrapper.vm.filter).toMatchObject({
      reasonCode: "",
      startDate: "01/03/2020",
      endDate: "01/03/2020",
      statusDisputePartner: "",
      statusFollowup: "",
      city: ""
    });
    expect(wrapper.vm.endValue).toBe(0);
    expect(wrapper.vm.durationData.length).toBe(2);
    expect(wrapper.vm.summaryData.length).toBe(4);
    expect(wrapper.vm.hasSlotData).toBeTruthy();

    // success
    DexAssessmentController.getSummaryTicket = jest.fn().mockResolvedValue(
      new ResponsePayloadV2({
        data: new SummaryTicket({
          ticketTotal: "5",
          ticketAssigned: "5"
        })
      })
    );
    wrapper = factory();

    wrapper.vm.refs = {
      "total-ticket-fake": {
        onMappingSummaryTicket: jest.fn()
      }
    };
    await wrapper.vm.fetchData();
    expect(wrapper.vm.dashboardData.loading).toBeFalsy();

    // error
    DexAssessmentController.getSummaryTicket = jest
      .fn()
      .mockRejectedValue(new Error(""));
    wrapper = factory();

    await wrapper.vm.fetchData();
    expect(wrapper.vm.dashboardData.loading).toBeFalsy();
  });

  it("type", () => {
    type = "l1";
    wrapper = factory();
    expect(wrapper).toBeTruthy();

    type = "l2";
    wrapper = factory();
    expect(wrapper).toBeTruthy();

    type = "fake";
    wrapper = factory();
    expect(wrapper).toBeTruthy();
  });

  it("format value", async () => {
    expect(wrapper.vm.formatNumber("1.231,45")).toBe(1231.45);
    expect(wrapper.vm.formatDuration("2.143")).toBe("35 Jam 43 Menit");
  });
});
