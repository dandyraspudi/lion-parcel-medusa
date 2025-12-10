import {
  CityEntities,
  CityData,
  CountryEntities,
  CountryData,
  DistrictEntities,
  DistrictData,
  UrsaCodeData,
  DistrictClient,
  ZipCodeEntities
} from "@/domain/entities/Location";
import { EditRequestInterface } from "@/data/payload/contracts/LocationRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { DistrictClientRequest } from "@/data/payload/api/LocationRequest";
import { ApiRequestList } from "@/domain/entities/MainApp";
export interface LocationRepositoryInterface {
  getCityList(params: ApiRequestList): Promise<CityEntities>;
  getDetailCity(id: any): Promise<CityData>;
  getCountryList(
    search: string,
    status: string,
    page: number,
    limit: number
  ): Promise<CountryEntities>;
  getDetailCountry(id: any): Promise<CountryData>;
  getDistrictList(
    search: string,
    status: string,
    page: number,
    limit: number,
    excludeCountry: string,
    type: string,
    cache: boolean
  ): Promise<DistrictEntities>;
  getDetailDistrict(id: any): Promise<DistrictData>;
  getDetailDistrictByDistrictCode(str: string): Promise<DistrictData>;
  editCity(id: number, payload: EditRequestInterface): Promise<ResponsePayload>;
  getUrsaCode(ursaCode: string): Promise<UrsaCodeData>;
  editDistrict(
    id: number,
    payload: EditRequestInterface
  ): Promise<ResponsePayload>;
  refreshES(): Promise<ResponsePayload>;
  getDistrictClient(params: {
    id: number | string;
    args: DistrictClientRequest;
  }): Promise<DistrictClient>;
  getZipCodeList(
    search: string,
    page: number,
    limit: number): Promise<ZipCodeEntities>;
}
