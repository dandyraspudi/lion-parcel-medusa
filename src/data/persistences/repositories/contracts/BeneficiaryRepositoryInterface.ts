import { BankAccountRequestInterface } from "@/data/payload/contracts/BeneficiaryRequest";
import {
  BeneficiaryEntities,
  ValidateBankAccount
} from "@/domain/entities/Beneficiary";

export interface BeneficiaryRepositoryInterface {
  getBeneficiaryAccList(
    page: number,
    limit: number,
    bankAccType: string,
    actortype: string,
    actorId: number
  ): Promise<BeneficiaryEntities>;
  validateBankAccount(
    payload: BankAccountRequestInterface
  ): Promise<ValidateBankAccount>;
}
