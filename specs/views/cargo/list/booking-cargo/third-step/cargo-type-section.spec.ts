import { formatTimeNumber } from "@/app/infrastructures/misc/Utils";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import CargoTypeSection from "@/app/ui/views/cargo/booking-cargo/third-step/cargo-type-section.vue";
import { mount, VueWrapper } from "@vue/test-utils";

describe("Test cargo type section", () => {
  let wrapper: VueWrapper<any>;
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
    wrapper = mount(CargoTypeSection);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render cargo type section", () => {
    expect(wrapper).toBeTruthy();
  });
  
  it("should emit changeCargo", () => {
    wrapper.vm.changeCargo()
    expect(wrapper.emitted().changeCargo).toBeTruthy();
  });
  
  it("should format time number", () => {
    expect(wrapper.vm.formatTimeNumber("2023-03-13T15:22:14.633Z")).toBe(formatTimeNumber("2023-03-13T15:22:14.633Z").substring(0, 5));
  });
  
  it("should return diff hours and minute", () => {
    expect(wrapper.vm.dateDiffHoursMinute("2023-03-13T15:22:14.633Z", "2023-03-13T16:22:14.633Z")).toBe("1 Jam 0 Menit");
    expect(wrapper.vm.flowBooking).toBeDefined();
    expect(wrapper.vm.cargoInputForm.isFromRebookingRTC).toBeDefined();
  });
  
  it("should toggle flights detail", () => {
    wrapper.vm.onToggleFlightsDetail()
    expect(wrapper.vm.toggleFlightsDetail).toBeTruthy();
    wrapper.vm.onToggleFlightsDetail()
    expect(wrapper.vm.toggleFlightsDetail).toBeFalsy();
  });
})
