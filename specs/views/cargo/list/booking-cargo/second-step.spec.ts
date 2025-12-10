/* eslint-disable @typescript-eslint/camelcase */
import { mount } from "@vue/test-utils";
import SecondStep from "@/app/ui/views/cargo/booking-cargo/second-step/index.vue";
import CargoTypeList from "@/app/ui/views/cargo/booking-cargo/second-step/list-cargo-type.vue";

import { CargoController } from "@/app/ui/controllers/CargoController";
import {
  showLoading,
  showMessageModal
} from "../../../../mocks/controllers/main-app-controller";
import {
  getAirportListDestination,
  getAirportListOrigin,
  getCargoOptions,
  setAirportsPopupModel,
  setProgressValue,
  setShowBookingForm,
  setShowPlaneSchedule,
  setShowSelectAirport
} from "../../../../mocks/controllers/cargo-controller";
import { getListCargoRecomendation } from "../../../../mocks/controllers/cargo-configuration-controller";
import { CargoDetailStt, SearchCargoOption } from "@/domain/entities/Cargo";
import {
  CargoConfiguration,
  CargoListRecomendations,
  SchedulePlane,
  SchedulePlaneCargo
} from "@/domain/entities/CargoConfiguration";
import { OptionsClass } from "@/domain/entities/MainApp";
import { FlightDetail } from "@/domain/entities/NGen";
import Cookies from "js-cookie";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { DistrictData } from "@/domain/entities/Location";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";

Cookies.get = jest.fn().mockImplementation(() => "prod_access_token_ngen");

jest.mock("@/app/infrastructures/misc/common-library/CheckRolePermission", () =>
  jest.fn().mockResolvedValue(true)
);
jest.useFakeTimers();

LocationController.districtDetail = new DistrictData({
  id: 1,
  code: "MOCK",
  name: "MOCK",
  type: "MOCK",
  cityCode: "AAA",
  cityId: 0,
  cityName: "MOCK",
  ursaCode: "MOCK",
  originZipCode: "MOCK",
  destinationZipCode: "MOCK",
  vendorCode: "MOCK",
  status: "MOCK",
  isCod: "MOCK",
  isPtPos: "MOCK",
  createdBy: "MOCK",
  updatedBy: "MOCK",
  createdAt: "MOCK",
  updateAt: "MOCK",
  isFtz: "MOCK"
});

const cargoConfiguration = new CargoConfiguration({
  id: 1,
  originCity: "MOCK",
  destinationCity: "MOCK",
  transportationType: new OptionsClass({
    value: "plane"
  }),
  vendor: "MOCK",
  schedulePlane: [new SchedulePlaneCargo()],
  schedulePlaneForm: [
    new SchedulePlane({
      idParent: 1,
      endTime: new Date(new Date().getHours() + 1).toUTCString(),
      flightDay: new OptionsClass({}),
      flightNo: "MOCK-123",
      departureDate: new Date().toUTCString(),
      departureTime: new Date().toUTCString(),
      arrivalDate: new Date().toUTCString(),
      arrivalTime: new Date().toUTCString(),
      isTransit: false,
      orderTransit: 1,
      transit: [
        new SchedulePlane({
          idParent: 1,
          endTime: new Date(new Date().getHours() + 1).toUTCString(),
          flightDay: new OptionsClass({}),
          flightNo: "MOCK-123",
          departureDate: new Date().toUTCString(),
          departureTime: new Date().toUTCString(),
          arrivalDate: new Date().toUTCString(),
          arrivalTime: new Date().toUTCString(),
          isTransit: false,
          orderTransit: 1,
          transit: []
        })
      ]
    })
  ]
});

const detailStt = new CargoDetailStt({
  baggingNumber: "MOCK",
  baggingVendorNumber: "MOCK",
  baggingVendorNo: "MOCK",
  sttNumber: "MOCK",
  totalPieces: 16,
  grossWeigth: 1,
  volumeWeight: 1,
  productType: "MOCK",
  commodity: "MOCK",
  action: "MOCK",
  origin: "MOCK",
  destination: "MOCK",
  destinationCityCode: "MOCK",
  destinationCityName: "MOCK",
  regionId: "MOCK",
  regionName: "MOCK",
  commodityGroupCode: "MOCK",
  commodityGroupName: "MOCK",
  commodityGroup: "MOCK",
  sttElexysNumber: "MOCK"
});

