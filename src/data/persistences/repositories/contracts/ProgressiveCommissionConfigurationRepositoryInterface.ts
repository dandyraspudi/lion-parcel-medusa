import { ProgressiveCommissionConfigurationRequest } from "@/data/payload/contracts/ProgressiveCommissionConfigurationRequest";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import {
  ProgressiveCommissionList,
  ProgressiveCommissionDetail
} from "@/domain/entities/ProgressiveCommissionConfiguration";
import { ProgressiveCommissionListRequest } from "@/data/payload/api/ProgressiveCommissionConfigurationApiRequest";

export interface ProgressiveCommissionConfigurationRepositoryInterface {
  getProgressiveCommissionDetail(
    id: number
  ): Promise<ProgressiveCommissionDetail>;
  getProgressiveCommissionList(
    params: ProgressiveCommissionListRequest
  ): Promise<ProgressiveCommissionList>;
  addProgressiveCommissionConfiguration(
    payload: ProgressiveCommissionConfigurationRequest
  ): Promise<ResponsePayloadV2>;
  editProgressiveCommissionConfiguration(
    payload: ProgressiveCommissionConfigurationRequest
  ): Promise<ResponsePayloadV2>;
}
