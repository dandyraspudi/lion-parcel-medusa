import { ServiceDelayRequestInterface } from "@/data/payload/contracts/ServiceDelayRequest";
import { ApiRequestList } from "@/domain/entities/MainApp";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

export interface ServiceDelayRepositoryInterface {
  getList(params: ApiRequestList): Promise<ResponsePayloadV2>;
  getDetail(id: number): Promise<ResponsePayloadV2>;
  create(payload: ServiceDelayRequestInterface): Promise<ResponsePayloadV2>;
  edit(payload: ServiceDelayRequestInterface): Promise<ResponsePayloadV2>;
}
