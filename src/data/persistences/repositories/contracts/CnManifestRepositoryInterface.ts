import { RequestListBooking } from "@/data/payload/api/BookingRequest";
import {
  ClientPartnerOptions,
  DestinationCityOptions,
  SttNumbersOptions,
  CnManifestEntities
} from "@/domain/entities/CnManifest";

export interface CnManifestRepositoryInterface {
  getListClientPartnerOptions(
    page: number,
    limit: number,
    search: string,
    type: string,
    isParent: boolean
  ): Promise<ClientPartnerOptions[]>;

  getListDestinationCityOptions(
    page: number,
    limit: number,
    search: string
  ): Promise<DestinationCityOptions[]>;

  getListSttNumbersOptions(
    params: RequestListBooking
  ): Promise<SttNumbersOptions[]>;

  getListCnManifest(
    page: number,
    limit: number,
    userType: string,
    bookedBy: number,
    destinationCityId: number,
    fromDate: string,
    endDate: string,
    sttNumbers: string,
    bookedType: string
  ): Promise<CnManifestEntities>;

  exportSttManifests(
    userType: string,
    bookedBy: number,
    destinationCityId: number,
    fromDate: string,
    endDate: string,
    sttNumbers: string,
    bookedType: string
  ): Promise<string>;
}
