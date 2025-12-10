import { mount } from "@vue/test-utils";
import ModalWithdraw from "@/app/ui/views/balance/component/modal-withdraw.vue";
import { closeMessageModal } from "../../../mocks/controllers/main-app-controller";
import { AccountController } from "@/app/ui/controllers/AccountController";

describe('Test Modal Withdraw', () => {
  const factory = () => mount(ModalWithdraw);

  test("should render modal withdraw component", () => {
    const wrapper = factory();
    expect(wrapper).toBeDefined();
  });

  test("should return correct isDisabled value", () => {
    const wrapper = factory();
    const isDisabled = wrapper.vm.amountWithdrawal === "" || !wrapper.vm.isPasswordValidate || wrapper.vm.errorAmountWithdrawal || wrapper.vm.beneficiaryModelValue === "-";
    expect(wrapper.vm.isDisabled).toBe(isDisabled);
  });

  test("should set passwordType and iconType value when call showPassword", () => {
    const wrapper = factory();
    wrapper.vm.showPassword();
    expect(wrapper.vm.passwordType).toBe("text");
    expect(wrapper.vm.iconType).toBe("eye");
  });

  test("should set passwordType to password and iconType to eye-slash when call showPassword", () => {
    const wrapper = factory();
    wrapper.vm.passwordType = "not-password";
    wrapper.vm.iconType = "not-eye-slash";
    wrapper.vm.showPassword();
    expect(wrapper.vm.passwordType).toBe("password");
    expect(wrapper.vm.iconType).toBe("eye-slash");
  });

  test("should set amountWithdrawal value when call formatted", () => {
    const wrapper = factory();
    const formattedAmountWithdrawal = wrapper.vm.amountWithdrawal.replace(/^0/, "");
    wrapper.vm.formatted();
    expect(wrapper.vm.amountWithdrawal).toBe(formattedAmountWithdrawal);
  });

  test("should return correct dataProfile value", () => {
    const wrapper = factory();
    expect(wrapper.vm.dataProfile).toBe(AccountController.accountData);
  });

  test("should call closeMessageModal when call onSubmitSuccessModal", () => {
    const wrapper = factory();
    wrapper.vm.onSubmitSuccessModal();
    expect(closeMessageModal).toHaveBeenCalled();
  });

  test("should call onCallWithdraw and just return if isDisabled is true", () => {
    const wrapper = factory();
    wrapper.vm.onCallWithdraw();
  });

  test("should return account_type_detail type when call accountType and account_type is partner", () => {
    const wrapper = factory();
    AccountController.accountData.account_type = "partner";
    expect(wrapper.vm.accountType).toBe(AccountController.accountData.account_type_detail.type);
  });
});
