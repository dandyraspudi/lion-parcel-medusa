import { EditClientManagementBasicInformationRequest } from "@/data/payload/api/ClientManagementApiRequest";
import { EditClientRegistrationApiRequestV2 } from "@/data/payload/api/ClientRegistrationApiRequest";
import {
  ClientRegistrationApproveRejectRequest,
  ClientRegistrationRequest,
  CreateClientBranchRequest,
  EditClientRegistrationRequest,
  EditInsuranceRateRequest
} from "@/data/payload/contracts/ClientRegistrationRequest";
import {
  ClientRegistrationDetail,
  ClientRegistrationEntities
} from "@/domain/entities/ClientRegistration";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface ClientRegistrationRepositoryInterface {
  getListClientRegistration(
    page: number,
    limit: number,
    search: string,
    status: string,
    type: string,
    isTotalData: boolean
  ): Promise<ClientRegistrationEntities>;

  getDetailClientRegistration(id: number): Promise<ClientRegistrationDetail>;

  addClientRegistration(
    payload: ClientRegistrationRequest,
    version: string
  ): Promise<ResponsePayload>;

  createClientBranch(
    payload: CreateClientBranchRequest
  ): Promise<ResponsePayload>;

  editClientRegistration(
    payload: EditClientRegistrationRequest
  ): Promise<ResponsePayload>;

  editClientManagemetBasicInformation(
    payload: EditClientManagementBasicInformationRequest
  ): Promise<ResponsePayload>;

  approveClientRegistration(
    payload: ClientRegistrationApproveRejectRequest
  ): Promise<ResponsePayload>;

  rejectClientRegistration(
    payload: ClientRegistrationApproveRejectRequest
  ): Promise<ResponsePayload>;

  editClientRegistrationV2(
    payload: EditClientRegistrationApiRequestV2
  ): Promise<ResponsePayload>;

  getDetailClientRegistrationV2(id: number): Promise<ClientRegistrationDetail>;
  editClientParentV2(
    payload: EditClientRegistrationApiRequestV2
  ): Promise<ResponsePayload>;
  editClientInsuranceRate(
    payload: EditInsuranceRateRequest
  ): Promise<ResponsePayload>;
}
