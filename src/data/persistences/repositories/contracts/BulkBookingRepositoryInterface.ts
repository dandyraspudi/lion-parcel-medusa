import {
  BulkBookingSuccess,
  BulkBookingEntities,
  BulkBookingResiEntities,
  ClientBookingTemplateDetail,
  ClientBookingEntities,
  DetailRepairBulkBooking
} from "@/domain/entities/BulkBooking";
import { BulkBookingUploadRequestInterface } from "@/data/payload/contracts/BulkBookingRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import {
  RequestBulkBooking,
  EditClientTemplateConfiguration,
  CreateClientTemplateConfiguration,
  DeleteSttRepair,
  RequestDetailRepairBulkBooking
} from "@/data/payload/api/BulkApiRequest";
import { ClientBookingListParams } from "@/data/payload/api/BulkBookingApiRequest";

export interface BulkBookingRepositoryInterface {
  getSuccessListBooked(id: number): Promise<BulkBookingSuccess>;
  downloadFailedFile(id: number, isV2: boolean): Promise<void>;
  getListBulkBooking(params: RequestBulkBooking): Promise<BulkBookingEntities>;
  uploadBulkBooking(
    payload: BulkBookingUploadRequestInterface
  ): Promise<ResponsePayload>;
  getListBulkBookingResi(id: number): Promise<BulkBookingResiEntities>;
  getDetailClientBooking(id: number): Promise<ClientBookingTemplateDetail>;
  getListClientBooking(
    params: ClientBookingListParams
  ): Promise<ClientBookingEntities>;
  editClientTemplateConfiguration(
    id: number,
    payload: EditClientTemplateConfiguration
  ): Promise<ResponsePayload>;
  createClientTemplateConfiguration(
    payload: CreateClientTemplateConfiguration
  ): Promise<ResponsePayload>;
  downloadSuccessBulkBooking(id: number): Promise<void>;
  deleteSttRepair(payload: DeleteSttRepair): Promise<boolean>;
  getDetailRepairBulk(
    params: RequestDetailRepairBulkBooking
  ): Promise<DetailRepairBulkBooking>;
}
