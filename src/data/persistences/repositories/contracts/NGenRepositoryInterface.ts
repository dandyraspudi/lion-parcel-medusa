import {
  GetScheduleListRequestInterface,
  PrintAWBRequestInterface,
  TrackingByBookingRequestIdInterface,
  TrackingRequestInterface
} from "@/data/payload/contracts/NGenRequest";
import { AwbDetailData, FlightSchedule, TrackingBookingRequestIdData } from "@/domain/entities/NGen";

export interface NGenRepositoryInterface {
  getFlightSchedule(
    payload: GetScheduleListRequestInterface
  ): Promise<FlightSchedule>;
  getTrackingCargoHistoryNgen(
    payload: TrackingRequestInterface
  ): Promise<AwbDetailData>;
  printAWBLionCargo(payload: PrintAWBRequestInterface): Promise<string>;
  getTrackingByBookingRequestIdNgen(
    payload: TrackingByBookingRequestIdInterface
  ): Promise<TrackingBookingRequestIdData[]>;
}
