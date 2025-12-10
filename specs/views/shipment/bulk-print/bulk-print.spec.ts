import { mount } from "@vue/test-utils";
import BulkPrint from "@/app/ui/views/shipment/bulk-print-resi/index.vue";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { ListSttController } from "@/app/ui/controllers/ListSttController";

import {} from "../../../mocks/controllers/account-controller";
import {
  getListStt,
  resetErrorMessage,
  resetSttList,
  setShowTable
} from "../../../mocks/controllers/list-stt-controller";
import {
  fetchShipmentBooking,
  searchAction
} from "../../../mocks/controllers/booking-controllers";
import { PrintDataEntitas } from "@/domain/entities/Booking";
import { ThermalReceiptData } from "@/domain/entities/Printer";
import { BagListData, BagListEntities } from "@/domain/entities/ListStt";

jest.mock("@/app/infrastructures/misc/UtilsThermal.ts", () => ({
  payloadOfThermalData: jest
    .fn()
    .mockImplementation(() => [new ThermalReceiptData()])
}));

const row = {
  createdAt: "",
  sttBmTaxRate: 0,
  sttBookedBy: 0,
  sttBookedName: 0,
  sttChargeableWeight: "0",
  sttClientId: null,
  sttCodAmount: 0,
  sttCodFee: 0,
  sttCommoditySurchargeRate: 0,
  sttCommodityType: 0,
  sttDestinationCity: "",
  sttDestinationCityCode: "",
  sttDestinationDistrictName: "",
  sttDestinationDistrictRate: 0,
  sttDocumentSurchargeRate: 0,
  sttElexysNo: "",
  sttForwardRate: "",
  sttGoodsEstimatePrice: 0,
  sttGoodsEstimationPrice: 0,
  sttHeavyweightSurchargeRate: 0,
  sttId: 0,
  sttIsCod: false,
  sttIsGoodTax: 0,
  sttIsInsurance: false,
  sttIsPromo: false,
  sttLastStatusId: 0,
  sttLastStatusIdDescription: 0,
  sttNo: "1123294893772",
  sttOriginDistrictRate: 0,
  sttPphTaxRate: 0,
  sttPpnTaxRate: 0,
  sttProductType: "",
  sttPublishRate: 0,
  sttRecipientAddress: "Jakarta",
  sttRecipientName: "Bian",
  sttRecipientPhone: 0,
  sttSenderName: "Faridho",
  sttShipmentId: "",
  sttShippingSurchageRate: "",
  sttShippingSurchargeRate: 0,
  sttTotalAmount: 1000,
  sttTotalAmountAfterDiscount: 0,
  sttTotalDiscount: 0,
  sttTotalGoodTax: 0,
  sttTotalInsurance: 0,
  sttTotalPiece: 100,
  sttTotalSurcharge: 0,
  sttVolumeWeight: 0,
  sttWoodpackingRate: 0,
  updatedAt: ""
};

