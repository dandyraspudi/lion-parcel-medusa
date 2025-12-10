import { flushPromises, mount, VueWrapper } from "@vue/test-utils";
import CargoTypeCard from "@/app/ui/views/cargo/booking-cargo/components/cargo-type-card.vue";
import ModalPlaneAuto from "@/app/ui/views/cargo/booking-cargo/components/modal-plane-auto.vue";
import TheStepperBookingCargo from "@/app/ui/views/cargo/booking-cargo/components/the-stepper-booking-cargo.vue";
import ModalCargoType from "@/app/ui/views/cargo/booking-cargo/components/modal-cargo-type.vue";
import CardReadyToCargo from "@/app/ui/views/cargo/booking-cargo/components/card-ready-to-cargo.vue";
import CardDetailFlight from "@/app/ui/views/cargo/booking-cargo/components/card-detail-flight.vue";

import { CargoController } from "@/app/ui/controllers/CargoController";
import { AirportData } from "@/domain/entities/Cargo";
import { FlightDetail } from "@/domain/entities/NGen";

import {
  getAirportList,
  setAirportsPopupModel,
  setShowSelectAirport,
  setShowPlaneSchedule,
  setShowModalCargoType,
  setShowSelectAirportToLocalStorage,
  setOnChangeTotalCargoVolumeWeight,
  setOnChangeTotalActualGrossWeight
} from "../../../../mocks/controllers/cargo-controller";
import { showMessageModal } from "../../../../mocks/controllers/main-app-controller";
import Cookies from "js-cookie";
import { setCalculateFlightDate } from "../../../../mocks/controllers/ready-to-cargo-controller";
import { FlightPlanForECargo } from "@/data/payload/api/CargoApiRequest";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";

let tokenKeyNGen = "prod_access_token_ngen";
Cookies.get = jest.fn().mockImplementation(() => tokenKeyNGen);

jest.mock("@/app/ui/views/cargo/modules/gtm", () => ({
  gtmCargoData: jest
    .fn()
    .mockReturnValue({ popupView: { eventName: true, property: true } })
}));

describe("Test cargo type card", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(CargoTypeCard);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render cargo type card", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should emit choose onClick cargo type card", () => {
    wrapper.vm.onClick();
    expect(wrapper.emitted("choose")).toBeTruthy();
  });
});

