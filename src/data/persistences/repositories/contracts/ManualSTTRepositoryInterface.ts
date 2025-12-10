import { RequestListManualStt } from "@/data/payload/api/ManualSTTApiRequest";
import { AddGenerateManualSTTRequestInterface } from "@/data/payload/contracts/ManualSTTRequest";
import { ManualSTTEntities } from "@/domain/entities/ManualSTT";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface ManualSTTRepositoryInterface {
  getManualSTTList(params: RequestListManualStt): Promise<ManualSTTEntities>;
  addGenerateManualSTT(
    payload: AddGenerateManualSTTRequestInterface
  ): Promise<ResponsePayload>;
}
