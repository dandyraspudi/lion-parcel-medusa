import { VueWrapper, mount } from "@vue/test-utils";
import Page from "@/app/ui/components/chart/column-bar/index.vue";

describe("Components - Column Charts", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
      global: {
        stubs: {
          VueApexCharts: true
        }
      },
      props: {
        loading: false,
        groupedSeriesData: [
          {
            name: "mock-title",
            data: [12, 10]
          }
        ],
        categories: ["mock1", "mock2"],
        rounded: false,
        legend: true,
        barLabel: true,
        xAxisFontSize: "12px",
        yAxisFontSize: "12px",
        barColumnWidth: "75%",
        groupedColor: ["#58C5E2", "#ECB888"],
        tooltip: true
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

    expect(wrapper.vm.seriesChartData.length).toBe(1);
    expect(wrapper.vm.chartOptions).toMatchObject({
      chart: {
        fontFamily: "Poppins",
        type: "bar",
        height: 350,
        toolbar: false
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: "75%",
          endingShape: "",
          borderRadius: 0,
          dataLabels: {
            position: "top"
          }
        }
      },
      dataLabels: {
        enabled: true,
        offsetX: 0,
        offsetY: -20,
        style: {
          fontSize: "10px",
          fontWeight: 400,
          colors: ["#4d4d4d"]
        }
      },
      legend: {
        show: true,
        fontSize: 14,
        offsetY: 5,
        markers: {
          width: 10,
          height: 10,
          radius: 20,
          shape: "square",
          size: 8
        },
        itemMargin: {
          horizontal: 10,
          vertical: 0
        }
      },
      stroke: {
        width: 1,
        colors: ["#fff"],
        fill: {
          type: "solid",
          opacity: 0.85,
          gradient: {
            shade: "dark",
            type: "horizontal",
            shadeIntensity: 0.5,
            inverseColors: true,
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 50, 100],
            colorStops: []
          }
        }
      },
      xaxis: {
        categories: ["mock1", "mock2"],
        labels: {
          rotate: -65,
          style: {
            colors: [],
            fontSize: "12px",
            fontFamily: "Poppins",
            fontWeight: 400,
            cssClass: "apexcharts-xaxis-label"
          }
        },
        axisBorder: {
          show: false
        },
        axisTicks: {
          show: false
        }
      },
      yaxis: {
        labels: {
          show: true,
          style: {
            colors: ["#78787A"],
            fontSize: "12px",
            fontFamily: "Poppins",
            fontWeight: 400,
            cssClass: "apexcharts-yaxis-label"
          },
          offsetX: 0,
          offsetY: 0,
          rotate: 0
        }
      },
      colors: ["#58C5E2", "#ECB888"],
      fill: {
        colors: ["#58C5E2", "#ECB888"]
      },
      grid: {
        show: true,
        borderColor: "#E0E0E0",
        strokeDashArray: 5,
        position: "back",
        xaxis: {
          lines: {
            show: true
          }
        }
      },
      states: {
        hover: {
          filter: {
            type: "none"
          }
        }
      },
      tooltip: {
        enabled: true
      }
    });
  });
});
