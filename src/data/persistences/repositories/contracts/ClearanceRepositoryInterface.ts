import {
  ClearanceDetailData,
  ClearanceEntities,
  ClearanceListRequest,
} from "@/domain/entities/Clearance";
import { UpdateClearanceRequestInterface } from "@/data/payload/contracts/ClearanceRequest";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

export interface ClearanceRepositoryInterface {
  getClearanceList(params: ClearanceListRequest): Promise<ClearanceEntities>;
  getClearanceDetail(id: any): Promise<ClearanceDetailData>;
  updateBulkUpdateClearance(payload: UpdateClearanceRequestInterface): Promise<ResponsePayloadV2>;
}
