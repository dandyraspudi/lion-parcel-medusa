import {
  ProductEntities,
  ProductData,
  ProductConfigurationRuleList
} from "@/domain/entities/Product";
import {
  ResponsePayload,
  ResponsePayloadV2
} from "@/domain/entities/ResponsePayload";
import {
  EditProductRequestInterface,
  AddProductRequestInterface
} from "@/data/payload/contracts/ProductRequest";
import { ProductConfigurationRuleRequestParams } from "@/data/payload/api/ProductApiRequest";
import { ApiRequestList } from "@/domain/entities/MainApp";

export interface ProductRepositoryInterface {
  getProductList(
    search: string,
    status: string,
    page: number,
    limit: number,
    productCode: string
  ): Promise<ProductEntities>;
  getDetailProduct(id: number): Promise<ProductData>;
  editProduct(
    id: number,
    payload: EditProductRequestInterface
  ): Promise<ResponsePayload>;
  addProduct(payload: AddProductRequestInterface): Promise<ResponsePayload>;
  fetchProductApi(params: any): Promise<ProductEntities>;
  fetchProductConfigurationRule(
    params: ProductConfigurationRuleRequestParams
  ): Promise<ProductConfigurationRuleList>;
  getProductSenderList(params: ApiRequestList): Promise<ResponsePayloadV2>;
}
