import { shallowMount, VueWrapper } from "@vue/test-utils";
import DetailRejectPopup from "@/app/ui/views/shipment/booking/detail-booking/detail-reject-popup.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { showLoading } from "../../../mocks/controllers/main-app-controller";

const mockRouter = {
  push: jest.fn()
};

describe("Test Component Edit Cargo", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(DetailRejectPopup, {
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

  test("should render component edit cargo successfully", async () => {
    await wrapper.vm.print("thermal");
    await wrapper.vm.print("basic");
    wrapper.vm.togglePanelPrintSuccess({});
    wrapper.vm.confirmationCancel();
    expect(wrapper).toBeTruthy();
  })

  test("should return correct getter value", () => {
    expect(wrapper.vm.id).toBe(1);
    expect(wrapper.vm.isAuth).toBeUndefined();
    expect(wrapper.vm.dataProfile).toBe(AccountController.accountData);
    expect(wrapper.vm.isRejectedStatus).toBeFalsy();
    expect(JSON.stringify(wrapper.vm.rejectedReasons)).toBe(JSON.stringify([ { name: 'Pilih alasan pembatalan', value: '' } ]));
    expect(wrapper.vm.isDisabledButtonBatalkan).toBeTruthy();
    expect(wrapper.vm.detailDataStt).toBe(ShipmentBookingController.shipmentBookingDetail);
    expect(wrapper.vm.isReasonAbleToGenerateNewStt).toBeUndefined();
  });

  test("should goBack", () => {
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith("/shipment/booking");
  });

  test("should set selectedReasonValue when call directFinish", () => {
    wrapper.vm.directFinish();
    expect(wrapper.vm.selectedReasonValue).toBe("");
    expect(wrapper.vm.isGenerateNewStt).toBeFalsy();
  });

  test("should set selectedReasonValue when call closeModalSuccess", () => {
    wrapper.vm.closeModalSuccess();
    expect(wrapper.vm.selectedReasonValue).toBe("");
    expect(wrapper.vm.isGenerateNewStt).toBeFalsy();
  });

  test("should set editAddress when call showEditAddress", async () => {
    await wrapper.vm.showEditAddress();
    expect(wrapper.vm.editAddress).toBeTruthy();
  });

  test("should set editAddress when call closeEditAddress", () => {
    wrapper.vm.closeEditAddress(true);
    expect(wrapper.vm.editAddress).toBeTruthy();
  });

  test("should call showLoading when call initDataEditAddress", async () => {
    const value = {
      senderName: "mock",
      consigneeName: "mock",
      senderAddress: "mock",
      consigneeAddress: "mock",
      senderPhone: "mock",
      consigneePhone: "mock",
      originCity: "mock",
      destinationCity: "mock",
      sttIsInterpack: false,
      postalCode: "mock",
      addressType: "mock",
      product: "mock",
      commodity: "mock",
      goodsStatus: "mock",
      taxNumber: "mock",
      isFtz: false,
      isFtzEditable: false,
      sttPiecePerPack: 0,
      sttNextCommodity: "mock",
      sttIsCod: "mock",
      sttIsDo: false,
      sttBookedBy: 1,
    }
    await wrapper.vm.cancelBookingWithGenerateStt(value);
    await wrapper.vm.confirmationSubmit();
    await wrapper.vm.initDataEditAddress();
    expect(showLoading).toHaveBeenCalled();
  });
  
});