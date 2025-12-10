import {
  ShipmentBookingDetail,
  ShipmentBookingEntities,
} from "@/domain/entities/ShipmentBooking";
import { Pagination } from "@/domain/entities/Pagination";
import {
  ManualBooking,
  ProductDelivery,
  ShipmentId,
  EstimationCodRetail
} from "@/domain/entities/Booking";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
export const fetchShipmentBooking = jest.fn();
export const searchAction = jest.fn();
export const getShipmentBookingList = jest.fn();
export const getBookingDetail = jest
  .fn()
  .mockResolvedValue(new ShipmentBookingDetail());
export const getEditBookingDetail = jest.fn((value) => value);
export const initShipmentBooking = jest.fn();
export const addShipmentBooking = jest.fn();
export const bookingCourierRecommendation = jest.fn();
export const bookingAndPrintSavePdf = jest.fn();
export const resetDetail = jest.fn();
export const setFirstPage = jest.fn();
export const clear = jest.fn();
export const setLoading = jest.fn();
export const setLoadingDetail = jest.fn();
export const setShipmentBookingList = jest.fn();
export const setShipmentBookingDetail = jest.fn();
export const setSearch = jest.fn();
export const setAdvanceFilterData = jest.fn();
export const setError = jest.fn();
export const setErrorCause = jest.fn();
export const setFirstRequest = jest.fn();
export const nextPage = jest.fn();
export const prevPage = jest.fn();
export const setPage = jest.fn();
export const setMessageSuccess = jest.fn();
export const setShowModalSuccess = jest.fn((value) => value);
export const setShowModalShipmentBooking = jest.fn();
export const setSTTID = jest.fn();
export const handleError = jest.fn();
export const setBookingAddShipmentDestination = jest.fn();
export const setDetailBookingShipment = jest.fn();
export const setShowModalDetailBookingShipment = jest.fn();
export const setIndexElement = jest.fn();
export const setNameSenderToEdit = jest.fn();
export const setNameRecipientToEdit = jest.fn();
export const setSenderPhoneToEdit = jest.fn();
export const setReceiverPhoneToEdit = jest.fn();
export const setErrorSpesificRate = jest.fn();
export const setTitleErrorspesification = jest.fn();
export const setErrorEmbargo = jest.fn();
export const checkErrorRoute = jest.fn();
export const checkErrorEmbargo = jest.fn();
export const setVendorNinja = jest.fn();
export const getEstimationPrice = jest.fn();
export const setGuardBookingSubmit = jest.fn();
export const addBookingCorporate = jest.fn();
export const generatePrinData = jest.fn();
export const setDefaultEstimationPrice = jest.fn();
export const editBooking = jest.fn();
export const editBookingThenPrint = jest.fn();
export const setEstimationPrice = jest.fn();
export const getProductsDelivery = jest.fn();
export const setIsLoadingCustomer = jest.fn();
export const addCustomer = jest.fn();
export const setSenderPhoneCodeToEdit = jest.fn();
export const setSenderPhoneFlagToEdit = jest.fn();
export const setReceiverPhoneCodeToEdit = jest.fn();
export const setReceiverPhoneFlagToEdit = jest.fn();
export const setPostalCodeDestination = jest.fn((value) => value);
export const cancelBooking = jest.fn();
export const getInsuranceTypesDelivery = jest.fn();
export const generatePrinDataBookingInstant = jest.fn().mockResolvedValue(true);
export const addInstantBooking = jest.fn().mockResolvedValue(new ResponsePayload());
export const getShipmentDetailFromMiddleware = jest.fn();
export const getShipmentIdList = jest.fn();
export const resetShipmentIdList = jest.fn();
export const setGenerate = jest.fn(() => true);
export const getEstimationPriceCodRetail = jest.fn();
export const postToGetPosterProduct = jest.fn()
export const setCOD = jest.fn()
export const setDfod = jest.fn();
jest.mock("@/app/ui/controllers/ShipmentBookingController", () => ({
  ShipmentBookingController: {
    fetchShipmentBooking: () => fetchShipmentBooking(),
    searchAction: () => searchAction(),
    getShipmentBookingList: () => getShipmentBookingList(),
    getBookingDetail: () => getBookingDetail(),
    getEditBookingDetail: (value: any) => getEditBookingDetail(value),
    initShipmentBooking: () => initShipmentBooking(),
    addShipmentBooking: () => addShipmentBooking(),
    bookingCourierRecommendation: () => bookingCourierRecommendation(),
    bookingAndPrintSavePdf: () => bookingAndPrintSavePdf(),
    resetDetail: () => resetDetail(),
    setFirstPage: () => setFirstPage(),
    clear: () => clear(),
    setLoading: () => setLoading(),
    setLoadingDetail: () => setLoadingDetail(),
    setShipmentBookingDetail: () => setShipmentBookingDetail(),
    setSearch: () => setSearch(),
    setAdvanceFilterData: () => setAdvanceFilterData(),
    setError: () => setError(),
    setErrorCause: () => setErrorCause(),
    setFirstRequest: () => setFirstRequest(),
    nextPage: () => nextPage(),
    prevPage: () => prevPage(),
    setPage: () => setPage(),
    setMessageSuccess: () => setMessageSuccess(),
    setShowModalSuccess: (value: boolean) => setShowModalSuccess(value),
    setShowModalShipmentBooking: () => setShowModalShipmentBooking(),
    setSTTID: () => setSTTID(),
    handleError: () => handleError(),
    setBookingAddShipmentDestination: () => setBookingAddShipmentDestination(),
    setDetailBookingShipment: () => setDetailBookingShipment(),
    setShowModalDetailBookingShipment: () =>
      setShowModalDetailBookingShipment(),
    setIndexElement: () => setIndexElement(),
    setNameSenderToEdit: () => setNameSenderToEdit(),
    setNameRecipientToEdit: () => setNameRecipientToEdit(),
    setSenderPhoneToEdit: () => setSenderPhoneToEdit(),
    setReceiverPhoneToEdit: () => setReceiverPhoneToEdit(),
    setErrorSpesificRate: () => setErrorSpesificRate(),
    setTitleErrorspesification: () => setTitleErrorspesification(),
    setErrorEmbargo: () => setErrorEmbargo(),
    checkErrorRoute: () => checkErrorRoute(),
    checkErrorEmbargo: () => checkErrorEmbargo(),
    setVendorNinja: () => setVendorNinja(),
    setSenderPhoneCodeToEdit: () => setSenderPhoneCodeToEdit(),
    setSenderPhoneFlagToEdit: () => setSenderPhoneFlagToEdit(),
    setReceiverPhoneCodeToEdit: () => setReceiverPhoneCodeToEdit(),
    setReceiverPhoneFlagToEdit: () => setReceiverPhoneFlagToEdit(),
    addInstantBooking: () => addInstantBooking(),
    getShipmentDetailFromMiddleware: () => getShipmentDetailFromMiddleware(),
    getEstimationPriceCodRetail: () => getEstimationPriceCodRetail(),
    postToGetPosterProduct: () => postToGetPosterProduct(),
    setCOD: () => setCOD(),
    setDfod: () => setDfod(),
    shipmentBookingData: new ShipmentBookingEntities(new Pagination(1, 20), []),
    isLoading: false,
    isLoadingDetail: false,
    shipmentBookingDetail: new ShipmentBookingDetail({
      sttDestinationAddress: {
        status: "active",
      },
      sttNo: "88LPXXXX",
      sttCod: "Yes",
      sttPiecesGrossWeight: [10, 10],
      sttPiecesVolumeWeight: [10, 10]
    }),
    isError: false,
    isErrorCause: "",
    messageSuccess: "",
    showModalSuccess: false,
    showModalShipmentBooking: false,
    sttId: 0,
    detailBookingShipment: new ShipmentId(),
    errorSpesificByRate: false,
    titleErrorspesification: "",
    isErrorEmbargo: false,
    forceRouter: false,
    indexElement: 0,
    estimationPrice: new EstimationCodRetail({
      returnFee: 1000
    })
  },
}));
const BookingControllerOriginalState = jest.requireActual(
  "@/app/ui/controllers/BookingController"
);

