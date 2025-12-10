import {
  CustomerListEntities,
  PrintDataEntitas,
  ShipmentIdList,
  CustomerExist,
  ProductDelivery,
  InsuranceTypeDelivery,
  EstimationServiceLevelAgreement,
  EstimationCodRetail,
  PosterProduct,
  ResponsePhoneChecker
} from "@/domain/entities/Booking";
import {
  AddBookingRequestInterface,
  EditBookingRequestInterface,
  GetEstimationPriceInterface
} from "@/data/payload/contracts/BookingRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import {
  RequestEstimateSlaDetail,
  RequestEstimationServiceLevelAgreement,
  SubmitPosterProductApiRequest,
  UploadHydraFileRequest,
  DeleteHydraFileRequest
} from "@/data/payload/api/BookingRequest";

export interface BookingRepositoryInterface {
  getListCustomer(search: string, cache: boolean, refId?: number, refType?: string, page?: number): Promise<CustomerListEntities>;

  addCustomer(payload: AddBookingRequestInterface): Promise<ResponsePayload>;

  addBookingManual(
    payload: AddBookingRequestInterface
  ): Promise<ResponsePayload>;

  getPrintData(stt: number, accountType: string): Promise<PrintDataEntitas>;

  getListShipmentId(
    id: string,
    limit: number,
    page: number,
    isKulioner: boolean
  ): Promise<ShipmentIdList>;

  cancelBooking(payload: AddBookingRequestInterface): Promise<ResponsePayload>;

  editBooking(
    id: number,
    payload: EditBookingRequestInterface
  ): Promise<ResponsePayload>;

  getExistCustomer(
    name: string,
    phone: string,
    address: string
  ): Promise<CustomerExist>;

  getProductsDelivery(
    search: string,
    page: number,
    limit: number,
    status: string
  ): Promise<ProductDelivery>;

  getInsuranceTypesDelivery(
    insuranceConfig: number
  ): Promise<InsuranceTypeDelivery>;

  ValidateBookingPhone(
    payload: AddBookingRequestInterface
  ): Promise<ResponsePayload>;

  getEstimationServiceLevelAgreement(
    params: RequestEstimationServiceLevelAgreement
  ): Promise<EstimationServiceLevelAgreement>;

  getEstimateSlaDetail(
    params: RequestEstimateSlaDetail
  ): Promise<EstimationServiceLevelAgreement>;

  getEstimationPriceCodRetail(
    payload: GetEstimationPriceInterface
  ): Promise<EstimationCodRetail>;

  postToGetPosterProduct(
    payload: SubmitPosterProductApiRequest
  ): Promise<PosterProduct[]>;

  uploadHydraFile(
    payload: UploadHydraFileRequest
  ): Promise<ResponsePayload>;

  deleteHydraFile(
    payload: DeleteHydraFileRequest
  ): Promise<ResponsePayload>;

  phoneNumberChecker(phoneNumber: string): Promise<ResponsePhoneChecker>;

  addBookingCorporateV2(
    payload: AddBookingRequestInterface
  ): Promise<ResponsePayload>;
}
