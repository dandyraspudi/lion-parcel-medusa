import { WoodpackingData } from "@/domain/entities/ConfigWoodpacking";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { EditConfigWoodpackingRequestInterface } from "@/data/payload/contracts/ConfigWoodpackingRequest";

export interface ConfigPriceWoodpackingRepositoryInterface {
  getDetail(id: number): Promise<WoodpackingData>;
  editConfig(
    payload: EditConfigWoodpackingRequestInterface
  ): Promise<ResponsePayload>;
}
