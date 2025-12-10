import { mount } from "@vue/test-utils";
import ModalFormTopupManual from "@/app/ui/views/balance/component/modal-form-topup-manual.vue";
import { getListBankManual, resetFormTopupManual, setShowTopupUploadForm, setSuccessSubmit, setError, addTopupManual } from "../../../mocks/controllers/balance-controller";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { formatInputMoneyWithDecimal } from "@/app/infrastructures/misc/Utils";
import { InternalBankAccountList } from "@/domain/entities/Balance";

describe("Test Modal Form Topup Manual", () => {
  const factory = () => mount(ModalFormTopupManual)

  test("should render modal form topup manual component", () => {
    factory();
    expect(getListBankManual).toHaveBeenCalled();
    expect(resetFormTopupManual).toHaveBeenCalled();
  });

  test("should set showTopupUploadForm value when call showModalFormTopup", () => {
    const wrapper = factory();
    wrapper.vm.showModalFormTopup(true);
    expect(BalanceController.showTopupUploadForm).toBeTruthy();
    expect(setShowTopupUploadForm).toHaveBeenCalled();
  });

  test("should return correct formatNumber value", () => {
    const value = '123123123';
    const formattedValue = value.replace(/[^0-9]+/g, "");
    const wrapper = factory();
    expect(wrapper.vm.formatNumber(value)).toBe(formattedValue);
  });

  test("should return correct formatInputMoneyWithDecimal value", () => {
    const val = '10000';
    const wrapper = factory();
    expect(wrapper.vm.formatInputMoneyWithDecimal(val)).toBe(formatInputMoneyWithDecimal(val));
  });

  test("should set toBankAccountName and toBankNumber value when call selectBankTo", () => {
    const item = {
      internalBankAccountAccountName: "POS PALMERAH",
      internalBankAccountAccountNumber: "111733138239",
    };
    const wrapper = factory();
    wrapper.vm.selectBankTo(item);
    expect(wrapper.vm.form.toBankAccountName).toBe(item.internalBankAccountAccountName);
    expect(wrapper.vm.form.toBankNumber).toBe(item.internalBankAccountAccountNumber);
  });

  test("should return correct errorCause value", () => {
    const wrapper = factory();
    expect(wrapper.vm.errorCause).toBe(BalanceController.errorCause);
  });

  test("should set isSuccessSubmit value when call setSuccessSubmit", () => {
    const wrapper = factory();
    wrapper.vm.setSuccessSubmit(false);
    expect(setSuccessSubmit).toBeCalled();
    expect(BalanceController.isSuccessSubmit).toBeFalsy();
  });

  test("should set isError value when call setError", () => {
    const wrapper = factory();
    wrapper.vm.setErrorSubmit(false);
    expect(setError).toBeCalled();
    expect(BalanceController.isError).toBeFalsy();
  });

  test("should set showConfirmModal to false and call addTopupManual when call onSubmit", () => {
    const wrapper = factory();
    wrapper.vm.onSubmit();
    expect(wrapper.vm.showConfirmModal).toBeFalsy();
    expect(addTopupManual).toBeCalled();
  });

  test("should return correct optionBankTo value if listBankManual is not empty", () => {
    const value = [{
      internalBankAccountId: 1,
      internalBankAccountName: "Tranfer Bank BCA",
      internalBankAccountAccountName: "POS PALMERAH ",
      internalBankAccountAccountNumber: "111733138239",
      name: "Tranfer Bank BCA",
      value: 1
    }];
    BalanceController.listBankManual = new InternalBankAccountList(
      [
        {
          internalBankAccountId: 1,
          internalBankAccountName: "Tranfer Bank BCA",
          internalBankAccountAccountName: "POS PALMERAH ",
          internalBankAccountAccountNumber: "111733138239"
        }
      ]
    );
    const wrapper = factory();
    expect(JSON.stringify(wrapper.vm.optionBankTo)).toBe(JSON.stringify(value));
  });
});