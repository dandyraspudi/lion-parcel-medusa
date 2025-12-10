/* eslint-disable @typescript-eslint/camelcase */
import { VueWrapper, flushPromises, mount } from "@vue/test-utils";
import PrintReceipt from "@/app/ui/views/shipment/print-receipt/index.vue";
import ModalSendEmail from "@/app/ui/views/shipment/print-receipt/component/modal-send-email.vue";
import { ListSttController } from "@/app/ui/controllers/ListSttController";
import { ListSttData } from "@/domain/entities/ListStt";

import {
  fetchShipmentBooking,
  searchAction,
} from "../../../mocks/controllers/booking-controllers";

import {
  getListStt,
  resetSttList,
  setShowTable,
  setError,
  setResetSttList,
} from "../../../mocks/controllers/list-stt-controller";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import {
  closeLoading,
  setSnackbar,
  showLoading,
} from "../../../mocks/controllers/main-app-controller";
import { EmailController } from "@/app/ui/controllers/EmailController";

describe("test print receipt list", () => {
  ListSttController.sttList.data = [new ListSttData({sttNo: "11LP1111"}), new ListSttData({sttNo: "88LP1111"}), new ListSttData({sttNo: "10LP1111", sttIsInsurance: true, sttIsCod: true, sttIsPromo: true})]
  const mockRoute = {
    meta: {
      name: "mock"
    },
    query: {
      q: ""
    }
  }
  const factory = () => mount(PrintReceipt, {
    global: {
      mocks: {
        $route: mockRoute
      }
    }
  });

  test("should mounted data", () => {
    ListSttController.isTableShow = true;
    const wrapper = factory();
    wrapper.vm.sttListValue = [
      {
        name: "11LP1674112805741",
        id: 459633,
        isError: false,
      },
      {
        name: "11LP1674112646597",
        id: 459632,
        isError: false,
      },
      {
        name: "11LP1674112405492",
        id: 459631,
        isError: false,
      },
      {
        name: "11LP1674110551158",
        id: 459625,
        isError: false,
      },
    ];
    wrapper.vm.cacheSttListValue = [
      {
        name: "11LP1674112805742",
        id: 459633,
        isError: false,
      },
      {
        name: "11LP1674112646593",
        id: 459632,
        isError: false,
      },
      {
        name: "11LP1674112405492",
        id: 459631,
        isError: false,
      },
      {
        name: "11LP1674110551158",
        id: 459625,
        isError: false,
      },
    ];
    AccountController.accountData.account_type = "partner";
    ShipmentBookingController.shipmentBookingData.data = [
      {
        sttId: 12,
        sttNo: "11LP1674110551158",
        sttShipmentId: "",
        sttRecipientAddress: "",
        sttCommodityName: "",
        sttClientId: 0,
        sttPosId: 0,
        sttIsCod: false,
        sttProductType: "",
        sttChargeAbleWeight: 0,
        sttTotalPiece: 0,
        sttLastStatusId: "",
        sttLastStatusIdDescription: "",
        sttWarningStatus: "",
        sttWarningStatusDescription: "",
        sttCounter: 0,
        sttInsuranceType: "",
        sttOriginCity: "",
        sttDestinationCity: "",
        sttBookedName: "",
        sttBilledTo: "",
        sttCreatedName: "",
        sttCreatedAt: "",
        sttUpdatedAt: "",
      },
    ];
    expect(fetchShipmentBooking).toBeCalled();
    expect(wrapper.vm.getCurrentRoute).toBeDefined();
    expect(wrapper.vm.isTableShow).toBeDefined();
    wrapper.vm.isExist = false;
    expect(wrapper.vm.iconShowTable).toBeDefined();
    expect(wrapper.vm.listData).toBeDefined();
    expect(wrapper.vm.payAbleStt).toBeDefined();
    expect(wrapper.vm.unPayAbleStt).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.errorMessageLength).toBeDefined();
    expect(wrapper.vm.errorMessageList).toBeDefined();
    expect(wrapper.vm.setErrorList).toBeDefined();
    expect(wrapper.vm.sttManualList).toBeDefined();
    expect(wrapper.vm.isLoadingSttManual).toBeDefined();
    expect(wrapper.vm.dataProfile).toBeDefined();
    expect(wrapper.vm.roleAccount).toBeDefined();
    expect(wrapper.vm.isShowButtonPayment).toBeDefined();
    expect(wrapper.vm.totalPaymentQr).toBeDefined();
    expect(wrapper.vm.totalAmount).toBeDefined();
    expect(wrapper.vm.totalPayment).toBeDefined();
    expect(wrapper.vm.totalPaymentSttClient).toBeDefined();
    expect(wrapper.vm.createdAt).toBeDefined();
    expect(wrapper.vm.listDataPrintPDF).toBeDefined();
    wrapper.unmount();
  });

  test("should search data", () => {
    const wrapper = factory();
    wrapper.vm.onSearch({
      target: {
        value: "data",
      },
    });

    expect(searchAction).toBeCalled();
  });

  test("should generate when button buat tagihan clicked", () => {
    ListSttController.isTableShow = false;
    mockRoute.query.q = "mock"
    const wrapper = factory();
    wrapper.vm.onGenerate();

    expect(setError).toBeCalled();
    expect(setShowTable).toBeCalled();
    expect(getListStt).toBeCalled();
    expect(resetSttList).toBeCalled();
    expect(setResetSttList).toBeCalled();
  });

  test("should show list data", () => {
    const wrapper = factory();
    wrapper.vm.getListSttTable();

    expect(getListStt).toBeCalled();
  });

  test("should delete data when button hapus semua clicked", () => {
    ListSttController.isTableShow = false;
    const wrapper = factory();
    wrapper.vm.deleteAll();

    expect(resetSttList).toBeCalled();
  });

  test("should show show pop up when button send email clicked", () => {
    const wrapper = factory();
    wrapper.vm.openPopUpSendEmail();

    expect(wrapper.vm.popUpSendEmail).toBeTruthy();
  });

  test("should clear list stt to be print", () => {
    const wrapper = factory();
    wrapper.vm.clearSttListValue();
  });

  test("should handle conditon total Tariff", () => {
    const wrapper = factory();
    wrapper.vm.totalTariff(new ListSttData());
    expect(wrapper.vm.totalTariff).toBeDefined();
  });

  test("should handle total amount others", () => {
    const wrapper = factory();
    wrapper.vm.amountOthers({
      sttCommoditySurchargeRate: 100,
      sttDocumentSurchargeRate: 100,
      sttHeavyweightSurchargeRate: 100,
      sttTotalInsurance: 100,
      sttWoodpackingRate: 100,
    });
  });

  test("should handle total amount forward rate", () => {
    const wrapper = factory();
    wrapper.vm.amountForwardRate({
      sttForwardRate: 100,
    });
  });

  test("should handle payment", () => {
    const wrapper = factory();
    wrapper.vm.payInvoice();
    wrapper.vm.initPayment();
  });

  test("should handle on close success", () => {
    const wrapper = factory();
    wrapper.vm.onCloseSuccess();
  });

  test("should handle print doc", async () => {
    jest.useFakeTimers()
    const wrapper = factory();
    await flushPromises();
    await wrapper.vm.printDoc();
    jest.runOnlyPendingTimers();
    await wrapper.vm.$nextTick();
    expect(closeLoading).toHaveBeenCalled();
  });
});

