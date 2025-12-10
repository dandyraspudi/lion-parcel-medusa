import {
  ReleaseDetailData,
    ReleaseEntities,
    ReleaseListRequest,
  } from "@/domain/entities/Release";
import { UpdateReleaseRequestInterface } from "@/data/payload/contracts/ReleaseRequest";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
  
  export interface ReleaseRepositoryInterface {
    getReleaseList(params: ReleaseListRequest): Promise<ReleaseEntities>;
    updateBulkUpdateRelease(payload: UpdateReleaseRequestInterface): Promise<ResponsePayloadV2>;
    getReleaseDetail(id: any): Promise<ReleaseDetailData>;
  }
  