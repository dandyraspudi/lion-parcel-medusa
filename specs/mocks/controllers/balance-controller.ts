import { BalanceData, InternalBankAccountDetail, TopupManualDetail, TransactionHistoryEntities } from "@/domain/entities/Balance";
import { Pagination } from "@/domain/entities/Pagination";

export const getDetailTopupManual = jest.fn();
export const setShowRequestTopupManualDetail = jest.fn();
export const setShowTopupTransactionHistory = jest.fn();
export const setModalDownloadMutation = jest.fn();
export const getDownloadBalanceReportMutation = jest.fn();
export const getListBankManual = jest.fn();
export const resetFormTopupManual = jest.fn();
export const setShowTopupUploadForm = jest.fn();
export const setSuccessSubmit = jest.fn();
export const setError = jest.fn();
export const addTopupManual = jest.fn();
export const initDataTableTransactionHistoryList = jest.fn();
export const fetchTransactionHistoryList = jest.fn();
export const setStatus = jest.fn();
export const setPeriodeStart = jest.fn();
export const setPeriodeEnd = jest.fn();
export const setTopupManualIdToDetail = jest.fn();
export const setSelectedBankManual = jest.fn();
export const getDetailBankManual = jest.fn();
export const setOpenModalTopup = jest.fn();
export const getListBankVirtualAccount = jest.fn();
export const setSelectedBankVirtualAccount = jest.fn();
export const getBalanceList = jest.fn();
export const getBeneficiaryAccList = jest.fn();
export const withdrawBalance = jest.fn();
export const setFirstRequest = jest.fn();
export const initTransactionList = jest.fn();
export const fetchTransactionList = jest.fn();
export const setStartDate = jest.fn();
export const setSearch = jest.fn();
export const setFilter = jest.fn();
export const setFirstPage = jest.fn();
export const setEndDate = jest.fn();
export const setModalSuccess = jest.fn();

jest.mock("@/app/ui/controllers/BalanceController", () => ({
  BalanceController: {
    balanceData: new BalanceData(),
    onResetBalance: jest.fn(),
    showTopupUploadForm: true,
    isSuccessSubmit: false,
    isError: false,
    isLoadingDetail: false,
    isErrorDetail: false,
    errorCauseDetail: "",
    errorCause: "",
    firstRequest: true,
    showTopupTransactionHistory: true,
    status: "",
    isLoading: false,
    periodeStart: null,
    periodeEnd: null,
    selectedBankManual: { name: "", value: 0 },
    selectedBankVirtualAccount: { name: "", value: 0 },
    startDate: "Fri Jan 21 2022 11:04:00 GMT+0700 (Western Indonesia Time)",
    endDate: "Fri Jan 21 2022 11:04:00 GMT+0700 (Western Indonesia Time)",
    search: "11LP",
    detailBankManual: new InternalBankAccountDetail(
      0,
      "",
      "",
      "",
      "",
      ""
    ),
    formTopupManual: {
      fromBankName: "",
      fromBankAccountName: "",
      fromBankNumber: "",
      toBankName: { name: "", value: 0 },
      toBankAccountName: "",
      toBankNumber: "",
      amount: "",
      attachment: "" as any
    },
    requestTopupManualDetail: new TopupManualDetail(
      0,
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      0,
      "",
      "",
      "",
      0,
      "",
      "",
      "",
      "",
      0,
      "",
      "",
      0,
      0,
      "",
      "",
      0,
      "",
      ""
    ),
    transactionHistoryList: new TransactionHistoryEntities(
      new Pagination(1, 10),
      []
    ),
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
    filter: {
      name: "",
      value: ""
    },
    getDetailTopupManual: () => getDetailTopupManual(),
    setShowRequestTopupManualDetail: () => setShowRequestTopupManualDetail(),
    setShowTopupTransactionHistory: () => setShowTopupTransactionHistory(),
    setModalDownloadMutation: () => setModalDownloadMutation(),
    getDownloadBalanceReportMutation: () => getDownloadBalanceReportMutation(),
    getListBankManual: () => getListBankManual(),
    resetFormTopupManual: () => resetFormTopupManual(),
    setShowTopupUploadForm: () => setShowTopupUploadForm(),
    setSuccessSubmit: () => setSuccessSubmit(),
    setError: () => setError(),
    addTopupManual: () => addTopupManual(),
    initDataTableTransactionHistoryList: () => initDataTableTransactionHistoryList(),
    fetchTransactionHistoryList: () => fetchTransactionHistoryList(),
    setStatus: () => setStatus(),
    setPeriodeStart: () => setPeriodeStart(),
    setPeriodeEnd: () => setPeriodeEnd(),
    setTopupManualIdToDetail: () => setTopupManualIdToDetail(),
    setSelectedBankManual: () => setSelectedBankManual(),
    getDetailBankManual: () => getDetailBankManual(),
    setOpenModalTopup: () => setOpenModalTopup(),
    getListBankVirtualAccount: () => getListBankVirtualAccount(),
    setSelectedBankVirtualAccount: () => setSelectedBankVirtualAccount(),
    getBalanceList: () => getBalanceList(),
    getBeneficiaryAccList: () => getBeneficiaryAccList(),
    withdrawBalance: () => withdrawBalance(),
    setFirstRequest: () => setFirstRequest(),
    initTransactionList: () => initTransactionList(),
    fetchTransactionList: () => fetchTransactionList(),
    setStartDate: () => setStartDate(),
    setSearch: () => setSearch(),
    setFilter: () => setFilter(),
    setFirstPage: () => setFirstPage(),
    setEndDate: () => setEndDate(),
    setModalSuccess: () => setModalSuccess(),
  }
}));
