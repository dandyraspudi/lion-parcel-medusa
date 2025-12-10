import { VueWrapper, mount } from "@vue/test-utils";
import Page from "@/app/ui/views/dex-assessment/dashboard/components/section-ticket-per-day.vue";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { SummaryTotalDexPerDay } from "@/domain/entities/DexAssessment";

describe("Dex Assessment - Section Total Ticket", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
      props: {}
    });

  beforeEach(() => {
    wrapper = factory();
  });

  it("mounted and get data", async () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.chart).toBeDefined();

    expect(wrapper.vm.filter).toBeDefined();
    DexAssessmentController.getTotalTicketPerDay = jest.fn().mockResolvedValue(
      new SummaryTotalDexPerDay({
        labels: [
          "2024-01-01",
          "2024-01-02",
          "2024-01-03",
          "2024-01-04",
          "2024-01-05",
          "2024-01-06",
          "2024-01-07"
        ],
        datasets: [100, 80, 120, 150, 100, 110, 140]
      })
    );
    wrapper = factory();

    await wrapper.vm.fetchData();
    expect(wrapper.vm.isLoading).toBe(false);

    // error
    DexAssessmentController.getTotalTicketPerDay = jest
      .fn()
      .mockRejectedValue(new Error(""));
    wrapper = factory();

    await wrapper.vm.fetchData();
  });
});
