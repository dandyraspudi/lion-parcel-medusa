/* eslint-disable */
import { CargoListRequest, CargoRecomendationsListRequest } from "@/data/payload/api/CargoApiRequest";
import { CargoConfigListRequest } from "@/data/payload/api/CargoConfigurationApiRequest";

const IS_NGEN_V2: boolean = !!String(
  process.env.VUE_APP_NGEN_GENESIS_API_URL_VERSION
).match(/v2/gi);

export class CargoEndpoints {
  createCargo() {
    return `/hydra/v2/cargo`;
  }
  updateRetryCargo(id: number) {
    return `/hydra/v1/retry_cargo/${id}`;
  }
  getListCargo(params: CargoListRequest): string {
    return `hydra/v1/cargo/list?${params.toQueryString()}`;
  }
  getListRetryCargo(params: CargoListRequest): string {
    return `hydra/v1/retry_cargo?${params.toQueryString()}`;
  }
  getDetailCargo(cargoNo: string): string {
    return `/hydra/v1/cargo/detail-cargo-stt?cargo_no=${encodeURIComponent(
      cargoNo
    )}`;
  }
  getDetailRetryCargo(rcNo: string): string {
    return `/hydra/v1/retry_cargo/detail/${encodeURIComponent(rcNo)}`;
  }
  editCargo() {
    return `/hydra/v1/cargo`;
  }
  appendBagOrSttNumber() {
    return `/hydra/v1/cargo/scan`;
  }
  getListAirport(
    airportCode: string,
    cityCode: string,
    page: number,
    limit: number,
    isLocation?: boolean,
    search?: string
  ): string {
    return `/horde/v1/airport?airport_code=${airportCode}&city_code=${cityCode}&page=${page}&limit=${limit}&is_location=${isLocation ||
      false}&search=${search || ""}`;
  }
  getDetailAirport(airportCode: string): string {
    return `/horde/v1/airport/detail?airport_code=${airportCode}`;
  }
  loginNGen(): string {
    return "/hydra/v1/ngen/token";
  }
  getScheduleListNGen(): string {
    return String(process.env.VUE_APP_NGEN_GENESIS_SEARCH_FLIGHT_PATH);
  }
  printAWBLionCargo(): string {
    if (IS_NGEN_V2) {
      return "/api/api/PortToDoorIntegration/PortToDoorAWbPrint";
    }
    return "/nGenAPI/api/PortToDoorIntegration/PortToDoorAWbPrint";
  }
  getDetailCargoConfiguration(id: number) {
    return `/horde/v1/cargo-configuration/${id}`;
  }
  editCargoConfiguration(): string {
    return "/horde/v1/cargo-configuration";
  }
  deleteCargoConfiguration(id: number): string {
    return `/horde/v1/cargo-configuration/${id}`;
  }
  getCargoRecomendations(params: CargoRecomendationsListRequest): string {
    return `/horde/v1/cargo-configuration/recommendation?${params.toQueryString()}`;
  }
  getLastReadCargo() {
    return `/hydra/v1/retry_cargo/check`;
  }
  updateLastReadCargo() {
    return `/hydra/v1/retry_cargo/last_view`;
  }
  addCargoConfiguration() {
    return `/horde/v1/cargo-configuration`;
  }
  getCargoConfigList(params: CargoConfigListRequest) {
    return `/horde/v1/cargo-configuration?${params.toQueryString()}`;
  }
  getCargoCommodityList(page: number, limit: number, search: string) {
    return `/horde/v1/commodity/group?page=${page}&limit=${limit}&search=${encodeURIComponent(
      search
    )}`;
  }
  getSearchCargoOptions(origin: string, destination: string) {
    return `/horde/v1/leg/transport-type?origin=${origin}&destination=${destination}`;
  }
  getCargoProductList(status: string) {
    return `/horde/v1/cargo-product?status=${status}`;
  }
  downloadManifest(params: string) {
    return `/hydra/v1/${params}`;
  }
  getTrackingCargoHistoryNgen() {
    return "/api/api/Tracking/AWB"
  }
}
