import { mount } from "@vue/test-utils";
import BalanceList from "@/app/ui/views/balance/balance-mutation/index.vue";
import ModalDownloadMutation from "@/app/ui/views/balance/component/modal-download-mutation.vue";
import ModalWithdraw from "@/app/ui/views/balance/component/modal-withdraw.vue";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { BalancePenaltyNotification } from "@/domain/entities/BalanceMinusPenalty";
import { BalanceMinusPenaltyController } from "@/app/ui/controllers/BalanceMinusPenaltyController";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

const initTransactionList = jest.fn();
const fetchTransactionList = jest.fn();
const setStartDate = jest.fn();
const setEndDate = jest.fn();
const setFirstPage = jest.fn();
const resetFormTopupManual = jest.fn();
const getListBankManual = jest.fn();
const getBalanceList = jest.fn();
const getBeneficiaryAccList = jest.fn();
const setSearch = jest.fn();
const setFilter = jest.fn();
const setModalDownloadMutation = jest.fn();
const setOpenModalTopup = jest.fn();
jest.mock("@/app/ui/controllers/BalanceController", () => ({
  BalanceController: {
    initTransactionList: () => initTransactionList(),
    fetchTransactionList: () => fetchTransactionList(),
    setStartDate: () => setStartDate(),
    setEndDate: () => setEndDate(),
    setSearch: () => setSearch(),
    setFilter: () => setFilter(),
    setFirstPage: () => setFirstPage(),
    resetFormTopupManual: () => resetFormTopupManual(),
    getListBankManual: () => getListBankManual(),
    setModalDownloadMutation: () => setModalDownloadMutation(),
    setOpenModalTopup: () => setOpenModalTopup(),
    transactionList: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: [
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
          pgTrxStatus: "approved",
          pgTrxVa: "MOCK",
          pgTrxCreatedAt: "MOCK",
          pgTrxNote: "MOCK",
          pgTrxVaPartnerName: "MOCK",
          pgTrxLastBalance: 1000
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
          pgTrxLastBalance: 1000
        }
      ]
    },
    isLoading: false,
    isError: false,
    errorCause: "",
    startDate: "Fri Jan 21 2022 11:04:00 GMT+0700 (Western Indonesia Time)",
    endDate: "Fri Jan 21 2022 11:04:00 GMT+0700 (Western Indonesia Time)",
    search: "",
    balanceData: {
      walletId: 123,
      walletActorType: "MOCK",
      walletActorId: 123,
      walletBalance: 123,
      walletBalanceCod: 123,
      walletCreatedAt: "",
      walletUpdatedAt: ""
    },
    filter: {
      name: "",
      value: ""
    },
    formTopupManual: {
      fromBankName: "",
      fromBankAccountName: "",
      fromBankNumber: "",
      toBankName: { name: "", value: 0 },
      toBankAccountName: "",
      toBankNumber: "",
      amount: "",
      attachment: "" as any
    }
  }
}));
jest.mock("@/app/ui/controllers/BalanceLimitController", () => ({
  BalanceLimitController: {
    getBalanceList: () => getBalanceList(),
    isLoading: false,
    isError: false,
    errorCause: "",
    balanceData: {
      data: []
    }
  }
}));
jest.mock("@/app/ui/controllers/BeneficiaryAccountController", () => ({
  BeneficiaryAccountController: {
    getBeneficiaryAccList: () => getBeneficiaryAccList(),
    isLoading: false,
    isError: false,
    errorCause: "",
    beneficiaryList: {
      data: []
    }
  }
}));

