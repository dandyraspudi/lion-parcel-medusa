/* eslint-disable @typescript-eslint/camelcase */
import {
  BulkDetail,
  BulkEntities,
  VersionNameData
} from "@/domain/entities/Bulk";
import {
  BulkUploadRequestInterface,
  BulkUploadRetailPriceRequestInterface
} from "@/data/payload/contracts/BulkRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface BulkRepositoryInterface {
  getBulkList(
    activity_name: string,
    archive_type: string,
    status: string,
    page: number,
    limit: number
  ): Promise<BulkEntities>;
  bulkUpload(payload: BulkUploadRequestInterface): Promise<ResponsePayload>;
  getDetail(id: number): Promise<BulkDetail>;
  getVersionName(search: string): Promise<VersionNameData[]>;
  addBulkUploadRetailPrice(
    payload: BulkUploadRetailPriceRequestInterface
  ): Promise<ResponsePayload>;
}
