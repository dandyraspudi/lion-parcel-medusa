import { CargoController } from "@/app/ui/controllers/CargoController";
import TabCargoProgress from "@/app/ui/views/cargo/tab-booking-in-progress.vue";
import { CargoEntities, DimensionData } from "@/domain/entities/Cargo";
import { Pagination } from "@/domain/entities/Pagination";
import { mount, VueWrapper } from "@vue/test-utils";
import {
  cancelCargo,
  getDownloadData
} from "../../../mocks/controllers/cargo-controller";


describe("Test Cargo List Index", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(TabCargoProgress);
    CargoController.retryCargo = new CargoEntities(new Pagination(1, 10), [
      {
        id: 0,
        cargoNumber: "mock",
        cargoType: "plane",
        vehiclePoliceNumber: "mock",
        originCityCode: "",
        originCityName: "",
        destinationCityCode: "",
        destinationCityName: "",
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
        createdBy: "",
        updatedAt: "2023-01-23T16:33:02+07:00",
        updatedBy: "",
        detailStt: [],
        totalPiecesBagStt: 0,
        actualDimension: new DimensionData(),
        estDimension: new DimensionData(),
        nog: "",
        partnerId: 0,
        cargoStatus: "",
        nGenCreatedAt: "",
        flightNumbers: [],
        bookingRequestId: "990-1231321"
      },
      { "id": 374, "cargoNumber": "990-24911611", "cargoActualPiece": 0, "cargoType": "", "vehiclePoliceNumber": "", "originCityCode": "CGK", "originCityName": "JAKARTA", "destinationCityCode": "SUB", "destinationCityName": "SURABAYA", "airportOriginCityCode": "CGK", "airportOriginCityName": "Bandar Udara Internasional Soekarno–Hatta", "airportDestinationCityCode": "SUB", "airportDestinationCityName": "Bandar Udara Internasional Juanda", "originDistrictCode": "", "destinationDistrictCode": "", "totalStt": 1, "totalPieces": 1, "totalGrossWeight": 1, "totalVolumeWeight": 0.166667, "totalEstCargoGrossWeight": 0, "totalEstCargoVolumeWeight": 0, "partnerName": "", "partnerType": "", "cargoCommodity": "", "cargoCommodityCode": "", "cargoProduct": "", "cargoProductCode": "", "estimationDepartureData": "", "departureDate": "", "arrivalDate": "", "createdAt": "2023-03-17T15:27:32+07:00", "nGenCreatedAt": "", "createdBy": "conscgksu", "updatedAt": "2023-03-23T15:20:11+07:00", "updatedBy": "conscgksu", "detailStt": [], "totalPiecesBagStt": 0, "actualDimension": { "length": 0, "width": 0, "height": 0 }, "estDimension": { "length": 0, "width": 0, "height": 0 }, "nog": "", "partnerId": 0, "cargoStatus": "", "flightNumbers": [], "totalActualCargoGrossWeight": 1, "totalActualCargoVolumeWeight": 1 }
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
  test("on cancel cargo", () => {
    wrapper.vm.cancelCargo();
    expect(cancelCargo).toBeCalled();
    expect(wrapper.vm.showModalCancelBooking).toBeFalsy();
  });
  test("on handler modal cancel booking", () => {
    wrapper.vm.handlerModalCancelBooking(true);
    expect(wrapper.vm.showModalCancelBooking).toBeTruthy();
  });
  test("on wording airport destination code", () => {
    wrapper.vm.airportDestinationCode({ cargoType: "train" });
    expect(wrapper.vm.airportDestinationCode({ cargoType: "train" })).toEqual("-");
  });
  test("on download manifest", async () => {
    await wrapper.vm.downloadManifest(1);
    expect(getDownloadData).toBeCalled();
  });
  test("on download EPL", async () => {
    await wrapper.vm.downloadEPL(1);
    expect(getDownloadData).toBeCalled();
  });
  test("on action group options", async () => {
    await wrapper.vm.actionGroupOptions(
      { "id": 24048, "cargoNumber": "990-24911611", "cargoType": "plane", "vehiclePoliceNumber": "JT-5690", "originCityCode": "CGK", "originCityName": "JAKARTA", "destinationCityCode": "SUB", "destinationCityName": "SURABAYA", "airportOriginCityCode": "CGK", "airportOriginCityName": "Bandar Udara Internasional Soekarno–Hatta", "airportDestinationCityCode": "SUB", "airportDestinationCityName": "Bandar Udara Internasional Juanda", "totalStt": 1, "totalPieces": 1, "totalGrossWeight": 1, "totalVolumeWeight": 0.166667, "totalEstCargoGrossWeight": 0, "totalEstCargoVolumeWeight": 0, "cargoActualPiece": 1, "partnerName": "", "partnerType": "", "cargoCommodity": "", "cargoCommodityCode": "", "cargoProduct": "", "cargoProductCode": "", "estimationDepartureData": "", "departureDate": "", "arrivalDate": "", "createdAt": "2023-03-15T19:20:02+07:00", "nGenCreatedAt": "", "createdBy": "conscgksu", "updatedAt": "2023-03-15T19:30:01+07:00", "updatedBy": "", "detailStt": [], "totalPiecesBagStt": 0, "actualDimension": { "length": 0, "width": 0, "height": 0 }, "estDimension": { "length": 0, "width": 0, "height": 0 }, "nog": "", "partnerId": 0, "cargoStatus": "", "flightNumbers": [], "totalActualCargoGrossWeight": 1, "totalActualCargoVolumeWeight": 1 }
    );
    expect(wrapper.vm.actionGroupOptions(
      { "id": 24048, "cargoNumber": "990-24911611", "cargoType": "plane", "vehiclePoliceNumber": "JT-5690", "originCityCode": "CGK", "originCityName": "JAKARTA", "destinationCityCode": "SUB", "destinationCityName": "SURABAYA", "airportOriginCityCode": "CGK", "airportOriginCityName": "Bandar Udara Internasional Soekarno–Hatta", "airportDestinationCityCode": "SUB", "airportDestinationCityName": "Bandar Udara Internasional Juanda", "totalStt": 1, "totalPieces": 1, "totalGrossWeight": 1, "totalVolumeWeight": 0.166667, "totalEstCargoGrossWeight": 0, "totalEstCargoVolumeWeight": 0, "cargoActualPiece": 1, "partnerName": "", "partnerType": "", "cargoCommodity": "", "cargoCommodityCode": "", "cargoProduct": "", "cargoProductCode": "", "estimationDepartureData": "", "departureDate": "", "arrivalDate": "", "createdAt": "2023-03-15T19:20:02+07:00", "nGenCreatedAt": "", "createdBy": "conscgksu", "updatedAt": "2023-03-15T19:30:01+07:00", "updatedBy": "", "detailStt": [], "totalPiecesBagStt": 0, "actualDimension": { "length": 0, "width": 0, "height": 0 }, "estDimension": { "length": 0, "width": 0, "height": 0 }, "nog": "", "partnerId": 0, "cargoStatus": "", "flightNumbers": [], "totalActualCargoGrossWeight": 1, "totalActualCargoVolumeWeight": 1 }
    )?.length).toBe(1);
    wrapper.vm.actionGroupOptions(
      { "id": 24048, "cargoNumber": "TUC-123123213", "cargoType": "truck", "vehiclePoliceNumber": "JT-5690", "originCityCode": "CGK", "originCityName": "JAKARTA", "destinationCityCode": "SUB", "destinationCityName": "SURABAYA", "airportOriginCityCode": "CGK", "airportOriginCityName": "Bandar Udara Internasional Soekarno–Hatta", "airportDestinationCityCode": "SUB", "airportDestinationCityName": "Bandar Udara Internasional Juanda", "totalStt": 1, "totalPieces": 1, "totalGrossWeight": 1, "totalVolumeWeight": 0.166667, "totalEstCargoGrossWeight": 0, "totalEstCargoVolumeWeight": 0, "cargoActualPiece": 1, "partnerName": "", "partnerType": "", "cargoCommodity": "", "cargoCommodityCode": "", "cargoProduct": "", "cargoProductCode": "", "estimationDepartureData": "", "departureDate": "", "arrivalDate": "", "createdAt": "2023-03-15T19:20:02+07:00", "nGenCreatedAt": "", "createdBy": "conscgksu", "updatedAt": "2023-03-15T19:30:01+07:00", "updatedBy": "", "detailStt": [], "totalPiecesBagStt": 0, "actualDimension": { "length": 0, "width": 0, "height": 0 }, "estDimension": { "length": 0, "width": 0, "height": 0 }, "nog": "", "partnerId": 0, "cargoStatus": "", "flightNumbers": [], "totalActualCargoGrossWeight": 1, "totalActualCargoVolumeWeight": 1 }
    )[0]?.clickFunction();
    await wrapper.vm.actionGroupOptions(
      { "id": 24048, "cargoNumber": "TUC-123123213", "cargoType": "truck", "vehiclePoliceNumber": "JT-5690", "originCityCode": "CGK", "originCityName": "JAKARTA", "destinationCityCode": "SUB", "destinationCityName": "SURABAYA", "airportOriginCityCode": "CGK", "airportOriginCityName": "Bandar Udara Internasional Soekarno–Hatta", "airportDestinationCityCode": "SUB", "airportDestinationCityName": "Bandar Udara Internasional Juanda", "totalStt": 1, "totalPieces": 1, "totalGrossWeight": 1, "totalVolumeWeight": 0.166667, "totalEstCargoGrossWeight": 0, "totalEstCargoVolumeWeight": 0, "cargoActualPiece": 1, "partnerName": "", "partnerType": "", "cargoCommodity": "", "cargoCommodityCode": "", "cargoProduct": "", "cargoProductCode": "", "estimationDepartureData": "", "departureDate": "", "arrivalDate": "", "createdAt": "2023-03-15T19:20:02+07:00", "nGenCreatedAt": "", "createdBy": "conscgksu", "updatedAt": "2023-03-15T19:30:01+07:00", "updatedBy": "", "detailStt": [], "totalPiecesBagStt": 0, "actualDimension": { "length": 0, "width": 0, "height": 0 }, "estDimension": { "length": 0, "width": 0, "height": 0 }, "nog": "", "partnerId": 0, "cargoStatus": "", "flightNumbers": [], "totalActualCargoGrossWeight": 1, "totalActualCargoVolumeWeight": 1 }
    );
    expect(wrapper.vm.actionGroupOptions(
      { "id": 24048, "cargoNumber": "TUC-123123213", "cargoType": "truck", "vehiclePoliceNumber": "JT-5690", "originCityCode": "CGK", "originCityName": "JAKARTA", "destinationCityCode": "SUB", "destinationCityName": "SURABAYA", "airportOriginCityCode": "CGK", "airportOriginCityName": "Bandar Udara Internasional Soekarno–Hatta", "airportDestinationCityCode": "SUB", "airportDestinationCityName": "Bandar Udara Internasional Juanda", "totalStt": 1, "totalPieces": 1, "totalGrossWeight": 1, "totalVolumeWeight": 0.166667, "totalEstCargoGrossWeight": 0, "totalEstCargoVolumeWeight": 0, "cargoActualPiece": 1, "partnerName": "", "partnerType": "", "cargoCommodity": "", "cargoCommodityCode": "", "cargoProduct": "", "cargoProductCode": "", "estimationDepartureData": "", "departureDate": "", "arrivalDate": "", "createdAt": "2023-03-15T19:20:02+07:00", "nGenCreatedAt": "", "createdBy": "conscgksu", "updatedAt": "2023-03-15T19:30:01+07:00", "updatedBy": "", "detailStt": [], "totalPiecesBagStt": 0, "actualDimension": { "length": 0, "width": 0, "height": 0 }, "estDimension": { "length": 0, "width": 0, "height": 0 }, "nog": "", "partnerId": 0, "cargoStatus": "", "flightNumbers": [], "totalActualCargoGrossWeight": 1, "totalActualCargoVolumeWeight": 1 }
    )?.length).toBe(1);
  });
  test("on formatValueNumber", () => {
    expect(wrapper.vm.formatValueNumber(22.3)).toBe("22,30");
    expect(wrapper.vm.formatValueNumber(44.00)).toBe("44");
    expect(wrapper.vm.formatValueNumber(12.456)).toBe("12,46");
  });
});
