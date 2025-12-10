import Page from "@/app/ui/views/dex-assessment/dashboard/components/section-backlog-ticket-cs.vue";
import { VueWrapper, mount } from "@vue/test-utils";

describe("Dex Assessment - Section Backlog ticket cs", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
      props: {},
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("mounted", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should handle fetch data", async () => {
    wrapper.vm.grouppedBarChart = {
      series: [
        {
          name: "0 Hari",
          data: [44, 55, 41],
        },
        {
          name: "1 Hari",
          data: [53, 0, 33],
        },
        {
          name: "2 hari",
          data: [0, 64, 51],
        },
        {
          name: "3 hari",
          data: [0, 64, 51],
        },
        {
          name: "4 hari",
          data: [0, 64, 51],
        },
        {
          name: "5 hari",
          data: [0, 64, 51],
        },
      ],
      categories: ["Gibran", "Farid", "Fuad"],
      color: ["#FFEB9F", "#FFCB01", "#F09035"],
      rounded: false,
      stacked: false,
      barHeight: "75%",
      labelBarPosition: "top",
    };
    const mockData = {
      labels: [
        "0 Hari",
        "1 Hari",
        "2 Hari",
        "3 Hari",
        "4 Hari",
        "5 Hari",
        "6 Hari",
        ">= 7 Hari",
      ],
      datasets: [
        {
          labels: "CS1Lany",
          data: [0, 0, 0, 0, 5, 0, 0, 0],
        },
        {
          labels: "CSL1_02",
          data: [0, 0, 0, 0, 1, 0, 0, 0],
        },
      ],
    };
    await wrapper.vm.fetchData();
    wrapper.vm.onMappingDataGroupedBarChartL1(mockData);
    wrapper.vm.onMappingDataGroupedBarChartL2(mockData);
    expect(wrapper.vm.grouppedBarChart.categories.length).toBe(3);
  });
});
