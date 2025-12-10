import { BalanceTransactionData } from "@/domain/entities/BalanceTransaction";

export const _onGetList = jest.fn();
export const fetchBalanceTransactionList = jest.fn();
export const setFirstPage = jest.fn();
export const onResetBalanceTransaction = jest.fn();
export const setLoading = jest.fn();
export const setBalanceTransactionData = jest.fn();
export const setError = jest.fn();
export const setErrorCause = jest.fn();
export const setFirstRequest = jest.fn();
export const getBalanceTransactionType = jest.fn();

jest.mock("@/app/ui/controllers/BalanceTransactionControllers", () => ({
  BalanceTransactionControllers: {
    _onGetList: () => _onGetList(),
    fetchBalanceTransactionList: () => fetchBalanceTransactionList(),
    setFirstPage: () => setFirstPage(),
    onResetBalanceTransaction: () => onResetBalanceTransaction(),
    setLoading: () => setLoading(),
    setBalanceTransactionData: () => setBalanceTransactionData(),
    setError: () => setError(),
    setErrorCause: () => setErrorCause(),
    setFirstRequest: () => setFirstRequest(),
    getBalanceTransactionType: () => getBalanceTransactionType(),
    isLoading: false,
    isError: false,
    errorCause: false,
    balanceTransactionData: { pagination: { page: 1, limit: 10 }, data: [new BalanceTransactionData()] },
    isFirstRequest: true,
    data: []
  }
}));
