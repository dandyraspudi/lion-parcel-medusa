import { CheckEmbargoApiRequest } from "@/data/payload/api/EmbargoApiRequest";
import { ChangeEmbargoRequestInterface } from "@/data/payload/contracts/EmbargoRequest";
import {
  CheckEmbargo,
  EmbargoDetail,
  EmbargoEntities
} from "@/domain/entities/Embargo";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface EmbargoRepositoryInterface {
  getList(
    page: number,
    limit: number,
    search: string,
    status: string
  ): Promise<EmbargoEntities>;
  getDetail(id: number): Promise<EmbargoDetail>;
  addEmbargo(payload: ChangeEmbargoRequestInterface): Promise<ResponsePayload>;
  editEmbargo(payload: ChangeEmbargoRequestInterface): Promise<ResponsePayload>;
  stopEmbargo(id: number): Promise<ResponsePayload>;
  checkEmbargo(payload: CheckEmbargoApiRequest): Promise<CheckEmbargo>
}