export const setNameSender = jest.fn();
export const setNameReceiver = jest.fn();
export const setPhoneSender = jest.fn();
export const setPhoneCodeSender = jest.fn();
export const setPhoneFlagSender = jest.fn();
export const setPhoneReceiver = jest.fn();
export const setPhoneCodeReceiver = jest.fn();
export const setPhoneFlagReceiver = jest.fn();
export const setProductName = jest.fn();
export const setIsVendorNinjaDestination = jest.fn();
export const addBookingCorporateInstantBooking = jest.fn().mockResolvedValue(new ResponsePayload());
export const uploadHydraFile = jest.fn();
export const deleteHydraFile = jest.fn();
export const addManualBooking = jest.fn();
jest.mock("@/app/ui/controllers/BookingController", () => ({
  BookingController: {
    ...BookingControllerOriginalState.BookingController,
    ...BookingControllerOriginalState.BookingController.store._state.data[
      "shipment_booking"
    ],
    manualBooking: new ManualBooking({
      sender: "sender",
      phoneSender: "89999999999",
      phoneCodeSender: "0",
      addressSender: "address sender",
      receiver: "receiver",
      phoneReceiver: "89999999999",
      phoneCodeReceiver: "0",
      addressReceiver: "address receiver",
      destinationCity: "cgk",
      productName: "BIGPACK",
      insurance: "mock"
    }),
    dataProfile :{
      isPartnerPcu: true
    },
    getEstimationPrice: () => getEstimationPrice(),
    setGuardBookingSubmit: () => setGuardBookingSubmit(),
    bookingAndPrintSavePdf: () => bookingAndPrintSavePdf(),
    addBookingCorporate: () => addBookingCorporate(),
    generatePrinData: () => generatePrinData(),
    setDefaultEstimationPrice: () => setDefaultEstimationPrice(),
    editBooking: () => editBooking(),
    editBookingThenPrint: () => editBookingThenPrint(),
    setEstimationPrice: () => setEstimationPrice(),
    getProductsDelivery: () => getProductsDelivery(),
    setShowModalSuccess: (value: boolean) => setShowModalSuccess(value),
    setIsLoadingCustomer: (value: boolean) => setIsLoadingCustomer(value),
    setPostalCodeDestination: (value: string) =>
      setPostalCodeDestination(value),
    addCustomer: () => addCustomer(),
    cancelBooking: () => cancelBooking(),
    getInsuranceTypesDelivery: () => getInsuranceTypesDelivery(),
    productsDelivery: new ProductDelivery(new Pagination(1, 20), []),
    loadingProductsDelivery: false,
    generatePrinDataBookingInstant: () => generatePrinDataBookingInstant(),
    addBookingCorporateInstantBooking: () => addBookingCorporateInstantBooking(),
    getShipmentIdList: () => getShipmentIdList(),
    resetShipmentIdList: () => resetShipmentIdList(),
    setGenerate: () => setGenerate(),
    setNameSender: () => setNameSender(),
    setNameReceiver: () => setNameReceiver(),
    setPhoneSender: () => setPhoneSender(),
    setPhoneCodeSender: () => setPhoneCodeSender(),
    setPhoneFlagSender: () => setPhoneFlagSender(),
    setPhoneReceiver: () => setPhoneReceiver(),
    setProductName: () => setProductName(),
    setPhoneCodeReceiver: () => setPhoneCodeReceiver(),
    setPhoneFlagReceiver: () => setPhoneFlagReceiver(),
    setIsVendorNinjaDestination: () => setIsVendorNinjaDestination(),
    uploadHydraFile: () => uploadHydraFile(),
    deleteHydraFile: () => deleteHydraFile(),
    addManualBooking: () => addManualBooking()
  },
}));

