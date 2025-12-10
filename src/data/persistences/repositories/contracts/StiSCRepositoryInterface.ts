import {
  StiSCEntities,
  SttPiecesStiScDetail,
  ValidationScanSTTData,
  StiScManifestData,
  RequestListSTISCSession,
  ResponseSTISCSession,
  StiScProcessData,
  ResponseSTISCCreateSession,
  RequestListSTISC,
  ResponseFinishSessionSTISC,
  STISCReverseScanTemporary,
  STISCReverseScanCreate,
  STISCSTTDueSummary
} from "@/domain/entities/StiSc";
import { ChangeStiScRequestInterface } from "@/data/payload/contracts/StiScRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import {
  CreateSTISCReverseScanRequest,
  STISCReverseScanManifestRequest,
  STISCReverseScanTemporaryListRequest,
  STISCSTTDueSummaryRequest
} from "@/data/payload/api/StiScApiRequest";

export interface StiSCRepositoryInterface {
  getListStiSC(param: RequestListSTISC): Promise<StiSCEntities>;
  getDetailSttPieces(sttPieceNumber: string): Promise<SttPiecesStiScDetail>;
  generateStiSC(payload: ChangeStiScRequestInterface): Promise<ResponsePayload>;
  validationScanSTTStiSc(sttPiece: string): Promise<ValidationScanSTTData>;
  getStiSCManifestDetail(id: number): Promise<StiScManifestData>;
  getStiSCSession(param: RequestListSTISCSession): Promise<ResponseSTISCSession>;
  processUpdateStiSC(payload: ChangeStiScRequestInterface): Promise<StiScProcessData>;
  createStiScSession(): Promise<ResponseSTISCCreateSession>;
  finishStiSCSession(payload: ChangeStiScRequestInterface): Promise<ResponseFinishSessionSTISC>;
  getSTISCSTTDueSummary(): Promise<STISCSTTDueSummary>;
  downloadSTISCExcel(id: number): Promise<any>
  getStiScReverseScanTemporary(
    payload: STISCReverseScanTemporaryListRequest
  ): Promise<STISCReverseScanTemporary[]>;
  createStiScReverseScan(
    payload: CreateSTISCReverseScanRequest
  ): Promise<STISCReverseScanCreate>;
  getStiScSttDueSummary(
    payload: STISCSTTDueSummaryRequest
  ): Promise<STISCSTTDueSummary>;
  stiScReverseScanManifest(
    payload: STISCReverseScanManifestRequest
  ): Promise<ResponsePayload>;
}
