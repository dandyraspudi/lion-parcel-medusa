import { UpdateDeliveryInterface } from "@/data/payload/contracts/DeliveryRequest";
import {
  DeliveryManifestEntities,
  DetailSttDeliveryManifest,
  DeliveryManifestPdfData
} from "@/domain/entities/DeliveryManifest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface DeliveryManifestRepositoryInterface {
  getDeliveryManifest(
    page: number,
    limit: number,
    search: string,
    startDate: string,
    endDate: string
  ): Promise<DeliveryManifestEntities>;
  getDetailDeliveryStt(
    sttOrBagNumber: string
  ): Promise<DetailSttDeliveryManifest[]>;
  getDeliveryManifestPdfData(id: number): Promise<DeliveryManifestPdfData>;
  updateDelivery(payload: UpdateDeliveryInterface): Promise<ResponsePayload>;
}
