import {
  BankDetail,
  ClientRegistrationDetail,
  ClientRegistrationEntities
} from "@/domain/entities/ClientRegistration";
import { Pagination } from "@/domain/entities/Pagination";

export const initClient = jest.fn();
export const _onGetList = jest.fn();
export const getDetail = jest.fn();
export const createClientBranch = jest.fn().mockResolvedValue(true);
export const addClientRegistration = jest.fn().mockResolvedValue(true);
export const editClientRegistration = jest.fn().mockResolvedValue(true);
export const editRenewRates = jest.fn();
export const editClientManagementBasicInformation = jest
  .fn()
  .mockResolvedValue(true);
export const approveClientRegistration = jest.fn();
export const rejectClientRegistration = jest.fn();
export const fetchClientList = jest.fn();
export const setFirstRequest = jest.fn();
export const setFirstPage = jest.fn();
export const setFilterStatus = jest.fn();
export const setFilterType = jest.fn();
export const setSearch = jest.fn();
export const searchAction = jest.fn();
export const clear = jest.fn();
export const selectTypeAction = jest.fn();
export const selectStatusAction = jest.fn();
export const setSnackbarSuccess = jest.fn();
export const setSnackbarFailed = jest.fn();
export const setLoading = jest.fn();
export const setPartnerPos = jest.fn((value) => value);
export const setCommissionType = jest.fn();
export const setAddBank = jest.fn((value) => value);
export const setBankDetail = jest.fn();
export const setBankDetailSettlement = jest.fn();
export const setAddBankSettlement = jest.fn();
export const getDistrictList = jest.fn();
export const handleError = jest.fn();
export const setOpenModal = jest.fn((value) => value);
export const setIsExist = jest.fn((value) => value);
export const setErrorEdit = jest.fn((value) => value);
export const setOpenModalSuccess = jest.fn((value) => value);
export const setErrorDocument = jest.fn((value) => value);
export const setDetailClientCategory = jest.fn((value) => value);

jest.mock("@/app/ui/controllers/ClientRegistrationController", () => ({
  ClientRegistrationController: {
    initClient: () => initClient(),
    getDetail: () => getDetail(),
    createClientBranch: () => createClientBranch(),
    _onGetList: () => _onGetList(),
    addClientRegistration: () => addClientRegistration(),
    editClientRegistration: () => editClientRegistration(),
    editRenewRates: () => editRenewRates(),
    editClientManagementBasicInformation: () =>
      editClientManagementBasicInformation(),
    approveClientRegistration: () => approveClientRegistration(),
    fetchClientList: () => fetchClientList(),
    setFirstRequest: () => setFirstRequest(),
    setFirstPage: () => setFirstPage(),
    setFilterStatus: () => setFilterStatus(),
    setFilterType: () => setFilterType(),
    setSearch: () => setSearch(),
    searchAction: () => searchAction(),
    clear: () => clear(),
    selectTypeAction: () => selectTypeAction(),
    selectStatusAction: () => selectStatusAction(),
    setSnackbarSuccess: () => setSnackbarSuccess(),
    setSnackbarFailed: () => setSnackbarFailed(),
    setLoading: () => setLoading(),
    setPartnerPos: (value: any) => setPartnerPos(value),
    setCommissionType: () => setCommissionType(),
    setAddBank: (value: boolean) => setAddBank(value),
    setBankDetail: () => setBankDetail(),
    setBankDetailSettlement: () => setBankDetailSettlement(),
    setAddBankSettlement: () => setAddBankSettlement(),
    getDistrictList: () => getDistrictList(),
    rejectClientRegistration: () => rejectClientRegistration(),
    handleError: () => handleError(),
    setOpenModal: (value: boolean) => setOpenModal(value),
    setIsExist: (value: boolean) => setIsExist(value),
    setErrorEdit: (value: boolean) => setErrorEdit(value),
    setOpenModalSuccess: (value: boolean) => setOpenModalSuccess(value),
    setErrorDocument: (value: boolean) => setErrorDocument(value),
    setDetailClientCategory: (value: any) => setDetailClientCategory(value),
    clientRegistrationDetail: new ClientRegistrationDetail(),
    clientRegistrationData: new ClientRegistrationEntities(
      new Pagination(1, 10),
      []
    ),
    getVersionRateList: jest.fn(),
    bankDetail: new BankDetail({
      bankLabel: "BCA",
      bankName: "BCA",
      accountNo: "9090909",
      accountName: "Rizki",
      email: "rizki@gmail.com",
      logo: ""
    }),
    bankDetailSettlement: new BankDetail({
      bankLabel: "BCA",
      bankName: "BCA",
      accountNo: "9090909",
      accountName: "Rizki",
      email: "rizki@gmail.com",
      logo: ""
    }),
    districtList: [],
    loadingDistrictList: false,
    setSuccesEditBasicInformation: jest.fn(),
    versionRateList: [],
    loadingVersionRateList: false,
    contractStartEdit: new Date(),
    contractEndEdit: new Date(new Date().setDate(new Date().getDate() + 6)),
    setContractStartEdit: jest.fn(),
    setContractEndEdit: jest.fn(),
    setVersionRatesList: jest.fn(),
    setLoadingVersionRatesList: jest.fn()
  }
}));
