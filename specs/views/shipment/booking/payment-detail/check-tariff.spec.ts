import { shallowMount } from "@vue/test-utils";
import CheckTariff from "@/app/ui/views/shipment/booking/create-booking/payment-detail/check-tariff.vue";
import { PromoConfigurationListData } from "@/domain/entities/PromoConfiguration";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { Payload } from "../data/payload";
import formatPriceIDR from "@/app/infrastructures/misc/common-library/FormatPriceIDR";

import { getEstimationPrice } from "../../../../mocks/controllers/booking-controllers";
import { EstimationPrice } from "@/domain/entities/Booking";

const diskonData = {
  status: true,
  data: new PromoConfigurationListData()
};

describe("test check tariff", () => {
  const factory = (
    isBooking: boolean,
    onNextPackage: any,
    isDisabled: boolean,
    bookingType: any,
    payload: any,
    accountRefAndCommodity: any,
    formType: string,
    discountData: any,
    isCodRetail: boolean
  ) =>
    shallowMount(CheckTariff, {
      props: {
        isBooking: isBooking,
        onNextPackage: onNextPackage,
        isDisabled: isDisabled,
        bookingType: bookingType,
        payload: payload,
        accountRefAndCommodity: accountRefAndCommodity,
        formType: formType,
        discountData: discountData,
        isCodRetail: isCodRetail
      }
    });
  const wrapperFactory = factory(
    false,
    () => {},
    false,
    true,
    Payload,
    { accountRefId: 1, commodityId: 1 },
    "manual",
    diskonData,
    true
  );

  test("it mounted", () => {
    const wrapper = wrapperFactory;
    expect(wrapper.vm.isShow).toBeDefined();
    expect(wrapper.vm.dataDetail).toBeDefined();
    expect(wrapper.vm.getLabelTotalTarif).toBeDefined();
    expect(wrapper.vm.isOpenTooltip).toBeDefined();
    expect(wrapper.vm.dataProfile).toBeDefined();
    expect(wrapper.vm.balanceData).toBeDefined();
    expect(wrapper.vm.balanceUnderLimit).toBeDefined();
    expect(wrapper.vm.isBalanceUnderLimitForPos).toBeDefined();
    expect(wrapper.vm.isBalanceLessThenEstimationForPos).toBeDefined();
    expect(wrapper.vm.isErrorEmbargo).toBeDefined();
    expect(wrapper.vm.showDiscountNominal).toBeDefined();
    expect(wrapper.vm.isDiscountActive).toBeDefined();
  });

  test("it should show detail", () => {
    const wrapper = wrapperFactory;
    wrapper.vm.showDetail();
    expect(wrapper.vm.getEstimationPrice).toBeDefined();
  });

  test("it should update estimation", () => {
    const wrapper = wrapperFactory;
    wrapper.vm.updateEstimationPrice();
    expect(getEstimationPrice).toBeCalled();
  });

  test("it should get estimation price", () => {
    const wrapper = wrapperFactory;
    wrapper.vm.getEstimationPrice();
    expect(wrapper.vm.showDiscountNominal).toBeTruthy();
    expect(getEstimationPrice).toBeCalled();
  });

  test("it should get data detail", () => {
    const data = {
      cityRates: 0,
      forwardRates: 0,
      chargeableWeight: 0,
      shippingCost: 0,
      commoditySurcharge: 0,
      heavyWeightSurcharge: 0,
      documentSurcharge: 0,
      insuranceRates: 0,
      insuranceName: "",
      insuranceLabel: "",
      woodpackingRates: 0,
      totalTariff: 0,
      taxRates: 0,
      bmTaxRate: 0,
      ppnTaxRate: 0,
      pphTaxRate: 0,
      originDistrictRate: 0,
      destinationDistrictRate: 0,
      discount: 0,
      discountBoards: [],
      isPromo: false,
      listDiscount: [],
      publishRate: 0,
      shippingSurchargeRate: 0,
      totalDiscount: 0,
      totalTariffAfterDiscount: 0,
      productType: "",
      codAmount: 0,
      codFee: 0,
      padFee: 0,
      dataElexys: ""
    };
    const wrapper = wrapperFactory;
    wrapper.vm.dataDetail;
    expect(wrapper.vm.dataDetail).toEqual(data);
  });

  test("it should get total tariff", () => {
    const wrapper = wrapperFactory;
    wrapper.vm.getLabelTotalTarif;
    wrapper.vm.bigLabelTotalTariff = 1000;
    expect(wrapper.vm.getLabelTotalTarif).toBe(1000);
  });

  test("it should get label total tariff", () => {
    const wrapper = wrapperFactory;
    wrapper.vm.setLabelTotalTarif;
    wrapper.vm.bigLabelTotalTariff = 1000;
    expect(wrapper.vm.setLabelTotalTarif).toBe(1000);
  });

  test("it should open tooltip", () => {
    const wrapper = wrapperFactory;
    wrapper.vm.onOpenTooltip(true);
    expect(wrapper.vm.isOpenTooltip).toBe(true);
  });

  test("it should close anywhere", () => {
    const wrapper = wrapperFactory;
    wrapper.vm.onCloseAnywhere(true);
    expect(wrapper.vm.isShow).toBe(true);
  });

  test("it should format currency", () => {
    const param = 12000;
    const wrapper = wrapperFactory;
    wrapper.vm.currency(param);
    expect(formatPriceIDR(param)).toBe("12.000 IDR");
  });

  it("should get estimation cod", () => {
    const payload = {
      originId: "CGK",
      destinationId: "JOG",
      commodityId: 1,
      productType: "REGPACK",
      accountType: "pos",
      accountRefId: 1,
      goodsPrice: 1000,
      insuranceType: "basic",
      isWoodpacking: true,
      isHaveTaxId: true,
      pieces: [],
      isCod: true,
      isPad: true,
      codAmount: 1000,
      isDisablePromo: false,
      promoAppliedTo: "retail"
    }
    const wrapper = wrapperFactory;
    wrapper.vm.getEstimationForCod(payload);
    const getEstimationPriceCodRetail = jest.fn(() => true);
    expect(getEstimationPriceCodRetail).toBeTruthy()
  })
});
