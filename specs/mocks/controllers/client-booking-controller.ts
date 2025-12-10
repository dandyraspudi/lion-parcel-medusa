/* eslint-disable @typescript-eslint/camelcase */
import {
  BulkBookingAddForm,
  BulkBookingSuccess,
  ClientBookingEntities,
  ClientBookingTemplateDetail
} from "@/domain/entities/BulkBooking";
import { Pagination } from "@/domain/entities/Pagination";
import { PosClientList } from "@/domain/entities/PosClient";

export const fetchList = jest.fn();
export const selectStatus = jest.fn();
export const setFormAddBulkBooking = jest.fn();
export const setIsOpenUploadBulkBooking = jest.fn();
export const getBulkBookingResi = jest.fn();
export const fetchClientBookingList = jest.fn();
export const getDetailClientBooking = jest.fn();
export const setFirstRequest = jest.fn();
export const setModalSuccess = jest.fn();
export const downloadFailedFile = jest.fn();
export const getPosClientList = jest
  .fn()
  .mockResolvedValue(new PosClientList([]));
export const createClientTemplateConfiguration = jest.fn();
export const getSuccessListBooked = jest
  .fn()
  .mockResolvedValue(new BulkBookingSuccess(0, []));
export const fetchBulkBookingList = jest.fn();
export const editClientTemplateConfiguration = jest.fn();
export const setOpenModalSuccess = jest.fn();
export const setIsOpenReUploadBulkBooking = jest.fn();
export const setStatusClearFile = jest.fn();
export const uploadBulkBooking = jest.fn();
export const setClientName = jest.fn();
export const setFormatTemplate = jest.fn();

