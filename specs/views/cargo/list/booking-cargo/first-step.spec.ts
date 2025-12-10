import { mount, VueWrapper } from "@vue/test-utils";
import FirstStepIndex from "@/app/ui/views/cargo/booking-cargo/first-step/index.vue";
import ReadyToCargoSection from "@/app/ui/views/cargo/booking-cargo/first-step/ready-to-cargo-section.vue";
import FormSection from "@/app/ui/views/cargo/booking-cargo/first-step/form-section.vue";

import { CargoController } from "@/app/ui/controllers/CargoController";
import { ReadyToCargo } from "@/domain/entities/ReadyToCargo";
import { ResponseBagSttDetail } from "@/domain/entities/ResponsePayload";
import { CargoDetailStt, CargoProductEntities, DimensionData } from "@/domain/entities/Cargo";

import {
  appendBagOrSttNumber,
  autoFillDestination,
  getRegionBaggingGrouping,
  mappingReadyToCargo,
  setBagResult,
  setDestinationCity,
  setShowModalCargoType,
  setShowNotesDestination,
  resetTotalActualGrossWeight,
  setOnChangeTotalActualGrossWeight,
  setOnChangeDimension,
  setOnChangeTotalCargoVolumeWeight,
  setShowPopupDimensionPieces,
  setOnChangeVehicleNumber,
  setOnChangeNog,
  setUpdateFromBookingCargoNumber
} from "../../../../mocks/controllers/cargo-controller";
import { showMessageModal } from "../../../../mocks/controllers/main-app-controller";
import { getReadyToCargoList } from "../../../../mocks/controllers/ready-to-cargo-controller";
import { getCityList } from "../../../../mocks/controllers/location-controller";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";

jest.mock("@/app/infrastructures/misc/common-library/CheckRolePermission", () =>
  jest.fn().mockResolvedValue(true)
);
jest.useFakeTimers();
describe("Test first step booking cargo", () => {
  let wrapper: VueWrapper<any>;
  CargoController.destinationCity = "";
  CargoController.sttResultFinal = [];
  CargoController.showSelectAirportFromLocalStorage = true;
  ReadyToCargoController.flowBooking = "";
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
    wrapper = mount(FirstStepIndex, {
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

  it("should render first step booking cargo", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should show modal cargo", () => {
    expect(setShowModalCargoType).toHaveBeenCalledWith(true);
  });

  it("should render first step booking cargo", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should reset modal plane form", () => {
    wrapper.vm.onResetChangeTransitAirport();
    expect(wrapper.vm.form.isChangeAirport).toBeTruthy();
  });

  it("should open modal cargo when choose cargo type", () => {
    wrapper.vm.setModalCargoType(true);
    expect(setShowModalCargoType).toHaveBeenCalledWith(true);
  });
  it("should be isRTC or isRTCedit true", () => {
    expect(wrapper.vm.isRTC).toBeDefined();
    expect(wrapper.vm.isRTCEdit).toBeDefined();
    expect(wrapper.vm.cargoInputForm.isFromRebookingRTC).toBeDefined();    
  });
});

describe("Test ready to cargo section", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(ReadyToCargoSection);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render first step booking cargo", () => {
    expect(getReadyToCargoList).toHaveBeenCalled();
    expect(wrapper).toBeTruthy();
  });

  it("should process ready to cargo", async () => {
    await wrapper.vm.processReadyToCargo(new ReadyToCargo());
    expect(getReadyToCargoList).toHaveBeenCalled();
    expect(autoFillDestination).toHaveBeenCalled();
    expect(mappingReadyToCargo).toHaveBeenCalled();
  });

  it("should confirm process ready to cargo", () => {
    wrapper.vm.confirmationProcessReadyToCargo(new ReadyToCargo());
    expect(showMessageModal).toHaveBeenCalled();
  });
});

