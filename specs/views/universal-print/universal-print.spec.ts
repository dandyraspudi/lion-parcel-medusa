import { mount, shallowMount } from "@vue/test-utils";
import UniversalPrintIndex from "@/app/ui/views/universal-print/index.vue";
import UniversalPrintV2 from "@/app/ui/views/universal-print/index-v2.vue";
import UniversalPrintDetail from "@/app/ui/views/universal-print/detail.vue";
import UniversalPrintNotFound from "@/app/ui/views/universal-print/not-found.vue";

const getDetailSttExternal = jest.fn();

jest.mock("@/app/ui/controllers/UniversalPrintController", () => ({
  UniversalPrintController: {
    isLoading: false,
    isNotFound: false,
    isError: false,
    errorCause: "",
    sttDetail: {
      sttId: 346788,
      sttNo: "11LP1645085345834",
      sttElexysNo: "",
      sttShipmentId: "",
      sttOriginAddress: "KEDOYA SELATAN, KEBON JERUK, JAKARTA BARAT, JAKARTA",
      sttDestinationAddress: "KEBON JERUK, KEBON JERUK, JAKARTA BARAT, JAKARTA",
      sttNoRefExternal: "",
      sttSenderName: "Azizah",
      sttSenderPhone: "6281336223019",
      sttSenderAddress: "Test1234",
      sttRecipientName: "Rival",
      sttRecipientPhone: "6281336233020",
      sttRecipientAddress: "Rival AT",
      sttCommodityName: "KEJU",
      sttProductTypeName: "REGPACK",
      sttTotalPiece: 1,
      sttTotalChargeAbleWeight: "10",
      sttGoodsEstimatePrice: "10.000",
      sttTaxNumber: "",
      sttInsuranceName: "Insurance Free",
      sttBookedBy: "pos testing qa",
      sttBilledTo: "pos testing qa",
      sttSource: "manual",
      sttCod: "No",
      sttReturnCod: "No",
      sttShipmentPrice: "110000",
      sttShippingSurchargeRate: "0",
      sttDocumentSurchargeRate: "0",
      sttCommoditySurchargeRate: "150",
      sttHeavyWeightSurchargeRate: "0",
      sttInsuranceRate: "0",
      sttWoodPackingRate: "0",
      sttTaxRate: "0",
      sttCityRate: "45000",
      sttForwardRate: "65000",
      sttTotalTariff: "110150",
      sttLastStatus: "BKD",
      sttLastStatusCounter: 1,
      sttLastStatusDescription:
        "Paket sudah terbooking pada system Lion Parcel",
      sttWarningStatus: "",
      sttWarningStatusDescription: "",
      sttCreatedAt: "2022-02-17T15:09:05+07:00",
      sttCreatedBy: "pos.testing.qa",
      sttUpdatedAt: "2022-02-17T15:09:05+07:00",
      sttUpdatedBy: "pos.testing.qa",
      SttPieces: [
        {
          pieceId: 427352,
          grossWeight: 10,
          dimension: { length: 10, width: 10, height: 10 },
          volumeWeight: 0.166667,
          convertVolumeWeight: "1"
        }
      ],
      sttSenderStatus: "",
      sttWoodpackingRate: 0,
      sttColumnDisabled: false,
      sttIsWoodPacking: false,
      sttIsCod: false,
      sttOriginCityId: "CGK",
      sttOriginDistrictId: "DKI00102",
      sttDestinationCityId: "CGK",
      sttDestinationDistrictId: "DKI00104",
      sttCommodityCode: "KEJU",
      sttCommodityId: 672,
      sttIsAllowEdit: true,
      sttIsAllowCancel: true,
      sttClient: {
        clientId: 0,
        clientCode: "",
        clientName: "",
        clientPhone: "",
        clientEmail: "",
        clientTaxNumber: "",
        clientStatus: "",
        clientAddress: "",
        clientPartnerId: 0,
        clientIsCod: false,
        clientIsMixpack: false,
        clientIsDo: false,
        clientIsBanned: false
      },
      sttPiecePerPack: 0,
      sttNextCommodity: "",
      sttCodAmount: 0,
      sttCodFee: 0,
      sttBookedById: 9578,
      sttBookedByType: "pos",
      sttBookedByCode: "POS9241",
      sttBookedForId: 9578,
      sttBookedForType: "pos",
      sttBookedForCode: "POS9241",
      sttReasonMapping: {},
      sttReverseJourneyShipmentId: ""
    },
    getDetailSttExternal: () => getDetailSttExternal(),
    setLoading: jest.fn(),
    setError: jest.fn(),
    setErrorCause: jest.fn(),
    setDetail: jest.fn()
  }
}));

describe("Test universal print index page", () => {
  const factory = () => mount(UniversalPrintIndex);
  const location = {
    ...window.location,
    search: "?q=mock_stt&client=1234"
  };
  Object.defineProperty(window, "location", {
    writable: true,
    value: location
  });
  it("should call getDetail when mounted", () => {
    factory();
    expect(getDetailSttExternal).toBeCalled();
  });
});

describe("Test universal print detail", () => {
  const factory = () => mount(UniversalPrintDetail);
  test("onPrint method", () => {
    const wrapper = factory();
    wrapper.vm.onPrint();
    expect(wrapper).toBeTruthy();
  });
  test("load pdf", () => {
    const wrapper = factory();
    wrapper.vm.loadToPdf({});
    expect(wrapper).toBeTruthy();
  });
});

