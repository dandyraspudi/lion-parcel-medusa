export const initExchangeRates = jest.fn();
export const _onGetList = jest.fn();
export const setFirstPage = jest.fn();
export const setError = jest.fn();
export const fetchExchangeRate = jest.fn();
export const setStatusAction = jest.fn();
export const setFromAction = jest.fn();
export const setToAction = jest.fn();
export const getDetailExchange = jest.fn();
export const setOpenModal = jest.fn();
export const setErrorEdit = jest.fn();
export const setOpenModalSuccess = jest.fn();
export const _onEditExchange = jest.fn();
export const setPeriodeStart = jest.fn();
export const setPeriodeEnd = jest.fn();
export const setErrorValidation = jest.fn();
export const handleError = jest.fn();
export const _onAddExchangeRate = jest.fn();
jest.mock("@/app/ui/controllers/ExchangeRateController", () => ({
  ExchangeRateController: {
    initExchangeRates: () => initExchangeRates(),
    _onGetList: () => _onGetList(),
    setFirstPage: () => setFirstPage(),
    setError: () => setError(),
    fetchExchangeRate: () => fetchExchangeRate(),
    setOpenModalSuccess: () => setOpenModalSuccess(),
    setStatusAction: () => setStatusAction(),
    setFromAction: () => setFromAction(),
    setToAction: () => setToAction(),
    getDetailExchange: () => getDetailExchange(),
    setOpenModal: () => setOpenModal(),
    setErrorEdit: () => setErrorEdit(),
    _onEditExchange: () => _onEditExchange(),
    setPeriodeStart: () => setPeriodeStart(),
    setPeriodeEnd: () => setPeriodeEnd(),
    setErrorValidation: () => setErrorValidation(),
    handleError: () => handleError(),
    _onAddExchangeRate: () => _onAddExchangeRate(),
    errorCause: "",
    exchangeRateData: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: []
    },
    exchangeRateDetail: {
      id: 1,
      exchangeRateFrom: "MOCK",
      exchangeRateTo: "MOCK",
      exchangeRate: 1,
      status: "MOCK",
      startDate: "MOCK",
      endDate: "MOCK",
      createdAt: "MOCK",
      updatedAt: "MOCK",
      createdBy: "MOCK",
      updatedBy: "MOCK"
    },
    openModal: false,
    isError: false,
    isErrorEdit: false
  }
}));