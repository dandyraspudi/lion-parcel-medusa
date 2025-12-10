export const fetchElexysFailedBookingList = jest.fn();
export const initIntegrationMonitoringList = jest.fn();
export const getElexysFailedBookingList = jest.fn();
export const downloadElexysFailedBooking = jest.fn();
export const searchAction = jest.fn();
export const setFirstPage = jest.fn();
export const retryBooking = jest.fn();
export const trackStt = jest.fn();
export const initLogStt = jest.fn();

jest.mock("@/app/ui/controllers/IntegrationMonitoringController", () => ({
  IntegrationMonitoringController: {
    isLoading: false,
    errorCause: "",
    isOpenModalDownloadFailedBooking: false,
    isSuccessDownloadFailedBooking: false,
    showModalSuccessRetryBooking: false,
    showModalRetryBooking: false,
    elexysFailedBookingList: { pagination: { page: 1, limit: 10 }, data: [] },
    filter: {
      search: "",
      sort: ""
    },
    advanceFilterData: {
      suffix: [],
      status: []
    },
    pagination: {
      page: 1,
      limit: 10
    },

    isError: false,
    showSttDetail: false,
    logStt: {
      sttNo: "",
      partnerlogHydra: [],
      partnerlogGober: []
    },
    fetchElexysFailedBookingList: () => fetchElexysFailedBookingList(),
    initIntegrationMonitoringList: () => initIntegrationMonitoringList(),
    getElexysFailedBookingList: () => getElexysFailedBookingList(),
    downloadElexysFailedBooking: () => downloadElexysFailedBooking(),
    searchAction: () => searchAction(),
    setFirstPage: () => setFirstPage(),
    retryBooking: () => retryBooking(),
    trackStt: () => trackStt(),
    initLogStt: () => initLogStt(),
    setLogStt: jest.fn(),
    setError: jest.fn(),
    setShowSttDetail: jest.fn(),
    setFirst: jest.fn(),
    setAdvanceFilterData: jest.fn(),
    setFilter: jest.fn(),
    setElexysFailedBookingList: jest.fn(),
    setLoading: jest.fn(),
    setErrorCause: jest.fn(),
    setOpenModalFailedBooking: jest.fn(),
    setSuccessDownloadFailedBooking: jest.fn(),
    setshowModalSuccessRetryBooking: jest.fn(),
    setModalRetryBooking: jest.fn()
  }
}));
