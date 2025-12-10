import { flushPromises, mount } from "@vue/test-utils";
import PlaneSchedule from "@/app/ui/views/cargo/booking-cargo/components/plane-schedule/index.vue";
import Header from "@/app/ui/views/cargo/booking-cargo/components/plane-schedule/header-schedule-card.vue";
import Card from "@/app/ui/views/cargo/booking-cargo/components/plane-schedule/schedule-card.vue";
import {} from "../../../../../mocks/controllers/cargo-controller";
import { FlightDetail, FlightSchedule } from "@/domain/entities/NGen";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { onGetScheduleList } from "../../../../../mocks/controllers/ngen-controller";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";

const today = "2023/02/28 00:00:00:000Z UTC";
const flightDetails = [
  new FlightDetail({
    DailyFlightSNo: 1,
    FlightNo: "MOCK",
    DepartureDateTime: new Date(today).toISOString(),
    ArrivalDateTime: new Date(
      new Date(today).setDate(new Date(today).getDate() + 1)
    ).toISOString(),
    Route: "MOCK",
    origin: "MOCK",
    destination: "MOCK",
    transitsData: [
      new FlightDetail({
        DailyFlightSNo: 1,
        FlightNo: "MOCK",
        DepartureDateTime: new Date(today).toISOString(),
        ArrivalDateTime: new Date(
          new Date(today).setDate(new Date(today).getDate() + 1)
        ).toISOString(),
        Route: "MOCK",
        origin: "MOCK",
        destination: "MOCK",
        transitsData: []
      })
    ]
  })
];
CargoController.form.flightsData = flightDetails;
CargoController.form.isChangeAirport = false;
CargoController.form.airports = [
  {
    airportCode: "CGK"
  },
  {
    airportCode: "JOG"
  },
  {
    airportCode: "DJB"
  }
];

describe("Booking Cargo - Component - Plane Schedule", () => {
  let wrapper = mount(PlaneSchedule, {
    props: {
      isShowDate: false,
      width: "w-full"
    }
  });

  it("should render component", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should be defined", () => {
    expect(wrapper.vm.flightSchedules).toBeDefined();
    expect(wrapper.vm.detailDistrict).toBeDefined();
  });

  it("should be convert", () => {
    expect(wrapper.vm.firstCapitalize("mock")).toBe("Mock");
    CargoController.form.estDepartureDate = new Date(
      "2023/03/01"
    ).toISOString();
    wrapper = mount(PlaneSchedule, {
      props: {
        isShowDate: false,
        width: "w-full"
      }
    });
    expect(wrapper.vm.estDepartureDate).toBe("01 March 2023");
    expect(wrapper.vm.isLoading).toBeFalsy();
    expect(
      wrapper.vm.ellipsisString("1 3 5 7 9 11 14 17 20 23 26 29 32 35 38 41")
    ).toBe("1 3 5 7 9 11 14 17 20 23 26 29 32 35 38 ...");
    expect(
      JSON.stringify(wrapper.vm.moment(new Date("2023/03/01 00:00:00:000 UTC")))
    ).toEqual(
      JSON.stringify(new Date("2023-03-01T00:00:00.000Z").toISOString())
    );

    CargoController.form.airports = [
      {
        airportCode: "CGK"
      },
      {
        airportCode: "JOG"
      },
      {
        airportCode: "DJB"
      }
    ];
    wrapper = mount(PlaneSchedule, {
      props: {
        isShowDate: false,
        width: "w-full"
      }
    });
    expect(wrapper.vm.labelTransit).toBe("1 Transit");

    CargoController.form.airports = [
      {
        airportCode: "CGK"
      },
      {
        airportCode: "JOG"
      }
    ];
    wrapper = mount(PlaneSchedule, {
      props: {
        isShowDate: false,
        width: "w-full"
      }
    });
    expect(wrapper.vm.labelTransit).toBe("");
  });

  it("should be get flight schedule", async () => {
    wrapper.vm.flightSchedules = new FlightSchedule({
      flightDetails
    });
    wrapper = mount(PlaneSchedule, {
      props: {
        isShowDate: false,
        width: "w-full"
      }
    });
    wrapper.vm.onGetFlightSchedule(0);
    await flushPromises();
    expect(onGetScheduleList).toHaveBeenCalled();

    CargoController.form.isChangeAirport = true;
    wrapper = mount(PlaneSchedule, {
      props: {
        isShowDate: false,
        width: "w-full"
      }
    });

    wrapper.vm.onGetFlightSchedule(1);
    await flushPromises();
    expect(onGetScheduleList).toHaveBeenCalled();
    expect(wrapper.vm.filteredFlightSchedules).toMatchObject({});
  });

  it("should be get label plane schedule", async () => {
    CargoController.form.airports = [
      {
        airportCode: "CGK"
      },
      {
        airportCode: "JOG"
      }
    ];
    wrapper = mount(PlaneSchedule, {
      props: {
        isShowDate: false,
        width: "w-full"
      }
    });
    expect(wrapper.vm.labelPlaneSchedule).toBe(
      "Menampilkan semua kargo pesawat ke kota tujuan Anda."
    );

    CargoController.form.flightsData = flightDetails;
    CargoController.form.airports = [
      {
        airportCode: "CGK"
      },
      {
        airportCode: "JOG"
      },
      {
        airportCode: "DJB"
      }
    ];
    wrapper = mount(PlaneSchedule, {
      props: {
        isShowDate: false,
        width: "w-full"
      }
    });
    expect(wrapper.vm.labelPlaneSchedule).toBe(
      "Menampilkan semua kargo pesawat ke bandara tujuan Anda."
    );

    CargoController.form.flightsData = flightDetails;
    CargoController.form.airports = [
      {
        airportCode: "CGK"
      }
    ];
    wrapper = mount(PlaneSchedule, {
      props: {
        isShowDate: false,
        width: "w-full"
      }
    });
    expect(wrapper.vm.labelPlaneSchedule).toBe(
      "Menampilkan semua kargo pesawat ke bandara transit 2"
    );
  });

  it("should be get select airport", async () => {
    expect(wrapper.vm.showSelectAirport).toBeTruthy();
  });
});

