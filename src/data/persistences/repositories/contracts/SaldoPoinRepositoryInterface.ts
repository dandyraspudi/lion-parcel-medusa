import { RequestHistoryPoinSaldoList } from "@/data/payload/api/SaldoPoinApiRequest";
import {
  HistoryPoinEntities,
  HistorySaldoEntities
} from "@/domain/entities/SaldoPoin";

export interface SaldoPoinRepositoryInterface {
  getListHistoryPoint(
    params: RequestHistoryPoinSaldoList
  ): Promise<HistoryPoinEntities>;
  getListHistorySaldo(
    params: RequestHistoryPoinSaldoList
  ): Promise<HistorySaldoEntities>;
}
