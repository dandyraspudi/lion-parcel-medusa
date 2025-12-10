import {
  DetailSttPiecesSTI,
  STIEntities,
  STIListBookedEntities,
  STIReverseScanDetail,
  STIReverseScanGenerate,
  STIReverseScanTemporary,
  STISTTDueEntities,
  STISTTDueSummary,
  StiManifestData,
} from "@/domain/entities/STI";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { StiRequestInterface } from "@/data/payload/contracts/StiApiRequest";
import {
  STIReverseScanTemporaryListRequest,
  StiListRequest,
  GenerateSTIReverseScanRequest,
  STIReverseScanManifestRequest,
  STISTTDueSummaryListRequest,
  STISTTDueListRequest,
} from "@/data/payload/api/StiApiRequest";

export interface STIRepositoryInterface {
  getListSTI(params: StiListRequest, version: string): Promise<STIEntities>;
  validationScanSTTPiece(sttPiece: string): Promise<ResponsePayload>;
  getDetailSttPieces(sttPieceNumber: string): Promise<DetailSttPiecesSTI>;
  generateSti(payload: StiRequestInterface): Promise<ResponsePayload>;
  getStiManifestData(id: number, version: string): Promise<StiManifestData>;
  downloadSti(id: number, version: string): Promise<any>;
  getListSTIReverseScanTemporary(
    params: STIReverseScanTemporaryListRequest
  ): Promise<STIReverseScanTemporary[]>;
  generateSTIReverseScan(
    payload: GenerateSTIReverseScanRequest
  ): Promise<STIReverseScanGenerate>;
  getDetailSTIReverseScan(id: number): Promise<STIReverseScanDetail>;
  stiProcessReverse(
    payload: STIReverseScanManifestRequest
  ): Promise<ResponsePayload>;
  getSTISTTDueSummary(
    params: STISTTDueSummaryListRequest
  ): Promise<STISTTDueSummary>;

  getBookedList(): Promise<STIListBookedEntities>;
  getSTTDueList(params: STISTTDueListRequest): Promise<STISTTDueEntities>;
  downloadSttDue(params: STISTTDueListRequest): Promise<any>;
}
