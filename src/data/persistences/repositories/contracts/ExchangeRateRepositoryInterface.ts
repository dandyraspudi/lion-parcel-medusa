import {
  ExchangeRateEntities,
  ExchangeRateData
} from "@/domain/entities/ExchangeRate";
import {
  AddExchangeRateRequestInterface,
  EditExchangeRateRequestInterface
} from "@/data/payload/contracts/ExchangeRateRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface ExchangeRateRepositoryInterface {
  getList(
    from: string,
    to: string,
    status: string,
    page: number,
    limit: number
  ): Promise<ExchangeRateEntities>;
  getDetailExchange(id: number): Promise<ExchangeRateData>;
  addNewExchangeRate(
    payload: AddExchangeRateRequestInterface
  ): Promise<ResponsePayload>;
  editExchangeRate(
    payload: EditExchangeRateRequestInterface
  ): Promise<ResponsePayload>;
}
