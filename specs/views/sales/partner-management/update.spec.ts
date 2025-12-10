import { LocationController } from "@/app/ui/controllers/LocationController";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import Update from "@/app/ui/views/sales/partner-management/update.vue";
import { CityData } from "@/domain/entities/Location";
import { ConsolidatorByCityData } from "@/domain/entities/Partner";
import { mount } from "@vue/test-utils";
import { getPosList } from "../../../mocks/controllers/pos-controller";
import { getCityList } from "../../../mocks/controllers/location-controller";
import {
  getConsolidatorsByCity,
  setShowAddBank
} from "../../../mocks/controllers/partner-controller";
import { PosController } from "@/app/ui/controllers/PosController";
import { PosData } from "@/domain/entities/Pos";

const mockRouter = {
  push: jest.fn()
};

const mockRoute = {
  meta: {
    name: "update-partner-management",
    form: ""
  },
  params: { id: 1 }
};

describe("Test Update Partner Management", () => {
  const factory = () =>
    mount(Update, {
      global: {
        mocks: {
          $route: mockRoute,
          $router: mockRouter
        }
      }
    });

  it("should render Update", async () => {
    const wrapper = factory();
    await wrapper.vm.$nextTick();
    expect(wrapper.text()).toContain("Detail Partner");
    expect(wrapper.text()).toContain("Kode");
    expect(wrapper.text()).toContain("Kode Elexys");
    expect(wrapper.text()).toContain("Nama");
    expect(wrapper.text()).toContain("POS Pengembalian STT");
    expect(wrapper.text()).toContain("Alamat");
  });

  test("Should confirm before route leave", () => {
    PartnerController.partnerDetail.partnerContractStatus = "expired";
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

  it("should show add bank", () => {
    PartnerController.partnerDetail.partnerContractStatus = "nearly-expired";
    const wrapper = factory();
    wrapper.vm.onShowAddBank(true);
    expect(setShowAddBank).toHaveBeenCalled();
  });

  it("should delete bank", () => {
    PartnerController.partnerDetail.partnerContractStatus = "waiting";
    const wrapper = factory();
    wrapper.vm.onDeleteBank();
    expect(wrapper.vm.beneficiaryDetail.bankAccountLogo).toBe("");
    expect(wrapper.vm.beneficiaryDetail.bankAccountName).toBe("");
    expect(wrapper.vm.beneficiaryDetail.bankAccountLabel).toBe("");
    expect(wrapper.vm.beneficiaryDetail.bankName).toBe("");
    expect(wrapper.vm.beneficiaryDetail.bankAccountNumber).toBe("");
    expect(wrapper.vm.beneficiaryDetail.bankAccountEmail).toBe("");
  });

  it("should filter city list", async () => {
    PartnerController.partnerDetail.partnerType = "console";
    LocationController.cityData.cityData = [new CityData()];
    const wrapper = factory();
    await wrapper.vm.filterCityList("");
    await wrapper.vm.filterCityList("cgk");
    expect(getCityList).toHaveBeenCalled();
  });

  it("should get consolidators by city", () => {
    PartnerController.updatePartner = jest.fn().mockResolvedValue(true);
    const wrapper = factory();
    wrapper.vm.getConsolidatorsByCity({});
    wrapper.vm.getConsolidatorsByCity("");
    expect(getConsolidatorsByCity).toHaveBeenCalled();
  });

  it("should go back when partnerTypeUser is console", () => {
    PartnerController.partnerDetail.partnerType = "console";
    PartnerController.partnerDetail.partnerName = "mock";
    PartnerController.partnerDetail.partnerId = 1;
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/partner/consolidator/detail/1?params=mock"
    );
  });

  it("should go back when partnerTypeUser is sub-console", () => {
    mockRoute.meta.form = "sub-consolidator";
    PartnerController.consolidatorsByCity.consolidatorByCityData = [
      new ConsolidatorByCityData(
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
      )
    ];
    PartnerController.partnerDetail.partnerParentId = 1;
    PartnerController.partnerDetail.partnerType = "sub-console";
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/partner/sub-consolidator/detail/1?params=mock"
    );
  });

  it("should go back when partnerTypeUser is not console/sub-console", () => {
    mockRoute.meta.form = "pos";
    PartnerController.partnerDetail.partnerType = "pos";
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(
      "/partner/pos/detail/1?params=mock"
    );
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
    PartnerController.partnerDetail.partnerContactPhoneNumber = [
      {
        no: false,
        error: false
      },
      {
        no: "628999999",
        error: false
      }
    ];
    const wrapper = factory();
    wrapper.vm.addPhone();
    wrapper.vm.addPhone();
    wrapper.vm.validateContactPhone(0);
    wrapper.vm.validateContactPhone(1);
    expect(
      wrapper.vm.detailData.partnerContactPhoneNumber[0].error
    ).toBeTruthy();
    expect(
      wrapper.vm.detailData.partnerContactPhoneNumber[1].error
    ).toBeFalsy();
  });

  it("should remove phone number", () => {
    const wrapper = factory();
    wrapper.vm.removePhoneNumber(0);
    expect(wrapper.vm.detailData.partnerContactPhoneNumber.length).toBe(2);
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

  it("should format lat long", () => {
    const wrapper = factory();
    expect(wrapper.vm.formatLatLong("l123m3,22")).toBe("123322");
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

  it("should validate form required", () => {
    const form = {
      partnerName: "mock",
      partnerAddress: "mock",
      partnerContactName: "mock",
      partnerContactJobTitle: "mock",
      partnerContactEmail: "mock@mail.co",
      partnerContactPhoneNumber: [
        {
          no: "628999",
          error: false
        }
      ],
      partnerLongitude: "9999999999",
      partnerLatitude: "9999999999",
      isParentPos: true
    };
    Object.assign(PartnerController.partnerDetail, form);
    const wrapper = factory();
    expect(wrapper.vm.validateForm).toBeTruthy();
  });

  it("should validate form error", () => {
    PartnerController.partnerDetail.partnerPosType = "";
    factory();
    PartnerController.partnerDetail.partnerPosType = "branch";
    const wrapper = factory();
    expect(wrapper.vm.validateForm).toBeTruthy();
    PartnerController.partnerDetail.partnerType = "console";
    factory();
    PartnerController.partnerDetail.partnerType = "sub-console";
    factory();
  });

  it("should handle close", () => {
    const wrapper = factory();
    wrapper.vm.handlerClose();
    expect(wrapper.vm.isEditTerminated).toBeFalsy();
    expect(wrapper.vm.answer).toBeTruthy();
    expect(mockRouter.push).toHaveBeenCalledWith(wrapper.vm.newPath);
  });

  it("should handle cancel close", () => {
    const wrapper = factory();
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.isEditTerminated).toBeFalsy();
    expect(wrapper.vm.answer).toBeFalsy();
  });

  it("should open confirmation on update confirmation", () => {
    const wrapper = factory();
    wrapper.vm.updateConfirmation();
    expect(wrapper.vm.openConfirmation).toBeTruthy();
  });

  it("should close confirmation", () => {
    const wrapper = factory();
    wrapper.vm.onCloseConfirmation();
    expect(wrapper.vm.openConfirmation).toBeFalsy();
  });

  it("should open select partner type", () => {
    const wrapper = factory();
    wrapper.vm.onOpenSelectPartnerType();
    expect(wrapper.vm.isOpenPartnerType).toBeTruthy();
  });

  it("should close select partner type", () => {
    const wrapper = factory();
    wrapper.vm.onCloseSelectPartnerType();
    expect(wrapper.vm.isOpenPartnerType).toBeFalsy();
  });

  it("should select partner type", () => {
    const wrapper = factory();
    wrapper.vm.onSelectPartnerType("", "");
    expect(getConsolidatorsByCity).toHaveBeenCalled();
  });

  it("should go back on close success", () => {
    const wrapper = factory();
    wrapper.vm.onCloseSuccess();
    expect(mockRouter.push).toHaveBeenCalled();
  });

  it("should set openSucces on create", async () => {
    PartnerController.updatePartner = jest.fn().mockResolvedValue(true);
    const wrapper = factory();
    await wrapper.vm.onCreate();
    expect(wrapper.vm.openConfirmation).toBeFalsy();
    expect(wrapper.vm.openSuccess).toBeTruthy();
  });

  it("should set partnerIsCodDelivery", async () => {
    const wrapper = factory();
    wrapper.vm.onCheckedCODDeliveryPartner(true);
    expect(wrapper.vm.detailData.partnerIsCodDelivery).toBeTruthy();
  });
  it("should set form.partnerIsPCU", () => {
    const wrapper = factory();
    wrapper.vm.onCheckedPartnerIsPCU("pos");
    expect(wrapper.vm.detailData.partnerIsPcu).toBe("pos");
  });

  it("should set partnerPos onChangeTypePos", () => {
    const wrapper = factory();
    wrapper.vm.onChangeTypePos("cgk", "branch");
    expect(wrapper.vm.detailData.partnerPosParentId).toBe(
      wrapper.vm.detailData.partnerPosParentIdDefault
    );
    expect(wrapper.vm.detailData.partnerPosParentName).toBe(
      wrapper.vm.detailData.partnerPosParentNameDefault
    );
    expect(wrapper.vm.detailData.partnerPosType).toBe("branch");
  });

  it("should set partnerPosParentId", () => {
    const wrapper = factory();
    wrapper.vm.setParterPosParentId({ id: 1 });
    expect(wrapper.vm.detailData.partnerPosParentId).toBe(1);
  });

  it("should filter parent pos", async () => {
    PosController.posList.data = [
      new PosData(
        1,
        "mock",
        "mock",
        0,
        "mock",
        12345,
        12345,
        "branch",
        "pos",
        "",
        "",
        1,
        "",
        "",
        "",
        "",
        false,
        false
      )
    ];
    const wrapper = factory();
    await wrapper.vm.filterParentPos("");
    expect(getPosList).toHaveBeenCalled();
  });
});
