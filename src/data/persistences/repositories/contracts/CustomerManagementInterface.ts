import { 
  AddCustomerManagementRequestInterface, 
  EditCustomerManagementRequestInterface 
} from "@/data/payload/contracts/CustomerManagementResquest";
import {
    Customer,
    CustomerListEntities,
    RequestCustomerList
} from "@/domain/entities/Customer";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface CustomerManagementRepositoryInterface {
  getCustomerList(
    params: RequestCustomerList
  ): Promise<CustomerListEntities>;
  addCustomer(payload: AddCustomerManagementRequestInterface): Promise<ResponsePayload>
  getDetailCustomer(id: number): Promise<Customer>;
  editCustomer(id: number, payload: EditCustomerManagementRequestInterface): Promise<ResponsePayload>
  deleteCustomer(id: number): Promise<ResponsePayload>;
}