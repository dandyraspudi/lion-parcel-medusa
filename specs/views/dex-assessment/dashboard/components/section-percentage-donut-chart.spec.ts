import { VueWrapper, mount } from "@vue/test-utils";
import Page from "@/app/ui/views/dex-assessment/dashboard/components/section-percentage-donut-chart.vue";

const data = [12, 13];
describe("Dex Assessment - Section Percentage Donut Chart", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
      props: {
        data: {
          key: "mock-key1",
          title: "mock title",
          dataKey: ["ticketByDriverApp", "ticketByGenesis"],
          data,
          color: ["#4185F7", "#9BC4FA"],
          detail: [
            {
              key: "mock-key-detail1",
              value: 0,
              color: "#4185F7",
              origin: "mock origin 1"
            },
            {
              key: "mock-key-detail2",
              value: 0,
              color: "#9BC4FA",
              origin: "mock origin 2"
            }
          ]
        }
      },
      global: {
        stubs: {
          DonutChart: true,
          "bullet-point": true
        }
      }
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("mounted", () => {
    expect(wrapper).toBeTruthy();

    expect(wrapper.vm.total).toBe(25);
    expect(wrapper.vm.seriesData.length).toBe(2);
  });
});
