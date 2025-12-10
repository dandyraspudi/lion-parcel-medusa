import ReadyToCargoCreate from "@/app/ui/views/cargo/ready-to-cargo/create/index.vue";
import FormSection from "@/app/ui/views/cargo/ready-to-cargo/create/form-section.vue";
import TableSttSection from "@/app/ui/views/cargo/ready-to-cargo/create/table-stt-section.vue";
import { mount, VueWrapper } from "@vue/test-utils";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import { BagOrSttReadyToCargo, ResponseScanReadyToCargo, ResponseUpdateReadyToCargo } from "@/domain/entities/ReadyToCargo";
import { mockSttResult, scanReadyToCargo, setSourceFromLocalStorage, setBagResult, updateReadyToCargo } from "../../../mocks/controllers/ready-to-cargo-controller";
import debounce from "lodash/debounce";
jest.mock("lodash/debounce", () => jest.fn(fn => fn));
describe("Test ready to cargo create", () => {
  let wrapper: VueWrapper<any>;
  const mockRouter = {
    push: jest.fn((value) => value)
  }
  beforeEach(() => {
    wrapper = mount(ReadyToCargoCreate, {
      global: {
        mocks: {
          $router: mockRouter,
        },
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render ready to cargo create", () => {
    expect(wrapper).toBeTruthy();
  });
  
  it("should go back", () => {
    wrapper.vm.goBack()
    expect(mockRouter.push).toHaveBeenCalledWith("/siap-kargo");
  });

  it("Should test before route leave", () => {
    mockSttResult.pop()
    mockSttResult.pop()
    const to = { name: "login" };
    const from = jest.fn();
    const next = jest.fn();
    const beforeRouteLeave: any = wrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    
    to.name = "";
    wrapper.vm.onLeavePage("/")
    wrapper.vm.onLeavePage("")
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
  });
  
  it("Should reset form before go to login page", async () => {
    mockSttResult.push(new BagOrSttReadyToCargo())
    const to = { name: "login" };
    const from = jest.fn();
    const next = jest.fn();
    const beforeRouteLeave: any = wrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    expect(setSourceFromLocalStorage).toHaveBeenCalled();
    await wrapper.vm.onProcess()
  });

  it("Should success update ready to cargo", async () => {
    ReadyToCargoController.updateReadyToCargo = jest.fn().mockResolvedValue(new ResponseUpdateReadyToCargo({
      totalSttSuccess: 1,
    }))
    await wrapper.vm.onProcess()
    expect(wrapper.vm.popupModalData.title).toBe("Bagging dan STT Akan Diproses RTC")
  });
  
  it("Should failed update ready to cargo", async () => {
    ReadyToCargoController.updateReadyToCargo = jest.fn().mockResolvedValue(new ResponseUpdateReadyToCargo({
      totalSttFailed: 1,
      listSttFailed: ["88LP88"]
    }))
    await wrapper.vm.onProcess()
    wrapper.vm.popupModalData.success.action()
    wrapper.vm.popupModalData.cancel.action()
    expect(wrapper.vm.popupModalData.title).toBe("Tambah Data Gagal")
  });
  
  it("Should partially failed update ready to cargo", async () => {
    ReadyToCargoController.updateReadyToCargo = jest.fn().mockResolvedValue(new ResponseUpdateReadyToCargo({
      totalSttSuccess: 1,
      totalSttFailed: 1,
      listSttFailed: ["88LP88"]
    }))
    await wrapper.vm.onProcess()
    wrapper.vm.popupModalData.success.action()
    wrapper.vm.popupModalData.cancel.action()
    expect(wrapper.vm.popupModalData.title).toBe("Sebagian Data Gagal ditambahkan.")
  });
  test("on DelaySave", () => {
    debounce(wrapper.vm.onDelaySave, 250)
    expect(updateReadyToCargo).toBeCalled();
  });
  test("on ShowLoadingSave", () => {
    wrapper.vm.onShowLoadingSave()
    expect(updateReadyToCargo).toBeCalled();
  });
});

describe("Test ready to cargo create form section", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(FormSection);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render ready to cargo create form section", () => {
    expect(wrapper).toBeTruthy();
  });
  
  it("should add stt number", () => {
    wrapper.vm.addSttNumber()
    wrapper.vm.scanNumber = "88LP8888"
    wrapper.vm.addSttNumber()
    wrapper.vm.scanNumber = "CGK-8888"
    wrapper.vm.addSttNumber()
    expect(scanReadyToCargo).toHaveBeenCalledWith();
  });
  
  it("should error add stt number", () => {
    ReadyToCargoController.bagSttDetail = new ResponseScanReadyToCargo({
      errorMessage: "error"
    })
    wrapper.vm.addStt(new ResponseScanReadyToCargo())
    expect(wrapper.vm.errorSttNumber).toBe("error")
    ReadyToCargoController.bagSttDetail = new ResponseScanReadyToCargo({
      isAllowUpdateStatus: true,
      bagOrStt: [new BagOrSttReadyToCargo({
        sttNo: "99LP888",
      })]
    })
    wrapper.vm.addStt()
    wrapper.vm.sttNumber = "88LP888"
    wrapper.vm.addStt(new ResponseScanReadyToCargo())
  });
  
  it("should validate stt number", () => {
    ReadyToCargoController.bagResult = [{
      bagNo: "JOG-1234",
      stt: [new BagOrSttReadyToCargo()]
    }]
    ReadyToCargoController.bagSttDetail = new ResponseScanReadyToCargo({
      isAllowUpdateStatus: true,
      bagOrStt: [new BagOrSttReadyToCargo({
        bagVendorNo: "CGK-12345",
        sttNo: "88LP888",
        action: "remove"
      })]
    })
    wrapper.vm.sttNumber = "CGK-8888"
    wrapper.vm.addStt(new ResponseScanReadyToCargo())
    expect(setBagResult).toHaveBeenCalled()
    wrapper.vm.sttNumber = "88LP888"
    wrapper.vm.addStt(new ResponseScanReadyToCargo())
    wrapper.vm.addStt(new ResponseScanReadyToCargo())
  });

  it("should error validate stt number", () => {
    ReadyToCargoController.bagSttDetail = new ResponseScanReadyToCargo({
      isAllowUpdateStatus: true,
      bagOrStt: [new BagOrSttReadyToCargo({
        bagVendorNo: "CGK-12345",
        sttNo: "19LP888",
      })]
    })
    wrapper.vm.sttResult = [new BagOrSttReadyToCargo()]
    wrapper.vm.sttNumber = "19LP888"
    wrapper.vm.addStt(new ResponseScanReadyToCargo())
    wrapper.vm.addStt(new ResponseScanReadyToCargo())
    expect(wrapper.vm.errorSttNumber).toBe("No. STT sudah di input")
  });
});