describe("Test Second step booking cargo", () => {
  CargoController.destinationCity = "";
  CargoController.sttResultFinal = [];
  ReadyToCargoController.flowBooking = "";
  let wrapper = mount(SecondStep);

  it("should render second step booking cargo", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should be render on mounted ", () => {
    expect(wrapper.vm.isLoading).toBeFalsy();
    expect(showLoading).toHaveBeenCalled();
    expect(getListCargoRecomendation).toHaveBeenCalled();
  });

  it("should be get total stt", () => {
    CargoController.sttResultFinal = [detailStt];
    wrapper = mount(SecondStep);
    expect(wrapper.vm.totalStt).toEqual(1);
  });

  it("should be change tab history", () => {
    expect(wrapper.vm.tabs.length).toEqual(2);
    wrapper.vm.onChangeHistoryTabs("type");
    expect(wrapper.vm.activeMenu).toEqual("type");
    expect(getCargoOptions).toHaveBeenCalled();
  });

  it("should be have data cargo configuration", () => {
    wrapper.vm.onHaveData([cargoConfiguration]);

    cargoConfiguration.transportationType = new OptionsClass({
      value: "train"
    });
    wrapper.vm.onHaveData([cargoConfiguration]);
  });

  it("should be valid data", () => {
    wrapper.vm.onValidDate(
      [cargoConfiguration],
      cargoConfiguration.schedulePlaneForm[0],
      0
    );
    cargoConfiguration.schedulePlaneForm[0].transit = [];
    wrapper.vm.onValidDate(
      [cargoConfiguration],
      cargoConfiguration.schedulePlaneForm[0],
      0
    );
  });

  it("should be convert cargo type", () => {
    expect(wrapper.vm.cargoType("plane")).toMatchObject({
      label: "Pesawat",
      icon: "cargo-plane"
    });
  });

  it("should be search cargo", () => {
    CargoController.cargoOptions.data = [
      new SearchCargoOption("Pesawat", "plane")
    ];
    wrapper = mount(SecondStep);
    wrapper.vm.searchCargo();
    expect(wrapper.vm.cargoOptions.length).toEqual(1);
  });

  it("should be show popup max koli", () => {
    expect(wrapper.vm.totalSttPieces).toEqual(16);
    cargoConfiguration.transportationType = new OptionsClass({
      value: "plane"
    });
    wrapper.vm.showPopupMaxKoliPlane(cargoConfiguration);
    expect(showMessageModal).toHaveBeenCalled();

    detailStt.totalPieces = 10;
    CargoController.sttResultFinal = [detailStt];
    wrapper = mount(SecondStep);
    wrapper.vm.showPopupMaxKoliPlane(cargoConfiguration);
  });

  it("should be show popup max koli", () => {
    wrapper.vm.onSelectCargoRecomendation(
      new CargoListRecomendations({
        transportationType: new OptionsClass({
          value: "plane"
        }),
        flightData: new FlightDetail({
          DailyFlightSNo: 1,
          FlightNo: "MOCK",
          DepartureDateTime: "MOCK",
          ArrivalDateTime: "MOCK",
          Route: "MOCK",
          origin: "MOCK",
          destination: "MOCK",
          transitsData: [
            new FlightDetail({
              DailyFlightSNo: 1,
              FlightNo: "MOCK",
              DepartureDateTime: "MOCK",
              ArrivalDateTime: "MOCK",
              Route: "MOCK",
              origin: "MOCK",
              destination: "MOCK",
              transitsData: []
            })
          ]
        })
      })
    );

    wrapper.vm.onSelectCargoRecomendation(
      new CargoListRecomendations({
        transportationType: new OptionsClass({
          value: "train"
        }),
        flightData: new FlightDetail({
          DailyFlightSNo: 1,
          FlightNo: "MOCK",
          DepartureDateTime: "MOCK",
          ArrivalDateTime: "MOCK",
          Route: "MOCK",
          origin: "MOCK",
          destination: "MOCK",
          transitsData: [
            new FlightDetail({
              DailyFlightSNo: 1,
              FlightNo: "MOCK",
              DepartureDateTime: "MOCK",
              ArrivalDateTime: "MOCK",
              Route: "MOCK",
              origin: "MOCK",
              destination: "MOCK",
              transitsData: []
            })
          ]
        })
      })
    );
    expect(setProgressValue).toHaveBeenCalled();
  });

  it("should be origin and destination have data", () => {
    CargoController.form.cargoType = "plane";
    CargoController.destinationCity = new OptionsClass({
      name: "AAA - Mock",
      code: "AAA",
      key: ""
    });
    wrapper = mount(SecondStep);
    expect(wrapper.vm.originCity).toMatchObject({
      name: "AAA - Mock",
      code: "AAA"
    });
    expect(wrapper.vm.destinationCity).toMatchObject({
      name: "AAA - Mock",
      code: "AAA"
    });
  });

  it("should be set plane schedule", () => {
    expect(wrapper.vm.showPlaneSchedule).toBeFalsy();
    wrapper.vm.showPlaneSchedule = true;
    expect(setShowPlaneSchedule).toHaveBeenCalled();
  });

  it("should be set plane auto", () => {
    expect(wrapper.vm.isNGenValid).toBeTruthy();
    wrapper.vm.setDefaultDataToAirportPopup();
    expect(setAirportsPopupModel).toHaveBeenCalled();

    expect(wrapper.vm.showSelectAirport).toBeTruthy();
    wrapper.vm.showSelectAirport = false;
    expect(setShowSelectAirport).toHaveBeenCalled();

    wrapper.vm.cancelPopupAirport();
    wrapper.vm.showSelectAirport = false;
    wrapper.vm.onResetPopup();
    wrapper.vm.onResetChangeTransitAirport();
    wrapper.vm.onShowBookingForm(true);
    expect(setShowBookingForm).toHaveBeenCalled();
    wrapper.vm.onBookingCargo("plane", "auto");
    wrapper.vm.onBookingCargo("plane", "manual");
    wrapper.vm.onBookingCargo("ship", "manual");
    wrapper.vm.onBookingCargo("truck", "manual");
    expect(setProgressValue).toHaveBeenCalled();

    detailStt.totalPieces = 20;
    wrapper.vm.showPopupMaxKoliPlaneAuto("plane", "auto");
    detailStt.totalPieces = 10;
    wrapper.vm.showPopupMaxKoliPlaneAuto("plane", "auto");
  });
});

