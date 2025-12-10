import { ShortlandEntities } from "@/domain/entities/Shortland";

export interface ShortlandRepositoryInterface {
  getShortlandList(
    page: number,
    limit: number,
    startDate: string,
    endDate: string,
    search: string
  ): Promise<ShortlandEntities>;
}
