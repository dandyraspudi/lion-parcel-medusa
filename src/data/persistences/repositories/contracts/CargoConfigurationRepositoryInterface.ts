import { CargoConfigurationRequestInterface } from "@/data/payload/contracts/CargoConfigurationRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { CargoConfigListRequest } from "@/data/payload/api/CargoConfigurationApiRequest";
import {
  CargoConfigEntities,
  CargoConfiguration
} from "@/domain/entities/CargoConfiguration";
import { AddCargoConfigurationRequest } from "@/data/payload/api/CargoConfigurationApiRequest";
import { CargoRecomendationsListRequest } from "@/data/payload/api/CargoApiRequest";

export interface CargoConfigurationRepositoryInterface {
  getList(params: CargoConfigListRequest): Promise<CargoConfigEntities>;
  getDetail(id: number): Promise<CargoConfiguration>;
  edit(payload: CargoConfigurationRequestInterface): Promise<ResponsePayload>;
  addCargoConfiguration(
    payload: AddCargoConfigurationRequest
  ): Promise<ResponsePayload>;
  getListCargoRecomendation(
    params: CargoRecomendationsListRequest
  ): Promise<CargoConfiguration[]>;
  deleteCargoConfiguration(id: number): Promise<ResponsePayload>;
}
