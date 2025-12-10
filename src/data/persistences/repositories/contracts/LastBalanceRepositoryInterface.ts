import { RequestListPartner } from "@/data/payload/api/PartnerApiRequest";
import { LastBalanceEntities } from "@/domain/entities/LastBalance";
import { RequestListLastBalance } from "@/data/payload/api/LastBalanceApiRequest";
import { BalanceData } from "@/domain/entities/Balance";
import { RequestListClientManagement } from "@/data/payload/api/ClientManagementApiRequest";

export interface LastBalanceRepositoryInterface {
  getListPartner(params: RequestListPartner): Promise<LastBalanceEntities>;
  getListClientManagement(
    params: RequestListClientManagement
  ): Promise<LastBalanceEntities>;
  getListLastBalance(params: RequestListLastBalance): Promise<BalanceData[]>;
}