describe("Test Bulk Print Resi", () => {
  it("should render get booking list", async () => {
    ShipmentBookingController.isError = false;
    ShipmentBookingController.isErrorCause = "";

    const wrapper = mount(BulkPrint);

    expect(wrapper.text()).toContain("Daftar No. STT");
    expect(wrapper.text()).toContain(
      "Jumlah maksimum yang dapat diproses adalah 50 STT."
    );
    expect(wrapper.vm.onRequest).toBeDefined();
    expect(wrapper.vm.sttListValue).toEqual([]);
    expect(wrapper.vm.cacheSttNo).toEqual([]);
    expect(resetSttList).toBeCalled();
    expect(setShowTable).toBeCalled();
  });

  it("should generate booking list after selected", async () => {
    ListSttController.isError = false;
    ListSttController.bagList = new BagListEntities([]);

    const wrapper = mount(BulkPrint);

    wrapper.vm.onGenerate();

    expect(setShowTable).toBeCalled();
    expect(resetSttList).toBeCalled();
    expect(resetErrorMessage).toBeCalled();
  });

  it("should delete all when click hapus semua", async () => {
    const wrapper = mount(BulkPrint);

    wrapper.vm.deleteAll();

    expect(wrapper.vm.sttListValue).toEqual([]);
    expect(wrapper.vm.cacheSttNo).toEqual([]);
    expect(setShowTable).toBeCalled();
    expect(resetSttList).toBeCalled();
    expect(resetErrorMessage).toBeCalled();
  });

  it("should print thermal", async () => {
    const printData = [
      {
        sttId: 340379,
        sttNo: "19LP1644300738437",
        sttPieces: []
      }
    ];
    const wrapper = mount(BulkPrint);

    wrapper.vm.printThermal();

    expect(ListSttController.resiListData).toEqual(printData);
  });

  it("should print doc", async () => {
    const printData = [
      {
        sttId: 340379,
        sttNo: "19LP1644300738437",
        sttPieces: []
      }
    ];

    ListSttController.bagList.data = [
      new BagListData({
        bagId: 1,
        bagCode: "Bag123",
        bagPartnerId: 2,
        bagPartnerCode: "Partner456",
        bagPartnerName: "PartnerNameA",
        bagOriginCityCode: "OriginCityCodeA",
        bagOriginCityName: "OriginCityNameA",
        bagOriginTransitCityCode: "TransitCityCodeA",
        bagOriginTransitCityName: "TransitCityNameA",
        bagDestinationCityCode: "DestCityCodeA",
        bagDestinationCityName: "DestCityNameA",
        bagTotalStt: 10,
        bagTotalGrossWeight: 5000.0,
        bagTotalVolumeWeight: 4500.0,
        bagTotalChargeableWeight: 4800.0,
        bagTotalPiece: 20,
        bagStatusUpdatedAt: "2023-09-18",
        bagCreatedAt: "2023-09-17",
        bagCreatedBy: 3,
        bagCreatedName: "CreatedByNameA",
        bagUpdatedAt: "2023-09-19",
        bagUpdatedName: "UpdatedByNameA",
        bagCustomGrossWeight: 5500.0,
        bagCustomVolumeWeight: 4900.0,
        bagCustomLength: 100,
        bagCustomWidth: 50,
        bagCustomHeight: 30,
        bagProductType: "ProductTypeA",
        bagHubId: 4,
        bagHubName: "HubNameA",
        bagCommodityGroup: "CommodityGroupA"
      }
    )];
    const wrapper = mount(BulkPrint);

    wrapper.vm.printDoc("thermal-pdf");
    expect(ListSttController.resiListData).toEqual(printData);
  });

  it("should get current route", () => {
    const wrapper = mount(BulkPrint);
    wrapper.vm.getCurrentRoute;
    expect(wrapper.vm.getCurrentRoute).toBe("");
  });

  it("should refresh data", () => {
    const wrapper = mount(BulkPrint);
    wrapper.vm.isRefresh();

    wrapper.vm.cacheSttNo = [
      {
        id: 1,
        name: "mock"
      }
    ];
    wrapper.vm.sttListValue = [
      {
        id: 1,
        name: "mock"
      },
      {
        id: 2,
        name: "mock"
      }
    ];

    let isExist = true;
    for (let i = 0; i < wrapper.vm.sttListValue.length; i++) {
      const isAny = wrapper.vm.cacheSttNo.find(
        (e: any) => e.id === wrapper.vm.sttListValue[i].id
      );
      if (!isAny) {
        isExist = false;
        break;
      }
    }

    expect(wrapper.vm.isRefresh()).toBe("refresh-white");
  });

  it("should get client partner name", () => {
    const wrapper = mount(BulkPrint);
    wrapper.vm.clientPartnerName;
    expect(wrapper.vm.clientPartnerName).toBe("");
  });

  it("should get is table show", () => {
    ListSttController.isTableShow = true;
    const wrapper = mount(BulkPrint);
    wrapper.vm.isTableShow;
    expect(wrapper.vm.isTableShow).toBe(true);
  });

  it("should fetch get list stt table", () => {
    const wrapper = mount(BulkPrint);
    wrapper.vm.getListSttTable();
    expect(getListStt).toBeCalled();
  });

  it("should get sum total charge", () => {
    const wrapper = mount(BulkPrint);
    wrapper.vm.sumTotalChargeAfterDiscount;

    let total = 0;
    wrapper.vm.listData.map((e: any) => {
      if (!wrapper.vm.estimationBound(e.sttShipmentId, e.sttClientId)) {
        total += Number(e.sttTotalAmountAfterDiscount);
      }
    });
    expect(wrapper.vm.sumTotalChargeAfterDiscount).toBe("-");
  });

  it("should clear stt list value", () => {
    const wrapper = mount(BulkPrint);
    wrapper.vm.clearSttListValue();
    wrapper.vm.sttListValue = [];
    expect(resetSttList).toBeCalled();
    expect(setShowTable).toBeCalled();
  });

  it("should get list data", () => {
    const wrapper = mount(BulkPrint);
    wrapper.vm.listData;
    const result = [
      {
        createdAt: "",
        sttBmTaxRate: 0,
        sttBookedBy: 0,
        sttBookedName: 0,
        sttChargeableWeight: "",
        sttClientId: null,
        sttCodAmount: 0,
        sttCodFee: 0,
        sttCommoditySurchargeRate: 0,
        sttCommodityType: 0,
        sttDestinationCity: "",
        sttDestinationCityCode: "",
        sttDestinationDistrictName: "",
        sttDestinationDistrictRate: 0,
        sttDocumentSurchargeRate: 0,
        sttElexysNo: "",
        sttForwardRate: "",
        sttGoodsEstimatePrice: 0,
        sttGoodsEstimationPrice: 0,
        sttHeavyweightSurchargeRate: 0,
        sttId: 0,
        sttIsCod: false,
        sttIsGoodTax: 0,
        sttIsInsurance: false,
        sttIsPromo: false,
        sttLastStatusId: 0,
        sttLastStatusIdDescription: 0,
        sttNo: "1123294893772",
        sttOriginDistrictRate: 0,
        sttPphTaxRate: 0,
        sttPpnTaxRate: 0,
        sttProductType: "",
        sttPublishRate: 0,
        sttRecipientAddress: "",
        sttRecipientName: "",
        sttRecipientPhone: 0,
        sttSenderName: "",
        sttShipmentId: "",
        sttShippingSurchageRate: "",
        sttShippingSurchargeRate: 0,
        sttTotalAmount: 1000,
        sttTotalAmountAfterDiscount: 0,
        sttTotalDiscount: 0,
        sttTotalGoodTax: 0,
        sttTotalInsurance: 0,
        sttTotalPiece: 0,
        sttTotalSurcharge: 0,
        sttVolumeWeight: 0,
        sttWoodpackingRate: 0,
        updatedAt: ""
      },
      {
        createdAt: "",
        sttBmTaxRate: 0,
        sttBookedBy: 0,
        sttBookedName: 0,
        sttChargeableWeight: "",
        sttClientId: null,
        sttCodAmount: 0,
        sttCodFee: 0,
        sttCommoditySurchargeRate: 0,
        sttCommodityType: 0,
        sttDestinationCity: "",
        sttDestinationCityCode: "",
        sttDestinationDistrictName: "",
        sttDestinationDistrictRate: 0,
        sttDocumentSurchargeRate: 0,
        sttElexysNo: "",
        sttForwardRate: "",
        sttGoodsEstimatePrice: 0,
        sttGoodsEstimationPrice: 0,
        sttHeavyweightSurchargeRate: 0,
        sttId: 0,
        sttIsCod: true,
        sttIsGoodTax: 0,
        sttIsInsurance: true,
        sttIsPromo: false,
        sttLastStatusId: 0,
        sttLastStatusIdDescription: 0,
        sttNo: "99LP23294893772",
        sttOriginDistrictRate: 0,
        sttPphTaxRate: 0,
        sttPpnTaxRate: 0,
        sttProductType: "",
        sttPublishRate: 0,
        sttRecipientAddress: "",
        sttRecipientName: "",
        sttRecipientPhone: 0,
        sttSenderName: "",
        sttShipmentId: "",
        sttShippingSurchageRate: "",
        sttShippingSurchargeRate: 0,
        sttTotalAmount: 1000,
        sttTotalAmountAfterDiscount: 0,
        sttTotalDiscount: 0,
        sttTotalGoodTax: 0,
        sttTotalInsurance: 0,
        sttTotalPiece: 0,
        sttTotalSurcharge: 0,
        sttVolumeWeight: 0,
        sttWoodpackingRate: 0,
        updatedAt: ""
      }
    ];
    expect(wrapper.vm.listData).toEqual(result);
  });

  it("should get pagination", () => {
    const wrapper = mount(BulkPrint);
    wrapper.vm.pagination;
    expect(wrapper.vm.pagination).toEqual({
      limit: 10,
      page: 1
    });
  });

  it("should gte columns", () => {
    const wrapper = mount(BulkPrint);
    wrapper.vm.columns;

    const resultArr0 = "<div class='text-left text-black-lp-300'>1</div>";
    expect(wrapper.vm.columns[0].render(row, 0)).toBe(resultArr0);

    const resultArr1 =
      "<div class='text-left text-black-lp-300 whitespace-no-wrap'>1123294893772</div>";
    expect(wrapper.vm.columns[1].render(row, 0)).toBe(resultArr1);

    const resultArr2 =
      "<div class='text-left text-black-lp-300 whitespace-no-wrap'>-</div>";
    expect(wrapper.vm.columns[2].render(row, 0)).toBe(resultArr2);

    const resultArr3 =
      "<div class='flex text-black-lp-300 text-center'>100</div>";
    expect(wrapper.vm.columns[3].render(row, 0)).toBe(resultArr3);

    const resultArr4 = "<div class='flex text-black-lp-300'>0 Kg</div>";
    expect(wrapper.vm.columns[4].render(row, 0)).toBe(resultArr4);

    const resultArr5 = `<div class="overflow-ellipsis text-black-lp-300">Jakarta</div>`;
    expect(wrapper.vm.columns[5].render(row, 0)).toBe(resultArr5);

    const resultArr6 = `<div class='flex text-black-lp-300'>Faridho</div>`;
    expect(wrapper.vm.columns[6].render(row, 0)).toBe(resultArr6);

    const resultArr7 = `<div class="text-black-lp-300 flex">Bian</div>`;
    expect(wrapper.vm.columns[7].render(row, 0)).toBe(resultArr7);

    const resultArr8 = `<div class="text-black-lp-300 flex">No</div>`;
    expect(wrapper.vm.columns[8].render(row, 0)).toBe(resultArr8);

    const resultArr9 = `<div class="text-black-lp-300 flex">No</div>`;
    expect(wrapper.vm.columns[9].render(row, 0)).toBe(resultArr9);

    const resultArr10 = `<div class="text-black-lp-300 flex">0 IDR</div>`;
    expect(wrapper.vm.columns[10].render(row, 0)).toBe(resultArr10);

    const resultArr11 = `<div class="text-black-lp-300 flex">0 IDR</div>`;
    expect(wrapper.vm.columns[11].render(row, 0)).toBe(resultArr11);

    const resultArr12 = `<div class="text-black-lp-300 flex">-</div>`;
    expect(wrapper.vm.columns[12].render(row, 0)).toBe(resultArr12);
  });

  it("should get is loading list stt", () => {
    ListSttController.isLoading = true;
    const wrapper = mount(BulkPrint);
    wrapper.vm.isLoading;
    expect(wrapper.vm.isLoading).toBe(true);
  });

  it("should get is error list stt", () => {
    ListSttController.isError = true;
    const wrapper = mount(BulkPrint);
    wrapper.vm.isError;
    expect(wrapper.vm.isError).toBe(true);
  });

  it("should get is eror cause list stt", () => {
    ListSttController.isErrorCause = "error";
    const wrapper = mount(BulkPrint);
    wrapper.vm.errorCause;
    expect(wrapper.vm.errorCause).toBe("error");
  });

  it("should get error message length", () => {
    ListSttController.errorMessageList = "error1,error2";
    const wrapper = mount(BulkPrint);
    wrapper.vm.errorMessageLength;
    expect(wrapper.vm.errorMessageLength).toBe(2);
  });

  it("should get error message list", () => {
    ListSttController.errorMessageList = "error1,error2";
    const wrapper = mount(BulkPrint);
    wrapper.vm.errorMessageList;
    expect(wrapper.vm.errorMessageList).toBe("error1,error2");
  });

  it("should get error list", () => {
    const error = "mock";
    const wrapper = mount(BulkPrint);
    wrapper.vm.setErrorList;
    wrapper.vm.sttListValue = [{ id: 1, name: "mock" }];
    wrapper.vm.sttListValue = wrapper.vm.sttListValue.map((item: any) => {
      return { ...item, isError: error.includes(item.name) };
    });
    expect(wrapper.vm.sttListValue).toEqual([
      {
        id: 1,
        name: "mock",
        isError: true
      }
    ]);
    expect(wrapper.vm.setErrorList).toBe("");
  });

  it("should on generate", () => {
    const wrapper = mount(BulkPrint);
    wrapper.vm.onGenerate();
    expect(wrapper.vm.getListSttTable).toBeDefined();
    wrapper.vm.cacheSttNo = [];
    expect(wrapper.vm.cacheSttNo).toEqual([]);
  });

  it("should on request", () => {
    const wrapper = mount(BulkPrint);
    wrapper.vm.onRequest();
    expect(fetchShipmentBooking).toBeCalled();
  });

  it("should get stt manual list", () => {
    const wrapper = mount(BulkPrint);
    wrapper.vm.sttManualList;
    expect(wrapper.vm.sttManualList).toEqual([]);
  });

  it("should shipping cost", () => {
    const param = {
      sttShippingSurchargeRate: 1000,
      sttPublishRate: 1000,
      sttDestinationDistrictRate: 1000,
      sttOriginDistrictRate: 1000
    };
    const wrapper = mount(BulkPrint);
    wrapper.vm.shippingCost(param);
    expect(wrapper.vm.shippingCost(param)).toEqual("4.000 IDR");
  });

  it("should amount surcharge", () => {
    const param = {
      sttDocumentSurchargeRate: 1000,
      sttHeavyweightSurchargeRate: 1000,
      sttCommoditySurchargeRate: 1000,
      sttWoodpackingRate: 1000,
      sttCodFee: 1000
    };
    const wrapper = mount(BulkPrint);
    wrapper.vm.amountSurcharge(param);
    expect(wrapper.vm.amountSurcharge(param)).toEqual("5.000 IDR");
  });

  it("should total amount is promo true", () => {
    const data = {
      sttIsPromo: 1000,
      sttTotalAmountAfterDiscount: 1000,
      sttShipmentId: "mock",
      sttClientId: 1
    };
    const wrapper = mount(BulkPrint);
    wrapper.vm.totalAmount(data);
    expect(wrapper.vm.totalAmount(data))
      .toBe(`<div class="text-gray-lp-600 flex font-semibold">
        <s>0 IDR</s>
      </div>
      <div class="text-red-lp-100 flex font-semibold">
        1.000 IDR
      </div>`);
  });

  it("should total amount is promo false", () => {
    const data = {
      sttIsPromo: 0,
      sttTotalAmountAfterDiscount: 1000,
      sttShipmentId: "",
      sttClientId: 0
    };
    const wrapper = mount(BulkPrint);
    wrapper.vm.totalAmount(data);
    expect(wrapper.vm.totalAmount(data)).toBe(
      `<div class="text-red-lp-100 flex font-semibold">0 IDR</div>`
    );
  });

  it("should total amount without discount", () => {
    const data = {
      sttDocumentSurchargeRate: 1000,
      sttHeavyweightSurchargeRate: 1000,
      sttCommoditySurchargeRate: 1000,
      sttWoodpackingRate: 1000,
      sttShippingSurchargeRate: 1000,
      sttPublishRate: 1000,
      sttDestinationDistrictRate: 1000,
      sttOriginDistrictRate: 1000,
      sttTotalInsurance: 1000,
      sttCodFee: 1000
    };
    const wrapper = mount(BulkPrint);
    wrapper.vm.totalAmountWithoutDiscount(data);
    expect(wrapper.vm.totalAmountWithoutDiscount(data)).toBe("10.000 IDR");
  });

  it("should get loading stt manual", () => {
    ShipmentBookingController.isLoading = true;
    const wrapper = mount(BulkPrint);
    wrapper.vm.isLoadingSttManual;
    expect(wrapper.vm.isLoadingSttManual).toBe(true);
  });

  it("should on search", () => {
    const wrapper = mount(BulkPrint);
    wrapper.vm.onSearch("mock");
    expect(searchAction).toBeCalled();
  });

  it("should delete all", () => {
    const wrapper = mount(BulkPrint);
    wrapper.vm.deleteAll();

    expect(wrapper.vm.sttListValue).toEqual([]);
    expect(wrapper.vm.cacheSttNo).toEqual([]);
    expect(resetSttList).toBeCalled();
    expect(setShowTable).toBeCalled();
  });

  it("should get resi list data", () => {
    ListSttController.resiListData = [new PrintDataEntitas()];
    const wrapper = mount(BulkPrint);
    wrapper.vm.resiListData;
    expect(wrapper.vm.resiListData).toEqual([]);
  });

  it("should get account type", () => {
    const wrapper = mount(BulkPrint);
    wrapper.vm.accountType;

    expect(wrapper.vm.accountType).toBe("");
  });

  it("should estimation bound", () => {
    const wrapper = mount(BulkPrint);
    wrapper.vm.estimationBound("ASXXX", 0);
    wrapper.vm.accountType = "partner";

    expect(wrapper.vm.estimationBound("ASXXX", 0)).toBe(false);
  });
});
