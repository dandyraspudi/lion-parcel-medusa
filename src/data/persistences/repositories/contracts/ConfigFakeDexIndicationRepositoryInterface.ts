import { EditConfigFakeDexIndicationRequest } from "@/data/payload/api/ConfigFakeDexIndicationRequest";
import { ApiRequestList } from "@/domain/entities/MainApp";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

export interface ConfigFakeDexIndicationRepositoryInterface {
  getList(params: ApiRequestList): Promise<ResponsePayloadV2>;
  getDetail(id: any): Promise<ResponsePayloadV2>;
  editConfig(payload: EditConfigFakeDexIndicationRequest, id: any): Promise<ResponsePayloadV2>;
}
