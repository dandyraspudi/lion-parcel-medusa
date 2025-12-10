import { RefundConfigurationData } from "@/domain/entities/RefundConfiguration";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { RefundConfigurationRequestInterface } from "@/data/payload/contracts/RefundConfiguration";

export interface RefundConfigurationRepositoryInterface {
  getDetailRefundConfiguration(id: number): Promise<RefundConfigurationData>;
  editRefundConfiguration(
    payload: RefundConfigurationRequestInterface
  ): Promise<ResponsePayload>;
}
