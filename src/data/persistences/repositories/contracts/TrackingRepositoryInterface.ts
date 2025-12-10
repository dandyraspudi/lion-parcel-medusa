import { TrackingSttData } from "@/domain/entities/TrackingStt";
import { TrackingCargoData } from "@/domain/entities/TrackingCargo";

export interface TrackingRepositoryInterface {
  getTrackingStt(sttNo: string, cache: boolean): Promise<TrackingSttData>;
  getTrackingCargo(cargoNo: string): Promise<TrackingCargoData>;
  getTrackingSttTokopedia(sttNo: string): Promise<TrackingSttData>;
}
