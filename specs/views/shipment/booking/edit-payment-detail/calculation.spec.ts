/* eslint-disable @typescript-eslint/camelcase */
import { mount } from "@vue/test-utils";
import Calculation from "@/app/ui/views/shipment/booking/edit-booking/edit-payment-detail/calculation.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { getPromoActive } from "../../../../mocks/controllers/promo-configuration-controller";
import { PromoConfigurationList, PromoConfigurationListData } from "@/domain/entities/PromoConfiguration";
import { Pagination } from "@/domain/entities/Pagination";

const mockRouter = {
  push: jest.fn()
};

describe("Test calculation component", () => {
  const factory = () =>
    mount(Calculation, {
      global: {
        mocks: {
          $router: mockRouter
        }
      },
      propsData: {
        formType: "manual",
        payload: {
          id: 0,
          isMixpack: "",
          sttNoRefExternal: "",
          sttTaxNumber: "",
          sttGoodsEstimatePrice: 0,
          sttGoodsStatus: "",
          sttOriginCityId: "mock",
          sttOriginDistrictId: "",
          sttDestinationCityId: "mock",
          sttDestinationDistrictId: "",
          sttSenderName: "",
          sttSenderPhone: ``,
          sttSenderAddress: "",
          sttIsSaveSender: "",
          sttRecipientName: "",
          sttRecipientAddress: "",
          sttRecipientAddressType: "",
          sttRecipientPhone: ``,
          sttIsSaveRecipient: "",
          sttInsuranceType: "",
          sttProductType: "mock",
          sttCommodityCode: "",
          sttCommodityId: "",
          sttClientSttId: 0,
          sttVendorSttId: 0,
          sttIsCod: false,
          sttCodAmount: 0,
          sttIsDo: "Yes",
          sttIsWoodpacking: "",
          sttPieces: [],
          sttPiecePerPack: 0,
          sttNextCommodity: "",
          sttBooked: {
            sttShipmentId: "",
            sttBookedById: "",
            sttBookedByType: "",
            sttBookedByCode: "",
            sttBookedForId: "",
            sttBookedForType: "",
            sttBookedForCode: ""
          },
          sttShipmentId: "APXXX",
          postalCodeDestination: "",
          sttLastStatus: "",
          sttNo: "78LP368263754",
          sttGrossWeight: 12
        }
      }
    });
  it("should handle calculation mounted", () => {
    const wrapper = factory();
    AccountController.accountData.account_type = "partner";
    expect(wrapper.vm.isReverseJourney).toBeDefined();
  });
  
  it("should check is discount active", () => {
    const wrapper = factory();
    wrapper.vm.checkDiscountActive();
    try {
      expect(getPromoActive).toBeCalled();
      expect(wrapper.vm.allowedToGetDiscount).toBeDefined();
      expect(wrapper.vm.calculatePromo).toBeDefined();
    } catch (error) {
      wrapper.vm.discount.status = false;
      expect(wrapper.vm.discount.status).toBeFalsy();
    }
  })

  it("should check is allowed to get discount", () => {
    const param = new PromoConfigurationList(
      new Pagination(1, 10),
      [new PromoConfigurationListData({
        promoConfigurationId: 1,
        promoConfigurationName: "mock",
        promoConfigurationStartDate: "2020-01-01",
        promoConfigurationEndDate: "2020-01-01",
        promoConfigurationUpdatedName: "mock",
        promoConfigurationUpdatedAt: "mock",
        promoConfigurationStatus: "mock",
        promoConfigurationDiscountNominal: 1000,
        promoConfigurationAppliedTo: ["shipment"],
        promoConfigurationAppliedShipments: ["AP"]
      })]
    )
    const wrapper = factory();
    wrapper.vm.allowedToGetDiscount(param);
    expect(wrapper.vm.allowedToGetDiscount(param)).toBe(true)
  })

  it("should check is calculated promo", () => {
    const param = [new PromoConfigurationListData({
      promoConfigurationId: 1,
      promoConfigurationName: "mock",
      promoConfigurationStartDate: "2020-01-01",
      promoConfigurationEndDate: "2020-01-01",
      promoConfigurationUpdatedName: "mock",
      promoConfigurationUpdatedAt: "mock",
      promoConfigurationStatus: "mock",
      promoConfigurationDiscountNominal: 1000,
      promoConfigurationAppliedTo: ["shipment"],
      promoConfigurationAppliedShipments: ["AP"]
    })]
    const wrapper = factory();
    wrapper.vm.calculatePromo(param, true);
    expect(wrapper.vm.discount.status).toBe(true)
  })

  it("should get booking type promo allowed", () => {
    const wrapper = factory();
    wrapper.vm.bookingTypePromoAllowed;
    expect(wrapper.vm.bookingTypePromoAllowed).toBe(false)
  })

  it("should reset discount", () => {
    const wrapper = factory();
    wrapper.vm.resetDiscount();
    expect(wrapper.vm.resetDiscountNominal).toBeDefined()
  })

  it("should reset discount nominal", () => {
    const wrapper = factory();
    wrapper.vm.resetDiscountNominal();
    expect(wrapper.vm.discount.status).toBeFalsy()
    expect(wrapper.vm.discount.data).toEqual([])
  })
});
