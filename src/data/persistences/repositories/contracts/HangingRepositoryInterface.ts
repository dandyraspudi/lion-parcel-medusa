import { SubmitHangingConfirmationFollowUpInterface, SubmitHangingConfirmationUpdateStatusInterface } from "@/data/payload/contracts/HangingRequest";
import { HangingIncomingSummary, HistoryFollowUpIncomingEntities, HistoryFollowUpIncomingRequest, HangingIncomingUpdateStatus } from "@/domain/entities/HangingIncoming";
import { HangingLastMileSummary, HistoryFollowUpLastMileEntities, HistoryFollowUpLastMileRequest } from "@/domain/entities/HangingLastMile";
import { HangingOutgoingSummary, HangingOutgoingRequest, ConfirmHangingOutgoingRequest, DownloadHangingOutgoing } from '@/domain/entities/HangingOutgoing';
import { CardHangingShared } from '@/domain/entities/CardHangingShared';
import { HangingBkdSummaryConsole, ConfirmHangingBkdConsole, DownloadHangingBkdConsole, HangingConsoleBkdListRequest } from '@/domain/entities/HangingBkd';
export interface HangingRepositoryInterface {
  getHangingIncomingSummary(): Promise<HangingIncomingSummary>;
  getHangingLastMileSummary(): Promise<HangingLastMileSummary>;
  submitHangingConfirmationFollowUp(payload: SubmitHangingConfirmationFollowUpInterface): Promise<void>;
  submitHangingConfirmationUpdateStatus(payload: SubmitHangingConfirmationUpdateStatusInterface): Promise<HangingIncomingUpdateStatus>;
  getHistoryFollowUpIncoming(params: HistoryFollowUpIncomingRequest): Promise<HistoryFollowUpIncomingEntities>;
  getHistoryFollowUpLastMile(params: HistoryFollowUpLastMileRequest): Promise<HistoryFollowUpLastMileEntities>;
  getHangingOutgoingSummary(): Promise<HangingOutgoingSummary>;
  getHangingOutgoing(params: HangingOutgoingRequest): Promise<CardHangingShared[]>;
  confirmHangingOutgoing(payload: ConfirmHangingOutgoingRequest): Promise<boolean>;
  downloadHangingOutgoing(payload: DownloadHangingOutgoing): Promise<void>;
  getHangingConsoleBkdSummary(): Promise<HangingBkdSummaryConsole>
  getHangingConsoleBkdList(params: HangingConsoleBkdListRequest): Promise<CardHangingShared[]>
  confirmHangingBkdConsole(payload: ConfirmHangingBkdConsole): Promise<boolean>;
  downloadHangingBkdConsole(payload: DownloadHangingBkdConsole): Promise<void>;
}
export interface HangingConfirmationFollowUpPayload {
  activityId: string
}
export interface HangingConfirmationUpdateStatusPayload {
  customProcessStatus: "MISSING" | "NOT RECIEVED" | "DAMAGE";
  sttNo: string[];
  remarks: string;
  partnerId: number;
}
