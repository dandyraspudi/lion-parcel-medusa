export const initDataTable = jest.fn();
export const getTopUpVerificationList = jest.fn();
export const setAdvancedFilter = jest.fn();
export const verifyTopUpVerification = jest.fn().mockResolvedValue({
  success: 1
});
export const getListBank = jest.fn().mockResolvedValue(["MOCK"]);

jest.mock("@/app/ui/controllers/TopUpVerificationController", () => ({
  TopUpVerificationController: {
    isError: false,
    isLoading: false,
    isFirstRequest: true,
    errorCause: "",
    search: "",
    topUpVerificationList: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: []
    },
    advancedFilter: {
      status: "",
      partner: "",
      verifiedBy: "",
      bank: ""
    },
    topUpVerificationDetail: {
      id: "MOCK",
      genesisTransactionId: "MOCK",
      senderBankName: "MOCK",
      senderBankAccountName: "MOCK",
      senderBankAccountNumber: "MOCK",
      recipientBankName: "MOCK",
      recipientBankAccountName: "MOCK",
      recipientBankAccountNumber: "MOCK",
      amount: 0,
      amountVerified: 0,
      amountApproved: 0,
      status: "MOCK",
      reasonRejected: "MOCK",
      fileOfProof: "MOCK",
      actorType: "MOCK",
      actorName: "MOCK",
      actorCode: "MOCK",
      createdAt: new Date().toISOString(),
      createdBy: "MOCK",
      updatedAt: new Date().toISOString(),
      updatedBy: "MOCK",
      verifiedAt: new Date().toISOString(),
      verifiedBy: "MOCK",
      approvedAt: new Date().toISOString(),
      approvedBy: "MOCK"
    },
    initDataTable: () => initDataTable(),
    getTopUpVerificationList: () => getTopUpVerificationList(),
    fetchTopUpVerificationDetail: jest.fn(),
    getListBank: () => getListBank(),
    getListVerifier: jest
      .fn()
      .mockResolvedValue([{ actorName: "MOCK", actorId: "MOCK" }]),
    setFirstRequest: jest.fn(),
    setFirst: jest.fn(),
    setFirstPage: jest.fn(),
    searchAction: jest.fn(),
    setSearch: jest.fn(),
    setAdvancedFilter: () => setAdvancedFilter(),
    setTopUpVerificationList: jest.fn(),
    setTopUpVerificationDetail: jest.fn(),
    setErrorCause: jest.fn(),
    setLoading: jest.fn(),
    setError: jest.fn(),
    rejectTopUpVerification: jest.fn(),
    verifyTopUpVerification: () => verifyTopUpVerification()
  }
}));
