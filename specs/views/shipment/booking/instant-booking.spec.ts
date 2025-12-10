/* eslint-disable @typescript-eslint/camelcase */
import { mount, config, shallowMount, VueWrapper } from "@vue/test-utils";
import InstantBookingIndex from "@/app/ui/views/shipment/booking/instant-booking/index.vue";
import InstantBooking from "@/app/ui/views/shipment/booking/instant-booking/create.vue";
import TableInstantBooking from "@/app/ui/views/shipment/booking/instant-booking/table-instant-booking/table.vue";
import DetailInstantBooking from "@/app/ui/views/shipment/booking/instant-booking/detail.vue";
import { ShipmentId, ShipmentIdSTT } from "@/domain/entities/Booking";
import { InstantBookingController } from "@/app/ui/controllers/InstantBookingController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { closeMessageModal, showMessageModal } from "../../../mocks/controllers/main-app-controller";
import CreateInstantBooking from "@/app/ui/views/shipment/booking/instant-booking/create.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { DetailInstantBookingListData } from "@/domain/entities/InstantBooking";

// hide warn
config.global.config.warnHandler = () => "";

const getDetail = jest.fn();
const setInstantBookingList = jest.fn();
const getShipmentIdList = jest.fn().mockResolvedValue([]);
const setSttToBeBook = jest.fn();
const createSession = jest.fn().mockResolvedValue(1);
const addShipmentBooking = jest.fn().mockResolvedValue({
  sttNumber: "MOCK",
  sttId: 1
});
const updateSession = jest.fn().mockResolvedValue(true);
const finishSessionInstantBooking = jest.fn().mockResolvedValue(true);
const renewPrefixList = jest.fn().mockResolvedValue(true);

jest.mock("@/app/ui/controllers/ShipmentBookingController", () => ({
  ShipmentBookingController: {
    addShipmentBooking: () => addShipmentBooking()
  }
}));

jest.mock("@/app/ui/controllers/InstantBookingController", () => ({
  InstantBookingController: {
    instantBookingDetail: {
      ibId: 0,
      ibPosId: 0,
      ibPosName: "",
      ibOriginCityId: "",
      ibOriginCityName: "",
      ibIsFinish: false,
      ibCreatedBy: 0,
      ibCreatedName: "",
      ibCreatedAt: "0001-01-01T00:00:00Z",
      bookingSuccess: ['stt1', 'stt2'],
      bookingFailed: [],
      totalShipmentId: 0,
      totalBookingSuccess: 0,
      totalBookingFailed: 0
    },
    setSttToBeBook: () => setSttToBeBook(),
    shipmentIdList: { pagination: { page: 1, limit: 15 }, data: [] },
    getDetail: () => getDetail(),
    isLoading: false,
    isError: false,
    errorCause: "",
    setInstantBookingList: () => setInstantBookingList(),
    sttToBeBook: [],
    getShipmentIdList: () => getShipmentIdList(),
    createSession: () => createSession(),
    updateSession: () => updateSession(),
    finishSessionInstantBooking: () => finishSessionInstantBooking(),
    renewPrefixList: () => renewPrefixList()
  }
}));

jest.mock("@/app/ui/controllers/ListSttController", () => ({
  ListSttController: {
    resiListData: [],
    getListStt: jest.fn(),
    setResiListData: jest.fn()
  }
}));

jest.mock("@/app/ui/controllers/AccountController", () => ({
  AccountController: {
    accountData: {
      account_type: "",
      account_type_detail: {
        company_name: ""
      },
      account_location: {
        city_code: "",
        city_name: ""
      }
    }
  }
}));

