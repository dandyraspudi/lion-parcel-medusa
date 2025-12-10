/* eslint-disable @typescript-eslint/camelcase */
export const resetForm = jest.fn();
export const setSearch = jest.fn();
export const fetchStiDestList = jest.fn();
export const fetchCargoList = jest.fn();
export const fetchBaggingList = jest.fn();
export const setFirstPage = jest.fn();
export const setForm = jest.fn();
export const getStiDestManifestDetail = jest.fn();
export const getDownloadData = jest.fn();
export const printAWBLionCargo = jest.fn();
export const setErrorPrint = jest.fn();
export const setErrorCause = jest.fn();
export const setAdvanceFilterData = jest.fn();
export const getDownload = jest.fn();
jest.mock("@/app/ui/controllers/IncomingOutgoingController", () => ({
  IncomingOutgoingController: {
    isError: false,
    errorCause: "",
    form: {
      console: "",
      processName: "",
      processValue: "",
      periodStart: "",
      periodEnd: "",
      partnerId: 0
    },
    resetForm: () => resetForm(),
    fetchStiDestList: () => fetchStiDestList(),
    fetchCargoList: () => fetchCargoList(),
    fetchBaggingList: () => fetchBaggingList(),
    setForm: () => setForm(),
    getDownload: () => getDownload()
  }
}));
jest.mock("lodash/debounce", () => jest.fn(fn => fn));
