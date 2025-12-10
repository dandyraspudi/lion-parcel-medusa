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

export interface KejarCuanRepositoryInterface {
  getKejarCuanProgress(): Promise<KejarCuanProgress>;

  getListKejarCuanConfiguration(
    page: number,
    limit: number,
    status: string,
    search: string
  ): Promise<KejarCuanConfigurationList>;

  getDetailKejarCuanConfiguration(
    id: number
  ): Promise<KejarCuanConfigurationDetail>;

  addKejarCuanConfiguration(
    payload: KejarCuanRequestInterface
  ): Promise<ResponsePayload>;

  editKejarCuanConfiguration(
    id: number,
    payload: EditKejarCuanRequestInterface
  ): Promise<ResponsePayload>;

  getInformationDetailKejarcuan(
    campaignId: number,
    posId: number
  ): Promise<KejarCuanDetailDashboard>;
  forceStopKejarCuanConfiguration(
    payload: KejarCuanRequestInterface
  ): Promise<ResponsePayload>;
}