jest.mock("@/app/ui/controllers/BulkBookingController", () => ({
  BulkBookingController: {
    fetchClientBookingList: () => fetchClientBookingList(),
    clientBookingList: new ClientBookingEntities(new Pagination(1, 10), []),
    getDetailClientBooking: () => getDetailClientBooking(),
    detailClientBookingData: new ClientBookingTemplateDetail(),
    setFirstRequest: () => setFirstRequest(),
    setModalSuccess: () => setModalSuccess(),
    createClientTemplateConfiguration: () =>
      createClientTemplateConfiguration(),
    resiListData: [
      {
        estimateSla: "13 Januari 2023",
        isDangerousGoods: false,
        isReverseJourneyAfterCancel: false,
        otherShipperTicketCode: [],
        sttAmount: 24500,
        sttBmTaxRate: "-",
        sttBookedForName: "BRANCH AHMADA COD",
        sttBookedName: "internal",
        sttChargeableWeight: 2,
        sttClientId: 13334,
        sttCodAmount: 100000,
        sttCodFee: 10000,
        sttCommodityCode: "ABON",
        sttCommodityDescription: "",
        sttCommodityName: "ABON",
        sttCommoditySurchargeRate: 0,
        sttCreatedAt: "2023-01-09T2 :4 :02+0 :00",
        sttDestinationCityId: "JOG",
        sttDestinationCityTransit: "CGK",
        sttDestinationDistrictId: "DIY7",
        sttDestinationDistrictName: "DEPOK, SLEMAN, JOGJAKARTA",
        sttDestinationDistrictRate: 2000,
        sttDestinationDistrictType: "",
        sttDistrictType: "within-city",
        sttDistrictUrsaCode: "DPO",
        sttDocumentSurchargeRate: 0,
        sttElexysNo: "",
        sttForwardRate: 0,
        sttGoodsEstimatePrice: 0,
        sttGrossWeight: 2,
        sttHeavyweightSurchargeRate: 0,
        sttId: 446964,
        sttInformationDistrictType: "",
        sttInsuranceRate: 500,
        sttIsCod: true,
        sttIsDo: false,
        sttIsRerouteMisbooking: null,
        sttIsRerouteMisroute: null,
        sttIsRts: false,
        sttNo: "19LP1673282642626",
        sttNoRefExternal: "-",
        sttOriginCityId: "CGK",
        sttOriginCityName: "JAKARTA",
        sttOriginCityTransit: "CGK",
        sttOriginDistrictId: "DKI00102",
        sttOriginDistrictRate: 0,
        sttPieces: [
          {
            stt_id: 446964,
            stt_piece_count: "1/1",
            stt_piece_dimension: "10/10/10",
            stt_piece_gross_weight: 2,
            stt_piece_height: 10,
            stt_piece_id: 578994,
            stt_piece_length: 10,
            stt_piece_no: 1,
            stt_piece_volume_weight: 0.166667,
            stt_piece_weight: "2/2",
            stt_piece_width: 10
          }
        ],
        sttPostalCode: "",
        sttPphTaxRate: "-",
        sttPpnTaxRate: "-",
        sttProductType: "REGPACK",
        sttPublishRate: 12000,
        sttRecipientAddress: "BANTOEL",
        sttRecipientAddressType: "",
        sttRecipientName: "ROBO RECEIVER",
        sttRecipientPhone: "628979513539",
        sttSenderAddress: "KEDOYA SELATAN, KEBON JERUK, JAKARTA BARAT, JAKARTA",
        sttSenderName: "ROBO SENDER",
        sttSenderPhone: "628998516669",
        sttShipmentId: "",
        sttShipmentSource: "",
        sttShippingSurchargeRate: 0,
        sttTotalAmount: 24500,
        sttTotalPiece: 1,
        sttTotalSurcharge: 10000,
        sttVendorCode: "",
        sttVendorName: "",
        sttVendorRefferenceNo: "1213132",
        sttVolumeWeight: 0.166667,
        sttWoodpackingRate: 0,
        totalRate: 14000,
        totalTariff: 24500
      }
    ],
    form: new BulkBookingAddForm({
      activityName: "mock",
      clientName: { id: 1, type: "client", name: "", isBanned: true } as any,
      archiveFile: "mock",
      formatTemplate: "genesis_template"
    }),
    isClearFile: false,
    isModalSuccess: false,
    errorCause: "",
    isFirstRequest: false,
    isLoading: false,
    getSuccessListBooked: () => getSuccessListBooked(),
    isError: false,
    fetchList: () => fetchList(),
    bulkBookingList: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: []
    },
    openModalSuccess: false,
    clientName: "",
    IsOpenUploadBulkBooking: false,
    isOpenReUploadBulkBooking: false,
    selectStatus: () => selectStatus(),
    setIsOpenUploadBulkBooking: () => setIsOpenUploadBulkBooking(),
    setFormAddBulkBooking: () => setFormAddBulkBooking(),
    getBulkBookingResi: () => getBulkBookingResi(),
    fetchBulkBookingList: () => fetchBulkBookingList(),
    downloadFailedFile: () => downloadFailedFile(),
    editClientTemplateConfiguration: () => editClientTemplateConfiguration(),
    setOpenModalSuccess: () => setOpenModalSuccess(),
    setIsOpenReUploadBulkBooking: () => setIsOpenReUploadBulkBooking(),
    setStatusClearFile: () => setStatusClearFile(),
    uploadBulkBooking: () => uploadBulkBooking(),
    setClientName: () => setClientName(),
    setFormatTemplate: () => setFormatTemplate()
  }
}));

jest.mock("@/app/ui/controllers/PosClientController", () => ({
  PosClientController: {
    getPosClientList: () => getPosClientList(),
    posList: new PosClientList([
      {
        id: 1,
        type: "client",
        name: "mock",
        code: "mock",
        status: "active",
        isBanned: false
      }
    ]),
    isLoading: false
  }
}));

export const generatePDF = jest.fn();
export const downloadFilePrn = jest.fn();
jest.mock("@/app/infrastructures/misc/UtilsThermal");
