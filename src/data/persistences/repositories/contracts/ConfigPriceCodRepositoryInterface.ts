import { ConfigPriceCodRequestInterface } from "@/data/payload/contracts/ConfigPriceCodRequest";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

export interface ConfigPriceCodRepositoryInterface {
  getDetail(id: number): Promise<ResponsePayloadV2>;
  edit(payload: ConfigPriceCodRequestInterface): Promise<ResponsePayloadV2>;
}
