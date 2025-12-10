import {
  StiDestScEntities,
  PrintDataList,
  DetailSttDestScInformation
} from "@/domain/entities/StiDestSc";
import { ChangeStiDestScRequestInterface } from "@/data/payload/contracts/StiDestScRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface StiDestScRepositoryInterface {
  getListStiDestSc(
    page: number,
    limit: number,
    startDate: string,
    endDate: string,
    search: string
  ): Promise<StiDestScEntities>;
  getPrintDataList(id: number): Promise<PrintDataList>;
  getDetailSttStiDestSc(
    sttOrBagNumber: string
  ): Promise<DetailSttDestScInformation[]>;
  generateStiDestSC(
    payload: ChangeStiDestScRequestInterface
  ): Promise<ResponsePayload>;
}
