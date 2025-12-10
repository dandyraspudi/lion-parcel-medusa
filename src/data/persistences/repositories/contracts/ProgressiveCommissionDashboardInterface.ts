import { DetailBonusKomisi } from "@/domain/entities/ProgressiveCommissionDashboard";
import { BonusKomisiDetailRequest } from "@/data/payload/api/ProgressiveCommissionDashboardRequest";

export interface ProgressiveCommissionDashboardInterface {
  getBonusKomisiDetail(
    params: BonusKomisiDetailRequest
  ): Promise<DetailBonusKomisi>;
}
