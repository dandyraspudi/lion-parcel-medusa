/* eslint-disable @typescript-eslint/camelcase */
import { flushPromises, mount } from "@vue/test-utils";
import Add from "@/app/ui/views/commission-configuration/booking-commission/booking-commission-form/booking-commission-add.vue";
import Edit from "@/app/ui/views/commission-configuration/booking-commission/booking-commission-form/booking-commission-edit.vue";
import Rules from "@/app/ui/views/commission-configuration/booking-commission/booking-commission-form/booking-commission-form-commission-rules.vue";
import Criteria from "@/app/ui/views/commission-configuration/booking-commission/booking-commission-form/booking-commission-form-criteria-booking.vue";
import Tier from "@/app/ui/views/commission-configuration/booking-commission/booking-commission-form/booking-commission-form-tier-calculation.vue";
import ShipmentId from "@/app/ui/views/commission-configuration/booking-commission/booking-commission-form/component-select-shipment-id.vue";
import {
  addBookingCommission,
  fetchListShipmentPrefix,
  setBookingCommissionForm
} from "../../../mocks/controllers/booking-commission-controller";
import { BookingCommissionController } from "@/app/ui/controllers/BookingCommissionControllers";
import {
  BookingCommissionCalculationTier,
  BookingCommissionDetail
} from "@/domain/entities/BookingCommission";
import {
  COMMISSION_FOR_OPTIONS,
  TIER_BASE_OPTIONS,
  PRICE_TIER_REFERENCE_OPTIONS,
  PRICE_REFERENCE_OPTIONS,
  COMMISSION_TYPE_OPTIONS,
  COMMISSION_QUANTIFIER_OPTIONS,
  COMMISSION_BOOKING_SOURCE,
  COMMISSION_FOR_CLIENT_OPTIONS
} from "@/app/ui/views/commission-configuration/booking-commission/BookingCommissionUtils";
import { getCityList } from "../../../mocks/controllers/location-controller";
import debounce from "lodash/debounce";
import { getProductsDelivery } from "../../../mocks/controllers/booking-controllers";
import { getCommodityList } from "../../../mocks/controllers/commodity-controller";
import { BookingController } from "@/app/ui/controllers/BookingController";
import {
  ProductDelivery,
  ProductDeliveryData
} from "@/domain/entities/Booking";
import { Pagination } from "@/domain/entities/Pagination";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { CityData } from "@/domain/entities/Location";