const detail: ShipmentId = {
  shipmentRecipientPhoneCode: "",
  shipmentRecipientPhoneFlag: "",
  shipmentSenderPhoneCode: "",
  shipmentSenderPhoneFlag: "",
  shipmentAlgoId: "12",
  shipmentId: "",
  shipmentBookingId: "",
  shipmentProduct: "INTERPACK",
  shipmentOriginCity: "mock",
  shipmentOriginDistrict: "mock",
  shipmentDestinationCity: "mock",
  shipmentDestinationDistrict: { id: 1 },
  shipmentSenderName: "",
  shipmentSenderAddress: "mock",
  shipmentSenderPhone: "mock",
  shipmentRecipientName: "mock",
  shipmentRecipientAddress: "mock",
  shipmentRecipientPhone: "mock",
  shipmentCommodityId: 0,
  shipmentCommodityCode: "mock",
  shipmentCommodityName: "mock",
  shipmentCommodityDocumentSurcharge: "mock",
  shipmentCommodityHsCode: "mock",
  shipmentGoodsStatus: "mock",
  shipmentInsurance: "mock",
  shipmentGoodsPriceEstimation: 0,
  shipmentNpwpNumber: "mock",
  shipmentGoodDetail: [],
  shipmentIsCod: false,
  shipmentAbleToCod: false,
  shipmentIsWoodpacking: false,
  shipmentAbleToWoodpacking: false,
  shipmentPacketId: 0,
  shipmentChargeableWeight: 0,
  customerName: "mock",
  isAdjustable: false,
  maxAdjustable: false,
  STT: null,
  isDO: false,
  piecePerPack: false,
  nextCommodity: "mock",
  codAmount: 0,
  codFee: 0,
  postalCodeDestination: ""
};

const data = [
  {
    shipmentAlgoId: "12",
    shipmentProduct: "",
    shipmentOriginCity: "",
    shipmentOriginDistrict: "",
    shipmentDestinationCity: "",
    shipmentDestinationDistrict: { id: 1 },
    shipmentSenderName: "mock",
    shipmentSenderAddress: "mock",
    shipmentSenderPhone: "mock",
    shipmentRecipientName: "mock",
    shipmentRecipientAddress: "mock",
    shipmentRecipientPhone: "mock"
  }
];

beforeEach(() => {
  MainAppController.messageEntities = new ModalMessageEntities({
    title: "Konfirmasi Pembuatan Booking sss",
    message:
      "Pastikan kembali, seluruh detail Instant Booking Shipment sudah benar dan sesuai.",
    textCancel: "Kembali",
    textSuccess: "Booking",
    onSubmit: "",
    onClose: {},
    image: "are-you-sure"
  });
});

describe("Test Instant Booking Index", () => {
  const factory = () => mount(InstantBookingIndex);
  it("should call get detail when mounted", () => {
    InstantBookingController.isError = true;
    factory();
    expect(getDetail).toBeCalled();
    InstantBookingController.isError = false;
  });
  it("should render CreateInstantBooking", () => {
    InstantBookingController.instantBookingDetail.ibIsFinish = true;
    factory();
    expect(CreateInstantBooking).toBeDefined();
  });
  it("should render DetailInstantBooking", () => {
    InstantBookingController.instantBookingDetail.ibIsFinish = false;
    factory();
    expect(DetailInstantBooking).toBeDefined();
  });
});

