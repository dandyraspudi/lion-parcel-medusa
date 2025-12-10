import { ListSttEntities } from "@/domain/entities/ListStt";
import { Pagination } from "@/domain/entities/Pagination";

export const getListStt = jest.fn();
export const setSttList = jest.fn();
export const resetSttList = jest.fn();
export const setShowTable = jest.fn();
export const setError = jest.fn();
export const setResetSttList = jest.fn();
export const setLoading = jest.fn();
export const setErrorMessage = jest.fn();
export const setSttListValue = jest.fn();
export const setErrorCause = jest.fn();
export const setIsLoading = jest.fn();
export const searchAction = jest.fn();
export const clear = jest.fn();
export const setSearch = jest.fn();
export const setShowModalManualBooking = jest.fn();
export const setShowModalSuccess = jest.fn();
export const getPaymentMethodsAvailable = jest.fn();
export const changePaymentMethod = jest.fn();
export const setBillAmount = jest.fn();
export const setSttNumber = jest.fn();
export const toggleDialogPayment = jest.fn();
export const sendPrintReceiptEmail = jest.fn();
export const resetBagList = jest.fn();
export const resetErrorMessage = jest.fn();
export const resetResiListData = jest.fn();

jest.mock("@/app/ui/controllers/ListSttController", () => ({
  ListSttController: {
    getListStt: () => getListStt(),
    setSttList: () => setSttList(),
    resetSttList: () => resetSttList(),
    setShowTable: () => setShowTable(),
    setError: () => setError(),
    setResetSttList: () => setResetSttList(),
    setLoading: () => setLoading(),
    setErrorMessage: () => setErrorMessage(),
    setSttListValue: () => setSttListValue(),
    setErrorCause: () => setErrorCause(),
    setIsLoading: () => setIsLoading(),
    searchAction: () => searchAction(),
    clear: () => clear(),
    setSearch: () => setSearch(),
    setShowModalManualBooking: () => setShowModalManualBooking(),
    setShowModalSuccess: () => setShowModalSuccess(),
    resetBagList: () => resetBagList,
    resetErrorMessage: () => resetErrorMessage(),
    resetResiListData: () => resetResiListData,

    sttList: new ListSttEntities(new Pagination(1, 10), [
      {
        sttId: 0,
        sttNo: "1123294893772",
        sttTotalPiece: 0,
        sttDestinationDistrictName: "",
        sttDestinationCity: "",
        sttDestinationCityCode: "",
        sttChargeableWeight: "",
        sttProductType: "",
        sttVolumeWeight: 0,
        sttSenderName: "",
        sttRecipientName: "",
        sttRecipientAddress: "",
        sttIsInsurance: false,
        sttIsCod: false,
        sttCodFee: 0,
        sttTotalAmount: 1000,
        sttTotalSurcharge: 0,
        sttShippingSurchargeRate: 0,
        sttTotalInsurance: 0,
        sttGoodsEstimationPrice: 0,
        createdAt: "",
        updatedAt: "",
        sttShippingSurchageRate: "",
        sttGoodsEstimatePrice: 0,
        sttRecipientPhone: 0,
        sttBmTaxRate: 0,
        sttPpnTaxRate: 0,
        sttPphTaxRate: 0,
        sttTotalGoodTax: 0,
        sttCommodityType: 0,
        sttBookedName: 0,
        sttBookedBy: 0,
        sttLastStatusId: 0,
        sttLastStatusIdDescription: 0,
        sttIsGoodTax: 0,
        sttDocumentSurchargeRate: 0,
        sttCommoditySurchargeRate: 0,
        sttHeavyweightSurchargeRate: 0,
        sttWoodpackingRate: 0,
        sttCodAmount: 0,
        sttPublishRate: 0,
        sttOriginDistrictRate: 0,
        sttDestinationDistrictRate: 0,
        sttShipmentId: "",
        sttClientId: null,
        sttIsPromo: false,
        sttTotalAmountAfterDiscount: 0,
        sttTotalDiscount: 0,
        sttForwardRate: "",
        sttElexysNo: ""
      },
      {
        sttId: 0,
        sttNo: "99LP23294893772",
        sttTotalPiece: 0,
        sttDestinationDistrictName: "",
        sttDestinationCity: "",
        sttDestinationCityCode: "",
        sttChargeableWeight: "",
        sttProductType: "",
        sttVolumeWeight: 0,
        sttSenderName: "",
        sttRecipientName: "",
        sttRecipientAddress: "",
        sttIsInsurance: true,
        sttIsCod: true,
        sttCodFee: 0,
        sttTotalAmount: 1000,
        sttTotalSurcharge: 0,
        sttShippingSurchargeRate: 0,
        sttTotalInsurance: 0,
        sttGoodsEstimationPrice: 0,
        createdAt: "",
        updatedAt: "",
        sttShippingSurchageRate: "",
        sttGoodsEstimatePrice: 0,
        sttRecipientPhone: 0,
        sttBmTaxRate: 0,
        sttPpnTaxRate: 0,
        sttPphTaxRate: 0,
        sttTotalGoodTax: 0,
        sttCommodityType: 0,
        sttBookedName: 0,
        sttBookedBy: 0,
        sttLastStatusId: 0,
        sttLastStatusIdDescription: 0,
        sttIsGoodTax: 0,
        sttDocumentSurchargeRate: 0,
        sttCommoditySurchargeRate: 0,
        sttHeavyweightSurchargeRate: 0,
        sttWoodpackingRate: 0,
        sttCodAmount: 0,
        sttPublishRate: 0,
        sttOriginDistrictRate: 0,
        sttDestinationDistrictRate: 0,
        sttShipmentId: "",
        sttClientId: null,
        sttIsPromo: false,
        sttTotalAmountAfterDiscount: 0,
        sttTotalDiscount: 0,
        sttForwardRate: "",
        sttElexysNo: ""
      }
    ]),
    isTableShow: false,
    errorMessageList: "",
    isLoading: false,
    isLoadingDetail: false,
    isError: false,
    isErrorCause: "",
    search: "",
    messageSuccess: "",
    showModalManualBooking: false,
    showModalSuccess: false,
    resiListData: [
      {
        sttId: 340379,
        sttNo: "19LP1644300738437",
        sttPieces: []
      }
    ],
  }
}));

jest.mock("@/app/ui/controllers/PaymentController", () => ({
  PaymentController: {
    getPaymentMethodsAvailable: () => getPaymentMethodsAvailable(),
    changePaymentMethod: () => changePaymentMethod(),
    setBillAmount: () => setBillAmount(),
    toggleDialogPayment: () => toggleDialogPayment(),
    setSttNumber: () => setSttNumber()
  }
}));

jest.mock("@/app/ui/controllers/EmailController", () => ({
  EmailController: {
    sendPrintReceiptEmail: () => sendPrintReceiptEmail()
  }
}));

export const generatePDFReceipt = jest.fn();