describe("Test booking commission Add", () => {
  let wrapper = mount(Add);

  it("will be render", async () => {
    expect(wrapper).toBeDefined();
  });

  it("should be trigger beforeRouteLeave when leave router", async () => {
    // to other than login
    const to: any = {};
    const from = {};
    const next = jest.fn();
    await Add.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalledWith(false);

    // to route without process
    wrapper.vm.answerLeavingPage = true;
    await Add.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalledWith(false);
    wrapper.vm.answerLeavingPage = false;

    // to login
    to.name = "login";
    await Add.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalledWith(false);
  });

  it("should be defined variable", () => {
    expect(wrapper.vm.form).toBeDefined();
    expect(wrapper.vm.leavePageConfirmation).toBeDefined();
    expect(wrapper.vm.saveConfirmation).toBeDefined();
    expect(wrapper.vm.answerLeavingPage).toBeDefined();
    expect(wrapper.vm.validCalculationTier).toBeDefined();
  });

  it("should be render booking commision form", () => {
    expect(setBookingCommissionForm).toHaveBeenCalled();
  });

  it("should be render leave page", () => {
    wrapper.vm.onLeavePage();
    expect(wrapper.vm.answerLeavingPage).toBeTruthy();
    wrapper.vm.closeSaveConfirmation();
    expect(wrapper.vm.saveConfirmation).toBeFalsy();
    wrapper.vm.closeSuccessSave();
    expect(wrapper.vm.answerLeavingPage).toBeTruthy();
    expect(wrapper.vm.isFormValid).toBeFalsy();
    wrapper.vm.onSaveForm();

    wrapper.vm.validCalculationTier = true;
    BookingCommissionController.bookingCommissionForm = new BookingCommissionDetail(
      {
        commissionId: 1,
        commissionCode: "MOCK",
        commissionBookingSource: "MOCK",
        commissionFor: "MOCK",
        commissionShipmentId: [1, 2, 3],
        commissionOriginCity: "MOCK",
        commissionDestinationCity: "MOCK",
        commissionProduct: "MOCK",
        commissionCommodity: "MOCK",
        commissionTierBase: "MOCK",
        commissionPriceTierReference: "MOCK",
        commissionPriceReference: "MOCK",
        commissionType: "MOCK",
        commissionQuantifier: "MOCK",
        commissionStatus: "MOCK",
        commissionCreatedAt: new Date().toISOString(),
        commissionCreatedBy: "MOCK",
        commissionUpdatedAt: new Date().toISOString(),
        commissionUpdatedBy: "MOCK",
        commissionCalculationTier: [
          new BookingCommissionCalculationTier({
            tier: 1,
            startAmount: "MOCK",
            endAmount: "MOCK",
            commissionAmount: "115.25"
          })
        ]
      }
    );
    wrapper = mount(Add);
    expect(!!wrapper.vm.isFormValid).toBeTruthy();
    wrapper.vm.onSaveForm();
    expect(wrapper.vm.saveConfirmation).toBeTruthy();
  });

  it("should be valid shipment", () => {
    expect(wrapper.vm.isShipmentIdValid).toBeTruthy();
    BookingCommissionController.bookingCommissionForm.commissionBookingSource =
      "pos";
    BookingCommissionController.bookingCommissionForm.commissionFor =
      "shipment";
    BookingCommissionController.bookingCommissionForm.commissionShipmentId = [
      1
    ];
    expect(wrapper.vm.isShipmentIdValid).toBeTruthy();
  });

  it("should be price tier valid", () => {
    BookingCommissionController.bookingCommissionForm.commissionTierBase =
      "chargeable_weight";
    expect(wrapper.vm.isCommissionPriceTierReferenceValid).toBeTruthy();

    BookingCommissionController.bookingCommissionForm.commissionPriceTierReference =
      "MOCK";
    expect(wrapper.vm.isCommissionPriceTierReferenceValid).toEqual("MOCK");
  });

  it("should be quantifier and price valid", () => {
    BookingCommissionController.bookingCommissionForm.commissionType = "per_kg";
    BookingCommissionController.bookingCommissionForm.commissionType = "flat";
    expect(
      wrapper.vm.isCommissionQuantifierAndPriceReferenceValid
    ).toBeTruthy();

    BookingCommissionController.bookingCommissionForm.commissionQuantifier =
      "MOCK";
    BookingCommissionController.bookingCommissionForm.commissionPriceReference =
      "MOCK";
    expect(
      wrapper.vm.isCommissionQuantifierAndPriceReferenceValid
    ).toBeTruthy();
  });

  it("should be save", () => {
    wrapper.vm.saveBookingCommission();
    expect(addBookingCommission).toHaveBeenCalled();
  });

  it("should be commision options", () => {
    BookingCommissionController.bookingCommissionForm.commissionFor =
      "shipment";
    wrapper = mount(Add);
    expect(COMMISSION_FOR_OPTIONS.length).toEqual(4);
    expect(wrapper.vm.commissionForName).toEqual("Booking Shipment");
  });
});

