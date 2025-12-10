import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { PromoConfigurationList } from "@/domain/entities/PromoConfiguration";
import {
  PromoConfigurationListRequest,
  SubmitPromoConfigurationApiRequest
} from "@/data/payload/api/PromoConfigurationApiRequest";

export interface PromoConfigurationRepositoryInterface {
  createPromoConfiguration(
    payload: SubmitPromoConfigurationApiRequest
  ): Promise<ResponsePayloadV2>;
  getPromoConfigurationList(
    params: PromoConfigurationListRequest
  ): Promise<PromoConfigurationList>;
}
