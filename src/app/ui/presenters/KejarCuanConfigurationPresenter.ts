import { injectable } from "tsyringe";
import { KejarCuanConfigurationApiRepository } from "@/app/infrastructures/repositories/api/KejarCuanConfigurationApiRepository";
import {
  KejarCuanConfigurationList,
  KejarCuanConfigurationDetail,
  KejarCuanProgress,
  KejarCuanDetailDashboard
} from "@/domain/entities/KejarCuan";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import {
  EditKejarCuanRequestInterface,
  KejarCuanRequestInterface
} from "@/data/payload/contracts/KejarCuanRequest";

@injectable()
export class KejarCuanConfigurationPresenter {
  private repository: KejarCuanConfigurationApiRepository;

  constructor(repo: KejarCuanConfigurationApiRepository) {
    this.repository = repo;
  }

  getListKejarCuanConfiguration(
    page: number,
    limit: number,
    status: string,
    search: string
  ): Promise<KejarCuanConfigurationList> {
    return this.repository.getListKejarCuanConfiguration(
      page,
      limit,
      status,
      search
    );
  }

  getDetailKejarCuanConfiguration(
    id: number
  ): Promise<KejarCuanConfigurationDetail> {
    return this.repository.getDetailKejarCuanConfiguration(id);
  }

  getKejarCuanProgress(): Promise<KejarCuanProgress> {
    return this.repository.getKejarCuanProgress();
  }

  addKejarCuanConfiguration(
    payload: KejarCuanRequestInterface
  ): Promise<ResponsePayload> {
    return this.repository.addKejarCuanConfiguration(payload);
  }

  editKejarCuanConfiguration(
    id: number,
    payload: EditKejarCuanRequestInterface
  ): Promise<ResponsePayload> {
    return this.repository.editKejarCuanConfiguration(id, payload);
  }

  forceStopKejarCuanConfiguration(
    payload: KejarCuanRequestInterface
  ): Promise<ResponsePayload> {
    return this.repository.forceStopKejarCuanConfiguration(payload);
  }

  getInformationDetailKejarcuan(
    campaignId: number,
    posId: number
  ): Promise<KejarCuanDetailDashboard> {
    return this.repository.getInformationDetailKejarcuan(campaignId, posId);
  }
}