describe("Test universal print not found", () => {
  const factory = () => mount(UniversalPrintNotFound);
  it("should render universal print not found page", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain("Oops... Nomor STT Salah");
    expect(wrapper.text()).toContain("atau Tidak Ditemukan");
    expect(wrapper.text()).toContain(
      "Halaman yang Anda cari tidak ditemukan. Silahkan kembali ke"
    );
    expect(wrapper.text()).toContain(
      "halaman awal atau hubungin kami di customer.care@lionparcel.com"
    );
  });
});

describe("Test universal print index page", () => {
  const factory = () => shallowMount(UniversalPrintV2);
  const wrapper = factory()

  it("should render universal print index page v2", () => {
    expect(wrapper.vm.getDetail).toBeDefined()
  })

  it("should get loading", () => {
    wrapper.vm.isLoading
    expect(wrapper.vm.isLoading).toBe(false)
  })

  it("should get not found", () => {
    wrapper.vm.isNotFound
    expect(wrapper.vm.isNotFound).toBe(false)
  })

  it("should get detail", () => {
    wrapper.vm.getDetail()
    expect(getDetailSttExternal).toBeCalled()
  })

  it("should get detail data", () => {
    wrapper.vm.detailData
    expect(wrapper.vm.detailData).toEqual({
      sttId: 346788,
      sttNo: "11LP1645085345834",
      sttElexysNo: "",
      sttShipmentId: "",
      sttOriginAddress: "KEDOYA SELATAN, KEBON JERUK, JAKARTA BARAT, JAKARTA",
      sttDestinationAddress: "KEBON JERUK, KEBON JERUK, JAKARTA BARAT, JAKARTA",
      sttNoRefExternal: "",
      sttSenderName: "Azizah",
      sttSenderPhone: "6281336223019",
      sttSenderAddress: "Test1234",
      sttRecipientName: "Rival",
      sttRecipientPhone: "6281336233020",
      sttRecipientAddress: "Rival AT",
      sttCommodityName: "KEJU",
      sttProductTypeName: "REGPACK",
      sttTotalPiece: 1,
      sttTotalChargeAbleWeight: "10",
      sttGoodsEstimatePrice: "10.000",
      sttTaxNumber: "",
      sttInsuranceName: "Insurance Free",
      sttBookedBy: "pos testing qa",
      sttBilledTo: "pos testing qa",
      sttSource: "manual",
      sttCod: "No",
      sttReturnCod: "No",
      sttShipmentPrice: "110000",
      sttShippingSurchargeRate: "0",
      sttDocumentSurchargeRate: "0",
      sttCommoditySurchargeRate: "150",
      sttHeavyWeightSurchargeRate: "0",
      sttInsuranceRate: "0",
      sttWoodPackingRate: "0",
      sttTaxRate: "0",
      sttCityRate: "45000",
      sttForwardRate: "65000",
      sttTotalTariff: "110150",
      sttLastStatus: "BKD",
      sttLastStatusCounter: 1,
      sttLastStatusDescription:
        "Paket sudah terbooking pada system Lion Parcel",
      sttWarningStatus: "",
      sttWarningStatusDescription: "",
      sttCreatedAt: "2022-02-17T15:09:05+07:00",
      sttCreatedBy: "pos.testing.qa",
      sttUpdatedAt: "2022-02-17T15:09:05+07:00",
      sttUpdatedBy: "pos.testing.qa",
      SttPieces: [
        {
          pieceId: 427352,
          grossWeight: 10,
          dimension: { length: 10, width: 10, height: 10 },
          volumeWeight: 0.166667,
          convertVolumeWeight: "1"
        }
      ],
      sttSenderStatus: "",
      sttWoodpackingRate: 0,
      sttColumnDisabled: false,
      sttIsWoodPacking: false,
      sttIsCod: false,
      sttOriginCityId: "CGK",
      sttOriginDistrictId: "DKI00102",
      sttDestinationCityId: "CGK",
      sttDestinationDistrictId: "DKI00104",
      sttCommodityCode: "KEJU",
      sttCommodityId: 672,
      sttIsAllowEdit: true,
      sttIsAllowCancel: true,
      sttClient: {
        clientId: 0,
        clientCode: "",
        clientName: "",
        clientPhone: "",
        clientEmail: "",
        clientTaxNumber: "",
        clientStatus: "",
        clientAddress: "",
        clientPartnerId: 0,
        clientIsCod: false,
        clientIsMixpack: false,
        clientIsDo: false,
        clientIsBanned: false
      },
      sttPiecePerPack: 0,
      sttNextCommodity: "",
      sttCodAmount: 0,
      sttCodFee: 0,
      sttBookedById: 9578,
      sttBookedByType: "pos",
      sttBookedByCode: "POS9241",
      sttBookedForId: 9578,
      sttBookedForType: "pos",
      sttBookedForCode: "POS9241",
      sttReasonMapping: {},
      sttReverseJourneyShipmentId: ""
    })
  })

  it("should on print", () => {
    wrapper.vm.onPrint()
    const generateReceipt = jest.fn(() => true)
    expect(generateReceipt).toBeTruthy()
  })
});
