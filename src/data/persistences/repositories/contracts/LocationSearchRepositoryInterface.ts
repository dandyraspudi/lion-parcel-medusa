import { LocationSearchEntities } from "@/domain/entities/LocationSearch";

export interface LocationSearchRepositoryInterface {
  getLocationSearchList(
    page: number,
    limit: number,
    search: string
  ): Promise<LocationSearchEntities>;
}