describe("Test List Cargo Type", () => {
  CargoController.destinationCity = "";
  CargoController.sttResultFinal = [];
  const wrapper = mount(CargoTypeList);

  it("should render list cargo type", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should be set plane auto", () => {
    expect(wrapper.vm.isNGenValid).toBeTruthy();
    wrapper.vm.setDefaultDataToAirportPopup();

    wrapper.vm.cancelPopupAirport();
    wrapper.vm.showSelectAirport = false;
    wrapper.vm.onResetPopup();

    expect(wrapper.vm.showSelectAirport).toBeTruthy();
    wrapper.vm.showSelectAirport = false;
    expect(setShowSelectAirport).toHaveBeenCalled();

    wrapper.vm.onShowBookingForm(true);

    expect(wrapper.vm.totalSttPieces).toEqual(16);

    detailStt.totalPieces = 20;
    wrapper.vm.showPopupMaxKoliPlane("plane", "auto");
    detailStt.totalPieces = 10;
    wrapper.vm.showPopupMaxKoliPlane("plane", "auto");

    wrapper.vm.onBookingCargo("plane", "auto");
    wrapper.vm.onBookingCargo("plane", "manual");
    wrapper.vm.onBookingCargo("ship", "manual");
    wrapper.vm.onBookingCargo("truck", "manual");
    expect(setProgressValue).toHaveBeenCalled();
  });
});
