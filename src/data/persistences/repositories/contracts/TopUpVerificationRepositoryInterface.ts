import {
  TopUpVerificationDetail,
  TopUpVerificationEntities
} from "@/domain/entities/TopupVerification";
import { TopUpVerificationRequest } from "@/data/payload/contracts/TopUpVerificationRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface TopUpVerificationRepositoryInterface {
  getTopUpVerificationList(
    page: number,
    limit: number,
    search: string,
    partner: string,
    status: string,
    bank: string,
    verifiedBy: string
  ): Promise<TopUpVerificationEntities>;
  getTopUpVerificationDetail(id: number): Promise<TopUpVerificationDetail>;
  getListBankName(): Promise<string[]>;
  getListVerifier(): Promise<Array<any>>;
  verifyTopUpVerification(
    payload: TopUpVerificationRequest
  ): Promise<ResponsePayload>;
  rejectTopUpVerification(
    payload: TopUpVerificationRequest
  ): Promise<ResponsePayload>;
}
