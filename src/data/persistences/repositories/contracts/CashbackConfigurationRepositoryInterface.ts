import { CashbackConfigRequestInterface } from "@/data/payload/contracts/CashbackConfigRequest";
import { CashbackConfigEntities, CashbackListRequest } from "@/domain/entities/CashbackConfiguration";
import { ResponsePayload, ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

export interface CashbackConfigRepositoryInterface {
  getCashbackConfigList(params: CashbackListRequest): Promise<CashbackConfigEntities>;
  getActiveCashback(id: any): Promise<ResponsePayloadV2>;
  createCashbackConfig(payload: CashbackConfigRequestInterface): Promise<ResponsePayload>;
  editCashbackConfig(payload: CashbackConfigRequestInterface, id: any): Promise<ResponsePayload>;
  getDetailCashbackConfiguration(id: any): Promise<ResponsePayloadV2>;
}
