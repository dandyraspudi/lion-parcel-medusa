import { ConsolidatorEntities } from "@/domain/entities/Consolidator";

export interface ConsolidatorRepositoryInterface {
  getListConsolidator(
    page: number,
    limit: number,
    search: string,
    contractStatus: string,
    cityCode: string,
    status: string
  ): Promise<ConsolidatorEntities>;
}
