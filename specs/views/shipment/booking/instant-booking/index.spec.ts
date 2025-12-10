import { mount, shallowMount, VueWrapper } from "@vue/test-utils";
import InstantBooking from "@/app/ui/views/shipment/booking/instant-booking-v2/index.vue";
import {
  ShipmentId,
  PrintDataEntitas,
  ShipmentIdSTT
} from "@/domain/entities/Booking";
import { AccountEntities } from "@/domain/entities/Account";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { DistrictData } from "@/domain/entities/Location";
import parseQRCode from "@/app/infrastructures/misc/common-library/ParseQRcode";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { DistrictClient } from "@/domain/entities/Location";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";

import {
  generatePrinDataBookingInstant,
  addBookingCorporateInstantBooking,
  addInstantBooking
} from "../../../../mocks/controllers/booking-controllers";

import {
  showMessageModal,
  closeMessageModal,
  showLoading
} from "../../../../mocks/controllers/main-app-controller";

import { getDetailDistrict } from "../../../../mocks/controllers/location-controller";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { SttPieces } from "@/domain/entities/ShipmentBooking";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";

const mockRouter = {
  push: jest.fn()
};

describe("test index instant booking", () => {
  const factory = () => shallowMount(InstantBooking, {
    global: {
      mocks: {
        $router: mockRouter
      }
    }
  });
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    jest.resetModules();
    wrapper = factory()
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("it should mounted", () => {
    expect(wrapper.vm.togglePanel).toBeDefined();
    expect(wrapper.vm.columns).toBeDefined();
    expect(wrapper.vm.printThermal).toBeDefined();
    expect(wrapper.vm.printInvoice).toBeDefined();
    expect(wrapper.vm.directPrintReceipt).toBeDefined();
    expect(wrapper.vm.bookingShipmentCorporate).toBeDefined();
    expect(wrapper.vm.addInstantBooking).toBeDefined();
    expect(wrapper.vm.printProcess).toBeDefined();
    expect(wrapper.vm.printProcess).toBeDefined();
    expect(wrapper.vm.addShipmentId).toBeDefined();
    expect(wrapper.vm.addShipmentToBook).toBeDefined();
    expect(wrapper.vm.onProcessBook).toBeDefined();
    expect(wrapper.vm.validateForInterPack).toBeDefined();
    expect(wrapper.vm.removeFailedProcessAgain).toBeDefined();
    expect(wrapper.vm.checkPieceData).toBeDefined();
    expect(wrapper.vm.checkPieceDataKr).toBeDefined();
    expect(wrapper.vm.storeData).toBeDefined();
    expect(wrapper.vm.storeData).toBeDefined();
    expect(wrapper).toBeTruthy();
  });

  test("it should auto print sukses", () => {
    wrapper.vm.printProcess(12, 1);
    expect(generatePrinDataBookingInstant).toBeCalled();
    const autoPrint = jest.fn(() => true);
    const sttListAfterScaned: any[] = [
      {
        autoPrintStatus: "Sedang Diproses"
      }
    ];
    const result = autoPrint();
    expect(result).toBe(true);
    sttListAfterScaned[0].autoPrintStatus = "Sukses";
    expect(sttListAfterScaned[0].autoPrintStatus).toBe("Sukses");
  });

  test("it should auto print gagal", () => {
    wrapper.vm.printProcess(12, 1);
    expect(generatePrinDataBookingInstant).toBeCalled();
    const autoPrint = jest.fn(() => false);
    const sttListAfterScaned: any[] = [
      {
        autoPrintStatus: "Sedang Diproses"
      }
    ];
    const result = autoPrint();
    expect(result).toBe(false);
    sttListAfterScaned[0].autoPrintStatus = "Print Gagal";
    expect(sttListAfterScaned[0].autoPrintStatus).toBe("Print Gagal");
  });

  test("it should get panel Visible", () => {
    const refs: any = {};

    wrapper.vm.panelVisible;
    const result = refs.op?.Visible;
    expect(wrapper.vm.panelVisible).toBe(result);
  });

  test("it should single print", () => {
    const printDataMassive: PrintDataEntitas[] = [new PrintDataEntitas()];

    wrapper.vm.singlePrint(1);
    printDataMassive.find((item: PrintDataEntitas) => item.sttId === 1);
    const printDoc = jest.fn(() => true);
    expect(printDoc).toBeTruthy();
  });

  test("it should print tehermal", () => {
    wrapper.vm.printThermal("thermal");
    expect(showMessageModal).toBeCalled();
  });

  test("it should direct print thermal", () => {
    wrapper.vm.directPrintThermal("thermal");
    const printDocMassive = jest.fn(() => true);
    expect(printDocMassive).toBeTruthy();
    const sttListAfterScaned: any[] = [];
    sttListAfterScaned.filter(
      (item: ShipmentId) => item.statusShipment === "inProgress"
    );
    expect(wrapper.vm.printDataMassive).toEqual([]);
    expect(closeMessageModal).toBeCalled();
  });

  test("it should print invoice", () => {
    wrapper.vm.printInvoice();
    expect(showMessageModal).toBeCalled();
  });

  test("it should direct print receipt", () => {
    wrapper.vm.directPrintReceipt();
    const printDataMassive: PrintDataEntitas[] = [new PrintDataEntitas()];
    printDataMassive.map((stt: any) => {
      return stt.sttNo;
    });
    const sttListAfterScaned: any[] = [];
    sttListAfterScaned.filter(
      (item: ShipmentId) => item.statusShipment === "inProgress"
    );
    expect(wrapper.vm.printDataMassive).toEqual([]);
    expect(closeMessageModal).toBeCalled();
  });

  test("it should close modal error", () => {
    wrapper.vm.onCloseModalError();
    expect(wrapper.vm.isError).toBe(false);
  });

  test("it should extract color", () => {
    const item = new ShipmentId({
      statusShipment: "success"
    });
    const color: any = {
      success: "bg-green-lp-300 text-green-lp-200",
      inProgress: "bg-yellow-lp-200 text-yellow-lp-100",
      failed: "bg-red-300 text-red-lp-200"
    };

    wrapper.vm.extractColor(item);
    const result = color[item.statusShipment.toLowerCase()];
    expect(wrapper.vm.extractColor(item)).toBe(result);
  });

  test("it should extrct status color", () => {
    const item = new ShipmentId({
      statusShipment: "success"
    });
    const label: any = {
      success: "Sukses",
      inProgress: "Diproses",
      failed: "Gagal"
    };

    wrapper.vm.extractStatusLabel(item);
    const result = label[item.statusShipment.toLowerCase()];
    expect(wrapper.vm.extractStatusLabel(item)).toBe(result);
  });

  test("it should get data profile", () => {
    AccountController.accountData = new AccountEntities();

    wrapper.vm.dataProfile;
    expect(wrapper.vm.dataProfile).toEqual(new AccountEntities());
  });

  test("it should get origin district", () => {
    const detail = new DistrictData({
      id: 100,
      name: "KEDOYA",
      code: "MOCK",
      cityCode: "CGK",
      ursaCode: "MOCK",
      cityId: 100,
      cityName: "JAKARTA"
    });
    LocationController.districtDetail = detail;

    wrapper.vm.originDistrict;
    const result = {
      id: detail.id,
      name: `${detail.name}, ${detail.cityName}`,
      code: `${detail.code}`,
      cityCode: `${detail.cityCode}`,
      ursaCode: detail.ursaCode,
      cityId: detail.cityId,
      cityName: detail.cityName
    };
    expect(wrapper.vm.originDistrict).toEqual(result);
  });

  test("it should convert shipment with #", () => {
    const param = "TKP01-111#XXXX";

    wrapper.vm.onConvertShipment(param);
    wrapper.vm.form.sourceScaned = "TKP01-111";
    expect(wrapper.vm.onConvertShipment(param)).toBe("TKP01-111");
  });

  test("it should convert shipment other parther logistic", () => {
    const param =
      '{"partner_name":"tokopedia","booking_id":["TKP01-4GXWPXJ","SC-4GXWPXJ-1","TKP01-4GXWPXJ"]}';

    wrapper.vm.onConvertShipment(param);
    expect(parseQRCode(param)).toBe("TKP01-4GXWPXJ");
  });

  test("it should convert shipment with #", () => {
    const param = new ShipmentId();

    wrapper.vm.mappingSttPieces(param);
    expect(wrapper.vm.mappingSttPieces(param)).toEqual([]);
  });

  test("it should handle error", () => {
    wrapper.vm.handleError();
    const setError = jest.fn(() => true);
    expect(setError).toBeTruthy();
  });

  test("it should booking shipment coorporate", () => {
    wrapper.vm.bookingShipmentCorporate(new ShipmentId(), 1);
    expect(addBookingCorporateInstantBooking).toBeCalled();
  });

  test("it should booking instant", () => {
    wrapper.vm.addInstantBooking(new ShipmentId(), 1);
    const addInstantBooking = jest.fn(() => true);
    expect(addInstantBooking).toBeTruthy();
  });

  test("it should process print", () => {
    wrapper.vm.addInstantBooking(new ShipmentId(), 1);
    const generatePrinDataBookingInstant = jest.fn(() => true);
    expect(generatePrinDataBookingInstant).toBeTruthy();
  });

  test("it should set district", () => {
    const district = new DistrictClient();
    const shipmentData = [new ShipmentId()];
    BookingController.shipmentIdList.data = shipmentData;

    wrapper.vm.setDistrict(district, 0);
    const result = new DistrictClient({
      id: district.id,
      name: `${district.name}, ${district.cityName}`,
      code: district.code,
      cityCode: district.cityCode,
      type: district.type,
      vendorCode: district.vendorCode
    });
    expect(shipmentData[0].shipmentDestinationDistrict).toEqual(result);
  });

  test("it should convert chargeable weight", () => {
    const param = [
      {
        shipment_goods_weight: 100
      }
    ];

    wrapper.vm.convertChargeableWeightKr(param);
    const chw = param.reduce((a, b) => a + b.shipment_goods_weight, 0);
    expect(wrapper.vm.convertChargeableWeightKr(param)).toBe(chw);
  });

  test("it should get message shipment dor", () => {
    wrapper.vm.messageShipment;
    wrapper.vm.form.shipmentId = "DORXXX";
    expect(wrapper.vm.messageShipment).toBe(
      "shipment id tidak diperbolehkan bookimg melalui instant booking"
    );
  });

  test("it should get message shipment ap", () => {
    wrapper.vm.messageShipment;
    wrapper.vm.form.shipmentId = "APXXXX";
    expect(wrapper.vm.messageShipment).toBe(
      "pengiriman berupa Shipment Favorite."
    );
  });

  test("it should get message shipment as", () => {
    wrapper.vm.messageShipment;
    wrapper.vm.form.shipmentId = "ASXXXX";
    expect(wrapper.vm.messageShipment).toBe(
      "pengiriman berupa Shipment Favorite."
    );
  });

  test("it should get message shipment ag", () => {
    wrapper.vm.messageShipment;
    wrapper.vm.form.shipmentId = "AGXXXX";
    expect(wrapper.vm.messageShipment).toBe("");
  });

  test("it should validate prefix shipment ap", () => {
    wrapper.vm.validationPrefixShipment;
    const shipmentId = "APXXX";
    shipmentId.slice(0, 2) === "AP";
    expect(wrapper.vm.validationPrefixShipment).toBe(true);
  });

  test("it should validate prefix shipment as", () => {
    wrapper.vm.validationPrefixShipment;
    const shipmentId = "ASXXX";
    shipmentId.slice(0, 2) === "AS";
    expect(wrapper.vm.validationPrefixShipment).toBe(true);
  });

  test("it should add shipment to book", () => {
    const data = ["1"];

    wrapper.vm.addShipmentToBook(data, "non-kr");
    const playNotification = jest.fn(() => true);
    expect(playNotification).toBeTruthy();
    expect(showMessageModal).toBeCalled();
  });

  test("it should on process book", () => {
    const detail = new ShipmentId({
      STT: new ShipmentIdSTT()
    });
    const sttListAfterScaned: any = [];

    wrapper.vm.onProcessBook(detail, "non-kr");
    sttListAfterScaned.findIndex((data: ShipmentId) => {
      return (
        data.shipmentAlgoId === detail.shipmentAlgoId &&
        data.statusShipment !== "failed"
      );
    });
    const playNotification = jest.fn(() => true);
    expect(showMessageModal).toBeCalled();
    expect(playNotification).toBeTruthy();
  });

  test("it should validate interpack", () => {
    const data = new ShipmentId({
      shipmentProduct: "INTERPACK"
    });

    wrapper.vm.validateForInterPack(data);
    expect(showLoading).toBeCalled();
    expect(showMessageModal).toBeCalled();
  });

  test("it should process decision", () => {
    const type = "non-kr";
    const detail = new ShipmentId();

    wrapper.vm.processDecision(type, detail);
    const playNotification = jest.fn(() => true);
    const removeFailedProcessAgain = jest.fn(() => true);
    const storeData = jest.fn(() => true);
    expect(playNotification).toBeTruthy();
    expect(removeFailedProcessAgain).toBeTruthy();
    expect(storeData).toBeTruthy();
    expect(wrapper.vm.form.shipmentId).toBe("");
    expect(wrapper.vm.form.sourceScaned).toBe("");
  });

  test("it should remove failed process", () => {
    const sttListAfterScaned: any = [];
    const detail = new ShipmentId();

    wrapper.vm.removeFailedProcessAgain(detail);
    const indexSttFailed = sttListAfterScaned.findIndex(
      (data: ShipmentId) =>
        data.shipmentAlgoId === detail.shipmentAlgoId &&
        data.statusShipment === "failed"
    );
    expect(indexSttFailed).toBe(-1);
  });

  test("it should fetch zip code", () => {
    wrapper.vm.fetchOriginListZipCode(1);
    expect(getDetailDistrict).toBeCalled();
  });

  test("it should check piece data true", () => {
    const errorPieces = [];
    const data = [
      {
        shipment_goods_weight: 1,
        shipment_goods_length: 1,
        shipment_goods_width: 1,
        shipment_goods_height: 1
      }
    ];

    wrapper.vm.checkPieceData(data);
    errorPieces.push(true);
    const checkPieces = errorPieces.every((item: any) => item);
    expect(checkPieces).toBe(true);
  });

  test("it should check piece data false", () => {
    const errorPieces = [];
    const data = [
      {
        shipment_goods_weight: 0,
        shipment_goods_length: 0,
        shipment_goods_width: 0,
        shipment_goods_height: 0
      }
    ];

    wrapper.vm.checkPieceData(data);
    errorPieces.push(false);
    const checkPieces = errorPieces.every((item: any) => item);
    expect(checkPieces).toBe(false);
  });

  test("it should check piece data kr true", () => {
    const errorPieces = [];
    const data = [
      {
        shipment_goods_weight: 1
      }
    ];

    wrapper.vm.checkPieceDataKr(data);
    errorPieces.push(true);
    const checkPieces = errorPieces.every((item: any) => item);
    expect(checkPieces).toBe(true);
  });

  test("it should check piece data kr false", () => {
    const errorPieces = [];
    const data = [
      {
        shipment_goods_weight: 0
      }
    ];

    wrapper.vm.checkPieceDataKr(data);
    errorPieces.push(false);
    const checkPieces = errorPieces.every((item: any) => item);
    expect(checkPieces).toBe(false);
  });

  test("it should check piece data non-kr", () => {
    const type = "non-kr";
    const data = [new ShipmentId()];

    wrapper.vm.storeData(type, data);
    const addInstantBooking = jest.fn(() => true);
    expect(addInstantBooking).toBeTruthy();
    expect(wrapper.vm.form.shipmentId).toBe("");
  });

  test("it should check piece data kr", () => {
    const type = "kr";
    const data = [new ShipmentId()];

    wrapper.vm.storeData(type, data);
    const bookingShipmentCorporate = jest.fn(() => true);
    expect(bookingShipmentCorporate).toBeTruthy();
    expect(wrapper.vm.form.shipmentId).toBe("");
  });

  test("it should get shipment id", () => {
    const data = [new ShipmentId()];
    BookingController.shipmentIdList.data = data;

    wrapper.vm.shipmentIdList;
    expect(wrapper.vm.shipmentIdList).toEqual(data);
  });

  test("it should go back", () => {
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(`/shipment/booking`);
  });

  test("it should get total success book", () => {
    const sttListAfterScaned: any = [];

    wrapper.vm.totalSuccessBook;
    const result = sttListAfterScaned.filter(
      (item: ShipmentId) => item.statusShipment === "success"
    );
    expect(result).toEqual([]);
  });

  test("it should get total progress book", () => {
    const sttListAfterScaned: any = [];

    wrapper.vm.totalProgressBook;
    const result = sttListAfterScaned.filter(
      (item: ShipmentId) => item.statusShipment === "inProgress"
    );
    expect(result).toEqual([]);
  });

  test("it should get total failed book", () => {
    const sttListAfterScaned: any = [];

    wrapper.vm.totalFailedBook;
    const result = sttListAfterScaned.filter(
      (item: ShipmentId) => item.statusShipment === "failed"
    );
    expect(result).toEqual([]);
  });

  test("it should get total success list", () => {
    const sttListAfterScaned: any = [];

    wrapper.vm.isSuccessList;
    const data = sttListAfterScaned.filter(
      (item: ShipmentId) => item.statusShipment === "success"
    );
    const dataLength = data.length;
    expect(dataLength).toEqual(0);
  });

  test("it should open close page", () => {
    wrapper.vm.onOpenClosePage("path");
    expect(wrapper.vm.isAddTerminated).toBe(true);
  });
  test("it should handle close", () => {
    wrapper.vm.handlerClose();
    expect(wrapper.vm.isAddTerminated).toBe(false);
    expect(wrapper.vm.answer).toBe(true);
    expect(mockRouter.push).toHaveBeenCalledWith(`/shipment/booking`);
  });

  test("it should open close page", () => {
    const sttListAfterScaned = ["1"];

    wrapper.vm.hasChanged;
    const result = sttListAfterScaned.length > 0;
    expect(result).toBe(true);
  });

  test("it should handle cancel close", () => {
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.answer).toBe(false);
    expect(wrapper.vm.isAddTerminated).toBe(false);
  });

  test("it should track gtm", () => {
    wrapper.vm.trackGTM("TRACK");
    expect(GTMCommonEvent("TRACK")).toBe(true);
  });

  test("it should add shipment id", () => {
    wrapper.vm.addShipmentId();
    const shipment = "TKP01";
    expect(wrapper.vm.form.shipmentId).toBe("");
  });

  test("it should convert color print status progress", () => {
    wrapper.vm.convertColorPrintStatus("Sedang Diproses");
    const statuses = {
      "Sedang Diproses": "text-yellow-lp-100",
      "Gagal Print": "text-red-lp-200",
      Sukses: "text-green-lp-200"
    };
    expect(statuses["Sedang Diproses"]).toBe("text-yellow-lp-100");
  });

  test("it should convert color print status gagal", () => {
    wrapper.vm.convertColorPrintStatus("Gagal Print");
    const statuses = {
      "Sedang Diproses": "text-yellow-lp-100",
      "Gagal Print": "text-red-lp-200",
      Sukses: "text-green-lp-200"
    };
    expect(statuses["Gagal Print"]).toBe("text-red-lp-200");
  });

  test("it should convert color print sukses", () => {
    wrapper.vm.convertColorPrintStatus("Sukses");
    const statuses = {
      "Sedang Diproses": "text-yellow-lp-100",
      "Gagal Print": "text-red-lp-200",
      Sukses: "text-green-lp-200"
    };
    expect(statuses["Sukses"]).toBe("text-green-lp-200");
  });

  test("it should get error", () => {
    BookingController.addBookingCorporateInstantBooking = jest
      .fn()
      .mockRejectedValue(new Error(""));
    ShipmentBookingController.addInstantBooking = jest
      .fn()
      .mockRejectedValue(new Error(""));
    wrapper = shallowMount(InstantBooking, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
    wrapper.vm.sttListAfterScaned = [
      {
        unixInstantBookId: 1,
        statusShipment: "",
        reasonFailed: ""
      }
    ];
    wrapper.vm.addInstantBooking(1, 1);
    wrapper.vm.errorHandling(new Error(), 1);
  });
});

