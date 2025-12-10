const DeliveryManifestControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/DeliveryManifestController"
);
export const getDeliveryManifestList = jest.fn();
export const getDetailDeliveryStt = jest.fn();
export const fetchDeliveryManifestList = jest.fn();
export const updateDelivery = jest.fn().mockResolvedValue({
  data: {
    totalSttFailed: 1,
    sttFailed: [],
    totalSttSuccess: 0,
  },
});
export const getDeliveryManifestPdfData = jest.fn().mockResolvedValue({
  deliveryManifestId: 0,
  deliveryManifestNo: "",
  deliveryManifestDestinationCityId: "",
  deliveryManifestDestinationCityName: "",
  deliveryManifestPartnerId: 0,
  deliveryManifestPartnerCode: "",
  deliveryManifestPartnerName: "",
  deliveryManifestTotalStt: 0,
  deliveryManifestTotalSttPiece: 0,
  deliveryManifestTotalGrossWeight: 0,
  deliveryManifestTotalVolumeWeight: 0,
  deliveryManifestCreatedAt: "",
  deliveryManifestCreatedName: "",
  stt: [
    {
      sttId: 0,
      sttNo: "STT-DUMMY",
      sttProductType: "",
      sttTotalPiece: 0,
      sttDestinationCityId: "",
      sttDestinationCityName: "",
      sttWoodPacking: "",
      sttCommodityCode: "",
      sttCommodityName: "",
      sttGrossWeight: 0,
      sttVolumeWeight: 0,
      sttChargeableWeight: 0,
      sttCodAmount: 0,
      sttRecipientName: "",
      sttRecipientAddress: "",
      sttRecipientPhone: "",
      piece: [],
    },
  ],
});
export const setEndDate = jest.fn();
export const setStartDate = jest.fn();
export const setError = jest.fn();
export const setErrorCause = jest.fn();
export const setOpenSuccess = jest.fn();
export const setFailed = jest.fn();
export const setFirstPage = jest.fn();
export const setSearch = jest.fn();

jest.mock("@/app/ui/controllers/DeliveryManifestController", () => ({
  DeliveryManifestController: {
    ...DeliveryManifestControllerOriginalState.DeliveryManifestController,
    ...DeliveryManifestControllerOriginalState.DeliveryManifestController.store
      ._state.data["incoming-delivery-manifest"],
    getDeliveryManifestList: () => getDeliveryManifestList(),
    fetchDeliveryManifestList: () => fetchDeliveryManifestList(),
    getDetailDeliveryStt: () => getDetailDeliveryStt(),
    getDeliveryManifestPdfData: () => getDeliveryManifestPdfData(),
    updateDelivery: () => updateDelivery(),
    setErrorPrint: () => jest.fn(),
    setLoadingPrint: () => jest.fn(),
    setSttFailedUpdate: () => jest.fn(),
    setLoadingUpdate: () => jest.fn(),
    setRespUpdateDelivery: () => jest.fn(),
    setErrorUpdate: () => jest.fn(),
    setErrorCauseUpdate: () => jest.fn(),
    setSearch: () => setSearch(),
    setOpenSuccess: () => setOpenSuccess(),
    setFailed: () => setFailed(),
    setIsLoading: () => jest.fn(),
    setStartDate: () => setStartDate(),
    setEndDate: () => setEndDate(),
    setError: () => setError(),
    setErrorCause: () => setErrorCause(),
    setFirstPage: () => setFirstPage(),
  },
}));
