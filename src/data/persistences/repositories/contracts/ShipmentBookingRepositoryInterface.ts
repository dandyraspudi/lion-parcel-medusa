/* eslint-disable @typescript-eslint/camelcase */
import { RequestListOnProcessStt } from "@/data/payload/api/OnProcessApiRequest";
import { RequestListBooking } from "@/data/payload/api/BookingRequest";
import {
  ShipmentBookingEntities,
  ShipmentBookingDetail,
  SttManualValidation,
  ShipmentPrefix,
  CBPPickupListEntities,
  CBPPickupManifest
} from "@/domain/entities/ShipmentBooking";
import { RequestValidateShipmentId } from "@/data/payload/api/ShipmentBookingRequest";

export interface ShipmentBookingRepositoryInterface {
  getBookingList(params: RequestListBooking): Promise<ShipmentBookingEntities>;

  getOnProcessSttList(
    params: RequestListOnProcessStt
  ): Promise<ShipmentBookingEntities>;

  getBookingDetail(
    id: number,
    isWithEligibility: boolean,
    isAuth: boolean,
    pageType: string
  ): Promise<ShipmentBookingDetail>;

  validateSttManual(
    clientId: number,
    sttManual: string,
    bookingType: string,
    productType: string
  ): Promise<SttManualValidation>;

  getListShipmentPrefix(): Promise<ShipmentPrefix[]>;
  getBookingListCBP(params: RequestListBooking): Promise<CBPPickupListEntities>;
  getManifestCBP(params: RequestListBooking): Promise<CBPPickupManifest>;
  validateShipmentId(payload: RequestValidateShipmentId): Promise<boolean>;
}
