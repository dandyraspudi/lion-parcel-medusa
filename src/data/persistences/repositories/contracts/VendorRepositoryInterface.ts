import {
  DeliveryVendorRequestInterface,
  EditVendorRequestInterface
} from "@/data/payload/contracts/VendorRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import {
  VendorEntities,
  VendorData,
  DeliveryVendor
} from "@/domain/entities/Vendor";

export interface VendorRepositoryInterface {
  getVendorList(
    search: string,
    status: string,
    page: number,
    limit: number
  ): Promise<VendorEntities>;
  getDetailVendor(id: number): Promise<VendorData>;
  editUser(payload: EditVendorRequestInterface): Promise<ResponsePayload>;
  getDeliveryVendorList(
    page: number,
    limit: number,
    search: string
  ): Promise<DeliveryVendor[]>;
  addDeliveryVendor(
    payload: DeliveryVendorRequestInterface
  ): Promise<ResponsePayload>;
}
