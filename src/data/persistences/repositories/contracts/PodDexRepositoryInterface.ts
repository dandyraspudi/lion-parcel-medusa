import { CheckPaymentStatus, ListRecipientRelation, ReasonData } from "@/domain/entities/PodDex";
import {
  CheckPaymentStatusRequestInterface,
  UpdatePodDexRequestInterface
} from "@/data/payload/contracts/PodDexRequest";
import {
  ResponsePayload,
  Entities,
  ResponsePayloadV2
} from "@/domain/entities/ResponsePayload";
import {
  ReasonListDex,
  RequestListPodDex
} from "@/data/payload/api/PodDexRequest";
import { ApiRequestList } from "@/domain/entities/MainApp";

export interface PodDexRepositoryInterface {
  getListReason(params: ReasonListDex): Promise<ReasonData[]>;
  getPodDownload(params: ApiRequestList): Promise<ResponsePayloadV2>;
  updatePodDex(payload: UpdatePodDexRequestInterface): Promise<ResponsePayload>;
  getPodDexList(params: RequestListPodDex): Promise<Entities>;
  checkPaymentStatus(
    payload: CheckPaymentStatusRequestInterface
  ): Promise<CheckPaymentStatus>;
  getListPODRecipientRelation(): Promise<ListRecipientRelation>;
}
