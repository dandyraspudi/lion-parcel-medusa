import { ApiRequestList } from "@/domain/entities/MainApp";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

export interface CodConfigurationRepositoryInterface {
  getList(params: ApiRequestList): Promise<ResponsePayloadV2>;
}