describe("Test booking commission Edit", () => {
  let wrapper = mount(Edit);

  it("will be render", async () => {
    expect(wrapper).toBeDefined();
  });

  it("should be trigger beforeRouteLeave when leave router", async () => {
    // to other than login
    const to: any = {};
    const from = {};
    const next = jest.fn();
    await Edit.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalledWith(false);

    // to route without process
    wrapper.vm.answerLeavingPage = true;
    await Edit.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalledWith(false);
    wrapper.vm.answerLeavingPage = false;

    // to login
    to.name = "login";
    await Edit.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalledWith(false);
  });

  it("should be defined variable", () => {
    expect(wrapper.vm.form).toBeDefined();
    expect(wrapper.vm.leavePageConfirmation).toBeDefined();
    expect(wrapper.vm.saveConfirmation).toBeDefined();
    expect(wrapper.vm.answerLeavingPage).toBeDefined();
    expect(wrapper.vm.validCalculationTier).toBeDefined();
  });

  it("should be render booking commision form", () => {
    expect(setBookingCommissionForm).toHaveBeenCalled();
  });

  it("should be render leave page", () => {
    wrapper.vm.onLeavePage();
    expect(wrapper.vm.answerLeavingPage).toBeTruthy();
    wrapper.vm.closeSaveConfirmation();
    expect(wrapper.vm.saveConfirmation).toBeFalsy();
    wrapper.vm.closeSuccessSave();
    expect(wrapper.vm.answerLeavingPage).toBeTruthy();
    expect(wrapper.vm.isFormValid).toBeFalsy();
    wrapper.vm.onSaveForm();

    wrapper.vm.validCalculationTier = true;
    BookingCommissionController.bookingCommissionForm = new BookingCommissionDetail(
      {
        commissionId: 1,
        commissionCode: "MOCK",
        commissionBookingSource: "MOCK",
        commissionFor: "MOCK",
        commissionShipmentId: [1, 2, 3],
        commissionOriginCity: "MOCK",
        commissionDestinationCity: "MOCK",
        commissionProduct: "MOCK",
        commissionCommodity: "MOCK",
        commissionTierBase: "MOCK",
        commissionPriceTierReference: "MOCK",
        commissionPriceReference: "MOCK",
        commissionType: "MOCK",
        commissionQuantifier: "MOCK",
        commissionStatus: "MOCK",
        commissionCreatedAt: new Date().toISOString(),
        commissionCreatedBy: "MOCK",
        commissionUpdatedAt: new Date().toISOString(),
        commissionUpdatedBy: "MOCK",
        commissionCalculationTier: [
          new BookingCommissionCalculationTier({
            tier: 1,
            startAmount: "MOCK",
            endAmount: "MOCK",
            commissionAmount: "115.35"
          })
        ]
      }
    );
    wrapper = mount(Edit);
    expect(!!wrapper.vm.isFormValid).toBeTruthy();
    wrapper.vm.onSaveForm();
    expect(wrapper.vm.saveConfirmation).toBeTruthy();
  });

  it("should be valid shipment", () => {
    expect(wrapper.vm.isShipmentIdValid).toBeTruthy();
    BookingCommissionController.bookingCommissionForm.commissionBookingSource =
      "pos";
    BookingCommissionController.bookingCommissionForm.commissionFor =
      "shipment";
    BookingCommissionController.bookingCommissionForm.commissionShipmentId = [
      1
    ];
    expect(wrapper.vm.isShipmentIdValid).toBeTruthy();
  });

  it("should be price tier valid", () => {
    BookingCommissionController.bookingCommissionForm.commissionTierBase =
      "chargeable_weight";
    expect(wrapper.vm.isCommissionPriceTierReferenceValid).toBeTruthy();

    BookingCommissionController.bookingCommissionForm.commissionPriceTierReference =
      "MOCK";
    expect(wrapper.vm.isCommissionPriceTierReferenceValid).toEqual("MOCK");
  });

  it("should be quantifier and price valid", () => {
    BookingCommissionController.bookingCommissionForm.commissionType = "per_kg";
    BookingCommissionController.bookingCommissionForm.commissionType = "flat";
    expect(
      wrapper.vm.isCommissionQuantifierAndPriceReferenceValid
    ).toBeTruthy();

    BookingCommissionController.bookingCommissionForm.commissionQuantifier =
      "MOCK";
    BookingCommissionController.bookingCommissionForm.commissionPriceReference =
      "MOCK";
    expect(
      wrapper.vm.isCommissionQuantifierAndPriceReferenceValid
    ).toBeTruthy();
  });

  it("should be save", () => {
    wrapper.vm.saveBookingCommission();
    expect(addBookingCommission).toHaveBeenCalled();
  });

  it("should be commision options", () => {
    BookingCommissionController.bookingCommissionForm.commissionFor =
      "shipment";
    wrapper = mount(Edit);
    expect(COMMISSION_FOR_OPTIONS.length).toEqual(4);
    expect(wrapper.vm.commissionForName).toEqual("Booking Shipment");
  });
});

