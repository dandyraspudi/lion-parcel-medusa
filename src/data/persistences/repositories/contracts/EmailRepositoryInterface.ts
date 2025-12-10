import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { EmailRequestInterface } from "@/data/payload/contracts/EmailRequest";

export interface EmailRepositoryInterface {
  sendPrintReceiptEmail(
    payload: EmailRequestInterface
  ): Promise<ResponsePayload>;
}
