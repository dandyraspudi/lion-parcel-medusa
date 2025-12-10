import { VueWrapper, mount } from "@vue/test-utils";
import Page from "@/app/ui/views/dex-assessment/dashboard/components/section-backlog.vue";
import { getSummaryBacklog } from "../../../../mocks/controllers/dex-assesment-controller";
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

  it("should mock onMappingSummaryBacklog", () => {
    // Arrange
    const mockedData = {
      labels: ["Label1", "Label2"],
      datasets: [
        {
          label: "Dataset1",
          data: [1, 2]
        },
        {
          label: "Dataset2",
          data: [3, 4]
        }
      ]
    };

    // Act
    wrapper.vm.onMappingSummaryBacklog.call(
      {
        backlogCharts: {
          categories: ["PreviousLabel"],
          groupedSeriesData: [
            {
              name: "PreviousDataset",
              data: [5, 6]
            }
          ]
        }
      },
      mockedData
    );

    // Assert
    expect(wrapper.vm.backlogCharts).toEqual({
      categories: mockedData.labels,
      groupedSeriesData: mockedData.datasets.map((item: any) => ({
        name: item.label,
        data: item.data
      })),
      barColumnWidth: "75%",
      barLabel: true,
      groupedColor: ["#58C5E2", "#ECB888"],
      legend: true,
      loading: false,
      rounded: false,
      tooltip: true,
      xAxisFontSize: "12px",
      yAxisFontSize: "12px"
    });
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
    expect(wrapper.vm.backlogCharts).toMatchObject({
      loading: false,
      groupedSeriesData: [] as {
        name: string;
        data: any[];
      }[],
      categories: [] as string[],
      rounded: false,
      legend: true,
      barLabel: true,
      xAxisFontSize: "12px",
      yAxisFontSize: "12px",
      barColumnWidth: "75%",
      groupedColor: ["#58C5E2", "#ECB888"],
      tooltip: true
    });

    // success
    DexAssessmentController.getSummaryBacklog = jest.fn().mockResolvedValue(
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
    DexAssessmentController.getSummaryBacklog = jest
      .fn()
      .mockRejectedValue(new Error(""));
    wrapper = factory();

    await wrapper.vm.fetchData();
    expect(wrapper.vm.dashboardData.loading).toBeFalsy();
  });
});
