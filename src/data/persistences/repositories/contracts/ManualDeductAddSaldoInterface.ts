import {
  DetailManualDeductAddSaldoData,
  ManualDeductAddSaldoEntities
} from "@/domain/entities/ManualDeductAddSaldo";

export interface ManualDeductAddSaldoInterface {
  getDetailManualDeductAddSaldo(
    id: number
  ): Promise<DetailManualDeductAddSaldoData>;
  getManualDeductAddSaldoList(
    page: number,
    limit: number,
    search: string,
    actorType: string,
    actorId: number,
    startDate: string,
    endDate: string,
    type: string,
    createdBy: string
  ): Promise<ManualDeductAddSaldoEntities>;
  getDeductReports(
    adjustmentType: string,
    actorType: string,
    actorId: number,
    startDate: string,
    endDate: string,
    createdBy: number
  ): Promise<any>;
}
