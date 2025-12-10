import { AdjustmentPenaltyData } from "@/domain/entities/AdjustmentPenalty";

export interface AdjustmentPenaltyRepositoryInterface {
  getDetailAdjustmentPenalty(id: number): Promise<AdjustmentPenaltyData>;
}
