import { mount } from "@vue/test-utils";
import ModalTabTopupVa from "@/app/ui/views/balance/component/modal-tab-topup-manual.vue";
import { getDetailBankManual, getListBankManual, setOpenModalTopup, setSelectedBankManual, setShowTopupTransactionHistory, setShowTopupUploadForm } from "../../../mocks/controllers/balance-controller";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import copy from "copy-text-to-clipboard";
import { InternalBankAccountList } from "@/domain/entities/Balance";

jest.mock("copy-text-to-clipboard", () => jest.fn(fn => fn));

describe('Test Modal Tab Topup Manual', () => {
  const factory = () => mount(ModalTabTopupVa);

  test("should render modal tab topup manual component", () => {
    factory();
    expect(getListBankManual).toHaveBeenCalled();
  });

  test("should return correct banks value if not empty", () => {
    const listMap = [{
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
    expect(JSON.stringify(wrapper.vm.banks)).toBe(JSON.stringify(listMap));
  });

  test("should return correct detailSelectedBankManual value", () => {
    const wrapper = factory();
    expect(wrapper.vm.detailSelectedBankManual).toBe(BalanceController.detailBankManual);
  });

  test("should set statusSelect value to true when call onOpenStatusSelect", () => {
    const wrapper = factory();
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBeTruthy();
  });

  test("should set statusSelect value to false when call onCloseStatusSelect", () => {
    const wrapper = factory();
    wrapper.vm.onCloseStatusSelect();
    expect(wrapper.vm.statusSelect).toBeFalsy();
  });

  test("should return correct selectedBankManual value", () => {
    const wrapper = factory();
    expect(wrapper.vm.selectedBankManual).toBe(BalanceController.selectedBankManual);
  });

  test("should call setSelectedBankManual and getDetailBankManual when call onSelectMethodBank", () => {
    const value = {
      name: "Tranfer Bank BNI",
      value: 3
    };
    const wrapper = factory();
    wrapper.vm.onSelectMethodBank(value);
    expect(setSelectedBankManual).toHaveBeenCalled();
    expect(getDetailBankManual).toHaveBeenCalled();
  });

  test("should call setShowTopupTransactionHistory and setOpenModalTopup when call showTransactionHistory", () => {
    const wrapper = factory();
    wrapper.vm.showTransactionHistory();
    expect(setShowTopupTransactionHistory).toHaveBeenCalled();
    expect(setOpenModalTopup).toHaveBeenCalled();
  });

  test("should call setShowTopupUploadForm when call onUpload", () => {
    const wrapper = factory();
    wrapper.vm.onUpload();
    expect(setShowTopupUploadForm).toHaveBeenCalled();
  });

  test("should call copy when call copyManual", () => {
    const wrapper = factory();
    wrapper.vm.copyManual();
    expect(copy).toHaveBeenCalled();
  });
});
