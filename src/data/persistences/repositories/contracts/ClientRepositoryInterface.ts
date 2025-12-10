import {
  ClientEntities,
  ClientPartnerData,
  Actor,
  RequestApiClientMappingList,
  ClientMappingList,
  ClientParentData,
  ClientDetail
} from "@/domain/entities/Client";
import { EditClientManagementRequestInterface } from "@/data/payload/contracts/ClientManagementRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface ClientRepositoryInterface {
  getList(
    page: number,
    limit: number,
    search: string,
    status: string,
    clientParentId?: number
  ): Promise<ClientEntities>;
  getListClientPartner(
    page: number,
    limit: number,
    search: string,
    partnerType: string,
    type?: string,
    isBranch?: boolean,
    isParent?: boolean,
    orderBy?: string,
    sortBy?: string
  ): Promise<ClientPartnerData[]>;
  getListOfActor(search: string): Promise<Actor[]>;
  getClientMappingList(
    params: RequestApiClientMappingList
  ): Promise<ClientMappingList[]>;
  retryUploadClientRate(
    payload: EditClientManagementRequestInterface
  ): Promise<ResponsePayload>;
  getClientParentList(): Promise<ClientParentData[]>;
  getClientDetail(clientId: number): Promise<ClientDetail>;
  getRTCListClientParent(
    hubId: number,
    transportType: string
  ): Promise<ClientParentData[]>;
}
