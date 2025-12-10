import { mount, VueWrapper } from "@vue/test-utils";
import Detail from "@/app/ui/views/cargo/component/detail.vue";
import { 
  setCargoNoForModal, 
  setCancelFromDetail, 
  setDeleteFromDetail, 
  setCargoIdToCancelOrDelete,
  cancelCargo,
  deleteCargo
} from "../../../mocks/controllers/cargo-controller";
import { showMessageModal } from "../../../mocks/controllers/main-app-controller";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { CargoController } from "@/app/ui/controllers/CargoController";

const mockRouter = {
  push: jest.fn()
};

describe("Test Component Detail Cargo", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(Detail, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render component detail cargo successfully", () => {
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
    };
    expect(wrapper).toBeTruthy();
  });

  test("should return correct getter value", () => {
    expect(wrapper.vm.ableToEdit).toBeFalsy();
    expect(wrapper.vm.rcNo).toBe("undefined");
    expect(wrapper.vm.accountData).toBe(AccountController.accountData);
    expect(wrapper.vm.totalDimension).toBe("-");
    expect(wrapper.vm.isSttEmpty).toBeFalsy();
  });

  test("should call setCancelFromDetail, showMessageModal when call confirmationCancelCargo", () => {
    wrapper.vm.confirmationCancelCargo();
    expect(setCancelFromDetail).toHaveBeenCalled();
    expect(showMessageModal).toHaveBeenCalled();
  });

  test("should call setDeleteFromDetail, showMessageModal when call confirmationDeleteCargo", () => {
    wrapper.vm.confirmationDeleteCargo();
    expect(setDeleteFromDetail).toHaveBeenCalled();
    expect(showMessageModal).toHaveBeenCalled();
  });
  
  test("should set showModalReBooking when call handlerModalReBooking", () => {
    wrapper.vm.handlerModalReBooking(true);
    expect(wrapper.vm.showModalReBooking).toBeTruthy();
    wrapper.vm.goToReBooking();
    expect(wrapper.vm.showModalReBooking).toBeFalsy();
  });
  
  test("should call setCargoIdToCancelOrDelete, setCargoNoForModal when call handlerCancelCargo", () => {
    wrapper.vm.handlerCancelCargo(1, "mock");
    expect(setCargoIdToCancelOrDelete).toHaveBeenCalled();
    expect(setCargoNoForModal).toHaveBeenCalled();
  });

  test("should call setCargoIdToCancelOrDelete, setCargoNoForModal when call handlerDeleteCargo", () => {
    wrapper.vm.handlerDeleteCargo(1, "mock");
    expect(setCargoIdToCancelOrDelete).toHaveBeenCalled();
    expect(setCargoNoForModal).toHaveBeenCalled();
  });

  test("should go back", () => {
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith("/");
  });

  test("should go to edit", () => {
    wrapper.vm.goToEdit();
    expect(mockRouter.push).toHaveBeenCalledWith("/");
  });
  

  test("should return correct convertDecimalWithComma", () => {
    expect(wrapper.vm.convertDecimalWithComma(1000.00)).toBe(1000);
  });

  test("should set cancelCargo when call cancelCargo", () => {
    wrapper.vm.cancelCargo();
    expect(cancelCargo).toHaveBeenCalled();
  });
  
  test("should set cancelCargo when call deleteCargo", () => {
    wrapper.vm.deleteCargo();
    expect(deleteCargo).toHaveBeenCalled();
  });

  test("should set showModalCancelBooking to false when call handlerModalCancelBooking", () => {
    wrapper.vm.handlerModalCancelBooking(true);
    expect(wrapper.vm.showModalCancelBooking).toBeTruthy();
  });

  test("should set showModalDeleteBooking to false when call handlerModalDeleteBooking", async () => {
    wrapper.vm.handlerModalDeleteBooking(true);
    await wrapper.vm.printPdf();
    await wrapper.vm.printLabel();
    expect(wrapper.vm.showModalDeleteBooking).toBeTruthy();
  });
  test("on formatValueNumber", () => {
    expect(wrapper.vm.formatValueNumber(22.3)).toBe("22,30");
    expect(wrapper.vm.formatValueNumber(44.00)).toBe("44");
    expect(wrapper.vm.formatValueNumber(12.456)).toBe("12,46");
  });
});
