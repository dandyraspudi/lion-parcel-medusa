import { BalanceMinusPenaltyRequestInterface } from "@/data/payload/contracts/BalanceMinusPenaltyRequest";
import { ApiRequestList } from "@/domain/entities/MainApp";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

export interface BalanceMinusPenaltyRepositoryInterface {
  getList(params: ApiRequestList): Promise<ResponsePayloadV2>;
  getDetail(id: number): Promise<ResponsePayloadV2>;
  edit(
    payload: BalanceMinusPenaltyRequestInterface
  ): Promise<ResponsePayloadV2>;
  getBalancePenaltyNotification(): Promise<ResponsePayloadV2>;
}