describe("Test modal plane auto", () => {
  let wrapper: VueWrapper<any>;
  ReadyToCargoController.flowBooking = "rtc-process";
  CargoController.form.isRtc = true;
  CargoController.cargoDetailData = {
    id: 0,
    cargoNumber: "mock",
    cargoType: "mock",
    vehiclePoliceNumber: "mock",
    originCityCode: "mock",
    originCityName: "mock",
    destinationCityCode: "mock",
    destinationCityName: "mock",
    airportOriginCityCode: "mock",
    airportOriginCityName: "mock",
    airportDestinationCityCode: "mock",
    airportDestinationCityName: "mock",
    originDistrictCode: "mock",
    destinationDistrictCode: "mock",
    totalStt: 0,
    totalPieces: 0,
    totalGrossWeight: 0,
    totalVolumeWeight: 0,
    totalEstCargoGrossWeight: 0,
    totalEstCargoVolumeWeight: 0,
    totalActualCargoGrossWeight: 0,
    totalActualCargoVolumeWeight: 0,
    cargoActualPiece: 0,
    partnerName: "mock",
    partnerType: "mock",
    cargoCommodity: "mock",
    cargoCommodityCode: "mock",
    cargoProduct: "mock",
    cargoProductCode: "mock",
    estimationDepartureData: "mock",
    departureDate: "mock",
    arrivalDate: "mock",
    createdAt: "mock",
    nGenCreatedAt: "mock",
    createdBy: "mock",
    updatedAt: "mock",
    updatedBy: "mock",
    detailStt: [
      {
        baggingNumber: "CGK-1677590445668",
        baggingVendorNumber: "mock",
        baggingVendorNo: "mock",
        sttNumber: "mock",
        totalPieces: 1,
        grossWeigth: 1,
        volumeWeight: 1,
        productType: "mock",
        commodity: "mock",
        action: "mock",
        origin: "mock",
        destination: "mock",
        destinationCityCode: "mock",
        destinationCityName: "mock",
        regionId: "mock",
        regionName: "mock",
        commodityGroupCode: "mock",
        commodityGroupName: "mock",
        commodityGroup: "mock",
        sttElexysNumber: "mock",
      }
    ],
    totalPiecesBagStt: 0,
    actualDimension: {
      length: 0,
      width: 0,
      height: 0,
    },
    estDimension: {
      length: 0,
      width: 0,
      height: 0,
    },
    nog: "mock",
    partnerId: 0,
    cargoStatus: "mock",
    flightNumbers: ["mock"],
    isFromRtc: true
  };
  beforeEach(() => {
    wrapper = mount(ModalPlaneAuto, {
        global: {
          mocks: {
            $route: {query: {rcId: 1}},
          },
        }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render modal plane auto", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should format number only", () => {
    expect(wrapper.vm.numberOnly("abc123")).toBe("123");
  });

  it("should fetch airport", async () => {
    await wrapper.vm.fetchAirport("soekarno");
    expect(getAirportList).toHaveBeenCalled();
  });

  it("should select airport origin", () => {
    CargoController.form.airportOrigin.name = "origin";
    wrapper.vm.selectAirportOrigin({ name: "origin" });
    wrapper.vm.selectAirportOrigin(
      new AirportData("origin", "origin", "origin", "origin")
    );
    expect(wrapper.vm.airportsPopupModel[0].airportCode).toBe("origin");
  });

  it("should select airport destination", () => {
    CargoController.form.airportDestination.name = "dest";
    wrapper.vm.selectAirportDestination({ name: "dest" });
    wrapper.vm.selectAirportDestination(
      new AirportData("dest", "dest", "dest", "dest")
    );
    expect(wrapper.vm.airportsPopupModel[0].airportCode).toBe("dest");
  });

  it("should change transit total", () => {
    wrapper.vm.onChangeTransitTotal(1);
    expect(setAirportsPopupModel).toHaveBeenCalled();
  });

  it("should cancel popup airport", () => {
    wrapper.vm.cancelPopupAirport();
    expect(setAirportsPopupModel).toHaveBeenCalled();
    expect(setShowSelectAirport).toHaveBeenCalled();
    expect(wrapper.emitted("closePopup")).toBeTruthy();
  });

  it("should choose button airport", () => {
    CargoController.form.airportDestination.name = "dest";
    CargoController.form.airportOrigin.name = "origin";
    wrapper.vm.onChooseButtonAirport();
    expect(setShowPlaneSchedule).toHaveBeenCalled();
  });

  it("should set periode start", () => {
    wrapper.vm.setPeriodeStart(new Date());
    const estDepartureDate = new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate()
    );
    expect(wrapper.vm.form.estDepartureDate.toISOString()).toBe(
      estDepartureDate.toISOString()
    );
  });

  it("should total cargo volume weight", () => {
    wrapper.vm.onChangeTotalCargoVolumeWeight(10);
    expect(setOnChangeTotalCargoVolumeWeight).toBeCalledWith(10);
  });

  it("should total cargo gross weight", () => {
    wrapper.vm.onChangeTotalCargoGrossWeight(10);
    expect(setOnChangeTotalActualGrossWeight).toBeCalledWith(10);
  });
  it("should return query rcId if flow rebooking", () => {
    ReadyToCargoController.flowBooking = "rebooking";
    expect(wrapper.vm.$route.query.rcId).toBe(1);
    expect(wrapper.vm.cargoInputForm.isFromRebookingRTC).toBeDefined();
  });
});

describe("Test stepper booking cargo", () => {
  let wrapper: VueWrapper<any>;
  CargoController.progressValue = 1;
  beforeEach(() => {
    wrapper = mount(TheStepperBookingCargo);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render stepper booking cargo", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should test styleIconCheck", () => {
    expect(wrapper.vm.styleIconCheck(0).left).toBe("1.75rem");
    expect(wrapper.vm.styleIconCheck(1).left).toBe("52%");
    expect(wrapper.vm.styleIconCheck(wrapper.vm.steps.length - 1).right).toBe(
      "-.25rem"
    );
  });

  it("should switch step", () => {
    wrapper.vm.switchStep(0);
    expect(showMessageModal).toHaveBeenCalled();
  });

  it("should reset some form booking cargo", () => {
    wrapper.vm.resetSomeFormBookingCargo();
    expect(CargoController.form.vehicleNumber).toBe("");
    expect(CargoController.form.cargoNumber).toBe("");
  });
});

describe("Test modal cargo type", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(ModalCargoType);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render modal cargo type", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should select cargo type", () => {
    wrapper.vm.selectCargoType("truck", "mock");
    wrapper.vm.changeCargoType();
    expect(wrapper.vm.cargoType).toBe("truck");
  });

  it("should change cargo type", () => {
    wrapper.vm.selectCargoType("truck", "mock");
    wrapper.vm.changeCargoType();
    expect(setShowModalCargoType).toHaveBeenCalledWith(false);
  });

  it("should close modal cargo", () => {
    wrapper.vm.cancelModalCargoType();
    expect(setShowModalCargoType).toHaveBeenCalledWith(false);
    expect(setShowSelectAirport).toHaveBeenCalledWith(false);
    expect(setShowSelectAirportToLocalStorage).toHaveBeenCalledWith(false);
  });

  it("should handling plane auto", () => {
    wrapper.vm.cargoType = "plane";
    wrapper.vm.cargoTypeStatus = "auto";

    expect(wrapper.vm.isPlaneAuto).toBeTruthy();
    flushPromises();
    wrapper.vm.onCheckAuthNGen();

    tokenKeyNGen = "";
    wrapper = mount(ModalCargoType);
    wrapper.vm.onCheckAuthNGen();

    flushPromises();
    wrapper.vm.changeCargoType();
    expect(setShowSelectAirport).toHaveBeenCalled();

    wrapper.vm.cargoType = "plane";
    wrapper.vm.cargoTypeStatus = "manual";

    flushPromises();
    wrapper.vm.changeCargoType();

    wrapper.vm.cargoTypeStatus = "";
    expect(setShowModalCargoType).toHaveBeenCalled();
  });
});

describe("Test card ready to cargo", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(CardReadyToCargo);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render modal cargo type", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should emit onEdit", () => {
    wrapper.vm.onEdit();
    expect(wrapper.emitted().onEdit).toBeTruthy();
  });

  it("should emit onProcess", () => {
    wrapper.vm.onProcess();
    expect(wrapper.emitted().onProcess).toBeTruthy();
  });

  test("on handle name", ()=> {
    wrapper.vm.onHandleName("conscgksu", "Hub Selatan");
    expect(wrapper.vm.onHandleName("conscgksu")).toStrictEqual("conscgksu");
  })

  test("on handle name if hub name empty", ()=> {
    wrapper.vm.onHandleName("conscgksu", "");
    expect(wrapper.vm.onHandleName("conscgksu", "")).toStrictEqual("conscgksu");
  });

  test("on set calculate flight date", () => {
    wrapper.vm.setCalculateFlightDate([]);
    expect(setCalculateFlightDate).toBeCalled();
  });

  it("should return true if isDiffDay more than 1 days", () => {
    wrapper.vm.isDiffDay("23:00", "01:00");
    expect(wrapper.vm.isDiffDay("23:00", "01:00")).toBeTruthy();
  });

  it("should return false if isDiffDay less than 1 days", () => {
    wrapper.vm.isDiffDay("21:00", "23:00");
    expect(wrapper.vm.isDiffDay("21:00", "23:00")).toBeFalsy();
  });

  it("should show and hide tooltip", () => {
    wrapper.vm.openTooltip()
    expect(wrapper.vm.isOpenTooltip).toBeTruthy();
    wrapper.vm.closeTooltip()
    expect(wrapper.vm.isOpenTooltip).toBeFalsy();
  });

  it("should return hours and minutes", () => {
    wrapper.vm.dateDiffHoursMinute(
      "2023-05-17 00:00:00",
      "2023-05-18 00:00:00"
    );
    expect(
      wrapper.vm.dateDiffHoursMinute(
        "2023-05-17 00:00:00",
        "2023-05-18 00:00:00"
      )
    ).toStrictEqual("24 Jam 0 Menit");
  });

  test("on push data flight date", () => {
    const flightDate = [
      {
        DailyFlightSNo: 0,
        FlightNo: "ID-7509",
        DepartureDateTime: "",
        ArrivalDateTime: "",
        departureHour: "17:45:00",
        arrivalHour: "19:15:00",
        flightDate: "",
        Route: "",
        origin: "CGK - Jakarta",
        destination: "",
        transitsData: [],
        airportCodeOrigin: "HLP",
        airportCodeDestination: "SUB",
        flightDayTransit: 0
      },
      {
        DailyFlightSNo: 1,
        FlightNo: "IW-1816",
        DepartureDateTime: "",
        ArrivalDateTime: "",
        departureHour: "06:00:00",
        arrivalHour: "07:10:00",
        flightDate: "",
        Route: "",
        origin: "",
        destination: "JOG - Jogjakarta",
        transitsData: [],
        airportCodeOrigin: "SUB",
        airportCodeDestination: "YIA",
        flightDayTransit: 1
      }
    ];
    const data = [
      {
        daily_flights_no: "",
        is_root_station: true,
        flight_no: "ID-7509",
        flight_date: "2023-05-17",
        flight_origin: "HLP",
        flight_destination: "SUB",
        flight_dep_datetime: "2023-05-17 17:45:00",
        flight_arr_datetime: "2023-05-17 19:15:00",
        flight_date_time: "2023-05-17 17:45:00"
      },
      {
        daily_flights_no: "",
        is_root_station: true,
        flight_no: "IW-1816",
        flight_date: "2023-05-18",
        flight_origin: "SUB",
        flight_destination: "YIA",
        flight_dep_datetime: "2023-05-18 06:00:00",
        flight_arr_datetime: "2023-05-18 07:10:00",
        flight_date_time: "2023-05-18 06:00:00"
      }
    ];
    wrapper.vm.pushDataFlightDate(flightDate, data);
    expect(wrapper.vm.result).toStrictEqual(data);
  });

  test("on calculate flight date if length data equals to 1 and same days", () => {
    const flightDate = [
      {
        DailyFlightSNo: 0,
        FlightNo: "ID-7509",
        DepartureDateTime: "",
        ArrivalDateTime: "",
        departureHour: "17:45:00",
        arrivalHour: "19:15:00",
        flightDate: "",
        Route: "",
        origin: "CGK - Jakarta",
        destination: "",
        transitsData: [],
        airportCodeOrigin: "HLP",
        airportCodeDestination: "SUB",
        flightDayTransit: 0
      }
    ];
    wrapper.vm.calculateFlightDate(flightDate);
    expect(wrapper.vm.result.length).toEqual(1);
  });
  test("on calculate flight date if length data equals to 1 and diff days", () => {
    const flightDate = [
      {
        DailyFlightSNo: 0,
        FlightNo: "ID-7509",
        DepartureDateTime: "",
        ArrivalDateTime: "",
        departureHour: "23:45:00",
        arrivalHour: "01:15:00",
        flightDate: "",
        Route: "",
        origin: "CGK - Jakarta",
        destination: "",
        transitsData: [],
        airportCodeOrigin: "HLP",
        airportCodeDestination: "SUB",
        flightDayTransit: 0
      }
    ];
    wrapper.vm.calculateFlightDate(flightDate);
    expect(wrapper.vm.result.length).toEqual(1);
    expect(JSON.stringify(wrapper.vm.result)).toContain("01:15:00");
  });
  test("on push data flight plan", () => {
    wrapper.vm.data.flightsData = [
      {
        DailyFlightSNo: 0,
        FlightNo: "ID-7509",
        DepartureDateTime: "",
        ArrivalDateTime: "",
        departureHour: "17:45:00",
        arrivalHour: "19:15:00",
        flightDate: "",
        Route: "",
        origin: "CGK - Jakarta",
        destination: "",
        transitsData: [],
        airportCodeOrigin: "HLP",
        airportCodeDestination: "SUB",
        flightDayTransit: 0
      },
      {
        DailyFlightSNo: 1,
        FlightNo: "IW-1816",
        DepartureDateTime: "",
        ArrivalDateTime: "",
        departureHour: "23:00:00",
        arrivalHour: "01:10:00",
        flightDate: "",
        Route: "",
        origin: "",
        destination: "JOG - Jogjakarta",
        transitsData: [],
        airportCodeOrigin: "SUB",
        airportCodeDestination: "YIA",
        flightDayTransit: 1
      }
    ];
    wrapper.vm.calculateFlightDate(wrapper.vm.data.flightsData);
    const data: FlightPlanForECargo[] = [
      {
        daily_flights_no: "",
        is_root_station: true,
        flight_no: "ID-7509",
        flight_date: "2023-05-17",
        flight_origin: "HLP",
        flight_destination: "SUB",
        flight_dep_datetime: "2023-05-17 17:45:00",
        flight_arr_datetime: "2023-05-17 19:15:00",
        flight_date_time: "2023-05-17 17:45:00"
      },
      {
        daily_flights_no: "",
        is_root_station: true,
        flight_no: "IW-1816",
        flight_date: "2023-05-18",
        flight_origin: "SUB",
        flight_destination: "YIA",
        flight_dep_datetime: "2023-05-18 23:00:00",
        flight_arr_datetime: "2023-05-19 01:10:00",
        flight_date_time: "2023-05-18 06:00:00"
      }
    ];
    wrapper.vm.pushDataFlightPlan(
      new FlightDetail({
        DailyFlightSNo: 1,
        FlightNo: "IW-1816",
        DepartureDateTime: "",
        ArrivalDateTime: "",
        departureHour: "23:00:00",
        arrivalHour: "01:10:00",
        flightDate: "",
        Route: "",
        origin: "",
        destination: "JOG - Jogjakarta",
        transitsData: [],
        airportCodeOrigin: "SUB",
        airportCodeDestination: "YIA",
        flightDayTransit: 1
      }),
      1,
      data
    );
    expect(wrapper.vm.result.length).toEqual(2);
  });
  test("on push data first flight if same days", () => {
    wrapper.vm.data.flightsData = [
      {
        DailyFlightSNo: 0,
        FlightNo: "ID-7509",
        DepartureDateTime: "",
        ArrivalDateTime: "",
        departureHour: "17:45:00",
        arrivalHour: "19:15:00",
        flightDate: "",
        Route: "",
        origin: "CGK - Jakarta",
        destination: "",
        transitsData: [],
        airportCodeOrigin: "HLP",
        airportCodeDestination: "SUB",
        flightDayTransit: 0
      },
    ];
    wrapper.vm.calculateFlightDate(wrapper.vm.data.flightsData);
    wrapper.vm.pushDataFlightPlan(
      new FlightDetail({
        DailyFlightSNo: 1,
        FlightNo: "ID-7509",
        DepartureDateTime: "",
        ArrivalDateTime: "",
        departureHour: "17:45:00",
        arrivalHour: "19:15:00",
        flightDate: "",
        Route: "",
        origin: "",
        destination: "JOG - Jogjakarta",
        transitsData: [],
        airportCodeOrigin: "HLP",
        airportCodeDestination: "SUB",
        flightDayTransit: 1
      }),
      0,
      []
    );
    expect(wrapper.vm.result.length).toEqual(1);
  });
  test("on push data first flight if different days", () => {
    wrapper.vm.data.flightsData = [
      {
        DailyFlightSNo: 0,
        FlightNo: "ID-7509",
        DepartureDateTime: "",
        ArrivalDateTime: "",
        departureHour: "23:45:00",
        arrivalHour: "05:15:00",
        flightDate: "",
        Route: "",
        origin: "CGK - Jakarta",
        destination: "",
        transitsData: [],
        airportCodeOrigin: "HLP",
        airportCodeDestination: "SUB",
        flightDayTransit: 0
      },
    ];
    wrapper.vm.calculateFlightDate(wrapper.vm.data.flightsData);
    wrapper.vm.pushDataFlightPlan(
      new FlightDetail({
        DailyFlightSNo: 1,
        FlightNo: "ID-7509",
        DepartureDateTime: "",
        ArrivalDateTime: "",
        departureHour: "23:45:00",
        arrivalHour: "05:15:00",
        flightDate: "",
        Route: "",
        origin: "",
        destination: "JOG - Jogjakarta",
        transitsData: [],
        airportCodeOrigin: "HLP",
        airportCodeDestination: "SUB",
        flightDayTransit: 1
      }),
      0,
      []
    );
    expect(wrapper.vm.result.length).toEqual(1);
  });
  test("on push data flight plan if transit 1 same days", () => {
    wrapper.vm.data.flightsData = [
      {
        DailyFlightSNo: 0,
        FlightNo: "ID-7509",
        DepartureDateTime: "",
        ArrivalDateTime: "",
        departureHour: "17:45:00",
        arrivalHour: "19:15:00",
        flightDate: "",
        Route: "",
        origin: "CGK - Jakarta",
        destination: "",
        transitsData: [],
        airportCodeOrigin: "HLP",
        airportCodeDestination: "SUB",
        flightDayTransit: 0
      },
      {
        DailyFlightSNo: 1,
        FlightNo: "IW-1816",
        DepartureDateTime: "",
        ArrivalDateTime: "",
        departureHour: "20:00:00",
        arrivalHour: "21:10:00",
        flightDate: "",
        Route: "",
        origin: "",
        destination: "JOG - Jogjakarta",
        transitsData: [],
        airportCodeOrigin: "SUB",
        airportCodeDestination: "YIA",
        flightDayTransit: 1
      }
    ];
    wrapper.vm.calculateFlightDate(wrapper.vm.data.flightsData);
    const data: FlightPlanForECargo[] = [
      {
        daily_flights_no: "",
        is_root_station: true,
        flight_no: "ID-7509",
        flight_date: "2023-05-17",
        flight_origin: "HLP",
        flight_destination: "SUB",
        flight_dep_datetime: "2023-05-17 17:45:00",
        flight_arr_datetime: "2023-05-17 19:15:00",
        flight_date_time: "2023-05-17 17:45:00"
      },
      {
        daily_flights_no: "",
        is_root_station: true,
        flight_no: "IW-1816",
        flight_date: "2023-05-18",
        flight_origin: "SUB",
        flight_destination: "YIA",
        flight_dep_datetime: "2023-05-18 20:00:00",
        flight_arr_datetime: "2023-05-19 21:10:00",
        flight_date_time: "2023-05-18 06:00:00"
      }
    ];
    wrapper.vm.pushDataFlightPlan(
      new FlightDetail({
        DailyFlightSNo: 1,
        FlightNo: "IW-1816",
        DepartureDateTime: "",
        ArrivalDateTime: "",
        departureHour: "20:00:00",
        arrivalHour: "21:10:00",
        flightDate: "",
        Route: "",
        origin: "",
        destination: "JOG - Jogjakarta",
        transitsData: [],
        airportCodeOrigin: "SUB",
        airportCodeDestination: "YIA",
        flightDayTransit: 1
      }),
      1,
      data
    );
    expect(wrapper.vm.result.length).toEqual(2);
  });
  it("should create and print", () => {
    wrapper.vm.togglePanel("event");
    wrapper.vm.createAndPrint(true, true);
    expect(wrapper.vm.withPrint).toBeTruthy();
    expect(wrapper.vm.withPrintLabel).toBeTruthy();
  });
});


describe("Test card detail flight", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(CardDetailFlight, {
      props: {
        flightDetail: new FlightDetail({
          DailyFlightSNo: 0,
          FlightNo: "JT - 727",
          DepartureDateTime: new Date().toISOString(),
          ArrivalDateTime: new Date(
            new Date().setHours(new Date().getHours() + 2)
          ).toISOString(),
          origin: "CGK - Jakarta",
          destination: "SUB - Surabaya"
        }),
        flightIndex: 1
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });
});
