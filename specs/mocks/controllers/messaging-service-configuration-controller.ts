import {
  MessagingServiceConfigurationForm,
  MessagingServiceConfigurationList,
  MessagingServiceConfigurationListData
} from "@/domain/entities/MessagingServiceConfiguration";
import { Pagination } from "@/domain/entities/Pagination";

export const getMessageServiceList = jest.fn();
export const fetchMessageServiceList = jest.fn();
export const getMessageServiceDetail = jest.fn();
export const setFirstPage = jest.fn();
export const setMessageServiceList = jest.fn();
export const setMessageServiceDetail = jest.fn();
export const setAdvancedFilterData = jest.fn();
export const setLoading = jest.fn();
export const setErrorCause = jest.fn();
export const setError = jest.fn();
export const createMessagingConfig = jest.fn();
export const setShowModalConfirmation = jest.fn();
export const setShowModalSuccess = jest.fn();
export const setMessageServiceForm = jest.fn();
export const fetchDetailOnEdit = jest.fn();
export const fetchMessageDictionary = jest.fn();
export const initMessageForm = jest.fn();
export const patchMessagingServiceConfiguration = jest.fn();
export const fetchTemplateWhatsappPremium = jest.fn();
export const initMessageServiceList  = jest.fn();

jest.mock(
  "@/app/ui/controllers/MessagingServiceConfigurationController",
  () => ({
    MessagingServiceConfigurationController: {
      getMessageServiceList: () => getMessageServiceList(),
      fetchMessageServiceList: () => fetchMessageServiceList(),
      getMessageServiceDetail: () => getMessageServiceDetail(),
      setFirstPage: () => setFirstPage(),
      setMessageServiceList: () => setMessageServiceList(),
      setMessageServiceDetail: () => setMessageServiceDetail(),
      setAdvancedFilterData: () => setAdvancedFilterData(),
      setLoading: () => setLoading(),
      setErrorCause: () => setErrorCause(),
      setError: () => setError(),
      createMessagingConfig: () => createMessagingConfig(),
      setShowModalConfirmation: () => setShowModalConfirmation(),
      setShowModalSuccess: () => setShowModalSuccess(),
      setMessageServiceForm: () => setMessageServiceForm(),
      fetchDetailOnEdit: () => fetchDetailOnEdit(),
      fetchMessageDictionary: () => fetchMessageDictionary(),
      initMessageForm: () => initMessageForm(),
      patchMessagingServiceConfiguration: () =>
        patchMessagingServiceConfiguration(),
      fetchTemplateWhatsappPremium: () => fetchTemplateWhatsappPremium(),
      initMessageServiceList: () => initMessageServiceList(),
      messageServiceForm: new MessagingServiceConfigurationForm(),
      shohowModalConfirmation: false,
      showModalSuccess: false,
      isLoading: false,
      error: false,
      errorCause: "",
      advancedFilterData: {
        type: { name: "", value: "" },
        messagingEventStatus: { name: "", value: "" },
        messagingMessageStatus: { name: "", value: "" }
      },
      messageServiceList: new MessagingServiceConfigurationList(
        new Pagination(1, 10),
        []
      ),
      messageServiceDetail: new MessagingServiceConfigurationListData()
    }
  })
);
