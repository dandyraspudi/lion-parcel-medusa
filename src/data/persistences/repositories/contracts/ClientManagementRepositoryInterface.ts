import {
  ClientManagementEntities,
  DetailClientManagement
} from "@/domain/entities/ClientManagement";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import {
  EditClientManagementRequestInterface,
  RenewRatesRequestInterface,
  UpdateCurrentRatesRequestInterface
} from "@/data/payload/contracts/ClientManagementRequest";
import { AddRenewRatesClientManagementApiRequestV2, EditRenewRatesClientManagementApiRequestV2 } from "@/data/payload/api/ClientManagementApiRequest";

export interface ClientManagementRepositoryInterface {
  getListClientManagement(
    page: number,
    limit: number,
    search: string,
    searchCode: string,
    statusRates: string,
    statusRenewal: string,
    type: string,
    isTotalData: boolean,
  ): Promise<ClientManagementEntities>;
  getDetailClientManagement(id: number): Promise<DetailClientManagement>;
  editCurrentRatePeriode(
    payload: EditClientManagementRequestInterface
  ): Promise<ResponsePayload>;
  addRenewRates(payload: RenewRatesRequestInterface): Promise<ResponsePayload>;
  addRenewRatesV2(payload: AddRenewRatesClientManagementApiRequestV2): Promise<ResponsePayload>;
  updateCurrentRates(
    payload: UpdateCurrentRatesRequestInterface
  ): Promise<ResponsePayload>;
  editRenewRatePeriode(
    payload: RenewRatesRequestInterface
  ): Promise<ResponsePayload>;
  fetchClientManagementApi(params: any): Promise<ClientManagementEntities>;
  freezeUnfreezeClient(
    payload: EditClientManagementRequestInterface,
    type: string
  ): Promise<ResponsePayload>;
  getDetailClientManagementV2(id: number): Promise<DetailClientManagement>;
  editRenewRateV2(
    payload: EditRenewRatesClientManagementApiRequestV2
  ): Promise<ResponsePayload>;
}
