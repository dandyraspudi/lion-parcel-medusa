import { TopupFeeConfigRequest } from "@/data/payload/api/TopupFeeConfigRequest";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { RequestTopupFeeConfigurationList, TopupFeeConfigurationList } from "@/domain/entities/TopupFeeConfiguration";

export interface TopupFeeConfigurationRepositoryInteface {
    getTopupFeeConfigurationList(params: RequestTopupFeeConfigurationList): Promise<TopupFeeConfigurationList>;
    saveConfig(payload: TopupFeeConfigRequest): Promise<ResponsePayloadV2>;
    getDetailTopupFeeConfiguration(id: any): Promise<ResponsePayloadV2>;
    updateConfig(id: any, payload: TopupFeeConfigRequest): Promise<ResponsePayloadV2>;
    getActiveTopupFeeConfig(id: any): Promise<ResponsePayloadV2>;
}