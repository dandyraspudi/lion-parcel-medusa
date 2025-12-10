import { STOSCRequestInterface } from "@/data/payload/contracts/StoSCRequest";
import { DetailSTOSC, ListSTOSC, ManifestIDSTOSC, RequestListStoSC } from "@/domain/entities/StoSC";


export interface StoSCRepositoryInteface {
    updatetoSTOSC(payload: STOSCRequestInterface): Promise<ManifestIDSTOSC>;
    getDetailSTOSC(id: number): Promise<DetailSTOSC>;
    getListSTOSC(params: RequestListStoSC): Promise<ListSTOSC>;
}