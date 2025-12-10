import { UpdateHandoverRequestInterface } from "@/data/payload/contracts/HandoverRequest";
import {
  ResponsePayload,
  ResponseSttDetail
} from "@/domain/entities/ResponsePayload";
import { SubconsoleEntities } from "@/domain/entities/Subconsole";
import {
  HandoverList,
  HandoverDetail,
  PartnerVendorList
} from "@/domain/entities/Handover";
import {
  RequestExportFileExcel,
  RequestListHandover,
  RequestPartnerVendorList
} from "@/data/payload/api/HandoverApiRequest";

export interface HandoverRepositoryInterface {
  getListSubconsole(partnerId: number): Promise<SubconsoleEntities>;
  getHandoverList(params: RequestListHandover): Promise<HandoverList>;
  getSttDetail(stt: string, bagNo:string, partnerCode: string): Promise<ResponseSttDetail>;
  getDetailHandover(handoverId: number): Promise<HandoverDetail>;
  updateHandover(
    payload: UpdateHandoverRequestInterface
  ): Promise<ResponsePayload>;
  getPartnerVendorList(
    params: RequestPartnerVendorList
  ): Promise<PartnerVendorList[]>;
  getExcelFile(
      params: RequestExportFileExcel
  ): Promise<any>
}
