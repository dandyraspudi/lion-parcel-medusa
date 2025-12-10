import { ApiRequestList } from "@/domain/entities/MainApp";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { SubmitConfigPriceRtsHQApiRequest } from "@/data/payload/api/ConfigPriceRtsHQApiRequest";
import { DetailPriceRtsHQ } from "@/domain/entities/ConfigPriceRtsHQ";

export interface ConfigPriceRtsHQRepositoryInterface {
    editConfigPriceRtsHQ(params: SubmitConfigPriceRtsHQApiRequest): Promise<ResponsePayloadV2>;
    getDetailConfigPriceRtsHQ(id: number): Promise<DetailPriceRtsHQ>;
}
