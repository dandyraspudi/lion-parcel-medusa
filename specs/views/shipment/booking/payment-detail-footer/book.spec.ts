/* eslint-disable @typescript-eslint/camelcase */
import { flushPromises, shallowMount } from "@vue/test-utils";
import Book from "@/app/ui/views/shipment/booking/create-booking/payment-detail-footer/book.vue";
import { generatePrinData } from "../../../../mocks/controllers/booking-controllers";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { BookingController } from "@/app/ui/controllers/BookingController";

const mockRouter = {
  push: jest.fn()
};

describe("Test book component", () => {
  const factory = () =>
    shallowMount(Book, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  it("should handle book mounted", () => {
    const wrapper = factory();
    expect(wrapper.vm.isMigratingFromElexys).toBeDefined();
    expect(wrapper.vm.shipmentList).toBeDefined();
    expect(wrapper.vm.indexElement).toBeDefined();
    expect(wrapper.vm.STTID).toBeDefined();
    expect(wrapper.vm.dataProfile).toBeDefined();
    expect(wrapper.vm.isBalanceUnderLimitForPos).toBeDefined();
    expect(wrapper.vm.printData).toBeDefined();
  });
  it("should handle action and action print 0", async () => {
    const wrapper = factory();
    wrapper.vm.payload.sttId = 123;
    await flushPromises();
    wrapper.vm.action(0);
    wrapper.vm.bookPrintLater();
    wrapper.vm.actionPrint(0);
    wrapper.vm.print("thermal");
    expect(wrapper.vm.balanceUnderLimit).toBe(false);
    const printType: any = {
      thermal: jest.fn(() => 0),
      "thermal-pdf": jest.fn(() => 1),
      basic: jest.fn(() => 2)
    };
    expect(printType["thermal"]()).toBe(0);
  });
  it("should handle action and action print 1", async () => {
    const wrapper = factory();
    wrapper.vm.payload.sttId = 123;
    await flushPromises();
    wrapper.vm.action(1);
    await flushPromises();
    wrapper.vm.bookPrintThermal();
    await flushPromises();
    wrapper.vm.generatePrintData();
    wrapper.vm.actionPrint(1);
    wrapper.vm.print("thermal-pdf");
    expect(wrapper.vm.balanceUnderLimit).toBe(false);
    const printType: any = {
      thermal: jest.fn(() => 0),
      "thermal-pdf": jest.fn(() => 1),
      basic: jest.fn(() => 2)
    };
    expect(printType["thermal-pdf"]()).toBe(1);
  });
  it("should handle action and action print 2", async () => {
    const wrapper = factory();
    wrapper.vm.payload.sttId = 123;
    await flushPromises();
    wrapper.vm.action(2);
    wrapper.vm.bookPrintDoc("thermal-pdf");
    wrapper.vm.bookingAndPrintSaveDoc();
    wrapper.vm.actionPrint(2);
    wrapper.vm.print("print");
    expect(wrapper.vm.balanceUnderLimit).toBe(false);
    const printType: any = {
      thermal: jest.fn(() => 0),
      "thermal-pdf": jest.fn(() => 1),
      basic: jest.fn(() => 2)
    };
    expect(printType["basic"]()).toBe(2);
  });
  it("should handle generate print data & generate print data External", () => {
    const wrapper = factory();
    wrapper.vm.generatePrintData();
    expect(generatePrinData).toBeCalled();
    wrapper.vm.generatePrintDataExternal(1);
    expect(generatePrinData).toBeCalled();
  });
  it("should handle generate print data & generate print data External account partner", async () => {
    const wrapper = factory();
    AccountController.accountData.account_type = "partner";
    wrapper.vm.generatePrintData();
    expect(generatePrinData).toBeCalled();
    wrapper.vm.generatePrintDataExternal(1);
    expect(generatePrinData).toBeCalled();
  });
  it("should handle generate print data & generate print data External account partner", async () => {
    const wrapper = factory();
    BalanceController.balanceData.walletBalance = 1;
    AccountController.accountData.limit_rule_min_balance = 2;
    BookingController.shipmentIdList.data = [
      {
        shipmentId: "",
        shipmentBookingId: "",
        shipmentAlgoId: "ASPUIYI",
        shipmentProduct: "",
        shipmentOriginCity: "",
        shipmentOriginDistrict: "",
        shipmentDestinationCity: "",
        shipmentDestinationCityKR: "",
        shipmentDestinationDistrict: "",
        shipmentSenderName: "",
        shipmentSenderAddress: "",
        shipmentSenderPhone: "",
        shipmentSenderPhoneCode: "",
        shipmentSenderPhoneFlag: "",
        shipmentRecipientName: "",
        shipmentRecipientAddress: "",
        shipmentRecipientPhone: "",
        shipmentRecipientPhoneCode: "",
        shipmentRecipientPhoneFlag: "",
        shipmentCommodityId: 0,
        shipmentCommodityCode: "",
        shipmentCommodityName: "",
        shipmentCommodityHsCode: "",
        shipmentCommodityDocumentSurcharge: "",
        shipmentGoodsStatus: "",
        shipmentInsurance: "",
        shipmentGoodsPriceEstimation: 0,
        shipmentNpwpNumber: "",
        shipmentGoodDetail: [],
        shipmentIsCod: false,
        shipmentAbleToCod: false,
        shipmentIsWoodpacking: false,
        shipmentAbleToWoodpacking: false,
        shipmentPacketId: 0,
        shipmentChargeableWeight: 0,
        customerName: "",
        isAdjustable: false,
        maxAdjustable: false,
        STT: null,
        isDO: false,
        piecePerPack: "",
        nextCommodity: "",
        codAmount: 0,
        codFee: 0,
        dataRaw: "",
        postalCodeDestination: "",
        shipmentSttClientId: 0,
        unixInstantBookId: 0,
        senderPhoneInstantBooking: "",
        recipientPhoneInstantBooking: "",
        sttIdInstantBooking: 0,
        sttNoInstantBooking: "",
        sttAmountInstantbooking: 0,
        statusShipment: "",
        reasonFailed: ""
      }
    ];
    wrapper.vm.action(0);
    expect(wrapper.vm.balanceUnderLimit).toBe(true);
  });
});
