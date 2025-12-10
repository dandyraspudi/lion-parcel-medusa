import {
  DashboardConsoleRequest,
  DashboardDetailListRequest,
  DashboardDownloadRequest,
  CodDashboardRequest,
  CodDashboardCourierDetailRequest,
  DownloadSummaryCodRequest,
  CorporateDashboardRequest,
  CourierDailyDepositRequest
} from "@/data/payload/api/DashboardRequests";
import {
  CodDashboardDetailCourier,
  CutOffConsoleData,
  DashboardConsoleData,
  DashboardDetailList,
  DataCorporateDashboard,
  DetailCourierPerStatusCodDashboardData,
  ListCourierPartnerCodDashboard,
  SummaryCodDashboardData,
  ReferralAffiliate,
  SummaryCourierPartnerCodDashboard
} from "@/domain/entities/Dashboard";
import {
  RequestList,
  ResponsePayload,
  ResponsePayloadV2
} from "@/domain/entities/ResponsePayload";

export interface DashboardRepositoryInterface {
  getConsoleData(
    params: DashboardConsoleRequest
  ): Promise<DashboardConsoleData>;
  getCutOffConsoleOutgoingStt(): Promise<CutOffConsoleData>;
  getDashboardDetailList(
    params: DashboardDetailListRequest
  ): Promise<DashboardDetailList>;
  getDownloadDashboard(
    params: DashboardDownloadRequest
  ): Promise<ResponsePayload>;
  getListPosFollowUpDashboard(params: RequestList): Promise<ResponsePayloadV2>;
  getDownloadDetailPOS(params: DashboardDetailListRequest): Promise<any>;
  getListCourierPartnerCodDashboard(
    params: CodDashboardRequest
  ): Promise<ListCourierPartnerCodDashboard>;
  getListCourierPartnerCodDashboardV2(
    params: CodDashboardRequest
  ): Promise<ListCourierPartnerCodDashboard>;
  getSummarryPOSCodDashboard(type: string, date: any, version: string): Promise<SummaryCourierPartnerCodDashboard>;
  getSummaryCodDashboardData(
    path: string,
    params: CodDashboardRequest
  ): Promise<SummaryCodDashboardData>;
  getCourierDetailData(
    params: CodDashboardCourierDetailRequest,
    version: string
  ): Promise<CodDashboardDetailCourier>;
  getDetailCourierDownloadCodDashboardData(
    driverPhone: string,
    params: CodDashboardCourierDetailRequest
  ): Promise<SummaryCodDashboardData>;
  getDetailCourierPerStatusCodDashboardData(
    params: CodDashboardCourierDetailRequest
  ): Promise<DetailCourierPerStatusCodDashboardData[]>;
  getSummaryDownload(
    type: string,
    filter: DownloadSummaryCodRequest,
    version: string
  ): Promise<any>;
  getCorporateDashboardData(
    path: string,
    params: CorporateDashboardRequest
  ): Promise<DataCorporateDashboard>;
  getReferralAffiliate(): Promise<ReferralAffiliate>;
  postCourierDailyDeposit(
    type: string,
    payload: CourierDailyDepositRequest
  ): Promise<ResponsePayload>;
}
