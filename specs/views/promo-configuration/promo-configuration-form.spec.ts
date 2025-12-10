import { mount, shallowMount } from "@vue/test-utils";
import PromoConfigurationForm from "@/app/ui/views/promo-configuration/promo-configuration-form/index.vue";
import { LocationController } from "@/app/ui/controllers/LocationController";
import parseInputFloatToFloat from "@/app/infrastructures/misc/common-library/ParseInputFloatToFloat";
import FormatInputFloat from "@/app/infrastructures/misc/common-library/FormatInputFloat";
import formatInputNumberOnly from "@/app/infrastructures/misc/common-library/FormatInputNumberOnly";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import formatInputDecimal from "@/app/infrastructures/misc/common-library/FormatInputDecimal";

import { createPromoConfiguration } from "../../mocks/controllers/promo-configuration-controller";

import {
  closeMessageModal,
  closeErrorMessage,
  showLoading,
  showErrorMessage
} from "../../mocks/controllers/main-app-controller";

import { getCityList } from "../../mocks/controllers/location-controller";
import { NestedCheckboxItem } from "@/domain/entities/MainApp";

const mockRouter = {
  push: jest.fn()
};

const mockRoute = {
  meta: {
    title: "Buat Promo Diskon Baru",
    formType: "add"
  }
};

