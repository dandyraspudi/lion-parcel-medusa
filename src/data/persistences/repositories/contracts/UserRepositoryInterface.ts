/* eslint-disable @typescript-eslint/camelcase */
import {
  UserEntities,
  UserDetailData,
  ReferenceEntities,
  RoleEntities
} from "@/domain/entities/User";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import {
  EditUserRequestInterface,
  AddUserRequestInterface
} from "@/data/payload/contracts/UserRequest";
import { RequestListUser } from "@/data/payload/api/UserApiRequest";

export interface UserRepositoryInterface {
  getUserList(params: RequestListUser): Promise<UserEntities>;
  getDetailUser(id: number): Promise<UserDetailData>;
  editUser(payload: EditUserRequestInterface): Promise<ResponsePayload>;
  getReference(
    account_type: string,
    search: string
  ): Promise<ReferenceEntities[]>;
  getRole(account_type: string): Promise<RoleEntities[]>;
  addUser(payload: AddUserRequestInterface): Promise<ResponsePayload>;
}
