//mocs
export const getPodDexList = jest.fn();
export const fetchPodDexList = jest.fn();
export const setEndDate = jest.fn();
export const setStartDate = jest.fn();
export const setError = jest.fn();
export const setErrorCause = jest.fn();
export const getReasonList = jest.fn();
export const updatePodDex = jest.fn().mockResolvedValue(true);
export const selectStatus = jest.fn();
export const selectType = jest.fn();
export const setFirstRequest = jest.fn();
export const setType = jest.fn();
export const initDataTable = jest.fn();
export const setPodDexDetailData = jest.fn();
export const setProduct = jest.fn();
export const setSearch = jest.fn();
export const setPagination = jest.fn();

jest.mock("@/app/ui/controllers/PodDexController", () => ({
  PodDexController: {
    isLoading: false,
    isError: false,
    errorCause: "",
    filter: {
      startDate: "",
      endDate: "",
      search: "",
      destinationCityCode: "",
      product: ""
    },
    pagination: {
      page: 1,
      limit: 10
    },
    reasonList: [],
    podDexList: {
      success: true,
      code: 200,
      message: "",
      pagination: { page: 1, limit: 10 },
      data: []
    },
    podDexDetailData: {},
    isConfirm: false,
    isErrorUpdate: false,
    isLoadingUpdate: false,
    status: "",
    type: "",
    isFirstRequest: false,
    getPodDexList: () => getPodDexList(),
    fetchPodDexList: () => fetchPodDexList(),
    getReasonList: () => getReasonList(),
    updatePodDex: () => updatePodDex(),
    selectStatus: () => selectStatus(),
    selectType: () => selectType(),
    setFirstRequest: () => setFirstRequest(),
    setType: () => setType(),
    setPodDexDetailData: () => setPodDexDetailData(),
    setProduct: () => setProduct(),
    setSearch: () => setSearch(),
    initDataTable: () => initDataTable(),
    setLoadingUpdate: () => jest.fn(),
    setErrorUpdate: () => jest.fn(),
    onReset: () => jest.fn(),
    setResetPodDexDetailData: () => jest.fn(),
    setPodDex: () => jest.fn(),
    setReasonList: () => jest.fn(),
    setConfirm: () => jest.fn(),
    setIsLoading: () => jest.fn(),
    setDestinationCityCode: () => jest.fn(),
    setStartDate: () => setStartDate(),
    setEndDate: () => setEndDate(),
    setError: () => setError(),
    setErrorCause: () => setErrorCause(),
    setPagination: () => setPagination()
  }
}));
jest.mock("@/app/ui/controllers/AccountController", () => ({
  AccountController: {
    accountData: {
      account_type: "partner",
      account_type_detail: {
        company_name: "",
        type: "console"
      },
      account_location: { city_code: "", city_name: "" }
    },
    checkAccountLocation: jest.fn()
  }
}));
