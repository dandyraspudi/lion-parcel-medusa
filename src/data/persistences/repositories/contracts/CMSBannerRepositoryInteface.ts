import {
  BannerConfigData,
  BannerListEntities,
  RequestBannerListApi
} from "@/domain/entities/BannerConfig";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { BannerConfigurationRequest } from "@/data/payload/contracts/CMSBannerRequest";

export interface CMSBannerRepositoryInterface {
  getBannerList(params: RequestBannerListApi): Promise<BannerListEntities>;
  getBannerDetail(id: number): Promise<BannerConfigData>;
  createBannerConfig(
    payload: BannerConfigurationRequest
  ): Promise<ResponsePayloadV2>;
  updateBannerConfig(
    payload: BannerConfigurationRequest,
    id: number
  ): Promise<ResponsePayloadV2>;
}