describe("test component modal send email", () => {
  const factory = () => mount(ModalSendEmail, {
    props: {
      listData: [new ListSttData({sttNo: "10LP1111"}), new ListSttData({sttNo: "88LP1111", sttIsPromo: true})]
    }
  });
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });
  test("should handle mounted", () => {
    expect(wrapper.vm.dataProfile).toBeDefined();
    expect(wrapper.vm.roleAccount).toBeDefined();
    expect(wrapper.vm.listData).toBeDefined();
    expect(wrapper.vm.totalAmount).toBeDefined();
    expect(wrapper.vm.createdAt).toBeDefined();
    expect(wrapper.vm.listDataAttachment).toBeDefined();
  });
  test("should handle success send email", () => {
    wrapper.vm.openSnackbar();
    expect(setSnackbar).toBeCalled();
  });
  test("should handle submit email", async () => {
    await wrapper.vm.submitSendEmail();
    wrapper.vm.email = "mock@mail.com"
    wrapper.vm.dataProfile.account_type = "internal"

    EmailController.sendPrintReceiptEmail = jest.fn().mockResolvedValue(false)
    await wrapper.vm.submitSendEmail();
    EmailController.sendPrintReceiptEmail = jest.fn().mockResolvedValue(true)
    wrapper = factory()
    wrapper.vm.email = "mock@mail.com"
    wrapper.vm.dataProfile.account_type = "internal"


    await wrapper.vm.submitSendEmail();
    expect(showLoading).toBeCalled();
    expect(wrapper.emitted().success).toBeTruthy()
  });
});
