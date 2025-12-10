export const getList = jest.fn();
export const fetchList = jest.fn();
export const searchAction = jest.fn();
export const getSttValidationUpdateDelivery = jest.fn();
export const createUpdateDelivery = jest.fn();
export const resetForm = jest.fn();
export const addSttListNoToUpdate = jest.fn();
export const removeSttListNoToUpdate = jest.fn();
export const printDelivery = jest.fn();
export const setFirstPage = jest.fn();
export const setNotification = jest.fn();
export const setSttNotification = jest.fn();
export const setForm = jest.fn();
export const setLoadingPrintDelivery = jest.fn();
export const pushSttListNoToUpdate = jest.fn();
export const spliceSttListNoToUpdate = jest.fn();
export const setSttFromLocalStorage = jest.fn();
export const setListData = jest.fn();
export const setErrorType = jest.fn();
export const setLoading = jest.fn();
export const setSearch = jest.fn();
export const setStartDate = jest.fn();
export const setEndDate = jest.fn();
export const setPaid = jest.fn();

jest.mock("@/app/ui/controllers/UpdateDeliveryController", () => ({
  UpdateDeliveryController: {
    sttValidation: {
      isAllowUpdateStatus: false,
      errorMessage: "",
      sttDetail: {
        sttId: 0,
        sttNo: "",
        sttProductType: "",
        sttTotalPiece: 0,
        sttDestinationCityCode: "",
        sttDestinationCityName: "",
        sttOriginCityCode: "",
        sttOriginCityName: "",
        sttIsWoodPacking: false,
        sttCommodityCode: "",
        sttCommodityName: "",
        sttGrossWeight: 0,
        sttVolumeWeight: 0,
        sttChargeAbleWeight: 0,
        sttCodAmount: 0,
        sttLastStatus: "",
        sttDeliveryAttempt: 0,
        sttRecipientName: "",
        sttRecipientPhone: "",
        sttRecipientAddress: "",
        sttPieces: [],
        sttNoElexys: ""
      }
    },
    isLoading: false,
    notification: false,
    sttNotification: {},
    errorType: "",
    listData: { pagination: { page: 1, limit: 10 }, data: [] },
    filter: {
      startDate: "",
      endDate: "",
      search: ""
    },
    loadingPrintData: false,
    printDataDelivery: {
      eliveryMasterId: 0,
      deliveryMasterTotalStt: 0,
      deliveryMasterTotalPiece: 0,
      deliveryMasterTotalGrossWeight: 0,
      deliveryMasterTotalVolumeWeight: 0,
      deliveryMasterPartnerName: "",
      deliveryMasterPartnerType: "",
      deliveryMasterDriverPhone: "",
      deliveryMasterDriverName: "",
      deliveryMasterDestinationCityCode: "",
      deliveryMasterDestinationCityName: "",
      deliveryMasterCreatedAt: "",
      stt: []
    },
    form: {
      dateCreated: new Date(),
      deliveredBy: "",
      courier: "",
      sttNoToUpdate: "",
      listSttNoToUpdate: []
    },
    getList: () => getList(),
    fetchList: () => fetchList(),
    searchAction: () => searchAction(),
    getSttValidationUpdateDelivery: () => getSttValidationUpdateDelivery(),
    createUpdateDelivery: () => createUpdateDelivery(),
    resetForm: () => resetForm(),
    addSttListNoToUpdate: () => addSttListNoToUpdate(),
    removeSttListNoToUpdate: () => removeSttListNoToUpdate(),
    printDelivery: () => printDelivery(),
    setFirstPage: () => setFirstPage(),
    setNotification: () => setNotification(),
    setSttNotification: () => setSttNotification(),
    setForm: () => setForm(),
    setLoadingPrintDelivery: () => setLoadingPrintDelivery(),
    pushSttListNoToUpdate: () => pushSttListNoToUpdate(),
    spliceSttListNoToUpdate: () => spliceSttListNoToUpdate(),
    setSttFromLocalStorage: () => setSttFromLocalStorage(),
    setListData: () => setListData(),
    setErrorType: () => setErrorType(),
    setLoading: () => setLoading(),
    setSearch: () => setSearch(),
    setStartDate: () => setStartDate(),
    setEndDate: () => setEndDate(),
    setPaid: () => setPaid()
  }
}));
