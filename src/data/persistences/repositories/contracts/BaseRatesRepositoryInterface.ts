import { ChangeBaseRatesRequestInterface } from "@/data/payload/contracts/BaseRatesRequest";
import { BaseRatesEntities, RatesDetail } from "@/domain/entities/BaseRates";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface BaseRatesRepositoryInterface {
  getBaseRatesList(
    search: string,
    status: string,
    page: number,
    limit: number
  ): Promise<BaseRatesEntities>;
  getDetail(id: number): Promise<RatesDetail>;
  editBaseRates(
    id: number,
    payload: ChangeBaseRatesRequestInterface
  ): Promise<ResponsePayload>;
}
