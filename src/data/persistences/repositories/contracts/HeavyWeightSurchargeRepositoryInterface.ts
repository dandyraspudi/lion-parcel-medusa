import { HeavyWeightSurchargeData } from "@/domain/entities/HeavyWeightSurcharge";
import { EditHeavyWeightSurchargeRequestInterface } from "@/data/payload/contracts/HeavyWeightSurcharge";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface HeavyWeightSurchargeRepositoryInterface {
  getDetailHeavyWeightSurcharge(id: number): Promise<HeavyWeightSurchargeData>;
  editHeavyWeightSurcharge(
    payload: EditHeavyWeightSurchargeRequestInterface
  ): Promise<ResponsePayload>;
}
