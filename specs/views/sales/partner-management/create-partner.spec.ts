import { mount } from "@vue/test-utils";
import Add from "@/app/ui/views/sales/partner-management/add.vue";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import router from "@/app/ui/router";

import {
  deleteBank,
  setShowAddBank,
  setIsError,
  setErrorCause,
  getListPartnerBank,
  checkReferralCode
} from "../../../mocks/controllers/partner-controller";

import { getCityList } from "../../../mocks/controllers/location-controller";
import {
  getPosList,
  setDefaultPosList
} from "../../../mocks/controllers/pos-controller";

import { ConsolidatorByCityData } from "@/domain/entities/Partner";

router.push = jest.fn();
const mockRouter = {
  push: jest.fn()
};

const mockRoute = {
  meta: {
    form: ""
  }
};

describe("test partner mgt - create", () => {
  const factory = () =>
    mount(Add, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: mockRoute
        }
      }
    });

  it("should show bank", () => {
    PartnerController.showAddBank = true;
    const wrapper = factory();

    expect(wrapper.vm.showAddBank).toBe(true);
  });
  it("should set bank", () => {
    const wrapper = factory();
    wrapper.vm.onShowAddBank(true);
    expect(setShowAddBank).toBeCalled();
  });

  it("should delete bank", () => {
    const wrapper = factory();
    wrapper.vm.onDeleteBank();
    expect(deleteBank).toBeCalled();
  });

  it("should close page", () => {
    const wrapper = factory();
    wrapper.vm.handlerClose();
    expect(wrapper.vm.isEditTerminated).toBe(false);
    expect(wrapper.vm.answer).toBe(true);
  });

  it("should cancel page", () => {
    const wrapper = factory();
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.isEditTerminated).toBe(false);
    expect(wrapper.vm.answer).toBe(false);
  });
  it("should open confirmation", () => {
    const wrapper = factory();
    wrapper.vm.createConfirmation();
    expect(wrapper.vm.openConfirmation).toBe(true);
  });

  it("should create", () => {
    const wrapper = factory();
    wrapper.vm.onCreate();
    expect(wrapper.vm.openConfirmation).toBe(false);
  });

  it("should show loading", () => {
    PartnerController.isLoading = true;
    const wrapper = factory();

    expect(wrapper.vm.isLoading).toBe(true);
  });

  it("should show error", () => {
    PartnerController.isError = true;
    const wrapper = factory();

    expect(wrapper.vm.isError).toBe(true);
  });

  it("should show error cause", () => {
    PartnerController.errorCause = "err";
    const wrapper = factory();

    expect(wrapper.vm.errorCause).toBe("err");
  });

  it("should handle error", () => {
    const wrapper = factory();
    wrapper.vm.handleError();
    expect(setIsError).toBeCalled();
    expect(setErrorCause).toBeCalled();
  });

  it("should close confirmation", () => {
    const wrapper = factory();
    wrapper.vm.onCloseConfirmation();

    expect(wrapper.vm.openConfirmation).toBe(false);
  });

  it("should set modal success", () => {
    const wrapper = factory();
    wrapper.vm.setModalSuccess(true);

    expect(wrapper.vm.openSuccess).toBe(true);
  });

  it("should get partner name", () => {
    const wrapper = factory();

    expect(wrapper.vm.partnerName).toBe("Nama POS");
  });
  it("should get form name", () => {
    const form = {
      consolidatorName: "",
      consolidatorAddress: "",
      districts: "",
      consolidators: "",
      partnerArea: "",
      cityExclude: [],
      phone: "",
      taxNumber: "",
      contactName: "",
      contactLevel: "",
      contactEmail: "",
      contactPhones: [
        {
          no: "",
          error: false
        }
      ],
      startDate: "",
      endDate: "",
      bank: {
        bankLogo: "",
        accountName: "",
        bankName: "",
        bankCode: "",
        accountNo: "",
        accountEmail: ""
      },
      longitude: "",
      latitude: "",
      referralCode: ""
    };
    PartnerController.formAdd = form;
    const wrapper = factory();

    expect(wrapper.vm.form).toEqual(form);
  });

  it("should show loading district", () => {
    LocationController.isLoadingDistrict = true;
    const wrapper = factory();

    expect(wrapper.vm.isLoadingDistricts).toBe(true);
  });

  it("should show city over", () => {
    const wrapper = factory();

    expect(wrapper.vm.cityOver).toBe(false);
  });

  it("should show loading city", () => {
    LocationController.isLoading = true;
    const wrapper = factory();

    expect(wrapper.vm.isLoadingCity).toBe(true);
  });

  it("should fetch city list data", () => {
    LocationController.isLoading = true;
    factory();

    expect(getCityList).toBeCalled();
  });

  it("should get consolidator", () => {
    const wrapper = factory();
    expect(wrapper.vm.consolidators).toEqual([]);
  });

  it("should loading consolidator", () => {
    PartnerController.loadingConsolidatorsByCity = true;
    const wrapper = factory();

    expect(wrapper.vm.isLoadingConsolidators).toBe(true);
  });

  it("should open select partner type", () => {
    const wrapper = factory();
    wrapper.vm.onOpenSelectPartnerType();

    expect(wrapper.vm.isOpenPartnerType).toBe(true);
  });

  it("should close select partner type", () => {
    const wrapper = factory();
    wrapper.vm.onCloseSelectPartnerType();

    expect(wrapper.vm.isOpenPartnerType).toBe(false);
  });

  it("should fetch city list data", () => {
    const wrapper = factory();
    wrapper.vm.fetchListBank();

    expect(getListPartnerBank).toBeCalled();
  });

  it("should show loading bank", () => {
    PartnerController.isLoadingBank = true;
    const wrapper = factory();
    expect(wrapper.vm.loadingBank).toBe(true);
  });

  it("should go back when onCloseSuccess called", () => {
    PartnerController.isLoadingBank = false;
    const wrapper = factory();
    wrapper.vm.onCloseSuccess();
    expect(router.push).toHaveBeenCalledWith(
      `/partner/${wrapper.vm.$route.meta.form}`
    );
    wrapper.unmount();
  });

  it("Should confirm before route leave", () => {
    const wrapper = factory();

    const to = { name: "login" };
    const from = jest.fn();
    const next = jest.fn();
    const beforeRouteLeave: any = wrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    to.name = "";
    wrapper.vm.answer = true;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    wrapper.vm.setModalSuccess(true);
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(wrapper.vm.openSuccess).toBeFalsy();
  });

  it("should fetch city list data on filter city list", () => {
    const wrapper = factory();
    wrapper.vm.filterCityList("");
    wrapper.vm.filterCityList("CGK");

    expect(getCityList).toBeCalled();
  });

  it("should mapping consolidators when meta form is 'sub-consolidator'", () => {
    mockRoute.meta.form = "sub-consolidator";
    PartnerController.consolidatorsByCity.consolidatorByCityData[0] = new ConsolidatorByCityData(
      1,
      "sub console",
      "",
      0,
      "",
      0,
      0,
      "",
      "",
      "",
      0,
      "",
      "",
      "",
      "",
      false,
      false
    );
    const wrapper = factory();
    expect(wrapper.vm.consolidators.toString()).toBe(
      [
        {
          id: 1,
          name: "sub console"
        }
      ].toString()
    );
  });

  it("should set default pos list when getConsolidatorsByCity called", () => {
    const wrapper = factory();
    wrapper.vm.getConsolidatorsByCity({});
    expect(setDefaultPosList).toHaveBeenCalled();
  });

  it("should mapping consolidators when meta form is 'pos'", () => {
    mockRoute.meta.form = "pos";
    PartnerController.consolidatorsByCity.consolidatorByCityData[0].name =
      "pos";
    PartnerController.consolidatorsByCity.consolidatorByCityData[0].parentType =
      "pos";
    const wrapper = factory();
    wrapper.vm.getConsolidatorsByCity({});
    wrapper.vm.onSelectPartnerType("", "");
    wrapper.vm.getConsolidatorsByCity({ cityCode: 123 });
    wrapper.vm.onSelectPartnerType("", "pos");
    expect(wrapper.vm.consolidators.toString()).toBe(
      [
        {
          id: 1,
          name: "pos"
        }
      ].toString()
    );
  });

  it("should format long lat", () => {
    const wrapper = factory();
    expect(wrapper.vm.formatLongLat("l123m3,22")).toBe("123322");
  });

  it("should format commission", () => {
    const wrapper = factory();
    expect(wrapper.vm.formatCommission("2,002")).toBe("2");
  });

  it("should validate commission", () => {
    const wrapper = factory();
    wrapper.vm.validateCommision("-1");
    expect(wrapper.vm.error.commision).toBeTruthy();
    expect(wrapper.vm.errorCaptionCommision).toBe(
      "Komisi tidak boleh nol/kosong"
    );
    wrapper.vm.validateCommision("1000");
    expect(wrapper.vm.error.commision).toBeTruthy();
    expect(wrapper.vm.errorCaptionCommision).toBe(
      "Komisi tidak boleh lebih dari 100%"
    );
    wrapper.vm.validateCommision("50");
    expect(wrapper.vm.error.commision).toBeFalsy();
  });

  it("should format phone number", () => {
    const wrapper = factory();
    expect(wrapper.vm.formatNumber("+62899999")).toBe("62899999");
  });

  it("should validate phone number", () => {
    const wrapper = factory();
    wrapper.vm.validatePhone("+628888");
    expect(wrapper.vm.error.phone).toBeTruthy();
    wrapper.vm.validatePhone("628888");
    expect(wrapper.vm.error.phone).toBeFalsy();
  });

  it("should add and validate contact phone", () => {
    const wrapper = factory();
    wrapper.vm.addPhone();
    wrapper.vm.addPhone();
    wrapper.vm.addPhone();
    wrapper.vm.form.contactPhones[0].no = "+628999999";
    wrapper.vm.form.contactPhones[1].no = "628999999";
    wrapper.vm.validateContactPhone(0);
    wrapper.vm.validateContactPhone(1);
    expect(wrapper.vm.form.contactPhones[0].error).toBeTruthy();
    expect(wrapper.vm.form.contactPhones[1].error).toBeFalsy();
  });

  it("should remove phone from contact phone", () => {
    const wrapper = factory();
    wrapper.vm.removePhone(0);
    expect(wrapper.vm.form.contactPhones.length).toBe(2);
  });

  it("should format and validate tax number", () => {
    const wrapper = factory();
    expect(wrapper.vm.formatTax("222222222222222")).toBe(
      "22.222.222.2-222.222"
    );
    wrapper.vm.validateTaxNumber("222222222222222");
    expect(wrapper.vm.error.taxNumber).toBeTruthy();
    wrapper.vm.validateTaxNumber("22.222.222.2-222.222");
    expect(wrapper.vm.error.taxNumber).toBeFalsy();
  });

  it("should validate contact email", () => {
    const wrapper = factory();
    wrapper.vm.validateEmail("contactemail");
    expect(wrapper.vm.error.contactEmail).toBeTruthy();
    wrapper.vm.validateEmail("contact@email.co");
    expect(wrapper.vm.error.contactEmail).toBeFalsy();
  });

  it("should validate bank email", () => {
    const wrapper = factory();
    wrapper.vm.validateEmailBank("bankemail");
    expect(wrapper.vm.error.bankEmail).toBeTruthy();
    wrapper.vm.validateEmailBank("bank@email.co");
    expect(wrapper.vm.error.bankEmail).toBeFalsy();
  });

  it("should validate bank number", () => {
    const wrapper = factory();
    wrapper.vm.validateAccountNo("+802820");
    expect(wrapper.vm.error.accountBankNo).toBeTruthy();
    wrapper.vm.validateAccountNo("802820");
    expect(wrapper.vm.error.accountBankNo).toBeFalsy();
  });

  it("should validate form", () => {
    const form = {
      consolidatorName: "mock",
      consolidatorAddress: "mock",
      districts: { id: 123 },
      consolidators: { id: 123 },
      phone: "6289999",
      contactName: "mock",
      contactLevel: "mock",
      contactEmail: "mock",
      contactPhones: [
        {
          no: "628999",
          error: false
        }
      ],
      startDate: new Date("2023-01-23T12:42:32+07:00"),
      endDate: new Date("2023-01-30T12:42:32+07:00"),
      longitude: "9999999999",
      latitude: "9999999999",
      typePos: "branch",
      branchCommission: "89,99",
      referralCode: "123456"
    };
    Object.assign(PartnerController.formAdd, form);
    mockRoute.meta.form = "consolidator";
    const wrapper = factory();
    expect(wrapper.vm.isFormValid).toBeFalsy();
    mockRoute.meta.form = "sub-consolidator";
    factory();
    mockRoute.meta.form = "pos";
    factory();
  });

  it("should return errorMessageAdd when error 'Sub Console di district ini sudah ada'", async () => {
    PartnerController.errorMessageAdd = "Sub Console di district ini sudah ada";
    const wrapper = factory();
    await wrapper.vm.onCreate();
    expect(wrapper.vm.errorMessageAdd).toBe(
      "Kecamatan kota yang Anda pilih sudah tersedia untuk Sub Consolidator lain."
    );
  });

  it("should return errorMessageAdd when error not 'Sub Console di district ini sudah ada'", async () => {
    PartnerController.errorMessageAdd = "error";
    const wrapper = factory();
    await wrapper.vm.onCreate();
    expect(wrapper.vm.errorMessageAdd).toBe("error");
  });

  it("should set checkReferralCodeResult on change referral code", async () => {
    const wrapper = factory();
    await wrapper.vm.onChangeReferralCode("");
    expect(wrapper.vm.checkReferralCodeResult).toBeTruthy();
    await wrapper.vm.onChangeReferralCode("123");
    await wrapper.vm.onChangeReferralCode("1234567");
    expect(wrapper.vm.checkReferralCodeResult).toBeFalsy();
    await wrapper.vm.onChangeReferralCode("123456");
    expect(checkReferralCode).toHaveBeenCalled();
  });

  it("should set form.partnerIsCodDelivery", () => {
    const wrapper = factory();
    wrapper.vm.onCheckedCODDeliveryPartner("pos");
    expect(wrapper.vm.form.partnerIsCodDelivery).toBe("pos");
  });

  it("should set form.partnerIsPCU", () => {
    const wrapper = factory();
    wrapper.vm.onCheckedPartnerIsPCU("pos");
    expect(wrapper.vm.form.partnerIsPcu).toBe("pos");
  });

  it("should change type pos", () => {
    const wrapper = factory();
    wrapper.vm.onChangeTypePos("pos", "pos");
    expect(wrapper.vm.form.typePos).toBe("pos");
  });

  it("should filter parent pos", async () => {
    const wrapper = factory();
    await wrapper.vm.filterParentPos("pos");
    expect(getPosList).toHaveBeenCalled();
  });
});
