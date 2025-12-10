import { UpdateDeliveryRequest } from "@/data/payload/contracts/UpdateDeliveryRequest";
import {
  CreateUpdateDeliveryResponse,
  SttValidation,
  UpdateDelEntities,
  PrintData
} from "@/domain/entities/UpdateDelivery";

export interface UpdateDeliveryRepositoryInterface {
  getUpdateDelList(
    page: number,
    limit: number,
    search: string,
    startDate: string,
    endDate: string
  ): Promise<UpdateDelEntities>;
  getSttValidationUpdateDelivery(
    sttOrBagNumber: string
  ): Promise<SttValidation>;

  createUpdateDelivery(
    payload: UpdateDeliveryRequest
  ): Promise<CreateUpdateDeliveryResponse>;
  printDelivery(id: number): Promise<PrintData>;
}
