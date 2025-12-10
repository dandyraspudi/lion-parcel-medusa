import { DeliveryTieringPolicyRequest } from "@/data/payload/contracts/DeliveryTieringPolicyRequest";
import {
  DeliveryTieringPolicyData,
  DeliveryTieringPolicyEntities
} from "@/domain/entities/DeliveryTieringPolicy";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface DeliveryTieringPolicyRepositoryInterface {
  getDeliveryTieringPolicyList(
    page: number,
    limit: number,
    search: string
  ): Promise<DeliveryTieringPolicyEntities>;
  getDeliveryTieringPolicyDetail(
    id: number
  ): Promise<DeliveryTieringPolicyData>;
  editDeliveryTieringPolicyDetail(
    payload: DeliveryTieringPolicyRequest
  ): Promise<ResponsePayload>;
}
