import { TrackDeliveryEntities } from "@/domain/entities/TrackDelivery";
import { TrackDeliveryListRequest } from "@/data/payload/api/TrackDeliveryApiRequest";

export interface TrackDeliveryRepositoryInterface {
  getDataTrackList(
    path: string,
    filter: TrackDeliveryListRequest
  ): Promise<TrackDeliveryEntities>;
}
