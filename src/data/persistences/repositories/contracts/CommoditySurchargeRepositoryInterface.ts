import {
  CommoditySurcharge,
  CommoditySurchargeList
} from "@/domain/entities/CommoditySurcharge";
import { ResponsePayload, ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import {
  EditCommoditySurchargeRequestInterface
} from "@/data/payload/contracts/CommoditySurchargeRequest";
import {
  AddCommoditySurchargeApiRequest
} from "@/data/payload/api/CommoditySurchargeApiRequest";
export interface CommoditySurchargeRepositoryInteface {
  getCommoditySurchargeList(
    search: string,
    status: string,
    page: number,
    limit: number
  ): Promise<CommoditySurchargeList>;
  getDetailCommoditySurcharge(id: number): Promise<CommoditySurcharge>;
  editCommoditySurcharge(
    payload: EditCommoditySurchargeRequestInterface
  ): Promise<ResponsePayload>;
  formSurcharge(params: {
    method: any,
    payload: AddCommoditySurchargeApiRequest
  }): Promise<ResponsePayloadV2>;
}
