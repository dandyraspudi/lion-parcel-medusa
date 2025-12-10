import { KejarCuanConfigurationMapper } from "@/data/persistences/mappers/KejarCuanConfigurationMapper";
import { KejarCuanRepositoryInterface } from "@/data/persistences/repositories/contracts/KejarCuanRepositoryInterface";

import { Endpoints } from "../../misc/Endpoints";
import ApiService from "../../services/ApiService";
import {
  KejarCuanConfigurationList,
  KejarCuanConfigurationDetail,
  KejarCuanProgress,
  KejarCuanDetailDashboard
} from "@/domain/entities/KejarCuan";
import {
  EditKejarCuanRequestInterface,
  KejarCuanRequestInterface
} from "@/data/payload/contracts/KejarCuanRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import {
  AddKejarCuanConfigurationApiRequest,
  EditKejarCuanConfigurationApiRequest,
  ForceStopKejarCuanApiRequest
} from "@/data/payload/api/KejarCuanApiRequest";

export class KejarCuanConfigurationApiRepository
  implements KejarCuanRepositoryInterface {
  private service: ApiService;
  private mapper: KejarCuanConfigurationMapper;
  private endpoints: Endpoints;

  constructor(
    service: ApiService,
    mapper: KejarCuanConfigurationMapper,
    endpoints: Endpoints
  ) {
    this.service = service;
    this.mapper = mapper;
    this.endpoints = endpoints;
  }

  public async getDetailKejarCuanConfiguration(
    id: number
  ): Promise<KejarCuanConfigurationDetail> {
    const resp = await this.service.invoke(
      "get",
      this.endpoints.getKejarCuanConfigurationDetail(id),
      {}
    );
    return this.mapper.convertKejarCuanConfigurationDetailFromApi(resp);
  }

  public async getListKejarCuanConfiguration(
    page: number,
    limit: number,
    status: string,
    search: string
  ): Promise<KejarCuanConfigurationList> {
    const resp = await this.service.invoke(
      "get",
      this.endpoints.getKejarCuanConfigurationList({
        page: page,
        limit: limit,
        status: status,
        search: search
      }),
      {}
    );
    return this.mapper.convertKejarCuanConfigurationListFromApi(resp);
  }

  public async getKejarCuanProgress(): Promise<KejarCuanProgress> {
    const resp = await this.service.invoke(
      "get",
      this.endpoints.getKejarCuanProgress(),
      {}
    );
    return this.mapper.convertKejarCuanProgressFromApi(resp);
  }

  public async addKejarCuanConfiguration(
    payload: KejarCuanRequestInterface
  ): Promise<ResponsePayload> {
    const resp = await this.service.invoke(
      "POST",
      this.endpoints.kejarCuanApi(),
      undefined,
      payload as AddKejarCuanConfigurationApiRequest
    );
    return this.mapper.convertPayloadData(resp);
  }

  public async editKejarCuanConfiguration(
    id: number,
    payload: EditKejarCuanRequestInterface
  ): Promise<ResponsePayload> {
    const resp = await this.service.invokePostWithFormData(
      "PATCH",
      this.endpoints.editKejarCuanConfiguration(id),
      undefined,
      payload as EditKejarCuanConfigurationApiRequest
    );
    return this.mapper.convertPayloadData(resp);
  }

  public async forceStopKejarCuanConfiguration(
    payload: KejarCuanRequestInterface
  ): Promise<ResponsePayload> {
    const resp = await this.service.invoke(
      "POST",
      this.endpoints.forceStopKejarCuanConfiguration(),
      undefined,
      payload as ForceStopKejarCuanApiRequest
    );
    return this.mapper.convertPayloadData(resp);
  }

  public async getInformationDetailKejarcuan(
    campaignId: number,
    posId: number
  ): Promise<KejarCuanDetailDashboard> {
    const resp = await this.service.invoke(
      "get",
      this.endpoints.getInformationDetailKejarcuan(campaignId, posId),
      {}
    );
    return this.mapper.convertKejarCuanDetailDashboardFromApi(resp);
  }
}
