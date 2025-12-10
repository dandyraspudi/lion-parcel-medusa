import { CargoListRequest } from "@/data/payload/api/CargoApiRequest";
import {
  EditCargoRequestInteface,
  AppendBagOrSttNumberInterface,
  AddCargoRequestInteface,
  UpdateRetryCargoRequestInterface
} from "@/data/payload/contracts/CargoRequest";
import {
  CargoData,
  CargoEntities,
  CargoEditResponse,
  CargoCommodityList,
  CargoProductEntities,
  SearchCargoOptions,
  AirportEntities,
  CargoAddResponse,
  ListLastReadCargo,
  AirportDetail
} from "@/domain/entities/Cargo";
import {
  ResponseBagSttDetail,
  ResponsePayload
} from "@/domain/entities/ResponsePayload";

export interface CargoRepositoryInterface {
  getCargoList(params: CargoListRequest): Promise<CargoEntities>;
  getDetailCargo(cargoNo: string): Promise<CargoData>;
  getDetailRetryCargo(rcNo: string): Promise<CargoData>;
  editCargo(payload: EditCargoRequestInteface): Promise<CargoEditResponse>;
  getCargoProductList(status: string): Promise<CargoProductEntities>;
  getCargoCommodityList(
    page: number,
    limit: number,
    search: string
  ): Promise<CargoCommodityList>;
  appendBagOrSttNumber(
    payload: AppendBagOrSttNumberInterface
  ): Promise<ResponseBagSttDetail>;
  getSearchCargoOptions(
    origin: string,
    destination: string
  ): Promise<SearchCargoOptions>;
  getAirportList(
    airportCode: string,
    cityCode: string,
    page: number,
    limit: number,
    isLocation?: boolean,
    search?: string
  ): Promise<AirportEntities>;
  createCargo(payload: AddCargoRequestInteface): Promise<CargoAddResponse>;
  getDownloadReport(id: number, type: string): Promise<string>;
  getLastReadCargo(): Promise<ListLastReadCargo[]>;
  updateLastReadCargo(): Promise<boolean>;
  updateRetryCargo(
    id: number,
    payload: UpdateRetryCargoRequestInterface
  ): Promise<ResponsePayload>;
  getAirportDetail(airportCode: string): Promise<AirportDetail>;
}
