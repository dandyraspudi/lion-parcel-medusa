import { EditInsuranceRequestInteface } from "@/data/payload/contracts/InsuranceRequest";
import { DetailInsurance } from "@/domain/entities/Insurance";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface InsuranceRepositoryInterface {
  getDetailInsurance(id: number): Promise<DetailInsurance>;
  editInsurance(
    payload: EditInsuranceRequestInteface
  ): Promise<ResponsePayload>;
}