describe("Test booking commission Rules", () => {
  let wrapper = mount(Rules, {
    props: {
      formType: "Add"
    }
  });

  it("will be render", async () => {
    expect(wrapper).toBeDefined();
  });

  it("should be select tier", () => {
    expect(TIER_BASE_OPTIONS.length).toEqual(3);
    wrapper.vm.onOpenSelectTierBase();
    expect(wrapper.vm.isOpenSelectTierBase).toBeTruthy();
    wrapper.vm.onCloseSelectTierBase();
    expect(wrapper.vm.isOpenSelectTierBase).toBeFalsy();
    wrapper.vm.onSelectTierBase("Total Base Rate", "total_base_rate");
    expect(wrapper.vm.form.commissionTierBase).toBe("total_base_rate");
    wrapper.vm.onSelectTierBase("Chargeable Weight", "chargeable_weight");
    wrapper.vm.onSelectTierBase("", "");
    expect(wrapper.vm.form.commissionPriceTierReference).toBe("");
  });

  it("should be select tier reference", async () => {
    expect(PRICE_TIER_REFERENCE_OPTIONS.length).toEqual(3);
    BookingCommissionController.bookingCommissionForm.commissionBookingSource =
      "client";
    BookingCommissionController.bookingCommissionForm.commissionFor = "manual";
    wrapper = mount(Rules, {
      props: {
        formType: "Add"
      }
    });
    expect(wrapper.vm.priceTierReferenceOptions.length).toEqual(2);

    BookingCommissionController.bookingCommissionForm.commissionBookingSource =
      "pos";
    BookingCommissionController.bookingCommissionForm.commissionFor = "manual";
    wrapper = mount(Rules, {
      props: {
        formType: "Add"
      }
    });
    expect(wrapper.vm.priceTierReferenceOptions.length).toEqual(2);

    BookingCommissionController.bookingCommissionForm.commissionBookingSource =
      "";
    BookingCommissionController.bookingCommissionForm.commissionFor = "";
    wrapper = mount(Rules, {
      props: {
        formType: "Add"
      }
    });
    expect(wrapper.vm.priceTierReferenceOptions.length).toEqual(3);

    wrapper.vm.onOpenSelectPriceTierReference();
    expect(wrapper.vm.isOpenSelectPriceTierReference).toBeTruthy();
    wrapper.vm.onCloseSelectPriceTierReference();
    expect(wrapper.vm.isOpenSelectPriceTierReference).toBeFalsy();
    wrapper.vm.onSelectPriceTierReference("Retail", "retail");
    expect(wrapper.vm.form.commissionPriceTierReference).toBe("retail");
  });

  it("should be select commission reference", async () => {
    expect(PRICE_REFERENCE_OPTIONS.length).toEqual(3);
    BookingCommissionController.bookingCommissionForm.commissionBookingSource =
      "client";
    BookingCommissionController.bookingCommissionForm.commissionFor = "manual";
    wrapper = mount(Rules, {
      props: {
        formType: "Add"
      }
    });
    expect(wrapper.vm.priceCommissionReferenceOptions.length).toEqual(2);

    BookingCommissionController.bookingCommissionForm.commissionBookingSource =
      "pos";
    BookingCommissionController.bookingCommissionForm.commissionFor = "manual";
    wrapper = mount(Rules, {
      props: {
        formType: "Add"
      }
    });
    expect(wrapper.vm.priceCommissionReferenceOptions.length).toEqual(2);

    BookingCommissionController.bookingCommissionForm.commissionBookingSource =
      "";
    BookingCommissionController.bookingCommissionForm.commissionFor = "";
    wrapper = mount(Rules, {
      props: {
        formType: "Add"
      }
    });
    expect(wrapper.vm.priceCommissionReferenceOptions.length).toEqual(3);

    wrapper.vm.onOpenSelectPriceCommissionReference();
    expect(wrapper.vm.isOpenSelectPriceCommissionReference).toBeTruthy();
    wrapper.vm.onCloseSelectPriceCommissionReference();
    expect(wrapper.vm.isOpenSelectPriceCommissionReference).toBeFalsy();
    wrapper.vm.onSelectPriceCommissionReference("Retail", "retail");
    expect(wrapper.vm.form.commissionPriceReference).toBe("retail");
  });

  it("should be select commission type options", async () => {
    expect(COMMISSION_TYPE_OPTIONS.length).toEqual(4);

    wrapper.vm.onOpenSelectCommissionType();
    expect(wrapper.vm.isOpenSelectCommissionType).toBeTruthy();
    wrapper.vm.onCloseSelectCommissionType();
    expect(wrapper.vm.isOpenSelectCommissionType).toBeFalsy();

    wrapper.vm.onSelectCommissionType("Persentase", "percentage");
    BookingCommissionController.bookingCommissionForm.commissionType =
      "percentage";
    wrapper = mount(Rules, {
      props: {
        formType: "Add"
      }
    });
    expect(wrapper.vm.form.commissionType).toBe("percentage");
    expect(
      wrapper.vm.isCommissionQuantifierAndPriceReferenceMandatory
    ).toBeTruthy();

    wrapper.vm.onSelectCommissionType("Per KG", "per_kg");
    wrapper.vm.onSelectCommissionType("Flat", "flat");
    wrapper.vm.onSelectCommissionType("", "");
    expect(wrapper.vm.form.commissionPriceReference).toBe("");
    expect(wrapper.vm.form.commissionQuantifier).toBe("");
  });

  it("should be select quantifier", async () => {
    expect(COMMISSION_QUANTIFIER_OPTIONS.length).toEqual(5);

    wrapper.vm.onOpenSelectCommissionQuantifier();
    expect(wrapper.vm.isOpenSelectCommissionQuantifier).toBeTruthy();
    wrapper.vm.onCloseSelectCommissionQuantifier();
    expect(wrapper.vm.isOpenSelectCommissionQuantifier).toBeFalsy();
    wrapper.vm.onSelectCommissionQuantifier("Publish Rate", "publish_rate");
    expect(wrapper.vm.form.commissionQuantifier).toBe("publish_rate");
  });

  it("should return commission source retail", () => {
    wrapper.vm.form.commissionBookingSource = "client"
    wrapper.vm.form.commissionFor = "manual"

    wrapper.vm.commissionSourceFor({
      value: "retail"
    });

    expect(wrapper.vm.commissionSourceFor({
      value: "retail"
    })).toBe(false)
  })

  it("should return commission source client", () => {
    wrapper.vm.form.commissionBookingSource = "client"
    wrapper.vm.form.commissionFor = "manual"

    wrapper.vm.commissionSourceFor({
      value: "client"
    });

    expect(wrapper.vm.commissionSourceFor({
      value: "retail"
    })).toBe(false)
  })

  it("should get Price Tier Reference Options", () => {
    wrapper.vm.form.commissionBookingSource = "client"
    wrapper.vm.form.commissionFor = "manual"
    wrapper.vm.priceTierReferenceOptions
    const result = PRICE_TIER_REFERENCE_OPTIONS.filter((item: any) => item.value !== "retail");
    expect(wrapper.vm.priceTierReferenceOptions).toEqual(result)
  })

  it("should get Price Commission Reference Options", () => {
    wrapper.vm.form.commissionBookingSource = "client"
    wrapper.vm.form.commissionFor = "manual"
    wrapper.vm.priceCommissionReferenceOptions
    PRICE_REFERENCE_OPTIONS.filter((item: any) => item.value !== "retail");
    expect(wrapper.vm.priceCommissionReferenceOptions).toEqual([{
        name: "Pilih harga acuan",
        value: ""
      },
      {
        name: "Retail",
        value: "retail"
      },
      {
        name: "Client",
        value: "client"
      }])
  })

});

