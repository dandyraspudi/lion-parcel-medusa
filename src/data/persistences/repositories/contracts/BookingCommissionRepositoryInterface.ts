import {
  BookingCommissionDetail,
  BookingCommissionEntities
} from "@/domain/entities/BookingCommission";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { BookingCommissionRequest } from "@/data/payload/contracts/BookingCommissionRequest";
import { RequestBookingCommissionList } from "@/data/payload/api/BookingCommissionApiRequest";

export interface BookingCommissionRepositoryInterface {
  getBookingCommissionList(
    params: RequestBookingCommissionList
  ): Promise<BookingCommissionEntities>;

  addBookingCommission(
    payload: BookingCommissionRequest
  ): Promise<ResponsePayload>;

  editBookingCommission(
    payload: BookingCommissionRequest
  ): Promise<ResponsePayload>;

  getBookingCommissionDetail(id: number): Promise<BookingCommissionDetail>;
}
