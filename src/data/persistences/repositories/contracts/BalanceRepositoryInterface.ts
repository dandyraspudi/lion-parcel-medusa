import {
  AddBalanceRequestInterface,
  WithdrawBalanceRequestInterface
} from "@/data/payload/contracts/BalanceRequest";
import {
  BalanceData,
  BalanceReportMutationApiRequest,
  InternalBankAccountDetail,
  InternalBankAccountList,
  TopupManualDetail,
  TransactionHistoryEntities,
  TransactionList
} from "@/domain/entities/Balance";
import { BankAccountEntities } from "@/domain/entities/BankAccount";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { ReportCheckData } from "@/domain/entities/Report";
import { GetListBalanceApiRequest } from "@/data/payload/api/BalanceRequest";

export interface BalanceRepositoryInterface {
  getListBankAccount(
    page: number,
    limit: number,
    type: string
  ): Promise<BankAccountEntities>;

  getBalance(cache: boolean): Promise<BalanceData>;

  getTransactionList(
    params: GetListBalanceApiRequest,
    apiVersion: string
  ): Promise<TransactionList>;

  getListInternalBankAccount(): Promise<InternalBankAccountList>;
  getDetailInternalBankAccount(id: number): Promise<InternalBankAccountDetail>;
  getDetailTopupManual(id: number): Promise<TopupManualDetail>;
  getListTransactionHistory(
    page: number,
    limit: number,
    status: string,
    startDate: string,
    endDate: string
  ): Promise<TransactionHistoryEntities>;
  addTopupManual(payload: AddBalanceRequestInterface): Promise<ResponsePayload>;
  withdrawBalance(
    payload: WithdrawBalanceRequestInterface, version: string
  ): Promise<ResponsePayload>;
  getBalanceClientPartner(params: any): Promise<BalanceData>;
  getDownloadBalanceReportMutation(
    params: BalanceReportMutationApiRequest
  ): Promise<ReportCheckData>;
}
