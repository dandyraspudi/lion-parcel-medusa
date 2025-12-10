export const getBaggingList = jest.fn();
export const fetchBaggingList = jest.fn();
export const getDetailBagging = jest.fn();
export const getDetailSttNumber = jest.fn();
export const onGenerate = jest.fn().mockResolvedValue({
  data: {
    totalSttFailed: 0,
    totalSttSuccess: 1
  }
});
export const updateBagging = jest.fn();
export const downloadBagging = jest.fn();
export const setLoadingGetDetailSttNo = jest.fn();
export const setErrorDetailSttNo = jest.fn();
export const setDetailSttNo = jest.fn();
export const setErrorCauseDetailSttNo = jest.fn();
export const setCreateBagging = jest.fn();
export const setResetCreateBagging = jest.fn();
export const setNotification = jest.fn();
export const setFailed = jest.fn();
export const setSttFailedUpdate = jest.fn();
export const setBaggingDetail = jest.fn();
export const setIsLoading = jest.fn();
export const setLoadingUpdate = jest.fn();
export const setIsLoadingDetail = jest.fn();
export const setSearch = jest.fn();
export const setPeriodeStart = jest.fn();
export const setPeriodeEnd = jest.fn();
export const setError = jest.fn();
export const setErrorUpdate = jest.fn();
export const setErrorCause = jest.fn();
export const setErrorCauseUpdate = jest.fn();
export const setBaggingingId = jest.fn();
export const setOpenSuccess = jest.fn();
export const updateToRTCBagging = jest.fn();

jest.mock("@/app/ui/controllers/BaggingController", () => ({
  BaggingController: {
    isLoading: false,
    isLoadingDetail: false,
    isError: false,
    errorCause: "",
    filter: {
      startDate: "",
      endDate: "",
      search: ""
    },
    periodeStart: new Date(),
    periodeEnd: new Date(),
    baggingList: { pagination: { page: 1, limit: 10 }, data: [] },
    baggingDetail: {
      bagNumber: "",
      partnerName: "",
      originCity: "",
      destinationCity: "",
      partnerType: "",
      baggingDate: new Date(),
      baggingCreatedBy: "",
      totalStt: 0,
      totalGrossWeight: 0,
      totalBagGrossWeight: 0,
      totalBagChargeableWeight: 0,
      totalPiece: 0,
      totalVolumeWeight: 0,
      totalBagVolumeWeight: 0,
      sttResult: []
    },
    isOpenSuccess: false,
    isFailed: false,
    isLoadingUpdate: false,
    isErrorUpdate: false,
    isErrorCauseUpdate: "",
    baggingId: 0,
    responseCreate: {
      success: false,
      message: "",
      sttNumber: "",
      sttId: "",
      pickupManifestId: "",
      data: {
        bagId: 0,
        bagCode: "",
        totalSttSuccess: 0,
        totalSttFailed: 0,
        sttFailed: []
      },
      baggingId: "",
      StiScId: ""
    },
    isNotification: false,
    sttFailedUpdate: [],
    loadingGetDetailSttNo: false,
    errorDetailSttNo: false,
    detailSttno: [],
    errorCauseDetailSttNo: "",
    getBaggingList: () => getBaggingList(),
    fetchBaggingList: () => fetchBaggingList(),
    getDetailBagging: () => getDetailBagging(),
    getDetailSttNumber: () => getDetailSttNumber(),
    onGenerate: () => onGenerate(),
    updateBagging: () => updateBagging(),
    downloadBagging: () => downloadBagging(),
    setLoadingGetDetailSttNo: () => setLoadingGetDetailSttNo(),
    setErrorDetailSttNo: () => setErrorDetailSttNo(),
    setDetailSttNo: () => setDetailSttNo(),
    setErrorCauseDetailSttNo: () => setErrorCauseDetailSttNo(),
    setCreateBagging: () => setCreateBagging(),
    setResetCreateBagging: () => setResetCreateBagging(),
    setNotification: () => setNotification(),
    setFailed: () => setFailed(),
    setSttFailedUpdate: () => setSttFailedUpdate(),
    setBaggingDetail: () => setBaggingDetail(),
    setIsLoading: () => setIsLoading(),
    setLoadingUpdate: () => setLoadingUpdate(),
    setIsLoadingDetail: () => setIsLoadingDetail(),
    setSearch: () => setSearch(),
    setPeriodeStart: () => setPeriodeStart(),
    setPeriodeEnd: () => setPeriodeEnd(),
    setError: () => setError(),
    setErrorUpdate: () => setErrorUpdate(),
    setErrorCause: () => setErrorCause(),
    setErrorCauseUpdate: () => setErrorCauseUpdate(),
    setBaggingingId: () => setBaggingingId(),
    setOpenSuccess: () => setOpenSuccess(),
    updateToRTCBagging: () => updateToRTCBagging()
  }
}));
