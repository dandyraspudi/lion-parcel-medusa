import { mount, VueWrapper } from "@vue/test-utils";
import BankModal from "@/app/ui/views/sales/clients/client-registration/component/bank-modal.vue";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import { PartnerBank } from "@/domain/entities/Partner";
import { BeneficiaryAccountController } from "@/app/ui/controllers/BeneficiaryAccountController";
import { getListPartnerBank } from "../../../../mocks/controllers/partner-controller";
import {
  setBankDetail,
  setBankDetailSettlement,
} from "../../../../mocks/controllers/client-registration-controller";
import { setErrorCauseValidationBank } from "../../../../mocks/controllers/beneficiary-account-controller";

describe("Test Client Registration", () => {
  let wrapper: VueWrapper<any>;
  let type = "";
  BeneficiaryAccountController.validateBankAccount = jest
    .fn()
    .mockResolvedValue({ accountName: "mock" });

  beforeEach(() => {
    wrapper = mount(BankModal, {
      props: {
        type,
      },
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render successfully", () => {
    PartnerController.partnerBank = [new PartnerBank()];
    expect(wrapper).toBeTruthy();
  });

  it("should set form accountNo and accountName to empty on change bank name", () => {
    wrapper.vm.onChangeBankName();
    expect(wrapper.vm.form.accountNo).toBe("");
    expect(wrapper.vm.form.accountName).toBe("");
  });

  it("should reset bank when type is not bank", () => {
    wrapper.vm.onResetAddBank();
    expect(setBankDetailSettlement).toHaveBeenCalled();
  });

  it("should add bank when type is not bank", () => {
    wrapper.vm.onAddBank();
    expect(setBankDetailSettlement).toHaveBeenCalled();
    // set type for next test
    type = "bank";
  });

  it("should add bank when type is bank", () => {
    wrapper.vm.onAddBank();
    expect(setBankDetail).toHaveBeenCalled();
  });

  it("should reset bank when type is bank", () => {
    wrapper.vm.onResetAddBank();
    expect(setBankDetail).toHaveBeenCalled();
  });

  it("should validate account number", () => {
    wrapper.vm.validateAccountNo("+802820");
    expect(wrapper.vm.error.accountNo).toBeTruthy();
    wrapper.vm.validateAccountNo("802820");
    expect(wrapper.vm.error.accountBankNo).toBeFalsy();
  });

  it("should validate account number settlement", () => {
    wrapper.vm.validateAccountNoSettlement("+802820");
    expect(wrapper.vm.error.accountNoSettlement).toBeTruthy();
    wrapper.vm.validateAccountNoSettlement("802820");
    expect(wrapper.vm.error.accountNoSettlement).toBeFalsy();
  });

  it("should format number", () => {
    expect(wrapper.vm.formatNumber("a6b2c8d99999")).toBe("62899999");
  });

  it("should validate bank email", () => {
    wrapper.vm.validateBankEmail("bankemail");
    expect(wrapper.vm.error.email).toBeTruthy();
    wrapper.vm.validateBankEmail("bank@email.co");
    expect(wrapper.vm.error.email).toBeFalsy();
  });

  it("should fetch list bank", () => {
    wrapper.vm.fetchListBank();
    expect(getListPartnerBank).toHaveBeenCalled();
  });

  it("should validate bank success", async () => {
    wrapper.vm.form.bankName = {
      name: "BCA",
      value: "bca",
    };
    await wrapper.vm.onCheckValidationBank();
    expect(wrapper.vm.form.bankName).toBe("bca");
    expect(wrapper.vm.form.bankLabel).toBe("BCA");

    // set error validation bank for next test
    BeneficiaryAccountController.errorCauseValidationBank = "internet";
  });

  it("should validate bank error", async () => {
    await wrapper.vm.onCheckValidationBank();
    expect(setErrorCauseValidationBank).toHaveBeenCalledWith("");
  });

  it("should set isOpenBankSettlement to true when onOpenSelectRangeBankSettlement called", () => {
    wrapper.vm.onOpenSelectRangeBankSettlement();
    expect(wrapper.vm.isOpenBankSettlement).toBeTruthy();
  });

  it("should set formSettlement and close select range bank settlement when onSelectRangeBankSettlement called", () => {
    wrapper.vm.onSelectRangeBankSettlement("bca", { logo: "bca.png" });
    expect(JSON.stringify(wrapper.vm.formSettlement.bankName))
      .toBe(JSON.stringify({ logo: "bca.png"}));
    expect(wrapper.vm.formSettlement.logo).toBe("bca.png");
    expect(wrapper.vm.formSettlement.bankLabel).toBe("bca");
    expect(wrapper.vm.isOpenBankSettlement).toBeFalsy();
  });
});

