import { CodIncomeEntities } from "@/domain/entities/CodIncome";

export interface CodIncomeRepositoryInterface {
  getCodIncomeList(
    page: number,
    limit: number,
    type: string,
    startDate: string,
    endDate: string,
    search: string
  ): Promise<CodIncomeEntities>;

  getExportCodTransaction(
    page: number,
    type: string,
    startDate: string,
    endDate: string
  ): Promise<string>;
}
