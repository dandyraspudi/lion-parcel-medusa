import {
  AccountEntities,
  DashboardDeliveryPos,
  ValidationAccountData,
  DeviceAuth
} from "@/domain/entities/Account";
import {
  ResponsePayload,
  ResponsePayloadV2
} from "@/domain/entities/ResponsePayload";
import { AccountRequestInterface } from "@/data/payload/contracts/AccountRequest";
import { DashboardDeliveryRequest } from "@/data/payload/api/AccountRequest";

export interface AccountRepositoryInterface {
  getProfile(isLocation?: boolean, cache?: boolean): Promise<AccountEntities>;
  getDashboardDelivery(
    params: DashboardDeliveryRequest
  ): Promise<DashboardDeliveryPos>;
  editEmailAccount(payload: AccountRequestInterface): Promise<ResponsePayload>;
  getValidationAccount(): Promise<ValidationAccountData>;
  pairToken(payload: AccountRequestInterface): Promise<ResponsePayload>;
  unpairToken(payload: AccountRequestInterface): Promise<ResponsePayload>;
  getAccountStatus(accountId: number): Promise<ResponsePayloadV2>;
  postCsAccountLog(
    payload: AccountRequestInterface
  ): Promise<ResponsePayloadV2>;
  getListDeviceAuth(): Promise<DeviceAuth[]>;
}
