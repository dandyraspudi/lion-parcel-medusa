import { mount } from "@vue/test-utils";
import ModalTopup from "@/app/ui/views/balance/component/modal-list-topup-history.vue";
import { initDataTableTransactionHistoryList, fetchTransactionHistoryList, setShowTopupTransactionHistory, setStatus, setPeriodeStart, setPeriodeEnd, setTopupManualIdToDetail, setShowRequestTopupManualDetail } from "../../../mocks/controllers/balance-controller";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { TransactionHistoryEntities } from "@/domain/entities/Balance";
import { Pagination } from "@/domain/entities/Pagination";

describe('Test Modal List Topup History', () => {
  const factory = () => mount(ModalTopup);

  test("should render modal list topup history component", () => {
    factory();
    expect(initDataTableTransactionHistoryList).toHaveBeenCalled();
  });

  test("should show data if data is not empty", () => {
    BalanceController.firstRequest = true;
    BalanceController.transactionHistoryList = new TransactionHistoryEntities(
      new Pagination(1, 10),
      [
        {
          id: 142,
          genesisTransactionId: "POS9578TOPUPMANUAL1674411321083L6O/APPROVED",
          totalAmount: 9003000,
          bankName: "RoboBank",
          accountName: "RoboFramework",
          accountNumber: "123456789",
          createdAt: new Date("2023-01-23T01:15:19+07:00"),
          createdBy: "pos testing qa beda nih",
          status: "approved",
          rejectedReason: ""
        }
      ]
    );
    const wrapper = factory();
    expect(wrapper.text()).toContain("ID");
  });

  test("should call fetchTransactionHistoryList when call fetchTransactionHistoryList", () => {
    const wrapper = factory();
    wrapper.vm.fetchTransactionHistoryList();
    expect(fetchTransactionHistoryList).toHaveBeenCalled();
  });

  test("should return correct firstRequest value", () => {
    const wrapper = factory();
    expect(wrapper.vm.firstRequest).toBe(BalanceController.firstRequest);
  });

  test("should return correct transactionHistoryList value", () => {
    const wrapper = factory();
    expect(wrapper.vm.transactionHistoryList).toBe(BalanceController.transactionHistoryList.data);
  });

  test("should return correct isLoading value", () => {
    const wrapper = factory();
    expect(wrapper.vm.isLoading).toBe(BalanceController.isLoading);
  });

  test("should return correct errorCause value", () => {
    const wrapper = factory();
    expect(wrapper.vm.errorCause).toBe(BalanceController.errorCause);
  });

  test("should return correct pagination value", () => {
    const wrapper = factory();
    expect(wrapper.vm.pagination).toBe(BalanceController.transactionHistoryList.pagination);
  });

  test("should return correct periodeStart value", () => {
    const wrapper = factory();
    expect(wrapper.vm.periodeStart).toBe(BalanceController.periodeStart);
  });

  test("should return correct periodeEnd value", () => {
    const wrapper = factory();
    expect(wrapper.vm.periodeEnd).toBe(BalanceController.periodeEnd);
  });

  test("should set statusSelect to true when call onOpenStatusSelect", () => {
    const wrapper = factory();
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBeTruthy();
  });

  test("should set statusName value, call onCloseStatusSelect, call setStatus, call fetchTransactionHistoryList when call onSelectStatus", () => {
    const name = "Pending";
    const value = "pending";
    const wrapper = factory();
    wrapper.vm.onSelectStatus(name, value);
    expect(wrapper.vm.statusName).toBe(name);
    expect(wrapper.vm.statusSelect).toBeFalsy();
    expect(setStatus).toHaveBeenCalled();
    expect(fetchTransactionHistoryList).toHaveBeenCalled();
  });

  test("should call setStatus when call resetFilterStatus", () => {
    const wrapper = factory();
    wrapper.vm.resetFilterStatus("");
    expect(setStatus).toHaveBeenCalled();
  });

  test("should call setPeriodeStart and setPeriodeEnd when call setPeriode", () => {
    const value = [
      "2022-12-25T00:42:38.209Z",
      "2022-12-28T00:42:38.209Z"
    ];
    const wrapper = factory();
    wrapper.vm.setPeriode(value);
    expect(setPeriodeStart).toHaveBeenCalled();
    expect(setPeriodeEnd).toHaveBeenCalled();
  });

  test("should call setTopupManualIdToDetail, setShowTopupTransactionHistory, setShowRequestTopupManualDetail when call onClickRow", () => {
    const item = {
      id: 142,
      genesisTransactionId: "POS9578TOPUPMANUAL1674411321083L6O/APPROVED",
      totalAmount: 9003000,
      bankName: "RoboBank",
      accountName: "RoboFramework",
      accountNumber: "123456789",
      createdAt: "2023-01-23T01:15:19+07:00",
      createdBy: "pos testing qa beda nih",
      status: "approved",
      rejectedReason: ""
    };
    const wrapper = factory();
    wrapper.vm.onClickRow(item);
    expect(setTopupManualIdToDetail).toHaveBeenCalled();
    expect(setShowTopupTransactionHistory).toHaveBeenCalled();
    expect(setShowRequestTopupManualDetail).toHaveBeenCalled();
  });

  test("should call setShowTopupTransactionHistory when call showModalRequestTopupManualList", () => {
    const val = false;
    const wrapper = factory();
    wrapper.vm.showModalRequestTopupManualList(val);
    expect(setShowTopupTransactionHistory).toHaveBeenCalled();
  });

  test("should call setShowTopupTransactionHistory when call onClose", () => {
    const wrapper = factory();
    wrapper.vm.onClose();
    expect(setShowTopupTransactionHistory).toHaveBeenCalled();
  });
});
