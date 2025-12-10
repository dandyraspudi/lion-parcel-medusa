import { CreatePusatResolusiV2RequestInterface, SendChatPusatResolusiV2RequestInterface } from "@/data/payload/contracts/PusatResolusiV2Request";
import { CheckTicketPusatResolusiRequest, SubmitNotePusatResolusiRequest, FinishIssuePusatResolusiV2Request, GetConversationRequest, FollowTicketApiRequest, GetTicketActionRequest } from "@/data/payload/api/PusatResolusiV2ApiRequest";
import {
  CategoryPusatResolusi,
  CheckIssuePusatResolusi,
  TicketPusatResolusiDetail,
  TicketDetail,
  TicketAction,
  HistoryChatResponse,
  MentionsData,
  TemplateChat
} from "@/domain/entities/PusatResolusiV2";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";

export interface PusatResolusiV2RepositoryInterface {
  checkTicket(
    params: CheckTicketPusatResolusiRequest
  ): Promise<TicketPusatResolusiDetail>;
  getListCategory(
    params: CheckTicketPusatResolusiRequest
  ): Promise<CategoryPusatResolusi[]>;
  checkIssue(
    params: CheckTicketPusatResolusiRequest
  ): Promise<CheckIssuePusatResolusi>;
  followTicket(
    payload: FollowTicketApiRequest
  ): Promise<ResponsePayload>;
  getTicketDetail(
    id: number
  ): Promise<TicketDetail>;
  getTicketAction(
    id: number,
    params: GetTicketActionRequest
  ): Promise<TicketAction>;
  submitNote(
    payload: SubmitNotePusatResolusiRequest
  ): Promise<boolean>;
  create(
    payload: CreatePusatResolusiV2RequestInterface
  ): Promise<TicketPusatResolusiDetail>;
  finishIssue(
    id: number,
    payload: FinishIssuePusatResolusiV2Request
  ): Promise<ResponsePayload>;
  getConversation(
    id: number,
    params: GetConversationRequest
  ): Promise<HistoryChatResponse>
  getMention(id: number): Promise<MentionsData[]>;
  sendChat(id: number, payload: SendChatPusatResolusiV2RequestInterface): Promise<ResponsePayload>;
  connectConversationWebsocket(
    id: number
  ): WebSocket
  getTemplateChat(): Promise<TemplateChat[]>;
}
