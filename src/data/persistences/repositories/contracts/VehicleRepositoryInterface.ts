import { VehicleRequestInterface } from "@/data/payload/contracts/VehicleRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { Vehicles } from "@/domain/entities/Vehicle";

export interface VehicleRepositoryInterface {
  createNewVehicle(vehicle: VehicleRequestInterface): Promise<ResponsePayload>;
  getVehicles(search: string): Promise<Vehicles>;
}
