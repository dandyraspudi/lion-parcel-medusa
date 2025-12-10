import { ClaimDetailData, ClaimEntities } from "@/domain/entities/Claim";
import { ClaimListRequest } from "@/data/payload/api/ClaimRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { ClaimRequestInterface } from "@/data/payload/contracts/ClaimRequest";

export interface ClaimRepositoryInterface {
  getDetailClaim(sttNo: string): Promise<ClaimDetailData>;
  getDataClaimList(
    path: string,
    params: ClaimListRequest
  ): Promise<ClaimEntities>;
  createClaim(payload: ClaimRequestInterface): Promise<ResponsePayload>;
}
