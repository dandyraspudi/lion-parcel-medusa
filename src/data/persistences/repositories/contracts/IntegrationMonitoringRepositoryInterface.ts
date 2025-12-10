import {
  ElexysFailedBookingEntities,
  LogSttData,
  RequestApiElexysFailedBookingList,
  RequestDownloadElexysFailedBooking
} from "@/domain/entities/IntegrationMonitoring";

export interface IntegrationMonitoringRepositoryInterface {
  getElexysFailedBookingList(
    params: RequestApiElexysFailedBookingList
  ): Promise<ElexysFailedBookingEntities>;

  downloadElexysFailedBooking(
    params: RequestDownloadElexysFailedBooking
  ): Promise<any>;

  getLogStt(sttNo: string): Promise<LogSttData>;
}
