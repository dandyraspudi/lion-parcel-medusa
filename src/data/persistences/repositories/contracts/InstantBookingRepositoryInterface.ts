import { CreateInstantBookingSessionRequestInteface } from "@/data/payload/contracts/InstantBookingRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { DetailInstantBookingData } from "@/domain/entities/InstantBooking";
import { InstantBookingRequestInterface } from "@/data/payload/contracts/InstantBookingRequest";
import { SaveUserConsentInstantBookingApiRequest } from "@/data/payload/api/InstantBookingApiRequest";

export interface InstantBookingRepositoryInterface {
  getDetail(): Promise<DetailInstantBookingData>;
  createInstantBookingSession(
    payload: CreateInstantBookingSessionRequestInteface
  ): Promise<ResponsePayload>;
  updateSession(
    params: InstantBookingRequestInterface
  ): Promise<ResponsePayload>;
  saveUserConsent(
    payload: SaveUserConsentInstantBookingApiRequest
  ): Promise<ResponsePayload>;
}
