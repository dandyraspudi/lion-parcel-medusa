import { DexAssesmentRequestInterface } from "@/data/payload/contracts/DexAssessmentRequest";
import {
  DexAssessmentList,
  DexAssessmentSummary,
  RequestDexAssessmentL1,
  RequestDexAssessmentSummary
} from "@/domain/entities/DexAssessment";
import { ApiRequestList } from "@/domain/entities/MainApp";
import {
  ResponsePayload,
  ResponsePayloadV2
} from "@/domain/entities/ResponsePayload";

export interface DexAssessmentRepositoryInterface {
  getDexAssessmentList(
    params: RequestDexAssessmentL1
  ): Promise<DexAssessmentList>;
  getDexAssessmentSummary(
    params: RequestDexAssessmentSummary
  ): Promise<DexAssessmentSummary>;
  assignDexAssessment(): Promise<ResponsePayload>;
  getDetailDexAssesment(id: any): Promise<ResponsePayloadV2>;
  submitTicketDexAssesmentL1(
    id: any,
    payload: DexAssesmentRequestInterface
  ): Promise<ResponsePayloadV2>;
  getDownloadReport(params: ApiRequestList): Promise<ResponsePayloadV2>;
  getSummaryTicket(params: ApiRequestList): Promise<ResponsePayloadV2>;
  getSummaryTotalCs(params: ApiRequestList): Promise<ResponsePayloadV2>;
  getSummaryTicketPercentageDisputeL2(
    params: ApiRequestList
  ): Promise<ResponsePayloadV2>;
  getSummaryTicketPercentage(
    params: ApiRequestList
  ): Promise<ResponsePayloadV2>;
  getSummaryTicketBasedRangeTime(
    params: ApiRequestList
  ): Promise<ResponsePayloadV2>;
  getSummaryFake(params: ApiRequestList): Promise<ResponsePayloadV2>;
  getSummaryTopDex(params: ApiRequestList): Promise<ResponsePayloadV2>;
  getSummaryBacklog(params: ApiRequestList): Promise<ResponsePayloadV2>;
  getSummaryAttempt(params: ApiRequestList): Promise<ResponsePayloadV2>;
  getSummaryByReason(params: ApiRequestList): Promise<ResponsePayloadV2>;
  getTotalTicketPerDay(params: ApiRequestList): Promise<ResponsePayloadV2>;
  getDownload(params: ApiRequestList): Promise<ResponsePayloadV2>;
  getAgentList(params: ApiRequestList): Promise<ResponsePayloadV2>;
  getBacklogAgent(params: ApiRequestList): Promise<ResponsePayloadV2>;
  getDashboardConsole(params: ApiRequestList): Promise<ResponsePayloadV2>;
}
