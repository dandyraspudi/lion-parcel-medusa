/* eslint-disable @typescript-eslint/camelcase */
import { Endpoints } from "../../misc/Endpoints";
import ApiService from "../../services/ApiService";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { RtshqRepositoryInterface } from "@/data/persistences/repositories/contracts/RtshqRepositoryInterface";
import { RtshqMapper } from "@/data/persistences/mappers/RtshqMapper";
import { RtshqDetailData } from "@/domain/entities/Rtshq";
import { RtshqRequestInteface } from "@/data/payload/contracts/RtshqApiRequest";

export class RtshqApiRepository
  implements RtshqRepositoryInterface {
  private service: ApiService;
  private mapper: RtshqMapper;
  private endpoints: Endpoints;

  constructor(
    service: ApiService,
    mapper: RtshqMapper,
    endpoints: Endpoints
  ) {
    this.service = service;
    this.mapper = mapper;
    this.endpoints = endpoints;
  }

  public async getDetailRtshq(
    id: number
  ): Promise<RtshqDetailData> {
    const resp = await this.service.invoke(
      "get",
      this.endpoints.getDetailRTSHQ(id),
      {}
    );
    return this.mapper.convertDetailRtshqFromApi(resp);
  }
}
