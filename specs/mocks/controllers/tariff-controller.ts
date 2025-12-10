import { TariffData, TariffEntities } from "@/domain/entities/Tariff";
import { Pagination } from "../../../src/domain/entities/Pagination";
import "@/app/ui/controllers/TariffController";

export const _onGetListRetail = jest.fn();
export const getTariffList = jest.fn();
export const downloadTariff = jest.fn();
export const fetchtariffList = jest.fn();
export const inittariff = jest.fn();
export const setFirstPage = jest.fn();
export const selectFilterAction = jest.fn();
export const setNotAvailable = jest.fn();
export const setNotFound = jest.fn();
export const setErrorMessage = jest.fn();
export const setLoading = jest.fn();
export const setLoadingDetail = jest.fn();
export const setLoadingDownload = jest.fn();
export const setOpenDetail = jest.fn();
export const setDetailTarif = jest.fn();
export const setRetailTariffData = jest.fn();
export const setTariffData = jest.fn();
export const setDefaultTariffData = jest.fn();
export const setModalSuccessDownload = jest.fn();
export const setOriginId = jest.fn();
export const setDestinationId = jest.fn();
export const setLength = jest.fn();
export const setHeight = jest.fn();
export const setWidth = jest.fn();
export const setGrossWeigth = jest.fn();
export const setAccountRefId = jest.fn();
export const setAccountType = jest.fn();
export const setError = jest.fn();
export const setErrorEdit = jest.fn();
export const setErrorDownload = jest.fn();
export const setErrorCause = jest.fn();
export const setErrorCauseDownload = jest.fn();
export const setOpenModal = jest.fn();
export const setOpenModalSuccess = jest.fn();
export const setFirstRequest = jest.fn();
export const handleError = jest.fn();
export const setOpenSuccess = jest.fn();
export const setClickFilter = jest.fn();

jest.mock("@/app/ui/controllers/TariffController", () => ({
  TariffController: {
    _onGetListRetail: () => _onGetListRetail(),
    _onGetList: () => getTariffList(),
    downloadTariff: () => downloadTariff(),
    fetchtariffList: () => fetchtariffList(),
    inittariff: () => inittariff(),
    setFirstPage: () => setFirstPage(),
    selectFilterAction: () => selectFilterAction(),
    setNotAvailable: () => setNotAvailable(),
    setNotFound: () => setNotFound(),
    setErrorMessage: () => setErrorMessage(),
    setLoading: () => setLoading(),
    setLoadingDetail: () => setLoadingDetail(),
    setLoadingDownload: () => setLoadingDownload(),
    setOpenDetail: () => setOpenDetail(),
    setDetailTarif: () => setDetailTarif(),
    setRetailTariffData: () => setRetailTariffData(),
    setTariffData: () => setTariffData(),
    setDefaultTariffData: () => setDefaultTariffData(),
    setOriginId: () => setOriginId(),
    setDestinationId: () => setDestinationId(),
    setLength: () => setLength(),
    setHeight: () => setHeight(),
    setWidth: () => setWidth(),
    setGrossWeigth: () => setGrossWeigth(),
    setAccountRefId: () => setAccountRefId(),
    setAccountType: () => setAccountType(),
    setError: () => setError(),
    setErrorEdit: () => setErrorEdit(),
    setErrorDownload: () => setErrorDownload(),
    setErrorCause: () => setErrorCause(),
    setErrorCauseDownload: () => setErrorCauseDownload(),
    setOpenModal: () => setOpenModal(),
    setOpenModalSuccess: () => setOpenModalSuccess(),
    setFirstRequest: () => setFirstRequest(),
    setOpenSuccess: () => setOpenSuccess(),
    setClickFilter: () => setClickFilter(),
    setModalSuccessDownload: () => setModalSuccessDownload(),

    isLoading: false,
    isLoadingDetail: false,
    isLoadingDownload: false,
    tariffData: new TariffEntities(new Pagination(1, 10), []),
    retailTariffData: new TariffEntities(new Pagination(1, 10), []),
    isError: false,
    isErrorEdit: false,
    isErrorDownload: false,
    errorCause: false,
    errorCauseDownload: false,
    openModal: false,
    openModalSuccess: false,
    firstRequest: true,
    openSuccess: false,
    detailTariff: new TariffData(),
    isOpenDetail: false,

    // filter
    originId: "",
    destinationId: "",
    length: 1,
    height: 30,
    width: 20,
    grossWeight: 10,
    commodityId: 10,
    productType: "",
    accountRefId: "",
    accountType: "",
    isNotAvailable: false,
    isNotFound: false,
    errorMessage: "",
    modalSuccessDownload: false
  }
}));

export const tariffResponse = new TariffData({
  cityOriginId: "BKA",
  cityDestinationId: "DEP",
  districtOriginId: "JBR04163",
  districtDestinationId: "JBR42",
  productType: "REGPACK",
  commodityName: "GENERAL OTHERS - GENERAL LAINNYA",
  commodityId: "499",
  commodityCode: "GEN",
  accountRefId: "0",
  accountRefName: "",
  originDistrictRate: 0,
  destinationDistrictRate: 4500,
  baseRate: 0,
  commodityRate: 0,
  heavyWeightSurcharge: 0,
  documentSurcharge: 0,
  publishRate: 4500,
  shippingSurchargeRate: 0,
  grossWeight: 0,
  length: 30,
  width: 20,
  height: 10,
  chargeableWeight: 1,
  volumeWeight: 1,
  totalTariff: 4500,
  sla: "1 - 3 Hari",
  isEmbargo: false
});
