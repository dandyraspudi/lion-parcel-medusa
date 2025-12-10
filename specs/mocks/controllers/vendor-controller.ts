/* eslint-disable @typescript-eslint/camelcase */
export const getVendorList = jest.fn();
export const getVendorDetail = jest.fn();
export const editVendor = jest.fn();
export const setNextPage = jest.fn();
export const setPrevPage = jest.fn();
export const setFirstPage = jest.fn();
export const setPageAction = jest.fn();
export const selectStatusAction = jest.fn();
export const searchAction = jest.fn();
export const clear = jest.fn();
export const handleError = jest.fn();
export const fetchVendorList = jest.fn();
export const getDeliveryVendorList = jest.fn();
export const addDeliveryVendor = jest.fn();
export const initRequest = jest.fn();
export const setStatus = jest.fn();
export const setRoute = jest.fn();
export const setModalOpenSave = jest.fn();
export const setContractStart = jest.fn();
export const setContractEnd = jest.fn();
jest.mock("@/app/ui/controllers/VendorController", () => ({
  VendorController: {
    getVendorList: () => getVendorList(),
    getVendorDetail: () => getVendorDetail(),
    editVendor: () => editVendor(),
    setNextPage: () => setNextPage(),
    setPrevPage: () => setPrevPage(),
    setFirstPage: () => setFirstPage(),
    setPageAction: () => setPageAction(),
    searchAction: () => searchAction(),
    selectStatusAction: () => selectStatusAction(),
    clear: () => clear(),
    handleError: () => handleError(),
    fetchVendorList: () => fetchVendorList(),
    getDeliveryVendorList: () => getDeliveryVendorList(),
    addDeliveryVendor: () => addDeliveryVendor(),
    initRequest: () => initRequest(),
    setStatus: () => setStatus(),
    setRoute: () => setRoute(),
    setModalOpenSave: () => setModalOpenSave(),
    setContractStart: () => setContractStart(),
    setContractEnd: () => setContractEnd(),
    isError: false,
    isErrorCause: "",
    isLoading: false,
    isLoadingDetail: false,
    vendorData: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: []
    },
    vendorDetail: {
      id: 10,
      code: "MOCK",
      name: "MOCK",
      email: "MOCK@GMAIL.COM",
      phone_number: "0812345678",
      address: "MOCK ADDRESS",
      status: "ACTIVE",
      contract_end: new Date(),
      contract_start: new Date(),
      tax_number: "328492823"
    },
    isErrorEdit: false,
    isRoute: false,
    convertContractStart: new Date(),
    convertContractEnd: new Date(),
    openModal: false,
    errorCause: "",
    messageSuccess: ""
  }
}));
