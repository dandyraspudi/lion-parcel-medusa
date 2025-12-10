/* eslint-disable @typescript-eslint/camelcase */
import { flushPromises, mount } from "@vue/test-utils";
import CheckTariff from "@/app/ui/views/shipment/booking/edit-booking/edit-payment-detail/check-tariff.vue";
import {
  setDefaultEstimationPrice,
  getEstimationPrice,
  setEstimationPrice
} from "../../../../mocks/controllers/booking-controllers";
import { formatPriceIDR } from "@/app/infrastructures/misc/Utils";

const mockRouter = {
  push: jest.fn()
};

describe("Test check tariff component", () => {
  const factory = () =>
    mount(CheckTariff, {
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
          sttShipmentId: "APXXX",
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
          sttIsCod: true,
          sttIsDfod: true,
          sttCodAmount: 0,
          sttIsDo: "Yes",
          sttIsWoodpacking: "",
          sttPieces: [],
          sttPiecePerPack: 0,
          sttNextCommodity: "",
          sttBooked: {
            sttShipmentId: "APXXX",
            sttBookedById: "",
            sttBookedByType: "",
            sttBookedByCode: "",
            sttBookedForId: "",
            sttBookedForType: "",
            sttBookedForCode: ""
          },
          shipmentReverseJourney: "APXXX",
          postalCodeDestination: "",
          sttLastStatus: "",
          sttNo: "78LP368263754",
          sttGrossWeight: 12
        }
      }
    });
  it("should handle check tariff mounted", () => {
    const wrapper = factory();
    expect(wrapper.vm.dataDetail).toBeDefined();
    expect(wrapper.vm.isProductInterpack).toBeDefined();
    expect(wrapper.vm.isDiscountActive).toBeDefined();
  });
  it("should handle unmount", () => {
    const wrapper = factory();
    wrapper.unmount();
    expect(setDefaultEstimationPrice).toBeCalled();
  });
  it("should handle show detail", () => {
    const wrapper = factory();
    wrapper.vm.isShow = false;
    wrapper.vm.showDetail();
    wrapper.vm.getEstimationPrice();
    expect(wrapper).toBeTruthy();
  });
  it("should handle func update estimation", async () => {
    const wrapper = factory();
    wrapper.vm.updateEstimationPrice();
    wrapper.vm.getEstimationPrice();
    expect(getEstimationPrice).toBeCalled();
  });
  it("should handle function check account", () => {
    const wrapper = factory();
    wrapper.vm.checkAccount(
      { account_type: "internal" },
      { sttBookedByType: "mock", sttBookedById: 1 },
      "ASPUIYI"
    );
    expect(wrapper).toBeTruthy();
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
  it("should handle function reset estimation", () => {
    const wrapper = factory();
    wrapper.vm.resetEstimasiDiscount();
    expect(setEstimationPrice).toBeCalled();
  });

  it("should get cod amount", () => {
    const wrapper = factory();
    wrapper.vm.getCodAmount;
    expect(wrapper.vm.getCodAmount).toBe(0);
  })

  it("should get cod retail", () => {
    const wrapper = factory();
    wrapper.vm.isCodRetail;
    expect(wrapper.vm.isCodRetail).toBe(false);
  })

  it("should get stt cod retail", () => {
    const wrapper = factory();
    wrapper.vm.isSttRetail;
    wrapper.vm.payload.sttNo = "11LP368263754";
    expect(wrapper.vm.isSttRetail).toEqual(["11LP"]);
  })

  it("should get shipment cod prefix", () => {
    const wrapper = factory();
    wrapper.vm.isShipmentCodPrefix;
    expect(wrapper.vm.isShipmentCodPrefix).toBe(false)
  });

  it("should get prefix c1 cod", () => {
    const wrapper = factory();
    wrapper.vm.prefixC1Cod;
    expect(wrapper.vm.prefixC1Cod).toBe(0)
  });

  it("should return shipment favorite", () => {
    const wrapper = factory();
    wrapper.vm.shipmentFavoriteClient;
    expect(wrapper.vm.shipmentFavoriteClient).toBe(false);
  });

  it("should return shipment reverse journey", () => {
    const wrapper = factory();
    wrapper.vm.shipmentFavoriteReverseJourney;
    expect(wrapper.vm.shipmentFavoriteReverseJourney).toBe(true);
  });

  it("should return shipment fav cod", () => {
    const wrapper = factory();
    wrapper.vm.isShipmentFavoriteCOD;
    expect(wrapper.vm.isShipmentFavoriteCOD).toBe(true);
  });

  it("should return shipment fav", () => {
    const wrapper = factory();
    wrapper.vm.shipmentFavorite;
    expect(wrapper.vm.shipmentFavorite).toEqual(["AP"]);
  });
});
