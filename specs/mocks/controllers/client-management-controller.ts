import { ClientManagementEntities, DetailClientManagement } from "@/domain/entities/ClientManagement";
import { Pagination } from "@/domain/entities/Pagination";

export const getDetail = jest.fn();
export const editCurrentRatePeriode = jest.fn();
export const setOpenModal = jest.fn();
export const getVersionRateList = jest.fn();
export const setErrorAddRenewRates = jest.fn();
export const setErrorEdit = jest.fn();
export const setSuccessCurrentRate = jest.fn();
export const initClientManagement = jest.fn();
export const searchAction = jest.fn();
export const clear = jest.fn();
export const fetchClientManagementList = jest.fn();
export const selectTypeAction = jest.fn();
export const selectStatusRenewalAction = jest.fn();
export const selectStatusRatesAction = jest.fn();
export const fetchClientManagementApi = jest.fn();

jest.mock("@/app/ui/controllers/ClientManagementController", () => ({
  ClientManagementController: {
    approveRenewRates: jest.fn().mockResolvedValue(true),
    rejectRenewRates: jest.fn().mockResolvedValue(true),
    detailClientManagement: new DetailClientManagement(),
    cacheClientManagementDetail: new DetailClientManagement(),
    getDetail: () => getDetail(),
    getVersionRateList: () => getVersionRateList(),
    editCurrentRatePeriode: () => editCurrentRatePeriode(),
    setOpenModal: () => setOpenModal(),
    setErrorAddRenewRates: () => setErrorAddRenewRates(),
    setErrorEdit: () => setErrorEdit(),
    setSuccessCurrentRate: () => setSuccessCurrentRate(),
    initClientManagement: () => initClientManagement(),
    fetchClientManagementApi: () => fetchClientManagementApi(),
    clientManagementData: new ClientManagementEntities(
      new Pagination(1, 10),
      []
    ),
    searchAction: () => searchAction(),
    clear: () => clear(),
    fetchClientManagementList: () => fetchClientManagementList(),
    selectTypeAction: () => selectTypeAction(),
    selectStatusRenewalAction: () => selectStatusRenewalAction(),
    selectStatusRatesAction: () => selectStatusRatesAction(),
    convertRenewalRateStart: new Date(),
    convertRenewalRateEnd: new Date(),
    setRenewalRateStart: jest.fn(),
    setRenewalRateEnd: jest.fn(),
    resetSelectSearch: false,
    errorVersionBasic: false,
    setErrorVersionBasic: jest.fn(),
    addRenewRates: jest.fn().mockResolvedValue(true),
    updateCurrentRates: jest.fn().mockResolvedValue(true),
    editRenewRate: jest.fn().mockResolvedValue(true),
    convertPeriodeStart: new Date(),
    convertPeriodeEnd: new Date(),
    cachePeriodeEnd: new Date(),
    setPeriodeStart: jest.fn(),
    setPeriodeEnd: jest.fn(),
    freezeUnfreezeClient: jest.fn().mockResolvedValue(true),
    search: "",
    isLoading: false,
    isError: false,
    isErrorCause: ""
  }
}));
