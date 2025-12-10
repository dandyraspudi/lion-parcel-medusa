import {
  MessageDictionary,
  MessagingServiceConfigurationList,
  MessagingServiceConfigurationListData,
  TemplateWhatsappPremium
} from "@/domain/entities/MessagingServiceConfiguration";
import {
  AddMessagingServiceConfigurationRequest,
  MessagingServiceConfigurationRequest
} from "@/data/payload/contracts/MessagingServiceConfigurationRequest";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import { RequestMessagingServiceConfigurationList } from "@/data/payload/api/MessagingServiceConfigurationApiRequest";

export interface MessagingServiceConfigurationRepositoryInterface {
  getMessagingServiceConfigurationList(
    params: RequestMessagingServiceConfigurationList
  ): Promise<MessagingServiceConfigurationList>;
  getMessagingServiceConfigurationDetail(
    id: number
  ): Promise<MessagingServiceConfigurationListData>;
  createMessagingConfig(
    payload: AddMessagingServiceConfigurationRequest
  ): Promise<ResponsePayload>;
  getMessageDictionary(): Promise<MessageDictionary>;
  patchMessagingConfig(
    payload: MessagingServiceConfigurationRequest
  ): Promise<ResponsePayload>;
  getTemplateWhatsappPremium(params: any): Promise<TemplateWhatsappPremium[]>;
}