describe("Test ready to cargo table stt section", () => {
  let wrapper: VueWrapper<any>;
  mockSttResult.push(new BagOrSttReadyToCargo({
    sttDetails: [new BagOrSttReadyToCargo()]
  }))
  beforeEach(() => {
    wrapper = mount(TableSttSection);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render ready to cargo table stt section", () => {
    expect(wrapper).toBeTruthy();
  });
  
  it("should click delete stt/bag", () => {
    wrapper.vm.customButton.clickFunction(new BagOrSttReadyToCargo())
    expect(wrapper.vm.wordingDelete).toBe("STT yang Anda hapus akan hilang dari daftar pengiriman")
    wrapper.vm.customButton.clickFunction(new BagOrSttReadyToCargo({bagNo: "CGK-123"}))
    expect(wrapper.vm.wordingDelete).toBe("Semua STT dari No. Bag yang sama akan terhapus dari daftar pengiriman")
  });
  
  it("should test action popup delete", () => {
    wrapper.vm.popupModalData.cancel.action()
    expect(wrapper.vm.successModalDelete).toBeFalsy()
    wrapper.vm.itemToDelete = new BagOrSttReadyToCargo({sttNo: "88LP888"})
    wrapper.vm.popupModalData.success.action()
    expect(wrapper.vm.successModalDelete).toBeTruthy()
    wrapper.vm.itemToDelete = new BagOrSttReadyToCargo({
      sttDetails: [new BagOrSttReadyToCargo()]
    })
    wrapper.vm.popupModalData.success.action()
    wrapper.vm.popupModalData.success.action()
    expect(wrapper.vm.successModalDelete).toBeTruthy()
  });
});
