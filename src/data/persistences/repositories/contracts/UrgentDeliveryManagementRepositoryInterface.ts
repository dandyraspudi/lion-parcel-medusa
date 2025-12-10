import {
  UrgentDeliveryManagementPODList,
  UrgentDeliveryManagementPODListRequest,
  UrgentDeliveryManagementRTSList,
  UrgentDeliveryManagementRTSListRequest,
  UrgentDeliveryManagementHALList,
  UrgentDeliveryManagementHALListRequest,
  UrgentDeliveryManagementPODListRequestDownload,
  UrgentDeliveryManagementRTSListRequestDownload,
  UrgentDeliveryManagementHALListRequestDownload,
  UrgentDeliveryManagementTakenByRecipientList,
  UrgentDeliveryManagementDetailData,
} from "@/domain/entities/UrgentDeliveryManagement";

export interface UrgentDeliveryManagementRepositoryInterface {
  getPODList(
    params: UrgentDeliveryManagementPODListRequest
  ): Promise<UrgentDeliveryManagementPODList>;

  downloadUrgentPODList(
    params: UrgentDeliveryManagementPODListRequestDownload
  ): Promise<void>;

  getRTSList(
    params: UrgentDeliveryManagementRTSListRequest
  ): Promise<UrgentDeliveryManagementRTSList>;

  downloadUrgentRTSList(
    params: UrgentDeliveryManagementRTSListRequestDownload
  ): Promise<void>;

  getHALList(
    params: UrgentDeliveryManagementHALListRequest
  ): Promise<UrgentDeliveryManagementHALList>;

  downloadUrgentHALList(
    params: UrgentDeliveryManagementHALListRequestDownload
  ): Promise<void>;
  getUrgentDeliveryManagementTakenRecipient(
    params: UrgentDeliveryManagementHALListRequest
  ): Promise<UrgentDeliveryManagementTakenByRecipientList>
  getPriorityDeliveryManagementDetail(
    id: number
  ): Promise<UrgentDeliveryManagementDetailData>
}
