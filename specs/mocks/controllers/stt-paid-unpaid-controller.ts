export const initSTTPaidUnpaid = jest.fn();
export const getTotalSTTPaidUnread = jest.fn();
export const setTotalSTTPaidUnread = jest.fn();
export const setFirstPage = jest.fn();
export const setFilter = jest.fn();
export const fetchSTTPaidUnpaid = jest.fn();
export const setSearch = jest.fn();
export const setFirstRequest = jest.fn();
export const resetFilter = jest.fn();
export const getDownloadStt = jest.fn();
jest.mock("@/app/ui/controllers/STTPaidUnpaidController", () => ({
  STTPaidUnpaidController: {
    isLoading: false,
    isError: false,
    errorCause: "",
    firstRequest: true,
    shipmentBookingData: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: [
        {
          sttId: 404774,
          sttNo: "MOCK",
          sttElexysNo: "",
          sttShipmentId: "MOCK",
          sttRecipientAddress: "MOCK",
          sttCommodityName: "MOCK",
          sttClientId: 2311,
          sttPosId: 0,
          sttIsCod: false,
          sttProductType: "MOCK",
          sttChargeAbleWeight: 1,
          sttTotalPiece: 2,
          sttLastStatusId: "MOCK",
          sttLastStatusIdDescription: "MOCK",
          sttWarningStatus: "",
          sttWarningStatusDescription: "",
          sttCounter: 2,
          sttInsuranceType: "MOCK",
          sttOriginCity: "MOCK",
          sttDestinationCity: "MOCK",
          sttBookedName: "MOCK",
          sttBilledTo: "MOCK",
          sttCreatedName: "MOCK",
          sttCreatedAt: "MOCK",
          sttUpdatedAt: "MOCK",
          sttPaymentStatus: "MOCK",
          sttPaymentDate: "MOCK",
          sttOriginCityName: "MOCK",
          sttDestinationCityName: "MOCK",
          sttUpdateBy: "MOCK",
          sttProcessState: "MOCK"
        }
      ]
    },
    totalSTTPaidUnreadData: {
      totalUnread: 0,
      lastOpenAt: ""
    },
    filter: {
      paymentStatus: { name: "", value: "" },
      processStatus: { name: "", value: "" },
      lastStatus: { name: "", value: "" },
      startDateRange: "",
      endDateRange: "",
      status: "",
      cityOrigin: "" as any,
      cityDestination: "" as any
    },
    initSTTPaidUnpaid: () => initSTTPaidUnpaid(),
    getTotalSTTPaidUnread: () => getTotalSTTPaidUnread(),
    setFirstPage: () => setFirstPage(),
    setFilter: () => setFilter(),
    fetchSTTPaidUnpaid: () => fetchSTTPaidUnpaid(),
    setSearch: () => setSearch(),
    setFirstRequest: () => setFirstRequest(),
    setTotalSTTPaidUnread: () => setTotalSTTPaidUnread(),
    resetFilter: () => resetFilter(),
    getDownloadStt: () => getDownloadStt()
}
}));
