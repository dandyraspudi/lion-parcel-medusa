import { KulionerListRequest, KulionerConfirmOrderRequest } from "@/data/payload/api/KulionerApiRequest";
import {
  KulionerEntites,
  KulionerDetail,
  DownloadReportRequest,
  KulionerConfirmOrderEntites,
  KulionerCycle,
  KulionerMerchantEntites
} from "@/domain/entities/Kulioner";

export interface KulionerRepositoryInterface {
  getList(params: KulionerListRequest): Promise<KulionerEntites>;
  get(id: number): Promise<KulionerDetail>;
  getDownloadReports(params: DownloadReportRequest): Promise<boolean>;
  updateKulioner(payload: KulionerConfirmOrderRequest): Promise<boolean>;
  getListSummaryStatus(params: KulionerListRequest): Promise<any>;
  getCycleList(): Promise<KulionerCycle[]>;
  getListMerchant(
    params: KulionerListRequest
  ): Promise<KulionerMerchantEntites>;
}
