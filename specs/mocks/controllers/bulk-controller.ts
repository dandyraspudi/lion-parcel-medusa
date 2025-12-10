/* eslint-disable @typescript-eslint/camelcase */
export const getBulkUploadList = jest.fn();
export const getDetailBulkUploadList = jest.fn();
export const getBaseRatesList = jest.fn();
export const selectArchiveType = jest.fn();
export const selectStatusUpload = jest.fn();
export const setIsOpenUpload = jest.fn();
export const setFirstPage = jest.fn();
export const setNextPage = jest.fn();
export const setPrevPage = jest.fn();
export const search = jest.fn();
export const clear = jest.fn();
export const handleError = jest.fn();
export const setRetailStart = jest.fn();
export const setRetailEnd = jest.fn();
export const setOpenNotification = jest.fn();

jest.mock("@/app/ui/controllers/BulkController", () => ({
  BulkController: {
    getBulkList: () => getBulkUploadList(),
    getBaseRatesList: () => getBaseRatesList(),
    selectArchiveType: () => selectArchiveType(),
    selectStatusUpload: () => selectStatusUpload(),
    setIsOpenUpload: () => setIsOpenUpload(),
    handleError: () => handleError(),
    setRetailStart: () => setRetailStart(),
    setRetailEnd: () => setRetailEnd(),
    setOpenNotification: () => setOpenNotification(),
    bulkData: {
      bulkData: []
    },
    detailBulk: {
      id: 0,
      activity_name: "",
      archive_type: "",
      status: "",
      created_name: "",
      created_email: "",
      name_version: "",
      periode: "",
      archive_file: "",
      archive_file_name: "",
      failed_file: "",
      failed_file_name: "",
      created_at: "",
      dataProcessed: 0,
      totalData: 0,
      clientName: ""
    },
    isLoadingListData: false,
    isError: false,
    isErrorCause: "",
    versionName: [],
    isLoading: false,
    responsePayload: null,
    message: "",
    type: "",
    setFirstPage: () => setFirstPage(),
    searchActivity: jest.fn(),
    selectType: jest.fn(),
    selectStatus: jest.fn(),
    setNextPage: () => setNextPage(),
    setPrevPage: () => setPrevPage(),
    search: () => search(),
    activity_name: "",
    archive_type: "",
    status: "",
    clear: () => clear(),
    page: 1,
    _onGetDetail: (params: any) => getDetailBulkUploadList(params),
    isOpenUpload: false
  }
}));
