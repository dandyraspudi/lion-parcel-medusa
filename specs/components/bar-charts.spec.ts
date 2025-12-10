import { VueWrapper, mount } from "@vue/test-utils";
import Page from "@/app/ui/components/chart/bar-charts/index.vue";

let stacked = true;
let rounded = true;
let labelBarPosition = "";
const labelBarData = ["top", "center", "bottom"];
const barPosition: { [x: string]: any } = {
  top: {
    offsetX: 20,
    offsetY: -1,
    colors: ["#4d4d4d"]
  },
  center: {
    offsetX: 0,
    offsetY: 0
  },
  bottom: {
    offsetX: 0,
    offsetY: 0
  }
};
const chartOptions = {
  xaxis: {
    categories: ["Diluar jam kirim kurir", "Alamat Tutup"],
    labels: {
      show: true,
      style: {
        fontSize: "12px",
        fontFamily: "Poppins"
      }
    }
  },
  colors: ["#8E78DB", "#D2C0FD", "#8E78DB", "#D2C0FD"],
  grid: {
    xaxis: {
      lines: {
        show: true
      }
    },
    strokeDashArray: 5,
    padding: {
      right: 25,
      left: 15
    }
  },
  legend: {
    fontSize: "12px",
    fontWeight: 400,
    fontFamily: "Poppins",
    offsetY: 0,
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
  yaxis: {
    labels: {
      show: true,
      trim: true,
      maxWidth: "30%",
      style: {
        fontSize: "12px",
        fontFamily: "Poppins"
      }
    }
  },
  fill: {
    colors: ["#8E78DB", "#D2C0FD", "#8E78DB", "#D2C0FD"]
  },
  stroke: {
    width: 0,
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
  }
};

describe("Components - Bar Charts", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Page, {
      global: {
        stubs: {
          VueApexCharts: true
        }
      },
      props: {
        series: [
          {
            name: "Rumah",
            key: [
              "ticketReasonDexOutsideOpsHour",
              "ticketReasonDexClosedAddressHome"
            ],
            data: [] as number[]
          },
          {
            name: "Kantor",
            key: ["", "ticketReasonDexClosedAddressOffice"],
            data: []
          }
        ],
        categories: ["Diluar jam kirim kurir", "Alamat Tutup"],
        height: 150,
        color: ["#8E78DB", "#D2C0FD"],
        labelBarPosition,
        stacked,
        rounded
      }
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("mounted", () => {
    for (const item of labelBarData) {
      labelBarPosition = item;
      wrapper = factory();
      expect(wrapper).toBeTruthy();

      expect(wrapper.vm.chartOptions).toMatchObject({
        chart: {
          fontFamily: "Poppins",
          type: "bar",
          stacked: true,
          toolbar: false
        },
        plotOptions: {
          bar: {
            horizontal: true,
            barHeight: "50%",
            borderRadius: 8,
            borderRadiusApplication: "end",
            borderRadiusWhenStacked: "last",
            dataLabels: {
              position: item
            }
          }
        },
        dataLabels: {
          enabled: true,
          ...barPosition[item],
          style: {
            ...barPosition[item],
            fontSize: "10px",
            fontWeight: 400
          }
        },
        ...chartOptions
      });
    }
  });

  it("stacked", () => {
    stacked = false;
    wrapper = factory();
    expect(wrapper).toBeTruthy();
  });

  it("rounded", () => {
    rounded = false;
    wrapper = factory();
    expect(wrapper).toBeTruthy();
  });
});
