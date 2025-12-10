export const setSearch = jest.fn();
export const setStatus = jest.fn();
export const setType = jest.fn();
export const setFirstPage = jest.fn();
export const fetchTransportVendorList = jest.fn();
export const searchAction = jest.fn();
export const clear = jest.fn();
export const selectTypeAction = jest.fn();
export const selectStatusAction = jest.fn();
export const setNextPage = jest.fn();
export const setPrevPage = jest.fn();
export const getTransportDetail = jest.fn();
export const setErrorEdit = jest.fn();
export const getVendorDetail = jest.fn();
export const setErrorVendorStatus = jest.fn();
export const editTransport  = jest.fn();
export const setOpenModal = jest.fn();
jest.mock("@/app/ui/controllers/TransportController", () => ({
  TransportController: {
    setSearch: () => setSearch(),
    setStatus: () => setStatus(),
    setType: () => setType(),
    setFirstPage: () => setFirstPage(),
    fetchTransportVendorList: () => fetchTransportVendorList(),
    searchAction: () => searchAction(),
    selectTypeAction: () => selectTypeAction(),
    clear: () => clear(),
    selectStatusAction: () => selectStatusAction(),
    setNextPage: () => setNextPage(),
    setPrevPage: () => setPrevPage(),
    getTransportDetail: () => getTransportDetail(),
    setErrorEdit: () => setErrorEdit(),
    getVendorDetail: () => getVendorDetail(),
    setErrorVendorStatus: () => setErrorVendorStatus(),
    editTransport: () => editTransport(),
    setOpenModal : () => setOpenModal(),
    firstRequest: false,
    transportData: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: [
        {
          id: 2,
          transportCode: "MOCK",
          transportType: "MOCK",
          vendorId: 2,
          vendorName: "MOCK",
          vendorCode: "MOCK",
          status: "MOCK",
          createdAt: "MOCK",
          updatedAt: "MOCK",
          createdBy: 1,
          updatedBy: 1
        }
      ]
    },
    transportDetail: {
      id: 2,
      transportCode: "MOCK",
      transportType: "MOCK",
      vendorId: 2,
      vendorName: "MOCK",
      vendorCode: "MOCK",
      status: "active",
      createdAt: "MOCK",
      updatedAt: "MOCK",
      createdBy: "MOCK",
      updatedBy: "MOCK"
    }
  }
}));
