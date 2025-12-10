import { StiDestDetail } from "@/domain/entities/StiDest";

/* eslint-disable @typescript-eslint/camelcase */
export const getStiDestList = jest.fn();
export const getStiDestSttList = jest.fn();
export const fetchStiDestList = jest.fn();
export const onGenerateStiDest = jest.fn().mockResolvedValue({
  data: {
    totalSttFailed: 1,
    sttFailed: [],
    totalSttSuccess: 0
  }
});
export const getStiDestManifestDetail = jest.fn().mockResolvedValue(true);
export const downloadStiDest = jest.fn();
export const setIsLoadingPrint = jest.fn();
export const setStiDestIdToGeneratePdf = jest.fn();
export const setEndDate = jest.fn();
export const setStartDate = jest.fn();
export const setOpenSuccess = jest.fn();
export const setStiDestManifestData = jest.fn();
export const setSttFailed = jest.fn();
export const setErrorPrint = jest.fn();
export const setErrorPrintCause = jest.fn();
export const setStiDest = jest.fn();
export const setIsLoading = jest.fn();
export const setSearch = jest.fn();
export const setError = jest.fn();
export const setErrorCause = jest.fn();
export const setFailed = jest.fn();
export const setFirstPage = jest.fn();
export const setFilter = jest.fn();
const StiDestControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/StiDestController"
);

jest.mock("@/app/ui/controllers/StiDestController", () => ({
  StiDestController: {
    ...StiDestControllerOriginalState.StiDestController,
    ...StiDestControllerOriginalState.StiDestController.store._state.data[
      "incoming-sti-dest"
    ],
    isLoading: false,
    isFailed: false,
    isError: false,
    errorCause: "",
    filter: {
      startDate: "",
      endDate: "",
      search: ""
    },
    stiDestList: { pagination: { page: 1, limit: 10 }, data: [] },
    isLoadingPrint: false,
    isErrorPrint: false,
    isOpenSuccess: false,
    errorPrintCause: "",
    StiDestIdToGeneratePdf: 0,
    StiDestManifestData: {
      stiDestPartnerId: 0,
      stiDestCPartnerName: "",
      stiDestCityName: "",
      stiDestCityCode: "",
      stiDestCargoNo: "",
      stiDestCustomVehicleNo: "",
      stiDestCargoType: "",
      stiDestTotalStt: 0,
      stiDestTotalPieces: 0,
      stiDesttotalGrossWeight: 0,
      stiDesttotalVolumeWeight: 0,
      stiDestCreatedAt: "",
      stt: []
    },
    sttFailed: [],
    stiDestDetail: new StiDestDetail({
      stiDestId: 20159,
      consolidatorName: "PT. Lion Express",
      originConsolidator: "JAKARTA",
      destinationConsolidator: "JAKARTA",
      originCityCode: "CGK",
      destinationCityCode: "CGK",
      stiDestDate: "2023-01-23T23:00:29+07:00",
      stiDestCargoNo: "",
      stiDestCustomVehicleNo: "",
      stiDestCargoType: "",
      stt: [
        {
          sttId: 464269,
          sttElexysNumber: "",
          sttNo: "88LP1674489608525",
          sttProductType: "REGPACK",
          sttTotalPiece: "1",
          sttDestinationCityId: "CGK",
          sttDestinationCityName: "JAKARTA",
          sttWoodPacking: "",
          sttCommodityCode: "GAR 5",
          sttCommodityName: "KEMEJA",
          sttGrossWeight: 5,
          sttVolumeWeight: 0.166667,
          sttChargeableWeight: 5,
          sttCodAmount: 0,
          sttBagNo: "-",
          sttPiece: [
            {
              sttPieceId: 603783,
              sttPieceGrossWeight: 5,
              sttPieceVolumeWeight: 0.166667,
              sttPieceNo: 1
            }
          ],
          origin: "CGK",
          destination: "CGK"
        }
      ],
      totalGrossWeight: 5,
      totalPiece: 1,
      totalStt: 1,
      totalVolumeWeight: 0.166667,
      sttCreatedName: "conscgksu"
    }),
    getStiDestList: () => getStiDestList(),
    getStiDestSttList: () => getStiDestSttList(),
    fetchStiDestList: () => fetchStiDestList(),
    getStiDestManifestDetail: () => getStiDestManifestDetail(),
    onGenerateStiDest: () => onGenerateStiDest(),
    downloadStiDest: () => downloadStiDest(),
    setIsLoadingPrint: () => setIsLoadingPrint(),
    setStiDestIdToGeneratePdf: () => setStiDestIdToGeneratePdf(),
    setStiDestManifestData: () => setStiDestManifestData(),
    setErrorPrint: () => setErrorPrint(),
    setErrorPrintCause: () => setErrorPrintCause(),
    setStiDest: () => setStiDest(),
    setIsLoading: () => setIsLoading(),
    setSearch: () => setSearch(),
    setStartDate: () => setStartDate(),
    setEndDate: () => setEndDate(),
    setError: () => setError(),
    setOpenSuccess: () => setOpenSuccess(),
    setErrorCause: () => setErrorCause(),
    setSttFailed: () => setSttFailed(),
    setFailed: () => setFailed(),
    setFirstPage: () => setFirstPage(),
    setFilter: () => setFilter()
  }
}));
