import { BeneficiaryAccountController } from "@/app/ui/controllers/BeneficiaryAccountController";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import ModalAddBank from "@/app/ui/views/sales/partner-management/modal-add-bank.vue";
import { PartnerBank } from "@/domain/entities/Partner";
import { mount } from "@vue/test-utils";
import { getListPartnerBank } from "../../../mocks/controllers/partner-controller";

let formType = "add";
const factory = () =>
  mount(ModalAddBank, {
    props: {
      formType
    }
  });

describe("Test Modal Add Bank", () => {
  it("should mount modal add bank", () => {
    PartnerController.showAddBank = true;
    PartnerController.partnerBank = [new PartnerBank()];
    const wrapper = factory();
    wrapper.vm.fetchListBank();
    expect(getListPartnerBank).toHaveBeenCalled();
  });

  it("should reset bank", () => {
    const wrapper = factory();
    wrapper.vm.resetBank();
    expect(wrapper.vm.allowSave).toBeFalsy();
    expect(wrapper.vm.form.bank.accountName).toBe("");
    expect(wrapper.vm.form.bank.accountNo).toBe("");
  });

  it("should validate bank number", () => {
    const wrapper = factory();
    wrapper.vm.validateAccountNo("+802820");
    expect(wrapper.vm.error.accountBankNo).toBeTruthy();
    wrapper.vm.validateAccountNo("802820");
    expect(wrapper.vm.error.accountBankNo).toBeFalsy();
  });

  it("should format number", () => {
    const wrapper = factory();
    wrapper.vm.formatNumber("+802820");
    expect(wrapper.vm.formatNumber("+802820")).toBe("802820");
  });

  it("should format account name", () => {
    const wrapper = factory();
    wrapper.vm.form.bank.accountName = "mock";
    expect(wrapper.vm.maskedBankAccountName).toBe("mo*k");
  });

  it("should validate bank email", () => {
    const wrapper = factory();
    wrapper.vm.validateEmailBank("bankemail");
    expect(wrapper.vm.error.bankEmail).toBeTruthy();
    wrapper.vm.validateEmailBank("bank@email.co");
    expect(wrapper.vm.error.bankEmail).toBeFalsy();
  });

  it("should validate bank success", async () => {
    BeneficiaryAccountController.validateBankAccount = jest
      .fn()
      .mockResolvedValue({ accountName: "mock" });
    const wrapper = factory();
    wrapper.vm.form.bank.bankName = "mock";
    wrapper.vm.form.bank.accountNo = "1234";
    wrapper.vm.allowValidate = true;
    await wrapper.vm.onValidateBank();
    expect(wrapper.vm.allowSave).toBeTruthy();
    expect(wrapper.vm.allowValidate).toBeFalsy();
    expect(wrapper.vm.form.bank.accountName).toBe("mock");
  });

  it("should validate bank error", async () => {
    BeneficiaryAccountController.validateBankAccount = jest
      .fn()
      .mockResolvedValue({
        response: {
          data: {
            message: { id: "error" }
          }
        }
      });
    const wrapper = factory();
    await wrapper.vm.onValidateBank();
    wrapper.vm.form.bank.bankName = "mock";
    wrapper.vm.form.bank.accountNo = "1234";
    wrapper.vm.allowValidate = true;
    await wrapper.vm.onValidateBank();
    expect(wrapper.vm.error.accountBankNoMessage).toBe("error");
  });

  it("should add bank when formType add", async () => {
    const wrapper = factory();
    wrapper.vm.form.bank.bankName = {
      name: "mock"
    };
    wrapper.vm.onAddBank();
    wrapper.vm.allowSave = true;
    await wrapper.vm.onAddBank();
    expect(wrapper.vm.formAdd.bank.bankName).toBe("mock");
  });

  it("should add bank when formType edit", () => {
    formType = "edit";
    const wrapper = factory();
    wrapper.vm.form.bank = {
      bankLogo: "mock.png",
      accountName: "mock",
      bankName: {
        name: "mock"
      },
      accountNo: "123",
      accountEmail: "mock@mail.co"
    };
    wrapper.vm.allowSave = true;
    wrapper.vm.onAddBank();
    expect(wrapper.vm.bankDetail.bankAccountName).toBe("mock");
  });

  it("should show error", () => {
    BeneficiaryAccountController.isErrorValidationBank = true;
    const wrapper = factory();
    // expect(wrapper.text()).toContain("Terjadi kesalahan pada system");
  });
});