describe("Balance Mutation list page", () => {
  test("If mounted / created, call init transaction", () => {
    const wrapper = mount(BalanceList);
    expect(initTransactionList).toBeCalled();
    expect(wrapper.text()).toContain("Saldo");
  });
  test("Display Balance Transaction List", () => {
    const wrapper = mount(BalanceList);
    expect(wrapper.text()).toContain("ID Transaksi Genesis");
    expect(wrapper.text()).toContain("Tipe");
    expect(wrapper.text()).toContain("Aktivitas");
    expect(wrapper.text()).toContain("Jumlah");
    expect(wrapper.text()).toContain("TRXNOSAMPLE");
  });
  test("Display Data Not Found Transaction List", () => {
    BalanceController.transactionList.data = [];
    const wrapper = mount(BalanceList);
    expect(wrapper.text()).toContain("Filter");
  });
  test("Filter Transaction List", () => {
    const wrapper = mount(BalanceList);
    // search
    wrapper.vm.onSearch("test");
    expect(setSearch).toBeCalled();
    expect(fetchTransactionList).toBeCalled();
    wrapper.vm.clearSearch();
    //date
    wrapper.vm.setDay(new Date());
    expect(setStartDate).toBeCalled();
    expect(setStartDate).toBeCalled();
    wrapper.vm.cancelRangePick();
    //select
    wrapper.vm.onSelect(wrapper.vm.options[0]);
    expect(setFilter).toBeCalled();
    expect(fetchTransactionList).toBeCalled();
  });
  test("Able to open popup withdraw, topup & download mutation", () => {
    const wrapper = mount(BalanceList);
    wrapper.vm.openModalWithdraw();
    wrapper.vm.closeModalWithdraw();
    wrapper.vm.openModalTopup();
    wrapper.vm.closeModalTopup();
    wrapper.vm.onModalDownload();
    expect(wrapper).toBeTruthy();
  });

  test("it should get report download", () => {
    const wrapper = mount(BalanceList);
    wrapper.vm.isReportDownload;
    expect(wrapper.vm.isReportDownload).toBe(true);
  });

  test("it should get balance penalty notification", async () => {
    BalanceController.balanceData.walletBalance = -250000;
    AccountController.accountData.account_type_detail.partnerIsCodDelivery = true;
    BalanceMinusPenaltyController.getBalancePenaltyNotification = jest
      .fn()
      .mockResolvedValue(
        new ResponsePayloadV2({
          data: new BalancePenaltyNotification({
            npId: 1,
            npTitle: "<b>Penting! Anda Terkena Denda.</b>",
            npMessageFirst:
              "Top Up saldo minus Anda untuk hindari denda berikutnya. Denda berikutnya berlaku <b>{{np_due_date}}</b>", //untuk yang kecil pojok kanan
            npMessageSecond:
              "<b>Top Up saldo minus</b> untuk menghindari denda berikutnya. Denda berikutnya mulai berlaku <b>{{np_due_date}}</b>", //untuk yang besar di list
            npDueDate: new Date().toString(),
            npType: "alert"
          })
        })
      );
    const wrapper = mount(BalanceList);
    wrapper.vm.balanceNotification = new BalancePenaltyNotification();
    expect(wrapper.vm.balanceNotification).toBeTruthy();
    expect(wrapper.vm.isBalancePenaltyNotification).toBeTruthy();

    BalanceController.balanceData.walletBalance = 0;
  });
});

describe("Balance Mutation Download Popup", () => {
  test("mounted / created successfully", () => {
    const wrapper = mount(ModalDownloadMutation, {
      propsData: {
        modelValue: true
      }
    });
    expect(wrapper).toBeTruthy();
    expect(wrapper.text()).toContain("Download Mutasi");
    expect(wrapper.text()).toContain("Aktifitas");
    expect(wrapper.text()).toContain("Tanggal Transaksi");
  });
});

describe("Withdraw Balance Popup", () => {
  test("mounted / created successfully", () => {
    const wrapper = mount(ModalWithdraw, {
      propsData: {
        balanceType: "balance"
      }
    });
    expect(wrapper).toBeTruthy();
    expect(wrapper.text()).toContain("Withdraw");
    expect(wrapper.text()).toContain("Saldo Tersedia");
    expect(wrapper.text()).toContain("Jumlah Penarikan Saldo");
  });
});