describe("Booking Cargo - Component - Header Plane Schedule", () => {
  let wrapper = mount(Header, {
    props: {
      index: 0,
      data: {},
      isWatchProgress: false
    }
  });

  it("should be get render", async () => {
    expect(wrapper).toBeTruthy();
    expect(
      JSON.stringify(wrapper.vm.moment(new Date("2023/03/01 00:00:00:000 UTC")))
    ).toEqual(
      JSON.stringify(new Date("2023-03-01T00:00:00.000Z").toISOString())
    );
  });

  it("should be get toggle", async () => {
    wrapper.vm.toggleTooltipHeader("");
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.isTooltip).toBeTruthy();
    expect(wrapper.vm.tooltipFLightData).toMatchObject({
      DailyFlightSNo: 1,
      FlightNo: "MOCK",
      DepartureDateTime: new Date("2023/02/28 UTC").toISOString(),
      ArrivalDateTime: new Date("2023/03/01 UTC").toISOString(),
      Route: "MOCK",
      origin: "MOCK",
      destination: "MOCK",
      transitsData: [
        {
          DailyFlightSNo: 1,
          FlightNo: "MOCK",
          DepartureDateTime: new Date("2023/02/28 UTC").toISOString(),
          ArrivalDateTime: new Date("2023/03/01 UTC").toISOString(),
          Route: "MOCK",
          origin: "MOCK",
          destination: "MOCK",
          transitsData: []
        }
      ]
    });
    expect(wrapper.vm.differenceDate).toMatchObject({});
  });

  it("should be change flight schedule", async () => {
    wrapper.vm.changeFlightSchedule();
  });

  it("should be change flight schedule", async () => {
    wrapper.vm.changeFlightSchedule();
  });

  it("should be get progress data", async () => {
    wrapper = mount(Header, {
      props: {
        index: 0,
        data: {},
        isWatchProgress: true
      }
    });
    expect(wrapper.vm.progressData).toEqual("active");

    wrapper = mount(Header, {
      props: {
        index: 1,
        data: {},
        isWatchProgress: true
      }
    });
    expect(wrapper.vm.progressData).toEqual("opacity");
  });
});

describe("Booking Cargo - Component - Card", () => {
  ReadyToCargoController.flowBooking = "";
  const data = {
    DailyFlightSNo: 1,
    FlightNo: "MOCK",
    DepartureDateTime: new Date("2023/03/01").toISOString(),
    ArrivalDateTime: new Date("2023/03/02").toISOString(),
    Route: "MOCK",
    origin: "MOCK",
    destination: "MOCK",
    transitsData: [
      {
        DailyFlightSNo: 1,
        FlightNo: "MOCK",
        DepartureDateTime: new Date("2023/03/01").toISOString(),
        ArrivalDateTime: new Date("2023/03/02").toISOString(),
        Route: "MOCK",
        origin: "MOCK",
        destination: "MOCK",
        transitsData: []
      }
    ]
  };
  let wrapper = mount(Card, {
    props: {
      width: "w-full",
      isResponsiveTooltip: false,
      isLoading: false,
      data
    }
  });

  it("should be get render", async () => {
    expect(wrapper).toBeTruthy();
  });

  it("should be convert", () => {
    expect(wrapper.vm.firstCapitalize("mock")).toBe("Mock");
    expect(
      wrapper.vm.ellipsisString("1 3 5 7 9 11 14 17 20 23 26 29 32 35 38 41")
    ).toBe("1 3 5 7 9 11 14 17 20 23 26 29 32 35 38 ...");
  });

  it("should be choose plane", () => {
    wrapper = mount(Card, {
      props: {
        width: "w-full",
        isResponsiveTooltip: false,
        isLoading: true,
        data
      }
    });
    wrapper.vm.onChoosePlane();

    wrapper = mount(Card, {
      props: {
        width: "w-full",
        isResponsiveTooltip: false,
        isLoading: false,
        data
      }
    });
    wrapper.vm.onChoosePlane();

    CargoController.form.transit = "0";
    wrapper = mount(Card, {
      props: {
        width: "w-full",
        isResponsiveTooltip: false,
        isLoading: false,
        data
      }
    });
    wrapper.vm.onChoosePlane();

    CargoController.form.flightsData = [data];
    CargoController.form.airports = [
      {
        airportCode: "CGK"
      },
      {
        airportCode: "JOG"
      },
      {
        airportCode: "DJB"
      }
    ];
    wrapper = mount(Card, {
      props: {
        width: "w-full",
        isResponsiveTooltip: false,
        isLoading: false,
        data
      }
    });
    wrapper.vm.onChoosePlane();
  });

  it("should be get tooltip header", async () => {
    wrapper = mount(Card, {
      props: {
        width: "w-full",
        isResponsiveTooltip: true,
        isLoading: false,
        data
      }
    });
    wrapper.vm.isTooltip = false;
    wrapper.vm.toggleTooltipHeader("");
    expect(wrapper.vm.isTooltip).toBeTruthy();

    wrapper.vm.isTooltip = true;
    wrapper.vm.toggleTooltipHeader("");
    expect(wrapper.vm.isTooltip).toBeFalsy();
  });
});
