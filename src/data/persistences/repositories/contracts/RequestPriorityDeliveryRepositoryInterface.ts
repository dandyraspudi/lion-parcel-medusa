import { RequestPriorityDeliveryInterface } from "@/data/payload/contracts/RequestPriorityDelivery";
import { RequestPriorityDelivery } from "@/domain/entities/RequestPriorityDelivery";
import { UrgentDeilveryRequest } from "@/domain/entities/UrgentDeliveryRequest";

export interface RequestPriorityDeliveryRepositoryInterface {
    getDetailRpd(id: any): Promise<RequestPriorityDelivery>;
    createRpd(payload: RequestPriorityDeliveryInterface): Promise<UrgentDeilveryRequest>;
    cancelRpd(payload: RequestPriorityDeliveryInterface): Promise<UrgentDeilveryRequest>;
}