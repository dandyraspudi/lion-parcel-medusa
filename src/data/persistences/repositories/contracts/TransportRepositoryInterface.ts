import {
  TransportEntities,
  TransportData,
  VendorData
} from "@/domain/entities/Transport";
import { EditTransportRequestInterface } from "@/data/payload/contracts/TransportRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface TransportRepositoryInterface {
  getTransportList(
    search: string,
    type: string,
    status: string,
    page: number,
    limit: number
  ): Promise<TransportEntities>;
  getDetailTransport(id: number): Promise<TransportData>;
  getDetailVendor(id: number): Promise<VendorData>;
  editTransport(
    payload: EditTransportRequestInterface
  ): Promise<ResponsePayload>;
}
