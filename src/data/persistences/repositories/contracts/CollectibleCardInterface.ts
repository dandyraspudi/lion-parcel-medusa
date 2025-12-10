import { CollectibleItemCard, CollectibleItemEntities } from "@/domain/entities/CollectibleCard";

export interface CollectibleCardInterface {
  getCollectibleItem(): Promise<CollectibleItemEntities>;
  getDetailCollectibleItem(imageId: number): Promise<CollectibleItemCard>;
}
