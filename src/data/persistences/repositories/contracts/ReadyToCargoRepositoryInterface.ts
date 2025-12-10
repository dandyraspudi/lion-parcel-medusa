import {
  ReadyToCargo,
  ReadyToCargoListEntities,
  RequestLogReadyToCargoList,
  RequestReadyToCargoList
} from "@/domain/entities/ReadyToCargo";
import { LogReadyToCargoListEntities } from "../../../../domain/entities/ReadyToCargo";

export interface ReadyToCargoRepositoryInterface {
  getReadyToCargoList(
    params: RequestReadyToCargoList
  ): Promise<ReadyToCargoListEntities>;
  getDetailReadyToCargo(id: number): Promise<ReadyToCargo>;
  getLogReadyTocargoList(params: RequestLogReadyToCargoList):Promise<LogReadyToCargoListEntities>;
}
