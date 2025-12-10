import {
  CustomProcessEntities,
  DetailCustomProcess,
  ResponseUpdate,
  CustomProcessSttData,
  CustomProcessReasonList,
  STTDetail
} from "@/domain/entities/CustomProcess";
import { UpdateStatusRequestInterface } from "@/data/payload/contracts/CustomProcessRequest";
import { RequestListCustomProcess } from "@/data/payload/api/CustomProcessApiRequest";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

export interface CustomProcessRepositoryInterface {
  getListCustomProcess(
    params: RequestListCustomProcess
  ): Promise<CustomProcessEntities>;
  updateStatus(payload: UpdateStatusRequestInterface): Promise<ResponseUpdate>;
  getCustomProcessSttDetail(params: STTDetail): Promise<CustomProcessSttData>;
  getDetailCustomProcess(id: number): Promise<DetailCustomProcess>;
  getCustomProcessReasonList(): Promise<CustomProcessReasonList>;
  patchReverseDestination(id: any, payload: UpdateStatusRequestInterface): Promise<ResponsePayloadV2>;
}
