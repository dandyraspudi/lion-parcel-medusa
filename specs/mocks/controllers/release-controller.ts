export const getReleaseList = jest.fn();
export const setIsLoading = jest.fn();
export const setSearch = jest.fn();
export const setPeriodeStart = jest.fn();
export const setPeriodeEnd = jest.fn();
export const setError = jest.fn();
export const setErrorCause = jest.fn();
export const setShowFormUpdate = jest.fn();
export const updateBulkUpdateRelease = jest.fn();

export const getReleaseDetail = jest.fn();
jest.mock("@/app/ui/controllers/ReleaseController", () => ({
  ReleaseController: {
    isLoading: false,
    errorCause: "",
    filter: {
      startDate: "",
      endDate: "",
      search: ""
    },
    periodeStart: new Date(),
    periodeEnd: new Date(),
    showFormUpdate: false,
    releaseList: { pagination: { page: 1, limit: 10 }, data: [] },
    getReleaseList: () => getReleaseList(),
    setIsLoading: () => setIsLoading(),
    setSearch: () => setSearch(),
    setPeriodeStart: () => setPeriodeStart(),
    setPeriodeEnd: () => setPeriodeEnd(),
    setError: () => setError(),
    setErrorCause: () => setErrorCause(),
    setShowFormUpdate: () => setShowFormUpdate(),
    updateBulkUpdateRelease: () => updateBulkUpdateRelease(),
    getReleaseDetail: () => getReleaseDetail(),
  }
}));