describe("Test booking commission Criteria", () => {
  let wrapper = mount(Criteria, {
    props: {
      formType: "Add"
    }
  });

  it("will be render", async () => {
    expect(wrapper).toBeDefined();
  });

  it("should be select source options", () => {
    expect(COMMISSION_BOOKING_SOURCE.length).toEqual(3);
    wrapper.vm.onOpenSelectBookingSource();
    expect(wrapper.vm.isOpenSelectBookingSource).toBeTruthy();
    wrapper.vm.onCloseSelectBookingSource();
    expect(wrapper.vm.isOpenSelectBookingSource).toBeFalsy();

    wrapper.vm.onSelectBookingSource("POS", "pos");
    expect(wrapper.vm.form.commissionBookingSource).toBe("pos");
    expect(wrapper.vm.form.commissionFor).toBe("");
  });

  it("should be select commision for", async () => {
    wrapper.vm.onSelectBookingSource("POS", "pos");
    expect(COMMISSION_FOR_OPTIONS.length).toEqual(4);
    wrapper.vm.onSelectBookingSource("Client", "client");
    expect(COMMISSION_FOR_CLIENT_OPTIONS.length).toEqual(2);

    wrapper.vm.onOpenSelectCommissionFor();
    expect(wrapper.vm.isOpenSelectCommissionFor).toBeTruthy();
    wrapper.vm.onCloseSelectCommissionFor();
    expect(wrapper.vm.isOpenSelectCommissionFor).toBeFalsy();
    wrapper.vm.onSelectCommissionFor("Booking Shipment", "shipment");
    expect(wrapper.vm.form.commissionFor).toBe("shipment");
    expect(wrapper.vm.form.commissionPriceTierReference).toBe("");
    expect(wrapper.vm.form.commissionPriceReference).toBe("");
    expect(wrapper.vm.form.commissionShipmentId.length).toEqual(0);
  });

  it("should be select origin & destination", async () => {
    LocationController.cityData.cityData = [
      new CityData({
        id: 1,
        name: "MOCK",
        isActive: "MOCK",
        code: "MOCK",
        timezone: "MOCK",
        freeTradeZone: "MOCK",
        countryId: 1,
        originTransit: "MOCK",
        destinationTransit: "MOCK",
        createdBy: "MOCK",
        updatedBy: "MOCK",
        createdAt: "MOCK",
        updateAt: "MOCK",
        originCodeTransit: "MOCK",
        destinationCodeTransit: "MOCK",
        minimalSla: 1,
        maximalSla: 1,
        sundayDelivery: "MOCK",
        codeNameCity: "MOCK"
      })
    ];
    wrapper = mount(Criteria, {
      props: {
        formType: "Add"
      }
    });
    wrapper.vm.filterCity("");
    debounce(getCityList, 500);
    expect(wrapper.vm.cityOptions.length).toEqual(2);
    expect(wrapper.vm.isLoading).toBeFalsy();
  });

  it("should be select product", async () => {
    BookingController.productsDelivery = new ProductDelivery(
      new Pagination(1, 10),
      [
        new ProductDeliveryData({
          id: 1,
          name: "MOCK",
          status: "MOCK"
        })
      ]
    );
    wrapper = mount(Criteria, {
      props: {
        formType: "Add"
      }
    });
    wrapper.vm.filterProduct("");
    debounce(getProductsDelivery, 500);
    expect(wrapper.vm.productOptions.length).toEqual(2);
    expect(wrapper.vm.isLoadingProduct).toBeFalsy();
  });

  it("should be select commodity", async () => {
    wrapper.vm.filterCommodity("");
    debounce(getCommodityList, 500);
    expect(wrapper.vm.commodityOptions.length).toEqual(3);
    expect(wrapper.vm.isLoadingCommodity).toBeFalsy();
  });

  it("should be shipment id mandatory", async () => {
    BookingCommissionController.bookingCommissionForm.commissionShipmentId = [
      1
    ];
    BookingCommissionController.bookingCommissionForm.commissionBookingSource =
      "pos";
    BookingCommissionController.bookingCommissionForm.commissionFor =
      "shipment";
    wrapper = mount(Criteria, {
      props: {
        formType: "Add"
      }
    });
    expect(wrapper.vm.isShipmentIdMandatory).toBeTruthy();
  });
});

