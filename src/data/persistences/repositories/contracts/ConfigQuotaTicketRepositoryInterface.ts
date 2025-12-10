import { ConfigQuotaTicketRequestInterface } from "@/data/payload/contracts/ConfigQuotaTicketRequest";
import { ApiRequestList } from "@/domain/entities/MainApp";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";

export interface ConfigQuotaTicketRepositoryInterface {
  getList(params: ApiRequestList): Promise<ResponsePayloadV2>;
  getDetail(id: string): Promise<ResponsePayloadV2>;
  editConfig(
    payload: ConfigQuotaTicketRequestInterface
  ): Promise<ResponsePayloadV2>;
  editAccount(
    payload: ConfigQuotaTicketRequestInterface
  ): Promise<ResponsePayloadV2>;
}
