/* eslint-disable @typescript-eslint/camelcase */
export const getDetailSttNumber = jest.fn();
export const getListSTI = jest.fn();
export const fetchSTIList = jest.fn();
export const initPagination = jest.fn();
export const onGenerateSti = jest.fn().mockResolvedValue({
  data: {
    total_stt_failed: 1,
    stt_failed: [],
    total_stt_success: 0
  }
});
export const getStiManifestDetail = jest.fn().mockResolvedValue(true);
export const downloadSti = jest.fn();
export const setIsLoadingPrint = jest.fn();
export const setStiIdToGeneratePdf = jest.fn();
export const setOpenSuccess = jest.fn();
export const setPeriodeStart = jest.fn();
export const setPeriodeEnd = jest.fn();
export const setSttFailed = jest.fn();
export const setFilter = jest.fn();

jest.mock("@/app/ui/controllers/STIController", () => ({
  STIController: {
    isLoading: false,
    isError: false,
    errorCause: "",
    periodeStart: null,
    periodeEnd: null,
    STIList: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: []
    },
    isOpenSucess: false,
    isLoadingPrint: false,
    isErrorPrint: false,
    errorPrintCause: "",
    stiIdToGeneratePdf: 0,
    stiManifestData: {
      consolidatorName: "",
      originConsolidator: "",
      stiDate: "",
      totalStt: 0,
      totalPiece: 0,
      totalGrossWeight: 0,
      totalVolumeWeight: 0,
      stt: []
    },
    sttFailed: [],
    getDetailSttNumber: () => getDetailSttNumber(),
    getListSTI: () => getListSTI(),
    fetchSTIList: () => fetchSTIList(),
    initPagination: () => initPagination(),
    onGenerateSti: () => onGenerateSti(),
    getStiManifestDetail: () => getStiManifestDetail(),
    downloadSti: () => downloadSti(),
    setIsLoadingPrint: () => setIsLoadingPrint(),
    setStiIdToGeneratePdf: () => setStiIdToGeneratePdf(),
    setOpenSuccess: () => setOpenSuccess(),
    setPeriodeStart: () => setPeriodeStart(),
    setPeriodeEnd: () => setPeriodeEnd(),
    setSttFailed: () => setSttFailed(),
    setFilter: () => setFilter()
  }
}));
