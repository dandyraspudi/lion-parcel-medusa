import { CargoController } from "@/app/ui/controllers/CargoController";
import TabCargoSuccess from "@/app/ui/views/cargo/tab-booking-success.vue";
import { CargoEntities, DimensionData } from "@/domain/entities/Cargo";
import { Pagination } from "@/domain/entities/Pagination";
import { mount, VueWrapper } from "@vue/test-utils";
import {
  getDetailCargo,
  getDownloadData
} from "../../../mocks/controllers/cargo-controller";


describe("Test Cargo List Index", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(TabCargoSuccess);
    CargoController.cargoData = new CargoEntities(new Pagination(1, 10), [
      {
        id: 0,
        cargoNumber: "mock",
        cargoType: "plane",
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
        partnerName: "",
        partnerType: "",
        cargoCommodity: "",
        cargoCommodityCode: "",
        cargoProduct: "",
        cargoProductCode: "",
        estimationDepartureData: "",
        departureDate: "",
        arrivalDate: "2023-01-23T16:33:02+07:00",
        createdAt: "2023-01-23T16:33:02+07:00",
        createdBy: "2023-01-23T16:33:02+07:00",
        updatedAt: "2023-01-23T16:33:02+07:00",
        updatedBy: "2023-01-23T16:33:02+07:00",
        detailStt: [],
        totalPiecesBagStt: 0,
        actualDimension: new DimensionData(),
        estDimension: new DimensionData(),
        nog: "",
        partnerId: 0,
        cargoStatus: "",
        nGenCreatedAt: "",
        flightNumbers: []
      }
    ]);
  });
  afterEach(() => {
    wrapper.unmount();
  });
  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.columns).toBeDefined();
    expect(wrapper.vm.pagination).toBeDefined();
    expect(wrapper.vm.cargoList).toBeDefined();
    expect(wrapper.vm.cargoListAvailable).toBeDefined();
  });
  test("on wording airport destination code", () => {
    wrapper.vm.airportDestinationCode({ cargoType: "train" });
    expect(wrapper.vm.airportDestinationCode({ cargoType: "train" })).toEqual(
      "-"
    );
  });
  test("on print manifest", async () => {
    await wrapper.vm.printManifest(1);
    expect(getDetailCargo).toBeCalled();
  });
  test("on download EPL", async () => {
    await wrapper.vm.onPrintLabel(1);
    expect(getDetailCargo).toBeCalled();
  });
  test("on download manifest", async () => {
    await wrapper.vm.downloadManifest(1);
    expect(getDownloadData).toBeCalled();
  });
  test("on download EPL", async () => {
    await wrapper.vm.downloadEPL(1);
    expect(getDownloadData).toBeCalled();
  });
  test("action group items if origin city code BTH and plane", () => {
    wrapper.vm.actionGroupOptions({
      cargoType: "plane",
      originCityCode: "BTH"
    });
    expect(
      wrapper.vm.actionGroupOptions({
        cargoType: "plane",
        originCityCode: "BTH"
      }).length
    ).toBeGreaterThan(1);
  });
  test("action group items if destination city code BTH and plane", () => {
    wrapper.vm.actionGroupOptions({
      cargoType: "plane",
      destinationCityCode: "BTH"
    });
    expect(
      wrapper.vm.actionGroupOptions({
        cargoType: "plane",
        destinationCityCode: "BTH"
      }).length
    ).toBeGreaterThan(1);
  });
  test("action group items if destination city code BTH", () => {
    wrapper.vm.actionGroupOptions({
      cargoType: "plane"
    });
    expect(
      wrapper.vm.actionGroupOptions({
        cargoType: "plane"
      }).length
    ).toBeGreaterThan(1);
  });
  test("action group items cargo type is not plane", () => {
    wrapper.vm.actionGroupOptions({
      cargoType: "train"
    });
    expect(
      wrapper.vm.actionGroupOptions({
        cargoType: "train"
      }).length
    ).toBeGreaterThan(1);
  });
  test("on formatValueNumber", () => {
    expect(wrapper.vm.formatValueNumber(22.3)).toBe("22,30");
    expect(wrapper.vm.formatValueNumber(44.00)).toBe("44");
    expect(wrapper.vm.formatValueNumber(12.456)).toBe("12,46");
  });
});
