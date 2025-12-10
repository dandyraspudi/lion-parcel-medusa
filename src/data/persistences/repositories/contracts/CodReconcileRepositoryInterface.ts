import { GetCourierNotes, SubmitCourierNotes, SubmitCourierNotesPhotos } from "@/data/payload/api/CodReconcileApiRequest";
import {
  CodDashboardDetailCourier,
  CourierDetailApiRequest,
  CourierDetailList,
  CourierHistory,
  CourierNotes,
  DashboardDeliveryCourierDetail,
} from "@/domain/entities/CodReconcile";

export interface CodReconcileRepositoryInterface {
  getCourierDetailSummary(
    params: CourierDetailApiRequest
  ): Promise<CodDashboardDetailCourier>;
  getCourierDetail(
    params: CourierDetailApiRequest,
    version: string
  ): Promise<CourierDetailList>;
  getDashboardDeliveryCourierDetail(
    phone: string
  ): Promise<DashboardDeliveryCourierDetail>;
  getCourierNotes(payload: GetCourierNotes): Promise<CourierNotes>;
  getCourierHistory(payload: GetCourierNotes): Promise<CourierHistory[]>;
  uploadCourierNotesPhotos(payload: SubmitCourierNotesPhotos): Promise<boolean>;
  submitCourierNotes(payload: SubmitCourierNotes): Promise<boolean>;
}
