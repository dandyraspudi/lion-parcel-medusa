import { TopupApprovalRequestInterface } from "@/data/payload/contracts/TopupApprovalRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import {
  ActorData,
  TopupApprovalData,
  TopupApprovalListEntities
} from "@/domain/entities/TopupApproval";

export interface TopupApprovalRepositoryInterface {
  getListTopupApproval(
    page: number,
    limit: number,
    search: string,
    partnerName: string,
    status: string,
    bankName: string,
    verifiedBy: string
  ): Promise<TopupApprovalListEntities>;
  getActorVerifiedList(): Promise<ActorData[]>;
  getDetail(id: number): Promise<TopupApprovalData>;
  approveTopupApproval(
    payload: TopupApprovalRequestInterface
  ): Promise<ResponsePayload>;
  rejectTopupApproval(
    payload: TopupApprovalRequestInterface
  ): Promise<ResponsePayload>;
}
