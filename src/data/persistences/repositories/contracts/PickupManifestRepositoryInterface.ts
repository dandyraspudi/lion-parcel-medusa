import {
  AddDriverRequestInterface,
  UpdatePickupRequestInterface
} from "@/data/payload/contracts/PickupManifestRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import {
  Drivers,
  PrintDataList,
  SttListChecklistEntities
} from "@/domain/entities/PickupManifest";
import {
  PickupManifestEntities,
  STTPiecesDetail,
  DetailSTT
} from "@/domain/entities/PickupManifest";

export interface PickupManifestRepositoryInterface {
  addDriver(payload: AddDriverRequestInterface): Promise<ResponsePayload>;
  updatePickup(payload: UpdatePickupRequestInterface): Promise<ResponsePayload>;
  getListPickupManifest(
    page: number,
    limit: number,
    startDate: string,
    endDate: string
  ): Promise<PickupManifestEntities>;
  getDrivers(isDriverExtIdNotEmpty: boolean): Promise<Drivers[]>;
  getDetailSTTPieces(sttPiece: string): Promise<STTPiecesDetail>;
  validationScanSTTPiece(sttPiece: string): Promise<ResponsePayload>;
  getPrintDataList(id: number): Promise<PrintDataList>;
  getDetailStt(sttNumber: string): Promise<DetailSTT>;
  getSttListChecklist(
    page: number,
    limit: number,
    status: string,
    date: string,
    sortBy: string,
    productType: string,
    cache: boolean
  ): Promise<SttListChecklistEntities>;
}
