import {
  // UrgentDeliveryData,
  UrgentDeliveryListEntities,
  RequestUrgentDeliveryListApi,
  UrgentDeliverySTTStatusListEntities,
  UrgentDeliveryDetailData
} from "@/domain/entities/UrgentDelivery";

export interface UrgentDeliveryRepositoryInterface {
  getUrgentDeliveryList(params: RequestUrgentDeliveryListApi): Promise<UrgentDeliveryListEntities>;
  getSTTStatusUrgentDeliveryList(): Promise<UrgentDeliverySTTStatusListEntities>;
  getUrgentDeliveryDetail(id: number): Promise<UrgentDeliveryDetailData>
}
