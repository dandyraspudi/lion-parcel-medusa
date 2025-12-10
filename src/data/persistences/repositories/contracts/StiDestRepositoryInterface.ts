import { StiDestListRequest } from "@/data/payload/api/StiDestApiRequest";
import { ChangeStiDestRequestInterface } from "@/data/payload/contracts/StiDestRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import {
  StiDestEntities,
  StiDestSttList,
  StiDestManifestData,
  StiDestDetail,
  STIDestReverseScan,
  RequestListSTIDestTemporary,
  ListSTIDestTemporary,
  RequestListNeedToSTIDestDel,
  SummaryNeedToSTIDestDel,
  ListNeedToSTIDestDel,
  StiDestSummary,
  PriorityDelSummary,
} from "@/domain/entities/StiDest";

export interface StiDestRepositoryInterface {
  getListStiDest(params: StiDestListRequest): Promise<StiDestEntities>;
  getDetailStiDest(id: number, version: string): Promise<StiDestDetail>;
  getStiDestSttList(bagOrStt: string): Promise<StiDestSttList>;
  getStiDestManifestDetail(id: number): Promise<StiDestManifestData>;
  generateStiDest(
    payload: ChangeStiDestRequestInterface
  ): Promise<ResponsePayload>;
  downloadStiDest(id: number, version: string): Promise<any>;
  stiDestReverseScan(payload: ChangeStiDestRequestInterface):Promise<STIDestReverseScan>;
  stiDestTemporaryScan(params: RequestListSTIDestTemporary): Promise<ListSTIDestTemporary>
  stiDestProcessReverseScan() : Promise<ResponsePayload>;
  getListSTIDestNeedToDel(params :RequestListNeedToSTIDestDel):Promise<ListNeedToSTIDestDel>;
  getDownloadExcelSTIDestNeedToDel():Promise<any>;
  getSummarySTIDestNeedToDel():Promise<SummaryNeedToSTIDestDel>;
  getStiDestSummary(): Promise<StiDestSummary>;
  getPriorityDelSummary(): Promise<PriorityDelSummary>;
}
