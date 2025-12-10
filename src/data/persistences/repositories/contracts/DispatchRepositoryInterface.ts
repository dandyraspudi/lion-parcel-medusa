import { UpdateDispatchRequestInterface } from "@/data/payload/contracts/DispatchRequest";
import { DispatchListRequest, UpdateDispatch } from "@/domain/entities/Dispatch";
import { DispatchEntities, Dispatch } from "@/domain/entities/Dispatch";

export interface DispatchRepositoryInterface {
  getList(params: DispatchListRequest): Promise<DispatchEntities>;
  getDetail(id: number): Promise<Dispatch>;
  updateDispatch(payload: UpdateDispatchRequestInterface): Promise<UpdateDispatch>;
}
