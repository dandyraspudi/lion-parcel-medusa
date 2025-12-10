import { EditCommodityRequestInterface } from "@/data/payload/contracts/CommodityRequest";
import { Commodity, CommodityCategoryData, CommodityList } from "@/domain/entities/Commodity";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { RequestListCommodity } from "@/data/payload/api/CommodityApiRequest";

export interface CommodityRepositoryInteface {
  getCommodityList(params: RequestListCommodity): Promise<CommodityList>;
  getDetailCommodity(id: number): Promise<Commodity>;
  editCommodity(
    payload: EditCommodityRequestInterface
  ): Promise<ResponsePayload>;
  getDetailCommodityByCode(code: string): Promise<Commodity>;
  getCommodityCategory(): Promise<CommodityCategoryData[]>;
}
