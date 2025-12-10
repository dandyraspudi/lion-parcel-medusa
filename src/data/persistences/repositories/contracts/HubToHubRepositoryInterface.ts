import { GenerateInHubScanRequest } from "@/data/payload/api/HubToHubApiRequest";
import { HubManifestTemporaryItem, InHubScanGenerateList, InHubScanTemporaryListRequest, ResponsePayload, HubInOutManifestExcelRequest, HubInOutManifestExcel } from "@/domain/entities/HubToHub";
import { postManifestRequestInterface } from "@/data/payload/contracts/HubToHubRequest";

export interface HubToHubRepositoryInterface {
  generateInHubScan(
    payload: GenerateInHubScanRequest
  ): Promise<InHubScanGenerateList>;
  getListHubManifestTemporary(
    params: InHubScanTemporaryListRequest
  ): Promise<HubManifestTemporaryItem[]>;

  processHubManifest(payload: postManifestRequestInterface): Promise<ResponsePayload>;
  getHubManifestExcel(params: HubInOutManifestExcelRequest): Promise<HubInOutManifestExcel>;

}