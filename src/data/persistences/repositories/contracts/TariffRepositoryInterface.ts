/* eslint-disable @typescript-eslint/camelcase */
import { CheckTariffRequest } from "@/data/payload/api/TariffApiRequest";
import { TariffEntities } from "@/domain/entities/Tariff";

export interface TariffRepositoryInterface {
  getList(params: CheckTariffRequest, cache: boolean): Promise<TariffEntities>;
}
