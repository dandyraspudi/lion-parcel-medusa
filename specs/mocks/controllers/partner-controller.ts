import {
  PartnerDetail,
  ConsolidatorByCity,
  ClientNamePOS
} from "@/domain/entities/Partner";
import { Pagination } from "@/domain/entities/Pagination";
import { ClientPartnerOptions } from "@/domain/entities/CnManifest";

export const fetchListPartnerOptions = jest.fn();
export const getPartnerDetail = jest.fn();
export const addPartner = jest.fn();
export const getConsolidatorsByCity = jest.fn();
export const getClientNamePOS = jest.fn();
export const contactPhoneNumbers = jest.fn();
export const setContactPhoneNumbers = jest.fn();
export const deleteBank = jest.fn();
export const onResetForm = jest.fn();
export const setShowAddBank = jest.fn();
export const setLoadingBank = jest.fn();
export const setLoadingClientNamePOS = jest.fn();
export const setPartnerBank = jest.fn();
export const setClientsNamePOS = jest.fn();
export const setErrorGetClientsNamePOS = jest.fn();
export const setErrorCauseGetClientsNamePOS = jest.fn();
export const freezeUnFreezePartner = jest.fn();
export const updatePartner = jest.fn();
export const setErrorCause = jest.fn();
export const setIsError = jest.fn();
export const setErrorGetConsolidatorsByCity = jest.fn();
export const setErrorCauseGetConsolidatorsByCity = jest.fn();
export const setLoading = jest.fn();
export const setLoadingConsolidatorsByCity = jest.fn();
export const setPartnerDetail = jest.fn();
export const setPartnerParentType = jest.fn();
export const setConsolidatorsByCity = jest.fn();
export const setErrorMessageAdd = jest.fn();
export const fetchPartnerApi = jest
  .fn()
  .mockResolvedValue([new ClientPartnerOptions()]);
export const getBalancePartner = jest.fn();
export const getListPartnerBank = jest.fn();
export const fetchPartnerDetail = jest
  .fn()
  .mockReturnValue(new PartnerDetail());
export const checkReferralCode = jest.fn().mockResolvedValue(true);
export const setPartnerParent = jest.fn();

jest.mock("@/app/ui/controllers/PartnerController", () => ({
  PartnerController: {
    fetchListPartnerOptions: () => fetchListPartnerOptions(),
    getPartnerDetail: () => getPartnerDetail(),
    addPartner: () => addPartner(),
    getConsolidatorsByCity: () => getConsolidatorsByCity(),
    getClientNamePOS: () => getClientNamePOS(),
    contactPhoneNumbers: () => contactPhoneNumbers(),
    setContactPhoneNumbers: () => setContactPhoneNumbers(),
    deleteBank: () => deleteBank(),
    onResetForm: () => onResetForm(),
    setShowAddBank: () => setShowAddBank(),
    setLoadingBank: () => setLoadingBank(),
    setLoadingClientNamePOS: () => setLoadingClientNamePOS(),
    setPartnerBank: () => setPartnerBank(),
    setClientsNamePOS: () => setClientsNamePOS(),
    setErrorGetClientsNamePOS: () => setErrorGetClientsNamePOS(),
    setErrorCauseGetClientsNamePOS: () => setErrorCauseGetClientsNamePOS(),
    freezeUnFreezePartner: () => freezeUnFreezePartner(),
    updatePartner: () => updatePartner(),
    setErrorCause: () => setErrorCause(),
    setIsError: () => setIsError(),
    setErrorGetConsolidatorsByCity: () => setErrorGetConsolidatorsByCity(),
    setErrorCauseGetConsolidatorsByCity: () =>
      setErrorCauseGetConsolidatorsByCity(),
    setLoading: () => setLoading(),
    setLoadingConsolidatorsByCity: () => setLoadingConsolidatorsByCity(),
    setPartnerDetail: () => setPartnerDetail(),
    setPartnerParentType: () => setPartnerParentType(),
    setConsolidatorsByCity: () => setConsolidatorsByCity(),
    setErrorMessageAdd: () => setErrorMessageAdd(),
    fetchPartnerApi: () => fetchPartnerApi(),
    getBalancePartner: () => getBalancePartner(),
    getListPartnerBank: () => getListPartnerBank(),
    fetchPartnerDetail: () => fetchPartnerDetail(),
    checkReferralCode: () => checkReferralCode(),
    setPartnerParent: () => setPartnerParent(),

    errorCause: "",
    isError: false,
    isLoading: false,
    partnerDetail: new PartnerDetail(),
    loadingConsolidatorsByCity: false,
    consolidatorsByCity: new ConsolidatorByCity(new Pagination(1, 10), []),
    errorGetConsolidatorsByCity: false,
    errorCauseGetConsolidatorsByCity: "",
    isLoadingBank: false,
    partnerBank: [],
    loadingClientsNamePOS: false,
    clientDataNamePOS: new ClientNamePOS(new Pagination(1, 10), []),
    errorGetClientsNamePOS: false,
    errorCauseGetClientsNamePOS: "",
    showAddBank: false,
    formAdd: {
      consolidatorName: "",
      consolidatorAddress: "",
      districts: "",
      consolidators: "",
      partnerArea: "",
      cityExclude: [],
      phone: "",
      taxNumber: "",
      contactName: "",
      contactLevel: "",
      contactEmail: "",
      contactPhones: [
        {
          no: "",
          error: false
        }
      ],
      startDate: "",
      endDate: "",
      bank: {
        bankLogo: "",
        accountName: "",
        bankName: "",
        bankCode: "",
        accountNo: "",
        accountEmail: ""
      },
      longitude: "",
      latitude: ""
    }
  }
}));
