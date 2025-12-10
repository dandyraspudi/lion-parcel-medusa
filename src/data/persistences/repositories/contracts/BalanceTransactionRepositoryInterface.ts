import {
  BalanceTransactionEntities,
  RequestListBalanceTransaction,
  TransactionTypeGober
} from "@/domain/entities/BalanceTransaction";

export interface BalanceTransactionRepositoryInterface {
  getListBalanceTransaction(
    params: RequestListBalanceTransaction
  ): Promise<BalanceTransactionEntities>;
  getBalanceTransactionType(apiVersion: string): Promise<TransactionTypeGober>;
}