describe("Test booking commission Criteria", () => {
  let wrapper = mount(Tier, {
    props: {
      formType: "Add",
      isValid: true
    }
  });

  it("will be render", async () => {
    expect(wrapper).toBeDefined();
  });

  it("should be get start end amount type", async () => {
    BookingCommissionController.bookingCommissionForm.commissionTierBase =
      "total_base_rate";
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.startEndAmountType).toMatchObject({
      prefix: "IDR"
    });

    BookingCommissionController.bookingCommissionForm.commissionTierBase =
      "chargeable_weight";
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.startEndAmountType).toMatchObject({
      suffix: "Kg"
    });

    BookingCommissionController.bookingCommissionForm.commissionTierBase = "";
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.startEndAmountType).toMatchObject({});
  });

  it("should be get commision amount type", async () => {
    BookingCommissionController.bookingCommissionForm.commissionType =
      "percentage";
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.commissionAmountType).toMatchObject({
      suffix: "%"
    });

    BookingCommissionController.bookingCommissionForm.commissionType = "flat";
    BookingCommissionController.bookingCommissionForm.commissionType = "per_kg";
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.commissionAmountType).toMatchObject({
      prefix: "IDR"
    });

    BookingCommissionController.bookingCommissionForm.commissionType = "";
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.commissionAmountType).toMatchObject({});
  });

  it("should be format value", async () => {
    expect(wrapper.vm.formatNumber("1000000001")).toBe("1.000.000.001");
    expect(wrapper.vm.formatNumber("10000")).toBe("10.000");

    BookingCommissionController.bookingCommissionForm.commissionType =
      "percentage";
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.formatCommissionAmount("101")).toBe("101");
    expect(wrapper.vm.formatCommissionAmount("90")).toBe("90");

    BookingCommissionController.bookingCommissionForm.commissionType = "flat";
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.formatCommissionAmount("1000001")).toBe("1.000.001");

    expect(wrapper.vm.parseToNumber("100.000")).toBe(100000);
  });

  it("should be get error commision", async () => {
    BookingCommissionController.bookingCommissionForm.commissionType = "flat";
    BookingCommissionController.bookingCommissionForm.commissionCalculationTier = [
      new BookingCommissionCalculationTier({
        commissionAmount: "10000000"
      })
    ];
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.isErrorCommissionAmount(0)).toBeTruthy();

    BookingCommissionController.bookingCommissionForm.commissionType =
      "percentage";
    BookingCommissionController.bookingCommissionForm.commissionCalculationTier = [
      new BookingCommissionCalculationTier({
        commissionAmount: "101.25"
      })
    ];
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.isErrorCommissionAmount(0)).toBeTruthy();
  });

  it("should be get error start end amount", async () => {
    BookingCommissionController.bookingCommissionForm.commissionCalculationTier = [
      new BookingCommissionCalculationTier({
        startAmount: "",
        endAmount: ""
      })
    ];
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.isErrorStartEndAmount(0)).toBeFalsy();

    BookingCommissionController.bookingCommissionForm.commissionCalculationTier = [
      new BookingCommissionCalculationTier({
        startAmount: "100",
        endAmount: "99"
      })
    ];
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.isErrorStartEndAmount(0)).toBeTruthy();
  });

  it("should be get intersect", async () => {
    BookingCommissionController.bookingCommissionForm.commissionCalculationTier = [
      new BookingCommissionCalculationTier({
        startAmount: "90",
        endAmount: "155"
      })
    ];
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.isIntersect("100", 1)).toBeTruthy();

    BookingCommissionController.bookingCommissionForm.commissionCalculationTier = [];
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.isIntersect("100", 1)).toBeFalsy();
  });

  it("should be get error start intersect", async () => {
    BookingCommissionController.bookingCommissionForm.commissionCalculationTier = [
      new BookingCommissionCalculationTier({
        startAmount: "",
        endAmount: ""
      })
    ];
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.isErrorStartIntersection(0)).toBeFalsy();

    BookingCommissionController.bookingCommissionForm.commissionCalculationTier = [
      new BookingCommissionCalculationTier({
        startAmount: "",
        endAmount: "20"
      }),
      new BookingCommissionCalculationTier({
        startAmount: "10",
        endAmount: "15"
      })
    ];
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.isErrorStartIntersection(1)).toBeTruthy();
    expect(wrapper.vm.isErrorStartIntersection(1)).toBeTruthy();
  });

  it("should be get error end intersect", async () => {
    BookingCommissionController.bookingCommissionForm.commissionCalculationTier = [
      new BookingCommissionCalculationTier({
        startAmount: "",
        endAmount: ""
      })
    ];
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.isErrorEndIntersection(0)).toBeFalsy();

    BookingCommissionController.bookingCommissionForm.commissionCalculationTier = [
      new BookingCommissionCalculationTier({
        startAmount: "",
        endAmount: "20"
      }),
      new BookingCommissionCalculationTier({
        startAmount: "10",
        endAmount: "15"
      })
    ];
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.isErrorEndIntersection(1)).toBeFalsy();
  });

  it("should be get calculated tier valid", async () => {
    BookingCommissionController.bookingCommissionForm.commissionCalculationTier = [
      new BookingCommissionCalculationTier({
        startAmount: "",
        endAmount: "",
        commissionAmount: ""
      })
    ];
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.isCalculationTierValid).toBeFalsy();

    BookingCommissionController.bookingCommissionForm.commissionCalculationTier = [
      new BookingCommissionCalculationTier({
        startAmount: "5",
        endAmount: "20",
        commissionAmount: "30"
      }),
      new BookingCommissionCalculationTier({
        startAmount: "10",
        endAmount: "15",
        commissionAmount: "20"
      })
    ];
    wrapper = mount(Tier, {
      props: {
        formType: "Add",
        isValid: true
      }
    });
    expect(wrapper.vm.isCalculationTierValid).toBe("");
  });

  it("should validate start and end value", () => {
    const params = {
      startAmount: "",
      endAmount: ""
    }
    wrapper.vm.validateStartDateEndDate(params)
    expect(wrapper.vm.validateStartDateEndDate(params)).toBe(true);
  });

  it("should validate error sstart and end value", () => {
    wrapper.vm.validateErrorStarDateEndDate(1)
    expect(wrapper.vm.validateErrorStarDateEndDate(1)).toBe(true);
  });

  it("should return max start and end value ", () => {
    wrapper.vm.maxStartEndValue
    expect(wrapper.vm.maxStartEndValue).toBe(1000000000);
  });

  it("should return max scommission value ", () => {
    
    wrapper.vm.maxCommissionValue
    wrapper.vm.form.commissionType = "percentage"
    expect(wrapper.vm.maxCommissionValue).toBe(100);
  });

  it("should return string to number", () => {
    wrapper.vm.stringToNumber("1.200.000")
    expect(wrapper.vm.stringToNumber("1.200.000")).toBe(0);
  });
});

describe("Test booking commission Criteria", () => {
  const wrapper = mount(ShipmentId, {
    props: {
      modelValue: [
        {
          value: "MOCK"
        }
      ],
      disabled: false
    }
  });

  it("will be render", async () => {
    expect(wrapper).toBeDefined();
  });

  it("should be change radio button", async () => {
    wrapper.vm.radioValue = "ALL";
    wrapper.vm.onChangeRadioValue();
    wrapper.vm.radioValue = "CUSTOM";
    wrapper.vm.onChangeRadioValue();
  });

  it("should be fetch shipment id", async () => {
    wrapper.vm.fetchShipmentId();
    expect(wrapper.vm.shipmentIdLoading).toBeTruthy();
    await flushPromises();
    expect(fetchListShipmentPrefix).toHaveBeenCalled();
    expect(wrapper.vm.shipmentIdOptions.length).toEqual(1);
    expect(wrapper.vm.shipmentIdLoading).toBeFalsy();
  });

  it("should be remove select", async () => {
    wrapper.vm.removeSelect({ value: "MOCK" });
    expect(wrapper.vm.props.modelValue.length).toEqual(0);
  });
});
