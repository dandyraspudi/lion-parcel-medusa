import {
  LastSyncSttReport,
  ReportListDownload
} from "@/domain/entities/Report";
import { Pagination } from "@/domain/entities/Pagination";

export const getDownloadReport = jest.fn();
export const onGetListDownloadReport = jest.fn();
export const getListDownloadReport = jest.fn();
export const getLastSyncSttReport = jest.fn();
export const setLastSyncReportStt = jest.fn();
export const setLastSyncHasClicked = jest.fn();
export const setErrorLastSync = jest.fn();
export const setLoading = jest.fn();
export const setListDownloadReport = jest.fn();
export const setOpenDownloadRequest = jest.fn();

jest.mock("@/app/ui/controllers/ReportController", () => ({
  ReportController: {
    getDownloadReport: () => getDownloadReport(),
    onGetListDownloadReport: () => onGetListDownloadReport(),
    getListDownloadReport: () => getListDownloadReport(),
    getLastSyncSttReport: () => getLastSyncSttReport(),
    setLastSyncReportStt: () => setLastSyncReportStt(),
    setLastSyncHasClicked: () => setLastSyncHasClicked(),
    setErrorLastSync: () => setErrorLastSync(),
    setLoading: () => setLoading(),
    setListDownloadReport: () => setListDownloadReport(),
    setOpenDownloadRequest: () => setOpenDownloadRequest(),
    isLoading: false,
    isOpenDownloadRequest: false,
    listDownloadReport: new ReportListDownload(new Pagination(1, 20), []),
    lastSync: new LastSyncSttReport(),
    lastSyncHasClicked: false,
    errorLastSync: false
  }
}));
