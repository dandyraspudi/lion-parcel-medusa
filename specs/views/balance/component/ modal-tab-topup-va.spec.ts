import { mount } from "@vue/test-utils";
import ModalTabTopupVa from "@/app/ui/views/balance/component/modal-tab-topup-va.vue";
import { getListBankVirtualAccount, setSelectedBankVirtualAccount } from "../../../mocks/controllers/balance-controller";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import copy from "copy-text-to-clipboard";
import { Pagination } from "@/domain/entities/Pagination";
import { BankAccountEntities } from "@/domain/entities/BankAccount";

jest.mock("copy-text-to-clipboard", () => jest.fn(fn => fn));

describe('Test Modal Tab Topup VA', () => {
  const factory = () => mount(ModalTabTopupVa);

  test("should render modal tab topup va", () => {
    factory();
    expect(getListBankVirtualAccount).toHaveBeenCalled();
  });

  test("should return correct banks value if listBankVirtualAccount is not empty", () => {
    const value = [{
      name: "BNI Virtual Account",
      value: 10526
    }];
    BalanceController.listBankVirtualAccount = new BankAccountEntities(
      new Pagination(1, 99),
      [
        {
          id: 10526,
          label: "BNI Virtual Account",
          name: "bni",
          bankLogo: 0,
          accountNumber: "9888834411876054",
          accountName: "a@yopmail.com",
          accountType: "virtual_account",
          accountEmail: "a@yopmail.com",
          paymentProcedure: "<ol><li>Catat nomor Virtual Account yang Anda dapat.</li><li> Gunakan salah satu layanan Perbankan BNI untuk menyelesaikan pembayaran (ATM, Internet Banking, atau Mobile Banking).</li><li> Pilih menu 'Transfer', lalu pilih 'Virtual Account Billing'.</li><li> Masukan nomor Virtual Account yang Anda dapat sebelumnya.</li><li>Masukan jumlah topup yang Anda inginkan.</li><li> Pastikan semua informasi pembayaran Anda benar dan sesuai.</li><li>Masukan PIN Anda.</li><li>Pembayaran dengan BNI Virtual Account selesai.</li></ol>",
          actorId: 9578,
          actorType: "pos",
          createdAt: "2021-08-26T15:43:45+07:00",
          updatedAt: "2021-08-26T15:43:45+07:00",
        }
      ]
    );
    const wrapper = factory();
    expect(JSON.stringify(wrapper.vm.banks)).toBe(JSON.stringify(value));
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

  test("should return correct selectedBankVirtualAccount value", () => {
    const wrapper = factory();
    expect(wrapper.vm.selectedBankVirtualAccount).toBe(BalanceController.selectedBankVirtualAccount);
  });

  test("should call setSelectedBankVirtualAccount when call onSelectMethodBank", () => {
    const value = {
      "name": "BNI Virtual Account",
      "value": 10526
    };
    const wrapper = factory();
    wrapper.vm.onSelectMethodBank(value);
    expect(setSelectedBankVirtualAccount).toHaveBeenCalled();
  });

  test("should call copy when call copyVirtualAccount", () => {
    const wrapper = factory();
    wrapper.vm.copyVirtualAccount();
    expect(copy).toHaveBeenCalled();
  });
});
