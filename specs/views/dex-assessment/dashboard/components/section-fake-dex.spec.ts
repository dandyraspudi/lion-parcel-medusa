import { VueWrapper, mount } from "@vue/test-utils";
import Page from "@/app/ui/views/dex-assessment/dashboard/components/section-fake-dex.vue";
import { getSummaryFake } from "../../../../mocks/controllers/dex-assesment-controller";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { SummaryTicket } from "@/domain/entities/DexAssessment";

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
    expect(wrapper.vm.filter).toMatchObject({
      reasonCode: "",
      startDate: "01/03/2020",
      endDate: "01/03/2020",
      statusDisputePartner: "",
      statusFollowup: "",
      city: ""
    });
    expect(wrapper.vm.fakeDexChart).toMatchObject({
      series: [
        {
          name: "Rumah",
          key: [
            "ticketReasonDexOutsideOpsHour",
            "ticketReasonDexClosedAddressHome"
          ],
          data: []
        },
        {
          name: "Kantor",
          key: ["", "ticketReasonDexClosedAddressOffice"],
          data: []
        }
      ],
      categories: ["Diluar jam kirim kurir", "Alamat Tutup"],
      height: 150,
      color: ["#8E78DB", "#D2C0FD"]
    });

    // success
    DexAssessmentController.getSummaryFake = jest.fn().mockResolvedValue(
      new ResponsePayloadV2({
        data: new SummaryTicket({
          ticketTotal: 5,
          ticketAssigned: 5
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
    DexAssessmentController.getSummaryFake = jest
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
