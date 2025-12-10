import { DetailForwardBookingCommission } from "@/domain/entities/ForwardBookingCommission";
import { EditForwardBookingCommissionApiRequest } from "@/data/payload/api/ForwardBookingCommissionApiRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface ForwardBookingCommissionInterface {
  getDetailForwardBookingCommission(
    id: any
  ): Promise<DetailForwardBookingCommission>;
  editForwardBookingCommission(
    payload: EditForwardBookingCommissionApiRequest
  ): Promise<ResponsePayload>;
}
