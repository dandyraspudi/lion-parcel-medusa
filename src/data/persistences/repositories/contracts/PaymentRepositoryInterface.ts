import { ValidatePaymentRequestInterface } from "@/data/payload/contracts/PaymentRequest";
import {
  CheckInquiry,
  PaymentMethod,
  PaymentResponses
} from "@/domain/entities/Payment";
import { RequestListPaymentMethod } from "@/data/payload/api/PaymentApiRequest";

export interface PaymentRepositoryInterface {
  validatePayment(
    payload: ValidatePaymentRequestInterface
  ): Promise<PaymentResponses>;
  checkInquiry(idTransaction: string): Promise<CheckInquiry>;
  getListPaymentMethod(
    params: RequestListPaymentMethod
  ): Promise<PaymentMethod[]>;
}
