/* eslint-disable @typescript-eslint/camelcase */
import { RequestListBooking } from "@/data/payload/api/BookingRequest";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { RequestSttPaidUnread, TotalSTTPaidUnread } from "@/domain/entities/STTPaidUnpaid";

export interface STTPaidUnpaidRepositoryInterface {
  getTotalSTTPaidUnread(params: RequestSttPaidUnread): Promise<TotalSTTPaidUnread>;
  setLastOpenSttPaidUnread(): Promise<ResponsePayloadV2>;
  getDownloadStt(params: RequestListBooking): Promise<ResponsePayloadV2>;
}
