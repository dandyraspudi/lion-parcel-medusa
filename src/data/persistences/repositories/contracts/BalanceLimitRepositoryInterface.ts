import {
  BalanceEntities,
  BalanceDetailData
} from "@/domain/entities/BalanceLimit";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { EditBalanceRequestInterface } from "@/data/payload/contracts/BalanceLimitRequest";

export interface BalanceLimitRepositoryInterface {
  getBalanceList(page: number, limit: number): Promise<BalanceEntities>;
  getDetailBalance(id: number): Promise<BalanceDetailData>;
  editBalance(payload: EditBalanceRequestInterface): Promise<ResponsePayload>;
}
