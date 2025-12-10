import { VueWrapper, mount } from "@vue/test-utils";
import BalanceList from "@/app/ui/views/balance/balance-nett/index.vue";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { BalanceData } from "@/domain/entities/Balance";
import { AccountController } from "@/app/ui/controllers/AccountController";
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";
import {
  initTransactionList,
  fetchTransactionList,
  setStartDate,
  setEndDate,
  setSearch,
  setFilter,
  setFirstPage,
  setModalDownloadMutation,
  setModalSuccess,
  setOpenModalTopup,
} from "../../mocks/controllers/balance-controller";

import { getBalanceTransactionType } from "../../mocks/controllers/balance-transaction-controller";
import { TransactionTypeGober } from "@/domain/entities/BalanceTransaction";

describe("Balance Nett list page", () => {
  const factory = () => mount(BalanceList);

  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("it should mounted", () => {
    factory();
    expect(initTransactionList).toBeCalled();
    expect(getBalanceTransactionType).toBeCalled();
  });

  test("it get balance data", () => {
    const result = new BalanceData();
    expect(wrapper.vm.balanceData).toEqual(result);
  });

  test("it get balance data", () => {
    const result = new BalanceData();
    expect(wrapper.vm.balanceData).toEqual(result);
  });

  test("it get profile", () => {
    const result = AccountController.accountData;
    expect(wrapper.vm.dataProfile).toEqual(result);
  });

  test("it get balance", () => {
    const param = 1000000;
    expect(formatPrice(param)).toBe("Rp1.000.000");
  });

  test("it get show balance warning", () => {
    expect(wrapper.vm.showBalanceWarning).toBeTruthy();
  });

  test("it get balance warning", () => {
    wrapper.vm.balanceWarning;
    expect(wrapper.vm.balanceWarning).toBeTruthy();
  });

  test("it get search", () => {
    wrapper.vm.search;
    expect(wrapper.vm.search).toBe("11LP");
  });

  test("it should search", () => {
    wrapper.vm.onSearch("11LP");
    expect(setSearch).toBeCalled();
    expect(setFirstPage).toBeCalled();
  });

  test("it should clear search", () => {
    wrapper.vm.clearSearch();
    expect(setSearch).toBeCalled();
    expect(setFirstPage).toBeCalled();
  });

  test("it should get options", () => {
    const result = [{ name: "Semua", value: "" }];
    wrapper.vm.fullOptions = new TransactionTypeGober();
    expect(wrapper.vm.options).toEqual(result);
  });

  test("it should set day", () => {
    wrapper.vm.setDay(new Date());
    wrapper.vm.setDay(new Date());
    expect(setStartDate).toBeCalled();
    expect(setEndDate).toBeCalled();
  });

  test("it should set cancel range pick", () => {
    wrapper.vm.setDay(new Date());
    wrapper.vm.cancelRangePick();
    expect(setStartDate).toHaveBeenCalled();
    expect(setEndDate).toHaveBeenCalled();
  });

  test("it should get start date", () => {
    expect(wrapper.vm.startDate).toBe(
      "Fri Jan 21 2022 11:04:00 GMT+0700 (Western Indonesia Time)"
    );
  });

  test("it should get end date", () => {
    expect(wrapper.vm.endDate).toBe(
      "Fri Jan 21 2022 11:04:00 GMT+0700 (Western Indonesia Time)"
    );
  });

  test("it should set date range", () => {
    const param = ["2023-03-22T00:41:08.175Z", "2023-03-29T00:41:08.175Z"];
    wrapper.vm.setDateRange(param);
    expect(setStartDate).toBeCalled();
    expect(setEndDate).toBeCalled();
    expect(setFirstPage).toBeCalled();
  });

  test("it should get transaction list", () => {
    const result = [
      {
        pgTrxId: 123,
        pgTrxNo: "TRXNOSAMPLE",
        pgTrxType: "MOCK",
        pgTrxActivity: "credit",
        pgTrxAmount: 120000,
        pgTrxActorId: 12,
        pgTrxActorType: "MOCK",
        pgTrxBeneficiaryName: "MOCK",
        pgTrxBeneficiaryAccount: "MOCK",
        pgTrxBeneficiaryBank: "MOCK",
        pgTrxSessionId: 23,
        pgTrxRefNo: "MOCK",
        pgTrxSttNo: "MOCK",
        pgTrxStatus: "approved",
        pgTrxVa: "MOCK",
        pgTrxCreatedAt: "MOCK",
        pgTrxNote: "MOCK",
        pgTrxVaPartnerName: "MOCK",
        pgTrxLastBalance: 1000,
      },
      {
        pgTrxId: 123,
        pgTrxNo: "TRXNOSAMPLE",
        pgTrxType: "MOCK",
        pgTrxActivity: "MOCK",
        pgTrxAmount: 120000,
        pgTrxActorId: 12,
        pgTrxActorType: "MOCK",
        pgTrxBeneficiaryName: "MOCK",
        pgTrxBeneficiaryAccount: "MOCK",
        pgTrxBeneficiaryBank: "MOCK",
        pgTrxSessionId: 23,
        pgTrxRefNo: "MOCK",
        pgTrxSttNo: "MOCK",
        pgTrxStatus: "rejected",
        pgTrxVa: "MOCK",
        pgTrxCreatedAt: "MOCK",
        pgTrxNote: "MOCK",
        pgTrxVaPartnerName: "MOCK",
        pgTrxLastBalance: 1000,
      },
      {
        pgTrxId: 123,
        pgTrxNo: "TRXNOSAMPLE",
        pgTrxType: "MOCK",
        pgTrxActivity: "MOCK",
        pgTrxAmount: 120000,
        pgTrxActorId: 12,
        pgTrxActorType: "MOCK",
        pgTrxBeneficiaryName: "MOCK",
        pgTrxBeneficiaryAccount: "MOCK",
        pgTrxBeneficiaryBank: "MOCK",
        pgTrxSessionId: 23,
        pgTrxRefNo: "MOCK",
        pgTrxSttNo: "",
        pgTrxStatus: "process",
        pgTrxVa: "MOCK",
        pgTrxCreatedAt: "MOCK",
        pgTrxNote: "MOCK",
        pgTrxVaPartnerName: "MOCK",
        pgTrxLastBalance: 1000,
      },
    ];
    BalanceController.transactionList.data = result;
    wrapper = factory();
    expect(wrapper.vm.transactionList).toEqual(result);
  });

  test("it should get tpagination", () => {
    const result = {
      limit: 10,
      page: 1,
      totalData: undefined,
    };
    expect(wrapper.vm.pagination).toEqual(result);
  });

  test("it should fetch transaction list", () => {
    wrapper.vm.fetchTransactionList();
    expect(fetchTransactionList).toBeCalled();
  });

  test("it should get error", () => {
    BalanceController.isError = true;
    wrapper = factory();
    expect(wrapper.vm.isError).toBe(true);
  });

  test("it should get error cause", () => {
    BalanceController.errorCause = "error";
    wrapper = factory();
    expect(wrapper.vm.errorCause).toBe("error");
  });

  test("it should get loading", () => {
    BalanceController.isLoading = true;
    wrapper = factory();
    expect(wrapper.vm.isLoading).toBe(true);
  });

  test("it should set modal download", () => {
    wrapper.vm.setModalDownloadMutation(true);
    expect(setModalDownloadMutation).toBeCalled();
  });

  test("it should set modal success", () => {
    wrapper.vm.setModalSuccess(true);
    expect(setModalSuccess).toBeCalled();
  });

  test("it should set modal success", () => {
    wrapper.vm.setModalSuccess(true);
    expect(setModalSuccess).toBeCalled();
  });

  test("it should show modal sucess download mutation", () => {
    BalanceController.modalSuccess = true;
    wrapper = factory();
    expect(wrapper.vm.isModalSuccessDownloadMutation).toBe(true);
  });

  test("it should show modal download mutation", () => {
    BalanceController.modalDownloadMutation = true;
    wrapper = factory();
    expect(wrapper.vm.isModalDownloadMutation).toBe(true);
  });

  test("it should show modal download mutation", () => {
    BalanceController.modalDownloadMutation = true;
    wrapper = factory();
    expect(wrapper.vm.isModalDownloadMutation).toBe(true);
  });

  test("it should get balance message", () => {
    expect(wrapper.vm.balanceWarningMessage).toBe("Saldo Anda mendekati limit");
  });

  test("it should get balance message", () => {
    expect(wrapper.vm.balanceWarningMessage).toBe("Saldo Anda mendekati limit");
  });

  test("it should on select", () => {
    wrapper.vm.onSelect("value");
    BalanceController.filter = { name: "mock", value: "" };
    wrapper = factory();
    wrapper.vm.onSelect({ name: "mock", value: "" });
    expect(setFilter).toBeCalled();
    expect(setFirstPage).toBeCalled();
  });

  test("it should on cancel pick", () => {
    wrapper.vm.cancelRangePick();
    expect(wrapper.vm.minDate).toBeNull();
    expect(wrapper.vm.maxDate).toBeNull();
    expect(wrapper.vm.tempStartDate).toBeNull();
    expect(wrapper.vm.tempEndDate).toBeNull();
    expect(wrapper.vm.isStartDate).toBeTruthy();
    expect(setStartDate).toBeCalled();
    expect(setEndDate).toBeCalled();
  });

  test("it should open modal top up", () => {
    wrapper.vm.openModalTopup();
    expect(setOpenModalTopup).toBeCalled();
  });

  test("it should close modal top up", () => {
    wrapper.vm.closeModalTopup();
    expect(setOpenModalTopup).toBeCalled();
  });

  test("it should get open modal top up", () => {
    BalanceController.isOpenModalTopup = true;
    wrapper = factory();
    expect(wrapper.vm.isOpenModalTopup).toBe(true);
  });

  test("it should get show transaction history", () => {
    BalanceController.showTopupTransactionHistory = true;
    wrapper = factory();
    expect(wrapper.vm.isShowTransactionHistory).toBe(true);
  });

  test("it should get show top up manual detail", () => {
    BalanceController.isShowRequestTopupManualDetail = true;
    wrapper = factory();
    expect(wrapper.vm.isShowTopupManualDetail).toBe(true);
  });

  test("it should get disable withdraw", () => {
    BalanceController.balanceData.walletBalance = 100;
    wrapper = factory();
    expect(wrapper.vm.isDisableWithdraw).toBe(false);
  });

  test("it should open modal withdraw", () => {
    BalanceController.balanceData.walletBalance = 100;
    wrapper = factory();
    wrapper.vm.openModalWithdraw();
    expect(wrapper.vm.isOpenModalWithdraw).toBe(true);
  });

  test("it should get clsoe modal withdraw", () => {
    wrapper.vm.closeModalWithdraw();
    expect(wrapper.vm.isOpenModalWithdraw).toBe(false);
  });

  test("it should get report download", () => {
    expect(wrapper.vm.isReportDownload).toBe(true);
  });
});