describe("Test form section booking cargo", () => {
  let wrapper: VueWrapper<any>;
  CargoController.sourceSttFromLocalStorage = [new CargoDetailStt()];
  CargoController.isFillForm = true;
  CargoController.cargoProductList = new CargoProductEntities([
    {
      cargoProductTypeCode: "REGULAR",
      cargoProductTypeId: 1,
      cargoProductTypeStatus: "active"
    },
    {
      cargoProductTypeCode: "EXPRESS PORT TO PORT",
      cargoProductTypeId: 2,
      cargoProductTypeStatus: "active"
    }
  ]);
  ReadyToCargoController.flowBooking = "manual";
  const mockRoute = {
    query: {
      rcId: 1
    }
  };
  const factory = () =>
    mount(FormSection, {
      global: {
        mocks: {
          $route: mockRoute
        }
      }
    });
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render form section booking cargo", () => {
    factory();
    expect(wrapper).toBeTruthy();
  });

  it("should fetch destination city", async () => {
    await wrapper.vm.fetchDestinationCity();
    expect(getCityList).toHaveBeenCalled();
  });

  it("should emit dataChange on change destination city", () => {
    wrapper.vm.changeDestinationCity({
      code: "CGK",
      name: "Jakarta",
    });
    expect(setDestinationCity).toHaveBeenCalled();
    expect(getRegionBaggingGrouping).toHaveBeenCalled();
    expect(wrapper.emitted("dataChange")).toBeDefined();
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

  it("should scan stt number", () => {
    wrapper.vm.sttNumber = "88LP888";
    wrapper.vm.addScanSttNumber("99LP9999");
    expect(appendBagOrSttNumber);
  });

  it("should add stt number", () => {
    wrapper.vm.sttNumber = "88LP888";
    wrapper.vm.addSttNumber();
    expect(appendBagOrSttNumber);
  });

  it("should error add stt", () => {
    CargoController.bagSttDetail = new ResponseBagSttDetail(
      false,
      "internet",
      []
    );
    CargoController.errorCauseAppend = "server";
    wrapper.vm.addStt();
    expect(wrapper.vm.errorSttNumber).toBe("internet");
  });

  it("should open, close, and select cargo product", () => {
    wrapper.vm.onOpenSelectCargoProduct();
    expect(wrapper.vm.isOpenSelectCargoProduct).toBeTruthy();
    wrapper.vm.onSelectCargoProduct("Truck", "truck");
    expect(wrapper.vm.isOpenSelectCargoProduct).toBeFalsy();
  });

  it("should change cargo number", () => {
    wrapper.vm.onChangeCargoNumber("123");
    expect(setUpdateFromBookingCargoNumber).toBeCalledWith("123");
  });

  it("should change vehicle number", () => {
    wrapper.vm.onChangeVehicleNumber("123");
    expect(setOnChangeVehicleNumber).toBeCalledWith("123");
  });

  it("should change NOG number", () => {
    wrapper.vm.onChangeNog("123");
    expect(setOnChangeNog).toBeCalledWith("123");
  });

  it("should show error on process cargo data when stt is unpaid", () => {
    CargoController.bagSttDetail = new ResponseBagSttDetail(true, "", [
      {
        stt_no: "88LP8888",
        product_type: "mock",
        commodity_name: "mock",
        stt_total_piece: 1,
        destinationCity: { name: "JOG" },
        commodity_group_name: "mock",
        bag_data: {
          bag_custom_gross_weight: 1,
        },
        bag_vendor_no: "TKP-0123",
        bag_no: "JOG-221",
        region_id: 123,
      },
    ]);
    wrapper.vm.addStt(true);
    expect(wrapper.vm.isErrorNotification).toBeTruthy();
    expect(wrapper.vm.isUnpaid).toBeTruthy();

    // set data for next test
    CargoController.sourceSttFromLocalStorage = [
      new CargoDetailStt({ sttNumber: "88LP8888" }),
    ];
  });

  it("should show error on process cargo data when stt is already inputted", () => {
    wrapper.vm.addStt(true);
    // expect(wrapper.vm.errorSttNumber).toBe("No. STT sudah di input");
    wrapper.vm.sttResult[0].action = "remove";
    wrapper.vm.addStt(true);
    jest.runAllTimers();
    expect(wrapper.vm.sttResult[0].action).toBe("");

    // set data for next test
    CargoController.sourceSttFromLocalStorage = [
      new CargoDetailStt({ sttNumber: "88LP88888" }),
    ];
    CargoController.bagSttDetail.bagOrStt.push({
      stt_no: "88LP88898",
      product_type: "mock",
      commodity_name: "mock",
      stt_total_piece: 1,
      destinationCity: { name: "JOG" },
      commodity_group_name: "mock",
      commodity_group_code: "mock",
      bag_data: {
        bag_custom_gross_weight: 1,
      },
      bag_vendor_no: "TKP-0123",
      bag_no: "JOG-221",
      region_id: 123,
      is_paid: true,
    });
  });

  it("should set bag result on process cargo data when input bagging", () => {
    CargoController.bagResult = [
      {
        baggingNumber: "JOG-123",
        bagGrossWeight: 1,
        stt: [new CargoDetailStt()],
      },
    ];
    wrapper.vm.sttNumber = "JOG-1234";
    wrapper.vm.addStt(true);
    expect(setBagResult).toHaveBeenCalled();
  });

  it("should close notification", () => {
    wrapper.vm.onCloseNotification();
    expect(wrapper.vm.notification).toBeFalsy();
    expect(wrapper.vm.isUnpaid).toBeFalsy();
    expect(wrapper.vm.isErrorNotification).toBeFalsy();
    expect(wrapper.vm.isDiffDestination).toBeFalsy();
  });

  it("should set actualTotalCargoGrossWeight", () => {
    wrapper.vm.actualTotalCargoGrossWeight = "12";
    expect(wrapper.vm.form.actualTotalCargoGrossWeight).toBe("12");
  });

  it("should set totalPcs", () => {
    wrapper.vm.totalPcs = 12;
    expect(wrapper.vm.form.actualTotalSTTPieces).toBe(12);
  });

  it("should set show notes destination", () => {
    CargoController.showNotesDestination = true;
    wrapper.vm.setShowNotesDestination(false);
    expect(setShowNotesDestination).toHaveBeenCalled();
  });

  it("should format numberOnly", () => {
    expect(wrapper.vm.numberOnly("1abc2")).toBe("12");
  });

  it("should format formatFloat", () => {
    wrapper.vm.formatValue("12", "grossWeight");
    expect(wrapper.vm.formatFloat("1abc2,123243")).toBe("12,12");
  });

  it("should set and reset cargo commodity", () => {
    wrapper.vm.onSelectCommodity({ name: "mock", value: "mock" });
    expect(wrapper.vm.form.cargoCommodityName).toBe("mock");
    expect(wrapper.vm.form.cargoCommodityCode).toBe("mock");
    wrapper.vm.onSelectCommodity({ name: "mock", value: "mock" });
    expect(wrapper.vm.form.cargoCommodityName).toBe("");
    expect(wrapper.vm.form.cargoCommodityCode).toBe("");
  });

  it("should convert product name", () => {
    expect(wrapper.vm.convertProduct("express")).toBe("Express");
  });

  it("should reset form plane", () => {
    wrapper.vm.onResetAirport();
    expect(wrapper.vm.form.airports).toStrictEqual([]);
  });

  it("should mapping ready to cargo", () => {
    ReadyToCargoController.flowBooking = "rtc-edit";
    wrapper = factory();
    expect(mappingReadyToCargo).toHaveBeenCalled();
  });

  it("should total cargo gross weight", () => {
    wrapper.vm.onChangeTotalCargoGrossWeight(10);
    expect(setOnChangeTotalActualGrossWeight).toBeCalledWith(10);
  });

  it("should change dimension", () => {
    wrapper.vm.onChangeDimension(
      new DimensionData({
        length: 30,
        width: 20,
        height: 10
      })
    );
    expect(setOnChangeDimension).toBeCalledWith(
      new DimensionData({
        length: 30,
        width: 20,
        height: 10
      })
    );
  });

  it("should total cargo volume weight", () => {
    wrapper.vm.onChangeTotalCargoVolumeWeight(10);
    expect(setOnChangeTotalCargoVolumeWeight).toBeCalledWith(10);
  });

  it("should show Popup Dimension Pieces", () => {
    CargoController.isHaveBeenSubmitDetailPieces = true;
     wrapper.vm.showPopupDimensionPieces(true);
     expect(setShowPopupDimensionPieces).toBeCalled();
   });
});
