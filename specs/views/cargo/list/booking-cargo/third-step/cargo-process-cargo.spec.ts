import { CargoController } from "@/app/ui/controllers/CargoController";
import CargoProcessCargo from "@/app/ui/views/cargo/booking-cargo/third-step/cargo-process-cargo.vue";
import { CargoAddResponse, CargoDetailStt } from "@/domain/entities/Cargo";
import { mount, VueWrapper } from "@vue/test-utils";
import { closeLoading, showMessageModal } from "../../../../../mocks/controllers/main-app-controller";
import {
  onCreateCargo,
  setFailed,
  setOpenSuccess
} from "../../../../../mocks/controllers/cargo-controller";
import { FlightDetail } from "@/domain/entities/NGen";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";

describe("Test cargo process", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(CargoProcessCargo);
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

  CargoController.form.cargoType = "truck";

  jest.useFakeTimers();
  it("should render cargo process", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should create and print", () => {
    wrapper.vm.togglePanel("event");
    wrapper.vm.createAndPrint(true, true);
    expect(wrapper.vm.withPrint).toBeTruthy();
    expect(wrapper.vm.withPrintLabel).toBeTruthy();
  });

  it("should set failed", () => {
    wrapper.vm.popupModalData.success.action();
    wrapper.vm.popupModalData.cancel.action();
    expect(setFailed).toHaveBeenCalled();
  });

  it("should close process", () => {
    wrapper.vm.onCloseProcess();
    expect(wrapper.emitted()["leave-page"]).toBeDefined();
  });

  it("should trigger action modal partial", () => {
    wrapper.vm.isPartial = true;
    wrapper.vm.popupModalData.success.action();
    wrapper.vm.popupModalData.cancel.action();
    expect(setOpenSuccess).toHaveBeenCalled();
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
      .mockResolvedValue(new CargoAddResponse("", 1, 0, [], true));
  });

  it("should show message when cargo process background", async () => {
    await wrapper.vm.onSave();
    expect(showMessageModal).toHaveBeenCalled();

    // set data for next test
    CargoController.onCreateCargo = jest
      .fn()
      .mockResolvedValue(new CargoAddResponse("1234", 0, 1, ["1234"], false));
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
      (params:ModalMessageEntities) => {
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
      (params:ModalMessageEntities) => {
        params.onSubmit();
      }
    );
    wrapper.vm.showPopupTimeout(false);
    expect(closeLoading).toBeCalled();
    expect(showMessageModal).toBeCalled();
  });

  it("should showModalMessageBookingOnProcess", () => {
    ReadyToCargoController.flowBooking = "rtc-process"
    wrapper.vm.onCreateResponse({bookingRequestId: "990-XXX-XXX", cargoNo : "FLIGHT-990-XXX-XXX"});
    expect(closeLoading).toBeCalled();
    expect(showMessageModal).toBeCalled();
  });
});