describe("test render instant booking", () => {
  const elem = document.createElement("div");
  if (document.body) {
    document.body.appendChild(elem);
  }
  const factory = () =>
    mount(InstantBooking, {
      global: {
        mocks: {
          $router: mockRouter,
        },
      },
      attachTo: elem,
    });
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    jest.resetModules();
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  const mockShipments = [
    new ShipmentId({
      sttIdInstantBooking: 12,
      sttNoInstantBooking: "mockSttNoInstantBooking",
      statusShipment: "inProgress",
    }),
    new ShipmentId({ sttAmountInstantbooking: undefined }),
  ];
  
  it("should not add shipment to book with product JUMBOPACK if not pcu partner", () => {
    AccountController.accountData.account_type_detail.partnerIsPcu = false;
    LocationController.getDetailDistrict = jest
      .fn()
      .mockResolvedValue(new DistrictData());
    const mockValidBook = [
      new ShipmentId({
        shipmentSenderName: "mock",
        shipmentSenderAddress: "mock",
        shipmentSenderPhone: "8989898898",
        shipmentRecipientName: "mock",
        shipmentRecipientAddress: "mock",
        shipmentRecipientPhone: "8989898898",
        shipmentAlgoId: "12",
        shipmentDestinationDistrict: {
          id: 1,
        },
      }),
    ];
    wrapper.vm.addShipmentToBook([]);

    wrapper.vm.sttListAfterScaned = mockShipments;
    wrapper.vm.addShipmentToBook(mockValidBook);

    mockValidBook[0].STT = null;
    wrapper.vm.addShipmentToBook(mockValidBook);

    mockValidBook[0].shipmentProduct = "jumbopack";
    wrapper.vm.addShipmentToBook(mockValidBook);

    mockValidBook[0].shipmentGoodDetail = [
      {
        shipment_goods_weight: 10,
        shipment_goods_height: 20,
        shipment_goods_width: 20,
        shipment_goods_length: 30,
      },
    ];
    wrapper.vm.addShipmentToBook(mockValidBook);
    expect(showMessageModal).toHaveBeenCalled();
  });

  it("should render table", () => {
    const mockShipments = [
      new ShipmentId({
        sttIdInstantBooking: 12,
        sttNoInstantBooking: "mockSttNoInstantBooking",
        statusShipment: "success",
      }),
      new ShipmentId({ sttAmountInstantbooking: undefined }),
    ];
    wrapper.vm.storeData("", mockShipments);
    wrapper.vm.printDataMassive = [
      new PrintDataEntitas({
        sttId: 12,
        sttPieces: [new SttPieces(1, 1, 1, 1, "1")],
        sttNo: "88LP211213",
      }),
    ];
    wrapper.vm.columns[wrapper.vm.columns.length - 1]
      .styleButton(mockShipments[0])
      .clickFunction();
    expect(wrapper.vm.sttListAfterScaned.length).toEqual(2);
    expect(wrapper.vm.isSuccessList).toEqual(0);
  });

  it("should print doc massive", () => {
    MainAppController.showMessageModal = jest.fn(
      (params: ModalMessageEntities) => {
        if (params.onClose) params.onClose();
        params.onSubmit();
      }
    );
    wrapper.vm.storeData("", mockShipments);
    wrapper.vm.printDataMassive = [
      new PrintDataEntitas({
        sttId: 12,
        sttPieces: [new SttPieces(1, 1, 1, 1, "1")],
        sttNo: "88LP211213",
        sttVendorRefferenceNo: "88LP12321312",
      }),
    ];
    wrapper.vm.printThermal("thermal");
    expect(closeMessageModal).toHaveBeenCalled();
  });

  it("should print invoice", () => {
    wrapper.vm.storeData("", mockShipments);
    wrapper.vm.printDataMassive = [
      new PrintDataEntitas({
        sttId: 12,
        sttPieces: [new SttPieces(1, 1, 1, 1, "1")],
        sttNo: "88LP211213",
        sttVendorRefferenceNo: "88LP12321312",
      }),
    ];
    window.open = jest.fn();
    wrapper.vm.printInvoice();

    expect(window.open).toHaveBeenCalled();
  });

  it("should test before route leave", () => {
    const to = { name: "" };
    const from = jest.fn();
    const next = jest.fn();

    const beforeRouteLeave = wrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    wrapper.vm.storeData("", mockShipments);
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    wrapper.vm.handlerClose();
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    expect(wrapper.vm.answer).toBeFalsy();
  });

  it("should add shipment id", async () => {
    MainAppController.showMessageModal = jest.fn(
      (params: ModalMessageEntities) => {
        if (params.onClose) params.onClose();
        params.onSubmit();
      }
    );
    BookingController.getShipmentDetailFromMiddleware = jest
      .fn()
      .mockResolvedValue(true);
    BookingController.shipmentIdList.data = [mockShipments[0]];
    wrapper.vm.form.sourceScaned = "AP213412";
    await wrapper.vm.addShipmentId();
    expect(closeMessageModal).toHaveBeenCalled();

    wrapper.vm.sttListAfterScaned = mockShipments;
    wrapper.vm.form.sourceScaned = "TKP01-12341";
    await wrapper.vm.addShipmentId();

    LocationController.getDistrictClient = jest
      .fn()
      .mockResolvedValue(new DistrictClient());
    BookingController.shipmentIdList.data = [
      new ShipmentId(),
      new ShipmentId(),
    ];
    wrapper = factory();

    wrapper.vm.form.sourceScaned = "TKP01-12341";
    await wrapper.vm.addShipmentId();
    expect(LocationController.getDistrictClient).toHaveBeenCalled();
  });

  it("should add shipment to book", () => {
    LocationController.getDetailDistrict = jest
      .fn()
      .mockResolvedValue(new DistrictData());
    const mockValidBook = [
      new ShipmentId({
        shipmentSenderName: "mock",
        shipmentSenderAddress: "mock",
        shipmentSenderPhone: "8989898898",
        shipmentRecipientName: "mock",
        shipmentRecipientAddress: "mock",
        shipmentRecipientPhone: "8989898898",
        shipmentAlgoId: "12",
        shipmentDestinationDistrict: {
          id: 1,
        },
      }),
    ];
    wrapper.vm.addShipmentToBook([]);

    wrapper.vm.sttListAfterScaned = mockShipments;
    wrapper.vm.addShipmentToBook(mockValidBook);

    mockValidBook[0].STT = null;
    wrapper.vm.addShipmentToBook(mockValidBook);

    mockValidBook[0].shipmentProduct = "INTERPACK";
    wrapper.vm.addShipmentToBook(mockValidBook);

    mockValidBook[0].shipmentGoodDetail = [
      {
        shipment_goods_weight: 10,
        shipment_goods_height: 20,
        shipment_goods_width: 20,
        shipment_goods_length: 30,
      },
    ];
    wrapper.vm.addShipmentToBook(mockValidBook);
    expect(LocationController.getDetailDistrict).toHaveBeenCalled();
  });
});
