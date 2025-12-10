import { GoodsTax, GoodsTaxList } from "@/domain/entities/GoodsTax";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import {
  AddGoodsTaxRequestInterface,
  EditGoodsTaxRequestInterface
} from "@/data/payload/contracts/GoodsTaxRequest";
import { CityEntities } from "@/domain/entities/Location";

export interface GoodsTaxRepositoryInterface {
  getGoodsTaxList(
    cityCode: string,
    status: string,
    page: number,
    limit: number,
    commodityCode: string
  ): Promise<GoodsTaxList>;
  editGoodsTax(payload: EditGoodsTaxRequestInterface): Promise<ResponsePayload>;
  addGoodsTax(payload: AddGoodsTaxRequestInterface): Promise<ResponsePayload>;
  getDetailGoodsTax(id: number): Promise<GoodsTax>;
  getCityList(
    search: string,
    status: string,
    page: number,
    limit: number,
    freeTradeZone: string
  ): Promise<CityEntities>;
}
