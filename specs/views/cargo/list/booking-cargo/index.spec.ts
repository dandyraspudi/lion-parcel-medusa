import { mount, VueWrapper } from "@vue/test-utils";
import BookingCargo from "@/app/ui/views/cargo/booking-cargo/index.vue";
import {
  resetTotalActualGrossWeight,
  setAirportsPopupModel,
  setBagResult,
  setFillForm,
  setNotificationWeight,
  setPlaneAutoFlow,
  setProgressValue,
  setResetDestinationCity,
  setShowPlaneSchedule,
  setSourceFromLocalStorage,
  setSTTResultFinal
} from "../../../../mocks/controllers/cargo-controller";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import { CargoDetailStt } from "@/domain/entities/Cargo";
import { FlightDetail } from "@/domain/entities/NGen";
import { onLoginNgen } from "../../../../mocks/controllers/ngen-controller";
import { getCityList } from "../../../../mocks/controllers/location-controller";

jest.mock("@/app/ui/views/cargo/booking-cargo/first-step/index.vue", () =>
  jest.fn()
);
jest.mock("@/app/ui/views/cargo/booking-cargo/second-step/index.vue", () =>
  jest.fn()
);
jest.mock("@/app/ui/views/cargo/booking-cargo/third-step/index.vue", () =>
  jest.fn()
);
jest.mock(
  "@/app/ui/views/cargo/booking-cargo/third-step/cargo-process-cargo.vue",
  () => jest.fn()
);
describe("Unit test booking cargo", () => {
  ReadyToCargoController.flowBooking = "";
  let wrapper: VueWrapper<any>;
  const mockRouter = {
    push: jest.fn((route: string) => route)
  };
  beforeEach(() => {
    wrapper = mount(BookingCargo, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
    CargoController.formDetailPieces = {
      totalPieces: 0, dimensionPieces: [
        {
          pieces: 0,
          length: 30,
          width: 20,
          height: 10,
          grossWeight: 1,
        }
      ]
    }
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render booking cargo", () => {
    CargoController.progressValue = 0;
    expect(wrapper).toBeTruthy();
  });

  it("should go back", () => {
    CargoController.progressValue = -1;
    CargoController.sourceSttFromLocalStorage = [new CargoDetailStt()];
    wrapper.vm.goBack();
    expect(wrapper.vm.flowBooking).toStrictEqual("");
  });

  it("should get list when change pagination", () => {
    wrapper.vm.onChangePagination(2)
    expect(wrapper.vm.readyToCargoList.pagination.page).toBe(2);
  });

  it("should fetch destination city", async () => {
    await wrapper.vm.fetchDestinationCity()
    expect(getCityList).toHaveBeenCalled();
  });

  it("should handle function go to booking manual", () => {
    CargoController.progressValue = -1;
    wrapper.vm.goToManualBooking();
    expect(setProgressValue).toHaveBeenCalledWith(0);
  });

  it("should reset form on leave page", () => {
    wrapper.vm.onLeavePage("/cargo");
    expect(mockRouter.push).toHaveBeenCalledWith("/cargo");
    expect(setSTTResultFinal).toHaveBeenCalled();
    expect(setBagResult).toHaveBeenCalled();
    expect(setSourceFromLocalStorage).toHaveBeenCalled();
    expect(setNotificationWeight).toHaveBeenCalled();
    expect(setResetDestinationCity).toHaveBeenCalled();
    expect(resetTotalActualGrossWeight).toHaveBeenCalled();
  });

  it("should disable find cargo", () => {
    expect(wrapper.vm.isDisableFindCargo).toBeTruthy();
  });

  it("Should test before route leave", () => {
    ReadyToCargoController.flowBooking = "rtc-process";
    const to = { name: "login" };
    const from = jest.fn();
    const next = jest.fn();
    const beforeRouteLeave: any = wrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    to.name = "";
    wrapper.vm.answer = true;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    wrapper.vm.answerLeavingPage = true;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
  });

  it("should go to manual booking", () => {
    ReadyToCargoController.flowBooking = "rtc-edit";
    wrapper.vm.goToThirdStep();
    CargoController.isEditReadyToCargo = true;
  });

  it("should go third step", () => {
    CargoController.isEditReadyToCargo = false;
    ReadyToCargoController.flowBooking = "";
    CargoController.form.flightsData = [
      {
        ArrivalDateTime: "2023-06-13",
        DailyFlightSNo: 0,
        DepartureDateTime: "2023-06-13 ",
        FlightNo: "JT-1101",
        Route: "",
        airportCodeDestination: "",
        airportCodeOrigin: "",
        arrivalHour: "",
        departureHour: "",
        destination: "",
        flightDate: "2023-06-13",
        flightDayTransit: 0,
        origin: "CGK - Jakarta",
        transitsData: [] as FlightDetail[]
      }
    ];
    wrapper.vm.initPlaneAuto();
    wrapper.vm.fetchAirportOrigin();
    wrapper.vm.fetchAirportDestination();
    wrapper.vm.goToThirdStep();
    expect(setProgressValue).toHaveBeenCalled();
  });

  it("should stay on third step when page reload", () => {
    ReadyToCargoController.flowBooking = "rtc-edit";
    CargoController.progressValue = 2;
    expect(setProgressValue).toHaveBeenCalled();
  });

  it("should go to rebooking", () => {
    ReadyToCargoController.flowBooking = "rebooking";
    expect(setProgressValue).toHaveBeenCalled();
  });
});

describe("Unit test booking cargo on go back", () => {
  let wrapper: VueWrapper<any>;
  const mockRouter = {
    push: jest.fn((route: string) => route)
  };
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
    wrapper = mount(BookingCargo, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: {query: {rcId: 1}},
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });
  it("handle back booking cargo if progress is 0 or 2", () => {
    wrapper.vm.handleBackBookingCargo(2, true, false, false, true, "");
    expect(setPlaneAutoFlow).toBeCalled();
    expect(setShowPlaneSchedule).toBeCalled();
  });

  it("handle back booking cargo if progress is 0 or 2 and cargo plane auto/manual and rtc-process", () => {
    wrapper.vm.handleBackBookingCargo(2, true, true, true, false, "rtc-process");
    expect(setPlaneAutoFlow).toBeCalled();
    expect(setFillForm).toBeCalled();
  });

  it("handle back booking cargo if progress is 0 or 2 and cargo plane auto/manual and rtc-edit", () => {
    wrapper.vm.handleBackBookingCargo(2, true, true, true, false, "rtc-edit");
    expect(setPlaneAutoFlow).toBeCalled();
    expect(setProgressValue).toBeCalled();
    expect(setFillForm).toBeCalled();
  });
  it("handle back booking cargo if progress is 0 or 2 and cargo plane auto/manual and manual", () => {
    wrapper.vm.handleBackBookingCargo(2, true, true, true, false, "manual");
    expect(setPlaneAutoFlow).toBeCalled();
    expect(setProgressValue).toBeCalled();
    expect(setFillForm).toBeCalled();
  });
  it("handle back booking cargo if flowBooking is rtc-edit", () => {
    wrapper.vm.handleBackBookingCargo(0, true, true, true, false, "rtc-edit");
    expect(setProgressValue).toBeCalled();
    expect(setFillForm).toBeCalled();
  });
  it("should call fetchReadyToCargoList", async ()=> {
    wrapper.vm.readyToCargoList.data = [];
    await wrapper.vm.fetchReadyToCargoList();
    expect(mockRouter.push).toBeCalled();
  })

  it("checkFlowBooking if manual and stt empty", async () => {
    CargoController.setSourceFromLocalStorage([]);
    CargoController.sourceSttFromLocalStorage.length = 0;
    ReadyToCargoController.flowBooking = "manual";
    wrapper.vm.readyToCargoList.data = [{
      id: 0,
      noReadyToCargo: "MOCK",
      totalBagging: 0,
      totalWeight: 0,
      totalPieces: 0,
      cargoType: "MOCK",
      minimumWeight: 0,
      maximumWeight: 0,
      originCode: "MOCK",
      originName: "MOCK",
      destinationCode: "MOCK",
      destinationName: "MOCK",
      status: "MOCK",
      partnerId: 0,
      partnerType: "MOCK",
      partnerCode: "MOCK",
      createdAt: "MOCK",
      createdName: "MOCK",
      updatedAt: "MOCK",
      updateName: "MOCK",
      hubName: "MOCK",
      detail: [],
      flightsData: [] as FlightDetail[],
      commodityCode: "MOCK",
      commodityName: "MOCK",
      productType: "MOCK",
      haveConfigCargoFlight: false,
      thresholdTime: 0,
      cutOffTime: "MOCK",
    }];
    await wrapper.vm.checkFlowBooking();
    expect(setProgressValue).toBeCalled();
  })
  it("should return query rcId if flow rebooking", () => {
    ReadyToCargoController.flowBooking = "rebooking";
    expect(wrapper.vm.$route.query.rcId).toBe(1);
    expect(wrapper.vm.dataDetailRetryCargo.isFromRtc).toBeTruthy();
  });
  it("should be called onLoginNgen if no token on show modal plane auto", async () => {
    ReadyToCargoController.flowBooking = "rebooking";
    await wrapper.vm.showModalPlaneAuto(false);
    expect(onLoginNgen).toBeCalled();
    expect(wrapper.vm.tokenNgen).toBeDefined();
    expect(setAirportsPopupModel).toBeCalled();
  });
  it("should be called onLoginNgen if any token on show modal plane auto", async () => {
    ReadyToCargoController.flowBooking = "rebooking";
    await wrapper.vm.showModalPlaneAuto(true);
    expect(setAirportsPopupModel).toBeCalled();
  });
});