describe("test promo configuration form", () => {
  const factory = () =>
    mount(PromoConfigurationForm, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: mockRoute
        }
      }
    });

  test("it mounted", () => {
    const wrapper = factory();
    expect(wrapper.vm.form).toBeDefined();
    expect(wrapper.vm.leavePageConfirmation).toBeDefined();
    expect(wrapper.vm.leavePageConfirmation).toBeDefined();
    expect(wrapper.vm.saveConfirmation).toBeDefined();
    expect(wrapper.vm.nextPath).toBeDefined();
    expect(wrapper.vm.answerLeavingPage).toBeDefined();
    expect(wrapper.vm.filterCity).toBeDefined();
    expect(wrapper.vm.cityOptions).toBeDefined();
    expect(wrapper.vm.isLoadingCity).toBeDefined();
    expect(wrapper.vm.propsStartDate).toBeDefined();
    expect(wrapper.vm.propsEndDate).toBeDefined();
    expect(wrapper.vm.listPromoQuantifier).toBeDefined();
    expect(wrapper.vm.formMinimumWeight).toBeDefined();
    expect(wrapper.vm.formMaximumWeight).toBeDefined();
    expect(wrapper.vm.formPromoAmount).toBeDefined();
    expect(wrapper.vm.isFormPromoTypeIsPercentage).toBeDefined();
    expect(wrapper.vm.isFormPromoTypeIsFlat).toBeDefined();
    expect(wrapper.vm.discountValidity).toBeDefined();
    expect(wrapper.vm.weightValidity).toBeDefined();
    expect(wrapper.vm.isFormPromoTypePercentageValid).toBeDefined();
    expect(wrapper.vm.isFormPromoTypeFlatValid).toBeDefined();
    expect(wrapper.vm.isFormValid).toBeDefined();
    expect(wrapper.vm.isFormValid).toBeDefined();
  });

  test("it get title", () => {
    const wrapper = factory();
    expect(wrapper.vm.titlePage).toBe("Buat Promo Diskon Baru");
  });

  test("it get form type", () => {
    const wrapper = factory();
    expect(wrapper.vm.isFormTypeAdd).toBeTruthy();
  });

  test("it should redirect go back", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(`/tarif/promo-configuration`);
  });

  test("it should on leave", () => {
    const wrapper = factory();
    wrapper.vm.onLeavePage();
    wrapper.vm.answerLeavingPage = true;
    expect(wrapper.vm.answerLeavingPage).toBeTruthy();
    expect(mockRouter.push).toHaveBeenCalledWith(`/tarif/promo-configuration`);
  });

  test("it should close success confirmation", () => {
    const wrapper = factory();
    wrapper.vm.onCloseSuccess();
    expect(closeMessageModal).toBeCalled();
    wrapper.vm.answerLeavingPage = true;
    expect(wrapper.vm.answerLeavingPage).toBeTruthy();
    expect(wrapper.vm.goBack).toBeDefined();
  });

  test("it should fetch city", () => {
    const value = "Kebumen";
    const wrapper = factory();
    wrapper.vm.fetchCity(value);
    expect(getCityList).toBeCalled();
  });

  test("it should get city loading", () => {
    LocationController.isLoading = true;
    const wrapper = factory();
    wrapper.vm.isLoadingCity;
    expect(wrapper.vm.isLoadingCity).toBeTruthy();
  });

  test("it should select start date", () => {
    const date = new Date();
    const wrapper = factory();
    wrapper.vm.onSelectStartDate(date);
    expect(wrapper.vm.form.startDate).toBe(date);
  });

  test("it should select end date", () => {
    const date = new Date();
    const wrapper = factory();
    wrapper.vm.onSelectEndDate(date);
    expect(wrapper.vm.form.endDate).toBe(date);
  });

  test("it should get list promo type", () => {
    const list = [
      {
        name: "Percentage",
        value: "percentage"
      },
      {
        name: "Flat",
        value: "flat"
      }
    ];
    const wrapper = factory();
    wrapper.vm.listPromoType;
    expect(wrapper.vm.listPromoType).toEqual(list);
  });

  test("it should select promo type", () => {
    const wrapper = factory();
    wrapper.vm.onSelectPromoType();
    expect(wrapper.vm.form.promoAmount).toBe("");
    expect(wrapper.vm.form.maximumDiscount).toBe("");
    expect(wrapper.vm.form.minimumTransaction).toBe("");
  });

  test("it should get list promo quantifier", () => {
    const list = [
      {
        name: "Total Tariff",
        value: "total_tariff"
      },
      {
        name: "Publish Rate",
        value: "publish_rate"
      },
      {
        name: "Publish Rate + Shipping Surcharge",
        value: "publish_rate,shipping_surcharge"
      },
      {
        name:
          "Publish Rate + Shipping Surcharge + Origin Forward Rate + Destination Forward Rate",
        value:
          "publish_rate,shipping_surcharge,origin_forward_rate,destination_forward_rate"
      }
    ];
    const wrapper = factory();
    wrapper.vm.listPromoQuantifier;
    expect(wrapper.vm.listPromoQuantifier).toEqual(list);
  });

  test("it should get format minimum weight", () => {
    const num = "1.679";
    const wrapper = factory();
    wrapper.vm.formMinimumWeight;
    const result = Number(num);
    expect(result).toBe(1.679);
  });

  test("it should get format maximum weight", () => {
    const num = "1.679";
    const wrapper = factory();
    wrapper.vm.formMaximumWeight;
    const result = Number(num);
    expect(result).toBe(1.679);
  });

  test("it should get form promo amount", () => {
    const num = "1.000";
    const wrapper = factory();
    wrapper.vm.formPromoAmount;
    const result = parseInputFloatToFloat(num);
    expect(result).toBe(1000);
  });

  test("it should get is form promo type is percentage", () => {
    const wrapper = factory();
    wrapper.vm.isFormPromoTypeIsPercentage;
    wrapper.vm.form.promoType.value = "percentage";
    wrapper.vm.listPromoType[0].value = "percentage";
    expect(wrapper.vm.isFormPromoTypeIsPercentage).toBeTruthy();
  });

  test("it should get is form promo type is flat", () => {
    const wrapper = factory();
    wrapper.vm.isFormPromoTypeIsFlat;
    wrapper.vm.form.promoType.value = "flat";
    wrapper.vm.listPromoType[0].value = "flat";
    expect(wrapper.vm.isFormPromoTypeIsFlat).toBeTruthy();
  });

  test("it should format input float", () => {
    const param = "15,555";
    const wrapper = factory();
    wrapper.vm.formatInputFloat(param);
    expect(formatInputDecimal(param)).toBe("15.555");
  });

  test("it should format input number only", () => {
    const param = "15555";
    const wrapper = factory();
    wrapper.vm.formatInputNumberOnly(param);
    expect(formatInputNumberOnly(param)).toBe("15.555");
  });

  test("it should format input number ablze zero", () => {
    const param = "15555";
    const wrapper = factory();
    wrapper.vm.formatInputNumberAbleZero(param);
    expect(formatInputNumberOnly(param, true)).toBe("15.555");
  });

  test("it should get discount validity", () => {
    const wrapper = factory();
    wrapper.vm.discountValidity;
    const result = {
      error: false,
      errorCaption: "Diskon tidak boleh melebihi 100%"
    };
    expect(wrapper.vm.discountValidity).toStrictEqual(result);
  });

  test("it should get weight validity", () => {
    const wrapper = factory();
    wrapper.vm.form.minimumWeight = 15;
    wrapper.vm.form.maximumWeight = 10;
    wrapper.vm.weightValidity;
    const result = {
      error: true,
      errorCaption: "Berat Maksimal harus lebih besar dari Berat Minimal"
    };
    expect(wrapper.vm.weightValidity).toStrictEqual(result);
  });

  test("it should save form", () => {
    const form = {
      promoId: 0,
      promoName: "Diskon",
      originCities: [],
      destinationCities: [],
      products: [],
      minimumWeight: "0",
      maximumWeight: "0",
      startDate: "2020-01-01",
      endDate: "2022-01-01",
      promoType: {
        name: "Flat",
        value: "flat"
      },
      appliedTo: "Retail",
      promoAmount: "1000",
      maximumDiscount: "1000",
      minimumTransaction: "1000",
      promoQuantifier: {
        name: "Total Tariff",
        value: "total_tariff"
      },
      statusPromo: "active"
    };
    const wrapper = factory();
    wrapper.vm.onSaveForm();
    expect(closeMessageModal).toBeCalled();
    expect(closeErrorMessage).toBeCalled();
    expect(showLoading).toBeCalled();
    expect(createPromoConfiguration).toBeCalled();
  });

  test("it should change maximum weight validity", () => {
    const wrapper = factory();
    wrapper.vm.changeMaximumWeightValidity(0);
    expect(wrapper.vm.maximumWeightValidity.error).toBe(true);
    expect(wrapper.vm.maximumWeightValidity.errorCaption).toBe("Berat Maksimal tidak boleh 0")
  });

  test("it should change minimum weight validity", () => {
    const wrapper = factory();
    wrapper.vm.changeMinimumWeightValidity(0);
    expect(wrapper.vm.minimumWeightValidity.error).toBe(true);
    expect(wrapper.vm.minimumWeightValidity.errorCaption).toBe("Berat Minimal tidak boleh 0")
  });

  test("it should split promo config", () => {
    const wrapper = factory();
    wrapper.vm.detailPromoConfigSpliting("CGK,BDO");
    expect(wrapper.vm.detailPromoConfigSpliting("CGK,BDO")).toStrictEqual([{
      name: "CGK",
      value: "CGK"
    }, {
      name: "BDO",
      value: "BDO"
    }]);
  })

  test("it should convert city payload one word", () => {
    const wrapper = factory();
    const cities = ["CGK"];
    wrapper.vm.convertCityPayload(cities, "CGK");
    expect(wrapper.vm.convertCityPayload(cities, "CGK")).toBe("CGK")
  })

  test("it should convert city payload there is strip", () => {
    const wrapper = factory();
    const cities = ["CGK", "JAKARTA"];
    wrapper.vm.convertCityPayload(cities, "CGK");
    expect(wrapper.vm.convertCityPayload(cities, "CGK")).toBe("CGK - JAKARTA")
  })

  test("it should convert city payload all cities", () => {
    const wrapper = factory();
    const cities = ["ALL"];
    wrapper.vm.convertCityPayload(cities, "ALL");
    expect(wrapper.vm.convertCityPayload(cities, "ALL")).toBe("Semua")
  })

  test("should update applied to retail", () => {
    const wrapper = factory();
    wrapper.vm.onUpdateAppliedToRetail(true);
    expect(wrapper.vm.form.appliedToRetail).toBeTruthy();
    wrapper.vm.onUpdateAppliedToRetail(false);
    expect(wrapper.vm.form.appliedToRetail).toBeFalsy();
  })

  test("should update applied to shipment", () => {
    const wrapper = factory();
    wrapper.vm.onCheckAllShipment(true);
    expect(wrapper.vm.form.appliedToShipment.length).toEqual(wrapper.vm.shipmentList.length);
    wrapper.vm.onCheckAllShipment(false);
    expect(wrapper.vm.form.appliedToShipment.length).toEqual(0);

    wrapper.vm.onCheckShipment(new NestedCheckboxItem({keyName: "mock"}))
    expect(wrapper.vm.form.appliedToShipment.length).toEqual(1);
    wrapper.vm.onCheckShipment(new NestedCheckboxItem({keyName: "mock"}))
    expect(wrapper.vm.form.appliedToShipment.length).toEqual(0);
  })

  test("it should get list promo unique", () => {
    const wrapper = factory();
    wrapper.vm.listOfPromoUnique;
    expect(wrapper.vm.listOfPromoUnique).toEqual([{
              name: "Tactical",
              value: "tactical",
            }, {
              name: "Campaign",
              value: "campaign",
            }])
  })
});
