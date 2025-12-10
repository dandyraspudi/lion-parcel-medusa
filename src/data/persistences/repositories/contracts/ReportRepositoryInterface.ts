import {
  ReportApiRequest,
  ReportListDownload,
  ReportListDownloadRequest,
  LastSyncSttReport
} from "@/domain/entities/Report";

export interface ReportRepositoryInterface {
  getDownloadReport(params: ReportApiRequest): Promise<void>;

  getListDownloadReport(
    params: ReportListDownloadRequest
  ): Promise<ReportListDownload>;

  getLastSyncSttReport(): Promise<LastSyncSttReport>;
}
