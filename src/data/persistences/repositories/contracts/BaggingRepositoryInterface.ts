import {
  BaggingEntities,
  BaggingDataDetail,
  BaggingSttList,
  RegionBaggingGrouping,
} from "@/domain/entities/Bagging";
import { BaggingToReadyToCargoRequestInterface, ChangeBaggingRequestInterface } from "@/data/payload/contracts/BaggingRequest";
import { ResponsePayload, ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { BaggingListRequest } from "@/data/payload/api/BaggingApiRequest";

export interface BaggingRepositoryInterface {
  getListBagging(params: BaggingListRequest): Promise<BaggingEntities>;
  getDetailBagging(id: number): Promise<BaggingDataDetail>;
  getDetailSttNumber(
    sttNumber: string,
    partnerId?: number
  ): Promise<BaggingSttList>;
  createBagging(
    payload: ChangeBaggingRequestInterface
  ): Promise<ResponsePayload>;
  getRegionBaggingGrouping(code: string): Promise<RegionBaggingGrouping>;
  updateBaggingToReadyToCargo(payload: BaggingToReadyToCargoRequestInterface): Promise<ResponsePayloadV2>;
}
