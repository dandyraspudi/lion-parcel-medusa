import {
  PickupCorporateAddressRequest,
  PickupScheduleApiRequest,
  PickupScheduleFormApiRequest
} from "@/data/payload/api/PickupScheduleApiRequest";
import {
  CourierVehicle,
  PickupSchedule,
  PickupScheduleList,
  RequestPickupScheduleList
} from "@/domain/entities/PickupSchedule";
import { ResponsePayload, ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

export interface PickupScheduleRepositoryInterface {
  getPickupScheduleList(
    params: RequestPickupScheduleList
  ): Promise<PickupScheduleList>;
  getCourierVehicleList(search: string): Promise<CourierVehicle[]>;
  getDetailPickupSchedule(id: any): Promise<PickupSchedule>;
  updateStatusPickupSchedule(
    payload: PickupScheduleApiRequest,
    id: any
  ): Promise<ResponsePayloadV2>;
  createPickupSchedule(payload: PickupScheduleFormApiRequest): Promise<boolean>;
  updatePickupSchedule(
    payload: PickupScheduleFormApiRequest,
    id: number
  ): Promise<boolean>;
  addPickupCorporateAddress(payload: PickupCorporateAddressRequest): Promise<ResponsePayload>;
  updatePickupCorporateAddress(payload: PickupCorporateAddressRequest, id: number): Promise<boolean>;
}
