import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import ReadyToCargoFlow from "@/app/ui/views/cargo/booking-cargo/ready-to-cargo-flow/index.vue";
import { ReadyToCargo, ReadyToCargoListEntities } from "@/domain/entities/ReadyToCargo";
import { VueWrapper, mount } from "@vue/test-utils";

import { CargoController } from "@/app/ui/controllers/CargoController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { NGenController } from "@/app/ui/controllers/NGenController";
import { CargoAddResponse, CargoDetailStt } from "@/domain/entities/Cargo";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { FlightDetail } from "@/domain/entities/NGen";
import {
  getAirportListOrigin,
  onCreateCargo,
  setFailed,
  setOnChangeNog,
  setOnChangeVehicleNumber, setUpdateFromBookingCargoNumber
} from "../../../../mocks/controllers/cargo-controller";
import { closeLoading, closeMessageModal, showMessageModal } from "../../../../mocks/controllers/main-app-controller";
import { getDetailReadyToCargo } from "../../../../mocks/controllers/ready-to-cargo-controller";
import { NGenController } from "@/app/ui/controllers/NGenController";
import { CargoController } from "@/app/ui/controllers/CargoController";

describe("Test ready to cargo flow", () => {
  let wrapper: VueWrapper<any>;
  ReadyToCargoController.flowBooking = "rtc-process";
  beforeEach(() => {
    wrapper = mount(ReadyToCargoFlow);
    CargoController.formDetailPieces = {
      totalPieces: 0,
      dimensionPieces: [
        {
          pieces: 0,
          length: 30,
          width: 20,
          height: 10,
          grossWeight: 1
        }
      ]
    };
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render ready to cargo flow", () => {
    expect(wrapper).toBeTruthy();

    // set data for next test
    ReadyToCargoController.getReadyToCargoList = jest.fn().mockResolvedValue(new ReadyToCargoListEntities({
      pagination: {
        page: 1,
        limit: 20,
      },
      data: []
    }))
  });

  it("should go to first step if list ready to cargo is empty", async () => {
    await wrapper.vm.$nextTick()
    await wrapper.vm.$nextTick()
    ReadyToCargoController.getReadyToCargoList = jest.fn().mockResolvedValue(new ReadyToCargoListEntities({
      pagination: {
        page: 1,
        limit: 20,
      },
      data: [new ReadyToCargo()]
    }))
  });

  it("should process ready to cargo", async () => {
    NGenController.onLoginNGen = jest.fn().mockResolvedValue(true)
    await wrapper.vm.onProcessReadyToCargo(2)
    expect(getDetailReadyToCargo).toBeCalled();
  });

  it("should edit ready to cargo", async () => {
    ReadyToCargoController.getDetailReadyToCargo = jest.fn().mockResolvedValue("")
    await wrapper.vm.onEditReadyToCargo(2, new ReadyToCargo({ cargoType: "plane", haveConfigCargoFlight: true }))
    expect(getDetailReadyToCargo).toBeCalled();
  });

  it("should close popup modal plane", async () => {
    wrapper.vm.closePopUpPlane();
    expect(getAirportListOrigin).toBeCalled();
  });

  it("should handle function change tabs", () => {
    CargoController.activeTabs = "plane";
    wrapper.vm.getTabs();
    wrapper.vm.changeTabs("plane");
    wrapper.vm.isTabActive("plane");
    wrapper.vm.cargoType("plane");
    expect(wrapper.vm.activeTabs).toBe("plane");
  });
  it("should close process", () => {
    wrapper.vm.onCloseProcess();
    expect(wrapper.emitted()["leave-page"]).toBeDefined();
  });

  it("should create cargo", async () => {
    jest.spyOn(Storage.prototype, "getItem");
    Storage.prototype.getItem = jest
      .fn()
      .mockReturnValue(
        JSON.stringify([
          new CargoDetailStt({ sttNumber: "88LP888888" }),
          new CargoDetailStt({ sttNumber: "99LP888888" })
        ])
      );
    await wrapper.vm.onSave();
    expect(onCreateCargo).toHaveBeenCalled();

    // set data for next test
    CargoController.onCreateCargo = jest
      .fn()
      .mockResolvedValue(new CargoAddResponse("", 1, 0, [], true, ""));
  });

  it("should show message when cargo process background", async () => {
    await wrapper.vm.onSave();
    expect(showMessageModal).toHaveBeenCalled();

    // set data for next test
    CargoController.onCreateCargo = jest
      .fn()
      .mockResolvedValue(new CargoAddResponse("1234", 0, 1, ["1234"], false, "990-xxxx"));
  });

  it("should set failed create cargo", async () => {
    await wrapper.vm.onSave();
    expect(setFailed).toHaveBeenCalled();

    // set data for next test
    CargoController.onCreateCargo = jest
      .fn()
      .mockResolvedValue(new CargoAddResponse("1234", 1, 1, ["1234"], false, "990-xxxx"));
    CargoController.form.cargoType = "plane";
    CargoController.form.cargoTypeStatus = "auto";
    CargoController.form.flightsData = [new FlightDetail()];
  });

  it("should set partially failed create cargo", async () => {
    wrapper.vm.withPrint = true;
    await wrapper.vm.onSave();
    expect(wrapper.vm.isPartial).toBeTruthy();
  });

  it("should on showPoppupTimeout Ngen RTC", () => {
    MainAppController.showMessageModal = jest.fn(
      (params: ModalMessageEntities) => {
        params.onSubmit();
      }
    );
    wrapper.vm.showPopupTimeout(true);
    jest.runOnlyPendingTimers();
    expect(closeLoading).toBeCalled();
    expect(showMessageModal).toBeCalled();
  });

  it("should on showPopupTimeout Ngen Non-RTC", () => {
    MainAppController.showMessageModal = jest.fn(
      (params: ModalMessageEntities) => {
        params.onSubmit();
      }
    );
    wrapper.vm.showPopupTimeout(false);
    expect(closeLoading).toBeCalled();
    expect(showMessageModal).toBeCalled();
  });

  it("should showModalMessageBookingOnProcess", () => {
    ReadyToCargoController.flowBooking = "rtc-process"
    wrapper.vm.onCreateResponse({ bookingRequestId: "990-XXX-XXX", cargoNo: "FLIGHT-990-XXX-XXX" });
    expect(closeLoading).toBeCalled();
    expect(showMessageModal).toBeCalled();
  });

  it("should set showmodalform true if train", () => {
    let data = new ReadyToCargo({ cargoType: "train" });
    wrapper.vm.setShowModalForm(data, true, true);
    expect(wrapper.vm.withPrint).toBeTruthy();
    expect(wrapper.vm.withPrintLabel).toBeTruthy();
    expect(wrapper.vm.showModalForm).toBe(false);
  });

  it("should set showmodalform true if plane", () => {
    const data = new ReadyToCargo({ cargoType: "plane" });
    wrapper.vm.setShowModalForm(data, false, false);
    expect(wrapper.vm.withPrint).toBeFalsy();
    expect(wrapper.vm.withPrintLabel).toBeFalsy();
    expect(wrapper.vm.showModalForm).toBeFalsy();
  });

  it("should showModalConfirmationBookCargo", () => {
    MainAppController.showMessageModal = jest.fn(
      (params: ModalMessageEntities) => {
        params.onSubmit();
        params.onClose();
      }
    );
    wrapper.vm.showModalConfirmationBookCargo();
    expect(closeMessageModal).toBeCalled();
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

  it("should set and reset cargo commodity", () => {
    wrapper.vm.onSelectCommodity({ name: "mock", value: "mock" });
    expect(wrapper.vm.formBooking.cargoCommodityName).toBe("mock");
    expect(wrapper.vm.formBooking.cargoCommodityCode).toBe("mock");
    wrapper.vm.onSelectCommodity({ name: "", value: "" });
    expect(wrapper.vm.formBooking.cargoCommodityName).toBe("");
    expect(wrapper.vm.formBooking.cargoCommodityCode).toBe("");
  });
});
