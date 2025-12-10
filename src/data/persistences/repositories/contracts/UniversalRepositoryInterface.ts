import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { RequestRebuttalDex } from "@/domain/entities/Universal";

export interface UniversalRepositoryInterface {
  validateRebuttalDex(params: RequestRebuttalDex): Promise<ResponsePayloadV2>;
}
