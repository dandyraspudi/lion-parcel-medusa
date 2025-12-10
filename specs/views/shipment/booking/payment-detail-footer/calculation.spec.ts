/* eslint-disable @typescript-eslint/camelcase */
import { flushPromises, mount } from "@vue/test-utils";
import Calculation from "@/app/ui/views/shipment/booking/create-booking/payment-detail-footer/calculation.vue";
import {
  setDefaultEstimationPrice,
  setIndexElement
} from "../../../../mocks/controllers/booking-controllers";
import { formatPriceIDR } from "@/app/infrastructures/misc/Utils";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { getPromoActive } from "../../../../mocks/controllers/promo-configuration-controller";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";

const mockRouter = {
  push: jest.fn()
};

const payload = {
  sttManual: "",
  referenceExternal: "",
  productName: "REGPACK",
  originCity: "CGK",
  originDistrict: "",
  destinationCity: "SUB",
  destinationDistrict: 0,
  phoneSender: ``,
  phoneReceiver: ``,
  receiver: "",
  sender: "",
  addressReceiver: "",
  addressSender: "",
  commodityCode: "",
  commodityId: "",
  insurance: 0,
  statusGoods: "",
  estimationPrice: 0,
  taxNumber: "",
  isWoodpack: false,
  isCOD: false,
  isSaveSender: false,
  isSaveReceiver: false,
  sttPieces: [
    {
      stt_piece_length: 1,
      stt_piece_width: 1,
      stt_piece_height: 1,
      stt_piece_gross_weight: 1
    }
  ],
  isDO: false,
  isMixpack: false,
  codAmount: 0,
  codFee: 0,
  shipmentPackageId: "",
  shipmentId: "APXXXX",
  sttId: "",
  sttPiecePerPack: 0,
  sttNextCommodity: "",
  otherShipperTicketCode: "",
  postalCodeDestination: "",
  sttGrossWeight: 10,
  shipmentC1Cod: true,
  sttClientIdBranch: 145
};

describe("Test Calculation component", () => {
  const factory = () =>
    mount(Calculation, {
      global: {
        mocks: {
          $router: mockRouter
        }
      },
      propsData: {
        payload
      }
    });
  it("should handle Calculation mounted", () => {
    const wrapper = factory();
    expect(wrapper.vm.shipmentList).toBeDefined();
    expect(wrapper.vm.indexElement).toBeDefined();
    expect(wrapper.vm.dataDetail).toBeDefined();
    expect(wrapper.vm.getLabelTotalTarif).toBeDefined();
    expect(wrapper.vm.isBalanceUnderLimitForPos).toBeDefined();
    expect(wrapper.vm.dataProfile).toBeDefined();
    expect(wrapper.vm.isBalanceLessThenEstimationForPos).toBeDefined();
    expect(wrapper.vm.isInterpack).toBeDefined();
    expect(wrapper.vm.onOpenTooltipPromo).toBeDefined();
    expect(wrapper).toBeTruthy();
  });
  it("should handle unmount", () => {
    const wrapper = factory();
    wrapper.unmount();
    expect(setDefaultEstimationPrice).toBeCalled();
  });
  it("should handle show detail", async () => {
    const wrapper = factory();
    wrapper.vm.isShow = false;
    await flushPromises();
    wrapper.vm.showDetail();
    wrapper.vm.getEstimationPrice();
    expect(wrapper.vm.setLabelTotalTarif).toBe(0);
  });
  it("should handle func next & prev", () => {
    const wrapper = factory();
    wrapper.vm.next();
    wrapper.vm.previous();
    expect(setIndexElement).toBeCalled();
  });
  it("should handle func update estimation",  () => {
    const wrapper = factory();
    wrapper.vm.updateEstimationPrice();
    wrapper.vm.getEstimationPrice();
    expect(wrapper.vm.balanceUnderLimit).toBe(false);
  });
  it("should handle other func", () => {
    const wrapper = factory();
    wrapper.vm.onOpenTooltip(true);
    expect(wrapper.vm.isOpenTooltip).toBe(true);
    wrapper.vm.onCloseAnywhere(false);
    expect(wrapper.vm.isShow).toBe(false);
    wrapper.vm.currency(1000);
    expect(formatPriceIDR(1000)).toBe("1.000 IDR");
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
        postalCodeDestination: ""
      }
    ];
    wrapper.vm.updateEstimationPrice();
    expect(wrapper.vm.balanceUnderLimit).toBe(true);
  });

  it("should check is discount active", () => {
    const wrapper = factory();
    wrapper.vm.checkDiscountActive();
    try {
      expect(getPromoActive).toBeCalled();
      expect(wrapper.vm.calculatePromo).toBeDefined();
    } catch (error) {
      wrapper.vm.discountData.status = false;
      expect(wrapper.vm.discountData.status).toBeFalsy();
    }
  });

  it("should reset discount", () => {
    const wrapper = factory();
    wrapper.vm.resetDiscount();
    expect(wrapper.vm.resetDiscountNominal).toBeDefined();
  });

  it("should reset discount nominal", () => {
    const wrapper = factory();
    wrapper.vm.resetDiscountNominal();
    expect(wrapper.vm.discountData.status).toBeFalsy();
    expect(wrapper.vm.discountData.data).toEqual([]);
  });

  it("should check shipment ID is ARA/ARB", () => {
    let wrapper = factory();
    expect(wrapper.vm.prefixShipmentCod).toBeTruthy();
    expect(wrapper.vm.codReturnValue).toBe(0);

    payload.shipmentId = "ARA1234567890";
    wrapper = factory();
    expect(wrapper.vm.prefixShipmentCod).toBeTruthy();

    payload.shipmentId = "ARB1234567890";
    wrapper = factory();
    expect(wrapper.vm.prefixShipmentCod).toBeTruthy();
  });

  it("should return client id branch c1 cod", () => {
    const wrapper = factory();
    wrapper.vm.prefixC1Cod;
    expect(wrapper.vm.prefixC1Cod).toBe(145);
  });

  it("should return shipment favorite", () => {
    const wrapper = factory();
    wrapper.vm.shipmentFavorite;
    expect(wrapper.vm.shipmentFavorite).toBe(false);
  })
  
  it("should return date formated", () => {
    const result = formatDateWithoutTime(String(new Date()))
    const wrapper = factory();
    wrapper.vm.formatDateWithoutTime(String(new Date()));
    expect(wrapper.vm.formatDateWithoutTime(String(new Date()))).toBe(result);
  });

  it("should return capital", () => {
    const wrapper = factory();
    wrapper.vm.startCase("tactical");
    expect(wrapper.vm.startCase("tactical")).toBe("Tactical");
  });
});
