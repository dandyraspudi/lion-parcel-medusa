import { ShipmentIdList } from "@/domain/entities/Booking";
import { RequestMiddlewareList, PayloadFormMiddleware } from "@/data/payload/api/MiddlewareApiRequest";
import { MiddlewareList, MiddlewareDetail } from "@/domain/entities/Middleware";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { AuthEntities } from "@/domain/entities/Auth";
export interface MiddlewareRepositoryInterface {
  getShipmentDetailMiddleWare(ticketCode: string): Promise<ShipmentIdList>;
  getListMiddleware(params: {
    type: string
    queries: RequestMiddlewareList
  }): Promise<MiddlewareList>;
  formMiddleware(params: {
    method: any,
    type: string,
    payload: PayloadFormMiddleware
  }): Promise<ResponsePayloadV2>;
  getDetailMiddleware(params: {
    type: string,
    id: number
  }): Promise<MiddlewareDetail>;
  getTokenMiddleware(): Promise<AuthEntities>;
}