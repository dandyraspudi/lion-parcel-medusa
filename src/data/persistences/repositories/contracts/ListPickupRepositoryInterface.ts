import {
    ListPickup,
    ListPickupList,
    RequestListPickupList
  } from "@/domain/entities/ListPickup";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { ListPickupDetail } from "@/domain/entities/ListPickupDetail";

export interface ListPickupRepositoryInterface {
  getListPickupList(
    params: RequestListPickupList
  ): Promise<ListPickupList>;
  getListPickupDetail(id: string): Promise<ListPickupDetail>;
}
