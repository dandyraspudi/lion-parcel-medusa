import { CargoController } from "@/app/ui/controllers/CargoController";
import CargoTableSttSection from "@/app/ui/views/cargo/booking-cargo/third-step/cargo-table-stt-section.vue";
import { CargoDetailStt } from "@/domain/entities/Cargo";
import { mount, VueWrapper } from "@vue/test-utils";
import {
  setBagResult,
  setSourceFromLocalStorage,
} from "../../../../../mocks/controllers/cargo-controller";

describe("Test cargo table stt section", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(CargoTableSttSection);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  CargoController.sttResultFinal = [new CargoDetailStt()];
  it("should render cargo table stt section", () => {
    expect(wrapper).toBeTruthy();

    // set data for next test
    CargoController.sttResultFinal.push({
      ...new CargoDetailStt({ baggingNumber: "JOG-132121312" }),
      sttDetails: new CargoDetailStt(),
    } as any);
  });

  it("should test custom button", () => {
    wrapper.vm.customButton.clickFunction(CargoController.sttResultFinal[0]);
    expect(wrapper.vm.isShowModalDeleteConfirmation).toBeTruthy();
    expect(wrapper.vm.wordingDelete).toBe(
      "STT yang Anda hapus akan hilang dari daftar pengiriman"
    );
    wrapper.vm.customButton.clickFunction(CargoController.sttResultFinal[1]);
    expect(wrapper.vm.wordingDelete).toBe(
      "Semua STT dari No. Bag yang sama akan terhapus dari daftar pengiriman"
    );

    CargoController.bagResult = [
      {
        baggingNumber: "JOG-12823",
        bagGrossWeight: 1,
        stt: [new CargoDetailStt()],
      },
    ];
  });

  it("should delete cargo item by bag number", () => {
    wrapper.vm.customButton.clickFunction(CargoController.sttResultFinal[1]);
    wrapper.vm.isDeleteCargoItem();
    expect(wrapper.vm.isShowModalDeleteConfirmation).toBeFalsy();
    expect(setBagResult).toHaveBeenCalled();

    // set data for next test
    CargoController.sourceSttFromLocalStorage = [new CargoDetailStt()];
  });

  it("should delete cargo item by stt number", () => {
    wrapper.vm.customButton.clickFunction(CargoController.sttResultFinal[0]);
    wrapper.vm.isDeleteCargoItem();
    expect(wrapper.vm.isShowModalDeleteConfirmation).toBeFalsy();
    expect(setSourceFromLocalStorage).toHaveBeenCalled();
  });

  it("should test popup modal data", () => {
    wrapper.vm.popupModalData.cancel.action();
    expect(wrapper.vm.isShowModalDeleteConfirmation).toBeFalsy();
    wrapper.vm.popupModalData.success.action();
    expect(wrapper.vm.successModalDelete).toBeTruthy();
    wrapper.vm.popupModalData.success.action();
    expect(wrapper.vm.successModalDelete).toBeFalsy();
  });
});
