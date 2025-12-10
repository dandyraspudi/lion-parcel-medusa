import {
  PartnerDetail,
  ConsolidatorByCity,
  PartnerBank,
  ClientNamePOS
} from "@/domain/entities/Partner";
import { ClientPartnerOptions } from "@/domain/entities/CnManifest";
import {
  PartnerRequestInterface,
  AddPartnerRequestInterface
} from "@/data/payload/contracts/PartnerRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface PartnerRepositoryInterface {
  getPartnerDetail(id: number, tieringLevel: boolean): Promise<PartnerDetail>;
  addPartner(
    type: string,
    version: string,
    payload: AddPartnerRequestInterface
  ): Promise<ResponsePayload>;
  getConsolidatorsByCity(
    search: string,
    page: number,
    limit: number,
    cityCode: string,
    type: string,
    status: string
  ): Promise<ConsolidatorByCity>;
  getListPartnerBank(): Promise<PartnerBank[]>;
  patchPartner(
    request: PartnerRequestInterface,
    type: string,
    version: string
  ): Promise<ResponsePayload>;
  getClientNamePOS(
    search: string,
    page: number,
    limit: number,
    isBranch: boolean,
    isApiCbp: boolean,
    packageType: string,
    cityCode: string,
    isDirectory: boolean
  ): Promise<ClientNamePOS>;
  freezeUnFreezePartner(
    request: PartnerRequestInterface,
    id: number
  ): Promise<ResponsePayload>;
  getListPartner(
    page: number,
    limit: number,
    search: string
  ): Promise<ClientPartnerOptions[]>;
  fetchPartnerApi(params: any): Promise<ClientPartnerOptions[]>;
  checkReferralCode(referralCode: string): Promise<ResponsePayload>;
}