describe("Test create form instant booking", () => {
  const wrapper = mount(InstantBooking);
  const $router = {
    push: jest.fn(),
  };
  const factory = () => mount(InstantBooking, {
    global: {
      mocks: {
        $router
      }
    }
  });
  it("should render create form instant booking page", () => {
    const wrapper = factory();
    expect(wrapper.html()).toContain("Instant Booking Shipment");
    expect(wrapper.html()).toContain("Kota Asal");
    expect(wrapper.html()).toContain("Nama POS");
    expect(wrapper.html()).toContain("Tanggal Booking");
    expect(wrapper.html()).toContain("Shipment ID/Booking ID");
  });
  it("should call router.push", async () => {
    const wrapper = factory();
    InstantBooking.beforeRouteLeave.call(wrapper.vm , "to", "from", jest.fn()); 
    await wrapper.find('img').trigger('click');
    expect($router.push).toHaveBeenCalled();
  })
  it("should trigger leave page", async () => {
    const wrapper = shallowMount(InstantBooking);
    wrapper.findComponent('detail-layout-stub').vm.$emit('leave-page');
    InstantBooking.beforeRouteLeave.call(wrapper.vm , "to", "from", jest.fn()); 
    expect(wrapper.vm.answerLeavingPage).toBeTruthy();
  })
  it("should set form.shipmentId from input value", async () => {
    const wrapper = factory();
    wrapper.find('#instant_booking_input_shipment_id').setValue("TKP01");
    wrapper.vm.fetchShipmentId();
    expect(wrapper.vm.form.shipmentId);
  })
  it("should set form.shipmentId from input value", async () => {
    const wrapper = factory();
    wrapper.find('#instant_booking_input_shipment_id').setValue("TKP01");
    InstantBookingController.setSttToBeBook(detail);
    wrapper.vm.fetchShipmentId();
    wrapper.vm.checkPieceData([]);
    expect(wrapper.vm.form.shipmentId);
  })
  it("should set messageShipment from shipmentId", async () => {
    const wrapper = factory();
    wrapper.find('#instant_booking_input_shipment_id').setValue("TKP01");
    wrapper.vm.fetchShipmentId();
    expect(wrapper.vm.messageShipment).toBe("dilakukan dengan Kurir Rekomendasi.");
    wrapper.find('#instant_booking_input_shipment_id').setValue("B1");
    wrapper.vm.fetchShipmentId();
    expect(wrapper.vm.messageShipment).toBe("berupa Shipment Bukalapak.");
    wrapper.find('#instant_booking_input_shipment_id').setValue("AP");
    wrapper.vm.fetchShipmentId();
    expect(wrapper.vm.messageShipment).toBe("berupa Shipment Favorite.");
    wrapper.find('#instant_booking_input_shipment_id').setValue("");
    wrapper.vm.fetchShipmentId();
    expect(wrapper.vm.messageShipment).toBe("");
  })
  test("should showMessageModal", () => {
    MainAppController.showMessageModal = jest.fn();
    wrapper.vm.onProcessBook(detail);
    expect(setSttToBeBook).toBeCalled();
    expect(MainAppController.showMessageModal).toHaveBeenCalled();
  
    wrapper.vm.onProcessBook(detail);
    expect(MainAppController.showMessageModal).toHaveBeenCalled();
    detail.shipmentSenderName = "mock";

    detail.shipmentGoodDetail = [{
      shipment_goods_weight: 1,
      shipment_goods_length: 1,
      shipment_goods_width: 1,
      shipment_goods_height: 1
    }];
    LocationController.getDetailDistrict = jest.fn().mockResolvedValue({originListZipCode: ''});
    wrapper.vm.onProcessBook(detail);
    expect(MainAppController.showMessageModal).toHaveBeenCalled();

    LocationController.getDetailDistrict = jest.fn().mockResolvedValue({originListZipCode: 'mock'});
    wrapper.vm.onProcessBook(detail);
    expect(MainAppController.showMessageModal).toHaveBeenCalled();

    InstantBookingController.sttToBeBook.push(detail);
    const instantBooking = mount(InstantBooking);
    instantBooking.vm.onProcessBook(detail);
    expect(MainAppController.showMessageModal).toHaveBeenCalled();
  });
});

