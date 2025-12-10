import { BulkBookingCommissionRequestInterface } from "@/data/payload/contracts/BulkBookingCommissionRequest";
import {
  BulkBookingCommissionDetail,
  BulkBookingCommissionEntities
} from "@/domain/entities/BulkBookingCommission";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface BulkBookingCommissionRepositoryInterface {
  createBulkBookingCommission(
    payload: BulkBookingCommissionRequestInterface
  ): Promise<ResponsePayload>;
  getBulkBookingCommissionList(
    page: number,
    limit: number,
    search: string,
    status: string
  ): Promise<BulkBookingCommissionEntities>;
  getBulkBookingCommissionDetail(
    id: number
  ): Promise<BulkBookingCommissionDetail>;
}
