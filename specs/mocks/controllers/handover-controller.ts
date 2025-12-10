export const getHandoverList = jest.fn();
export const getSttDetail = jest.fn().mockResolvedValue({
  handoverManifestId: 0,
  handoverManifestTotalStt: 0,
  handoverTotalPiece: 0,
  handoverManifestTotalGrossWeight: 0,
  handoverManifestTotalVolumeWeight: 0,
  handoverPartnerName: "",
  handoverDestinationPartnerName: "",
  handoverVendorCode: "",
  handoverArrivalCitycode: "",
  handoverArrivalCityName: "",
  handoverCreatedAt: "",
  stt: [
    {
      sttId: "",
      sttNo: "",
      sttProductType: "",
      sttTotalPiece: "",
      sttDestinationCityId: "",
      sttDestinationCityName: "",
      sttWoodPacking: "",
      sttCommodityCode: "",
      sttCommodityName: "",
      sttGrossWeight: 0,
      sttVolumeWeight: 0,
      sttChargeableWeight: 0,
      sttCodAmount: 0,
      sttPiece: [],
      sttOriginCityId: "",
      sttOriginCityName: "",
      sttElexysNo: ""
    }
  ]
});
export const fetchHandoverList = jest.fn();
export const getPartnerVendor = jest.fn().mockResolvedValue(true);
export const onUpdate = jest.fn().mockResolvedValue({
  data: {
    totalSttFailed: 1,
    sttFailed: [],
    totalSttSuccess: 0
  }
});
export const getDetailHandover = jest.fn().mockResolvedValue(true);
export const setEndDate = jest.fn();
export const setStartDate = jest.fn();
export const setError = jest.fn();
export const setErrorCause = jest.fn();
export const setFilter = jest.fn();

const HandoverControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/HandoverController"
);
jest.mock("@/app/ui/controllers/HandoverController", () => ({
  HandoverController: {
    ...HandoverControllerOriginalState.HandoverController,
    ...HandoverControllerOriginalState.HandoverController
      .store._state.data["handover"],
    isLoading: false,
    isLoadingDetail: false,
    isLoadingSttDetail: false,
    isLoadingSubConsole: false,
    isError: false,
    errorCause: "",
    filter: {
      startDate: "",
      endDate: "",
      destinationPartnerId: ""
    },
    handoverList: { pagination: { page: 1, limit: 10 }, data: [] },
    subconsoleList: { pagination: { page: 1, limit: 10 }, data: [] },
    detailHandover: {
      handoverManifestId: 0,
      handoverManifestTotalStt: 0,
      handoverTotalPiece: 0,
      handoverManifestTotalGrossWeight: 0,
      handoverManifestTotalVolumeWeight: 0,
      handoverPartnerName: "",
      handoverDestinationPartnerName: "",
      handoverVendorCode: "",
      handoverArrivalCitycode: "",
      handoverArrivalCityName: "",
      handoverCreatedAt: "",
      handoverOriginCityCode: "",
      handoverOriginCityName: "",
      handoverCreatedBy: "",
      stt: []
    },
    isLoadingPartnerVendor: false,
    partnerVendorList: [],
    getHandoverList: () => getHandoverList(),
    getSttDetail: () => getSttDetail(),
    fetchHandoverList: () => fetchHandoverList(),
    getDetailHandover: () => getDetailHandover(),
    getListSubconsole: () => jest.fn(),
    getPartnerVendor: () => getPartnerVendor(),
    onUpdate: () => onUpdate(),
    setHandoverList: () => jest.fn(),
    setPartnerVendorList: () => jest.fn(),
    setSubConsoleId: () => jest.fn(),
    setSubconsoleList: () => jest.fn(),
    setDetailHandover: () => jest.fn(),
    setIsLoading: () => jest.fn(),
    setIsLoadingSttDetail: () => jest.fn(),
    setIsLoadingSubConsole: () => jest.fn(),
    setLoadingPartnerVendor: () => jest.fn(),
    setStartDate: () => setStartDate(),
    setEndDate: () => setEndDate(),
    setError: () => setError(),
    setErrorCause: () => setErrorCause(),
    setFilter: () => setFilter()
  }
}));