describe("Test detail list instant booking", () => {
  jest.useFakeTimers()
  const wrapper = mount(InstantBooking);
  test("should render table list instant booking", () => {
    expect(wrapper.vm.instantBookingList).toBeDefined();
    expect(wrapper.vm.messageShipment).toBeDefined();
    expect(wrapper.vm.validationPrefixShipment).toBeDefined();
    expect(wrapper.vm.messageShipment).toBeDefined();
  });
  test("should set data to table list instant booking", () => {
    wrapper.vm.onProcessBook(detail);
    expect(setSttToBeBook).toBeCalled();
  });
  test("call get shipment ID List", () => {
    wrapper.vm.fetchShipmentId();
    expect(getShipmentIdList).toBeCalled();
  });
  test("call add shipment to book", () => {
    wrapper.vm.addShipmentToBook(data);
    expect(getShipmentIdList).toBeCalled();
  });

  test("call add shipment to book if data is empty", () => {
    const data: any = [];
    wrapper.vm.addShipmentToBook(data);
    expect(showMessageModal).toBeCalled();
  });

  test("call api to create booking with 3 steps: create session, create booking, & update session", async () => {
    jest.setTimeout(30000);
    InstantBookingController.sttToBeBook = [ 
      new ShipmentId({
        shipmentBookingId: "",
        shipmentId: "",
        shipmentAlgoId: "MOCK",
        shipmentProduct: "mock",
        shipmentOriginCity: "mock",
        shipmentOriginDistrict: "mock",
        shipmentDestinationCity: "mock",
        shipmentDestinationDistrict: { id: 1 },
        shipmentSenderName: "mock",
        shipmentSenderAddress: "mock",
        shipmentSenderPhone: "mock",
        shipmentRecipientName: "mock",
        shipmentRecipientAddress: "mock",
        shipmentRecipientPhone: "mock",
        shipmentCommodityId: 0,
        shipmentCommodityCode: "mock",
        shipmentCommodityName: "mock",
        shipmentCommodityDocumentSurcharge: "mock",
        shipmentCommodityHsCode: "mock",
        shipmentGoodsStatus: "mock",
        shipmentInsurance: "mock",
        shipmentGoodsPriceEstimation: 0,
        shipmentNpwpNumber: "mock",
        shipmentGoodDetail: [
          {
            shipment_goods_weight: 1,
            shipment_goods_length: 1,
            shipment_goods_width: 1,
            shipment_goods_height: 1
          }
        ],
        shipmentIsCod: false,
        shipmentAbleToCod: false,
        shipmentIsWoodpacking: false,
        shipmentAbleToWoodpacking: false,
        shipmentPacketId: 0,
        shipmentChargeableWeight: 0,
        customerName: "mock",
        isAdjustable: false,
        maxAdjustable: false,
        STT: new ShipmentIdSTT(),
        isDO: false,
        piecePerPack: false,
        nextCommodity: "mock",
        codAmount: 0,
        codFee: 0,
        shipmentRecipientPhoneCode: "",
        shipmentRecipientPhoneFlag: "",
        shipmentSenderPhoneCode: "",
        shipmentSenderPhoneFlag: "",
        postalCodeDestination: "",
      })
    ];
    const wrapperTable = mount(TableInstantBooking);
    wrapperTable.vm.origin
    wrapperTable.vm.onSave();
    expect(createSession).toBeCalled();
  });
});

describe("Test detail instant booking", () => {
  const factory = () => mount(DetailInstantBooking);
  it("should render detail instant booking page", async () => {
    const wrapper = factory();
    await wrapper.find('#instant_booking_button_submit_finish_session').trigger('click');
    expect(wrapper.text()).toContain("Instant Booking Shipment");
    expect(wrapper.text()).toContain("Kota Asal");
    expect(wrapper.text()).toContain("Nama POS");
    expect(wrapper.text()).toContain("Tanggal Booking");
    expect(wrapper.text()).toContain("Total Shipment ID");
    expect(wrapper.text()).toContain("Total Booking Berhasil");
    expect(wrapper.text()).toContain("Total Booking Gagal");
    expect(wrapper.text()).toContain("Booking Berhasil");
    expect(wrapper.text()).toContain("Booking Gagal");
  });
  it('should call getDetail when try again', async () => {
    InstantBookingController.isError = true;
    InstantBookingController.instantBookingDetail.ibCreatedAt = '';
    const wrapper = factory();
    // await wrapper.find('span').trigger('click');
    expect(getDetail).toBeCalled();
    InstantBookingController.isError = false;
  })
  // test("togglePanel method", async () => {
  //   InstantBookingController.finishSessionInstantBooking = jest.fn().mockResolvedValue(false);
  //   const wrapper = factory();
  //   await wrapper.find('#instant_booking_button_submit_finish_session').trigger('click');
  //   wrapper.vm.togglePanel("");
  //   expect(wrapper).toBeTruthy();
  // });
  test("onPrintThermal method", () => {
    AccountController.accountData.account_type = "partner";
    BookingController.generatePrintThermal = jest.fn().mockResolvedValue(['stt1', 'stt2']);
    const wrapper = factory();
    wrapper.vm.onPrint("thermal");
    expect(wrapper).toBeTruthy();
  });
  test("onPrintBasic method", () => {
    AccountController.accountData.account_type = "";
    const wrapper = factory();
    wrapper.vm.onPrint("basic");
    expect(wrapper).toBeTruthy();
  });
  test("onPrintThermalPdf method", () => {
    BookingController.generatePrintThermal = jest.fn();
    const wrapper = factory();
    wrapper.vm.onPrint("thermal-pdf");
    expect(wrapper).toBeTruthy();
  });
  test("onPrintReceipt method", () => {
    const wrapper = factory();
    wrapper.vm.onPrintReceipt();
    expect(wrapper).toBeTruthy();
  });
  test("goBack method", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(wrapper).toBeTruthy();
  });
});

describe("Test table instant booking", () => {
  const factory = () =>
    mount(TableInstantBooking, {
      global: {
        mocks: {
          instantBookingList: ["ACASUC2A", "AGEPJBKX"]
        }
      }
    });
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should show pop up delete form", () => {
    wrapper.vm.onShowDelete();

    expect(wrapper.vm.showDeletePrefix).toBe(true);
    expect(wrapper.vm.errorPrefixDelete).toBe("");
  });

  it("should hide pop up delete form", () => {
    wrapper.vm.onCloseDelete();

    expect(wrapper.vm.showDeletePrefix).toBe(false);
    expect(wrapper.vm.prefixListTrash).toEqual([]);
    expect(wrapper.vm.prefixToDelete).toBe("");
    expect(wrapper.vm.prefixSuccessDelete).toBe("");
  });

  it("should validate prefix", () => {
    wrapper.vm.onValidateDeletePrefix("ACASUC2A");
    expect(wrapper.vm.prefixToDelete).toBe("ACASUC2A");

    wrapper.vm.onValidateDeletePrefix("MOCK");
    expect(renewPrefixList).toHaveBeenCalled()
  });

  it("should delete prefix", () => {
    wrapper.vm.ondeletePrefixNumber();

    expect(wrapper.vm.errorPrefixDelete).toBe("");
    expect(wrapper.vm.prefixSuccessDelete).toBe("");

    const indexPrefix = 2;
    expect(wrapper.vm.instantBookingList.splice(indexPrefix, 1)).toBeTruthy();
  });

  it("should update session", () => {
    wrapper.vm.updateSession(1, { success: 1, failed: 0 }, [
      new DetailInstantBookingListData(),
    ]);
    wrapper.vm.updateSession(1, { success: 1, failed: 1 }, [
      new DetailInstantBookingListData(),
    ]);
    wrapper.vm.updateSession(1, { success: 0, failed: 1 }, [
      new DetailInstantBookingListData(),
    ]);
    expect(showMessageModal).toHaveBeenCalled()
  })

  it("should get detail when success create booking", () => {
    wrapper.vm.onSuccessCreateBooking()
    expect(getDetail).toHaveBeenCalled()
    expect(closeMessageModal).toHaveBeenCalled()
  })
});
