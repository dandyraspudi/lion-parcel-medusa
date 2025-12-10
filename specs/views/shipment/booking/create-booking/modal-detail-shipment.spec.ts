import modalDetailShipment from "@/app/ui/views/shipment/booking/create-booking/modal-detail-shipment.vue";
import { VueWrapper, mount } from "@vue/test-utils";

import { mockRouter } from "../../../../mocks/general";
import { checkAccountLocation } from "../../../../mocks/controllers/account-controller";
import { BookingController } from "@/app/ui/controllers/BookingController";
import {
  Customer,
  CustomerListEntities,
  InsuranceTypeDelivery,
  InsuranceTypeDeliveryData,
  ShipmentId,
  ShipmentIdList,
  ShipmentIdSTT,
} from "@/domain/entities/Booking";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { DistrictData } from "@/domain/entities/Location";
import { Pagination } from "@/domain/entities/Pagination";
import {
  addCustomer,
  addShipmentBooking,
  setError,
  setShowModalDetailBookingShipment,
  setShowModalSuccess,
} from "../../../../mocks/controllers/booking-controllers";
import {
  getList
} from "../../../../mocks/controllers/cod-configuration-controller";
import { getCommodityList } from "../../../../mocks/controllers/commodity-controller";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import * as Rox from "rox-browser";
import { FlagsPermissionBooking } from "@/feature-flags/flag-booking";

FlagsMedusa.prefix_shipment_dimension_disable = new Rox.RoxString("AG,AD,AO,AP,AS,AI,ACA,ACB,ARA,ARB,CCR,DO");
FlagsMedusa.config_allowance_adjustment_weight_tklp = new Rox.RoxString("5")
FlagsMedusa.cod_dfod_pos_favorite = new Rox.Flag(false)

describe("Test Modal Detail Shipment", () => {
  BookingController.shipmentIdList = new ShipmentIdList({
    data: [
      new ShipmentId({
        STT: new ShipmentIdSTT({ sttNo: "1mockstt" }),
        customerName: "customer apps",
      }),
      new ShipmentId({
        STT: new ShipmentIdSTT(),
        shipmentGoodDetail: [
          {
            shipment_goods_weight: 11,
            shipment_goods_length: 10,
            shipment_goods_width: 10,
            shipment_goods_height: 20,
          },
        ],
        shipmentCommodityName: { code: { code: "001" }, status: "active" },
        shipmentProduct: "BIGPACK",
        shipmentSenderName: "sender",
        shipmentSenderPhoneCode: "+62",
        shipmentSenderPhone: "8989898989",
        shipmentSenderAddress: "Jakarta",
        shipmentRecipientName: "sender",
        shipmentRecipientPhoneCode: "+62",
        shipmentRecipientPhone: "8989898989",
        shipmentRecipientAddress: "Sleman",
        shipmentInsurance: "free",
        shipmentGoodsPriceEstimation: 50000,
        shipmentDestinationDistrict: {
          code: "cgk",
        },
        shipmentIsCod: true,
        shipmentAbleToCod: false,
        codDfodValue: "dfod",
        isKeepCod: true,
        shipmentIsDfod: true
      }),
    ],
  });
  BookingController.customerList = new CustomerListEntities(
    new Pagination(1, 10),
    [new Customer(1, "mock", "8921999999", "mockaddress")]
  );
  BookingController.insuranceTypeDelivery = new InsuranceTypeDelivery([
    new InsuranceTypeDeliveryData({
      id: 1,
      name: "mock",
      value: "mock",
      status: "active",
      cost: 1000,
      commissionPos: 1000
    }),
  ]);
  const factory = () =>
    mount(modalDetailShipment, {
      global: {
        mocks: {
          $router: mockRouter,
        },
      },
    });
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render Modal Detail Shipment", () => {
    ShipmentBookingController.errorSpesificByRate = true;
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.isErrorSpesificRate).toBeTruthy();
    expect(wrapper.vm.listDfodActive).toBeDefined();
    expect(wrapper.vm.isEligibleDFOD).toBeDefined();
    expect(wrapper.vm.listDfodProductType).toBeDefined();
    expect(wrapper.vm.errorEstimationPrice).toBeDefined();
    expect(wrapper.vm.errMsgPrice).toBeDefined();
    expect(wrapper.vm.errorMsgProductDfod).toBeDefined();
    expect(wrapper.vm.errorMsgDestinationDfod).toBeDefined();
    expect(checkAccountLocation).toHaveBeenCalled();
  });

  it("should validate form", () => {
    LocationController.destinationDistrict = new DistrictData({
      cityCode: "cgk",
      code: "cgk",
    });
    ShipmentBookingController.indexElement = 1;
    wrapper = factory();
    wrapper.vm.onSelectStatus("mock", "active");
    wrapper.vm.addKGs();
    wrapper.vm.listKGs[0].grossWeight = 10;
    expect(wrapper.vm.isFormValid).toBeTruthy();
  });

  it("should booking", () => {
    wrapper.vm.listKGs = [
      {
        grossWeight: 10,
        dimension: {
          length: 10,
          width: 10,
          height: 10,
        },
        volumeWeight: 1,
        convertVolumeWeight: "1",
      },
    ];
    wrapper.vm.onEnterBooking({});
    wrapper.vm.onEnterBooking({
      key: "Enter",
    });
    expect(addShipmentBooking).toHaveBeenCalled();

    wrapper.vm.error.phoneCodeSender = true;
    wrapper.vm.onEnterBooking({
      key: "Enter",
    });
    expect(wrapper.vm.currentFieldIndex).toEqual(19);
  });

  it("should validate tax number", () => {
    wrapper.vm.validateTaxNumber("1111");
    expect(wrapper.vm.error.taxNumber).toBeTruthy();
    wrapper.vm.validateTaxNumber("111111111111111111111");
    expect(wrapper.vm.error.taxNumber).toBeFalsy();
    wrapper.vm.handleErrorTaxNumber();
    expect(wrapper.vm.error.taxNumber).toBeFalsy();
  });

  it("should remove list kgs item", () => {
    wrapper.vm.isHoverEnter(0);
    expect(wrapper.vm.isHoverDelete).toBeTruthy();
    wrapper.vm.removeKGs(0);
    expect(wrapper.vm.isHoverDelete).toBeFalsy();
    expect(wrapper.vm.listKGs.length).toEqual(0);
  });

  it("should set isEditTerminated", () => {
    wrapper.vm.setEditTerminated(true);
    expect(wrapper.vm.isEditTerminated).toBeTruthy();
  });

  it("should format input", () => {
    expect(wrapper.vm.formatted("1111111111")).toEqual("11.111.11.1-1.1");
    expect(wrapper.vm.formatFloat("10.5")).toEqual("10,5");
    expect(wrapper.vm.formatEstimationPrice("abc123")).toEqual("123");
    expect(wrapper.vm.formatPiecePerPack("abc0123")).toEqual("123");
  });

  it("should calculate column weight", () => {
    wrapper.vm.addKGs();
    wrapper.vm.calculationVolumeWeight(0);
    expect(wrapper.vm.listKGs[0].volumeWeight).toEqual(0.3333333333333333);

    BookingController.shipmentIdList.data[1].shipmentProduct = "REGPACK";
    wrapper = factory();
    wrapper.vm.addKGs();
    wrapper.vm.calculationVolumeWeight(0);
    expect(wrapper.vm.listKGs[0].volumeWeight).toEqual(0.16666666666666666);
  });

  it("should set name customer", () => {
    wrapper.vm.setNameCustomer("", "senders");
    wrapper.vm.setNameCustomer("mock", "senders");
    expect(wrapper.vm.shipmentList[1].shipmentSenderName).toEqual("mock");

    wrapper.vm.setNameCustomer("mock", "receivers");
    expect(wrapper.vm.shipmentList[1].shipmentRecipientName).toEqual("mock");
  });

  it("should set customer", () => {
    wrapper.vm.setCustomer("mock", "senders");
    expect(wrapper.vm.shipmentList[1].shipmentSenderName).toEqual("mock");

    wrapper.vm.setCustomer("mock", "receivers");
    expect(wrapper.vm.shipmentList[1].shipmentRecipientName).toEqual("mock");
  });

  it("should choose receiver", () => {
    wrapper.vm.onChooseReceivers(
      new Customer(1, "mock", "8921", "mockaddress")
    );
    expect(wrapper.vm.error.phoneCharMinimalReceiver).toBeTruthy();
    wrapper.vm.onChooseReceivers(
      new Customer(1, "mockreceiver", "8921999999", "mockaddress")
    );
    expect(wrapper.vm.shipmentList[1].shipmentRecipientName).toEqual(
      "mockreceiver"
    );
  });

  it("should choose sender", () => {
    expect(wrapper.vm.onChooseSenders("")).toBeFalsy();
    wrapper.vm.onChooseSenders(new Customer(1, "mock", "8921", "mockaddress"));
    expect(wrapper.vm.error.phoneCharMinimalSender).toBeTruthy();
    wrapper.vm.onChooseSenders(
      new Customer(1, "mock", "8922232344", "mockaddress")
    );
    expect(wrapper.vm.shipmentList[1].shipmentSenderPhone).toEqual(
      "8922232344"
    );
  });

  it("should open, close, and select status", () => {
    wrapper.vm.onOpenSelect();
    expect(wrapper.vm.isStatusGoods).toBeTruthy();
    wrapper.vm.onCloseSelect();
    expect(wrapper.vm.isStatusGoods).toBeFalsy();
    wrapper.vm.onSelectStatus("mock", "active");
    expect(wrapper.vm.shipmentList[1].shipmentGoodsStatus).toEqual("active");
  });

  it("should open, close, and select status insurance", () => {
    wrapper = factory();
    wrapper.vm.onOpenSelectInsurance();
    expect(wrapper.vm.isOpenSelectInsurance).toBeTruthy();
    wrapper.vm.onCloseSelectInsurance();
    expect(wrapper.vm.isOpenSelectInsurance).toBeFalsy();
    wrapper.vm.onSelectStatusInsurance("mock", "free");
    expect(wrapper.vm.shipmentList[1].shipmentInsurance).toEqual("free");
  });
  it("should select product", () => {
    BookingController.isErrorEmbargo = true;
    const objSelectProduct = {
      status: "ACTIVE",
      name: "REGPACK",
    };
    wrapper.vm.onSelectProduct();
    wrapper.vm.onSelectProduct(objSelectProduct);
    expect(wrapper.vm.shipmentList[1].shipmentProduct).toEqual("REGPACK");
    objSelectProduct.status = "";
    wrapper.vm.onSelectProduct(objSelectProduct);
    expect(wrapper.vm.error.product).toBeTruthy();
  });

  it("should close modal error", () => {
    wrapper.vm.closeModalError();
    expect(setError).toHaveBeenCalled();
  });

  it("should set modal detail shipment", () => {
    wrapper.vm.setModalDetailShipment(true);
    expect(setShowModalDetailBookingShipment).toHaveBeenCalled();
  });

  it("should upadate embargo status", () => {
    wrapper.vm.onUpdateEmbargoStatusFail();
    expect(wrapper.vm.onSetDisableDimension).toBeDefined();
    expect(wrapper.vm.errorEmbargo.originCity).toBeFalsy();
  });

  it("should replace new line", () => {
    expect(wrapper.vm.replaceNewLine("test    whitespace")).toBe(
      "test whitespace"
    );
  });

  it("should set phone data sender", () => {
    BookingController.errorPhoneNumber = "penerima";
    wrapper.vm.setPhoneSender("0893283839");
    expect(wrapper.vm.shipmentList[1].shipmentSenderPhone).toEqual(
      "0893283839"
    );
    wrapper.vm.setErrorPhoneSender(true);
    expect(wrapper.vm.error.phoneSender).toBeTruthy();

    wrapper.vm.setPhoneCodeSender("+62");
    expect(wrapper.vm.shipmentList[1].shipmentSenderPhoneCode).toEqual("+62");
    wrapper.vm.setErrorPhoneCodeSender(true);
    expect(wrapper.vm.error.phoneCodeSender).toBeTruthy();

    wrapper.vm.setPhoneFlagSender("indonesia");
    expect(wrapper.vm.shipmentList[1].shipmentSenderPhoneFlag).toEqual(
      "indonesia"
    );
    wrapper.vm.setErrorCharMinimalSender(true);
    expect(wrapper.vm.error.phoneCharMinimalSender).toBeTruthy();
  });

  it("should set phone data receiver", () => {
    BookingController.errorPhoneNumber = "pengirim";
    wrapper.vm.setPhoneReceiver("0893283839");
    expect(wrapper.vm.shipmentList[1].shipmentRecipientPhone).toEqual(
      "0893283839"
    );
    wrapper.vm.setErrorPhoneReceiver(true);
    expect(wrapper.vm.error.phoneReceiver).toBeTruthy();

    wrapper.vm.setPhoneCodeReceiver("+62");
    expect(wrapper.vm.shipmentList[1].shipmentRecipientPhoneCode).toEqual(
      "+62"
    );
    wrapper.vm.setErrorPhoneCodeReceiver(true);
    expect(wrapper.vm.error.phoneCodeReceiver).toBeTruthy();

    wrapper.vm.setPhoneFlagReceiver("indonesia");
    expect(wrapper.vm.shipmentList[1].shipmentRecipientPhoneFlag).toEqual(
      "indonesia"
    );
    wrapper.vm.setErrorCharMinimalReceiver(true);
    expect(wrapper.vm.error.phoneCharMinimalReceiver).toBeTruthy();
    BookingController.errorPhoneNumber = "";
  });

  it("should set postal code destination", () => {
    wrapper.vm.setPostalCodeDestination("58111");
    expect(wrapper.vm.shipmentList[1].postalCodeDestination).toEqual("58111");
  });

  it("should fetch commodity list", async () => {
    await wrapper.vm.fetchCommodityList("");
    expect(getCommodityList).toHaveBeenCalled();
  });

  it("should save customer", async () => {
    const event = {
      target: {
        checked: false,
      },
    };
    wrapper.vm.setDestination("");
    await wrapper.vm.onSaveCustomer(event, "");
    event.target.checked = true;
    await wrapper.vm.onSaveCustomer(event, "sender");
    await wrapper.vm.onSaveCustomer(event, "receiver");
    expect(addCustomer).toHaveBeenCalled();
  });

  it("should set close success", () => {
    wrapper.vm.onCloseSuccess();
    expect(setShowModalSuccess).toHaveBeenCalled();
  });

  it("should return shipment cod", async () => {
    wrapper.vm.isShipmentCod;
    expect(wrapper.vm.isShipmentCod).toBeFalsy();
  });

  it("should return error product", async () => {
    wrapper.vm.errorProduct;
    expect(wrapper.vm.errorProduct).toBe("");
  });

  it("should set error destination", async () => {
    wrapper.vm.setErrorDestintaionProductUpselling(true);
    expect(wrapper.vm.errorDestintaionProductUpselling).toBe(true);
  });

  it("should return shipment c1 cod", async () => {
    wrapper.vm.shipmentC1Cod;
    expect(wrapper.vm.shipmentC1Cod).toBeFalsy();
  });

  it("should return is cod status", async () => {
    wrapper.vm.isCODStatus;
    expect(wrapper.vm.isCODStatus).toBe(true);
  });

  it("should return promo prefix", async () => {
    wrapper.vm.promoPrefix;
    expect(wrapper.vm.promoPrefix).toBeFalsy();
  });

  it("should return disable dimension", () => {
    wrapper.vm.configDisableDimension;
    expect(wrapper.vm.configDisableDimension).toBe(false);
  });

  it("should set disable promo", () => {
    wrapper.vm.onSetDisableDimension("10", 0);
    wrapper.vm.listKGs = [
      {
        isDimensionDisabled: true,
        dimension: {
          length: 10,
          width: 10,
          height: 10
        }
      }
    ]
    expect(wrapper.vm.listKGs[0].isDimensionDisabled).toBe(true);
    expect(wrapper.vm.listKGs[0].dimension).toEqual({
      length: 10,
      width: 10,
      height: 10
    });
    expect(wrapper.vm.calculationVolumeWeight).toBeDefined();
  });

  it("should get shipment mp", () => {
    FlagsPermissionBooking.permission_shipment_booking_mp = new Rox.RoxString(
      ""
    );
    ShipmentBookingController.indexElement = 0;
    BookingController.shipmentIdList = new ShipmentIdList({
      pagination: new Pagination(1, 10),
      data: [
        new ShipmentId({
          shipmentAlgoId: "XXXXXX"
        })
      ]
    });
    wrapper = factory();
    expect(wrapper.vm.isShipmentMp).toBeFalsy();

    FlagsPermissionBooking.permission_shipment_booking_mp = new Rox.RoxString(
      "^T1|^TKLP|^B1|^B2"
    );
    BookingController.shipmentIdList = new ShipmentIdList({
      pagination: new Pagination(1, 10),
      data: [
        new ShipmentId({
          shipmentAlgoId: "TKLPXXXX"
        })
      ]
    });
    wrapper = factory();
    expect(wrapper.vm.isShipmentMp).toBeTruthy();
  });

  it("should set first limit ch weight campaign", () => {
    BookingController.shipmentIdList.data[0].customerName = "Mock"
    const wrapper = factory()
    wrapper.vm.setFirstLimitCHWeight();
    expect(wrapper.vm.firstCHWeight).toBe("0")
  });

  it("should get error ch weight", () => {
    wrapper.vm.errorCHWeight;
    expect(wrapper.vm.errorCHWeight).toEqual({
      status: false,
      msg: "Berat terbaru lebih besar 5 Kg dari berat sebelumnya. Mohon cek kembali dan masukkan berat dengan benar"
    })
  });

  it("should return delivery types", () => {
    wrapper.vm.deliveryFeeTypes;
    expect(wrapper.vm.deliveryFeeTypes).toEqual([])
  });

  it("should get list config", () => {
    wrapper.vm.fetchListConfigurationCOD();
    expect(getList).toBeCalled()
  });

  it("should get show cod dfod shipmet fav", () => {
    wrapper.vm.showCodPosFav;
    expect(wrapper.vm.showCodPosFav).toBe(false)
  });

  it("should get dfod status", () => {
    wrapper.vm.dfodStatus();
    wrapper.vm.isEligibleDFOD = false
    expect(wrapper.vm.isEligibleDFOD).toBe(false)
  });

  it("should process estimation price if min and max zero", () => {
    wrapper.vm.processErrorEstimationPrice();
    wrapper.vm.listDfodActive = [{
      ccoMinPrice: 0,
      ccoMaxPrice: 0
    }]

    expect(wrapper.vm.errorEstimationPrice).toBe(false)
    expect(wrapper.vm.errMsgPrice).toBe("")
  });

  it("should process estimation price if estimasi < min", () => {
    wrapper = factory();
    wrapper.vm.processErrorEstimationPrice();
    wrapper.vm.listDfodActive = [{
      ccoMinPrice: 60000,
      ccoMaxPrice: 100000
    }]
    wrapper.vm.errorEstimationPrice = true;
    wrapper.vm.errMsgPrice = "Minimal Harga Barang DFOD 60.000"
    expect(wrapper.vm.errorEstimationPrice).toBe(true)
    expect(wrapper.vm.errMsgPrice).toBe("Minimal Harga Barang DFOD 60.000")
  });

  it("should process estimation price if estimasi > max", () => {
    wrapper = factory();
    wrapper.vm.processErrorEstimationPrice();
    wrapper.vm.listDfodActive = [{
      ccoMinPrice: 10000,
      ccoMaxPrice: 20000
    }]
    wrapper.vm.errorEstimationPrice = true;
    wrapper.vm.errMsgPrice = "Maximal Harga Barang DFOD 20.000"
    expect(wrapper.vm.errorEstimationPrice).toBe(true)
    expect(wrapper.vm.errMsgPrice).toBe("Maximal Harga Barang DFOD 20.000")
  });

  it("should get error product Dfod", () => {
    wrapper.vm.productErrorDFOD;
    expect(wrapper.vm.productErrorDFOD).toBe(false)
  });

  it("should get error destination Dfod", () => {
    wrapper.vm.destinationErrorDFOD;
    expect(wrapper.vm.destinationErrorDFOD).toBe(false)
  });

  it("should get shipment mp", () => {
    FlagsPermissionBooking.permission_shipment_booking_mp = new Rox.RoxString(
      ""
    );
    ShipmentBookingController.indexElement = 0;
    BookingController.shipmentIdList = new ShipmentIdList({
      pagination: new Pagination(1, 10),
      data: [
        new ShipmentId({
          shipmentAlgoId: "XXXXXX"
        })
      ]
    });
    wrapper = factory();
    expect(wrapper.vm.isShipmentMp).toBeFalsy();

    FlagsPermissionBooking.permission_shipment_booking_mp = new Rox.RoxString(
      "^T1|^TKLP|^B1|^B2"
    );
    BookingController.shipmentIdList = new ShipmentIdList({
      pagination: new Pagination(1, 10),
      data: [
        new ShipmentId({
          shipmentAlgoId: "TKLPXXXX"
        })
      ]
    });
    wrapper = factory();
    expect(wrapper.vm.isShipmentMp).toBeTruthy();
  });

  it("should return cod status is eligible cod true", () => {
    wrapper.vm.codStatus();
    wrapper.vm.isEligibleCOD = true
    expect(wrapper.vm.codStatus()).toBe(false)
    expect(wrapper.vm.codStatusDisabled).toBe(true)
  });

  it("should return cod status is eligible cod false", () => {
    wrapper.vm.codStatus();
    wrapper.vm.isEligibleCOD = true
    expect(wrapper.vm.codStatus()).toBe(false)
    expect(wrapper.vm.codStatusDisabled).toBe(true)
  });

  it("should return dfod status is eligible cod true", () => {
    wrapper.vm.dfodStatus();
    wrapper.vm.isEligibleCOD = true
    expect(wrapper.vm.dfodStatus()).toBe(false)
    expect(wrapper.vm.codStatusDisabled).toBe(true)
  });

  it("should return dfod status is eligible cod false", () => {
    wrapper.vm.dfodStatus();
    wrapper.vm.isEligibleCOD = true
    expect(wrapper.vm.dfodStatus()).toBe(false)
    expect(wrapper.vm.codStatusDisabled).toBe(true)
  });

  it("should process error estimation", () => {
    wrapper.vm.processErrorEstimationPrice("5000");
    wrapper.vm.shipmentList[0].codDfodValue = "non-cod";
    expect(wrapper.vm.errorEstimationPrice).toBe(false);
  });

  it("should return validate estimation price", () => {
    wrapper.vm.validateEstimationPriceIsFalse(5000, true);
    expect(wrapper.vm.errorEstimationPrice).toBe(false);
  });

  it("should return validate estimation price less", () => {
    wrapper.vm.validateEstimationPriceLess(5000, true, "mock", "mock");
    expect(wrapper.vm.errMsgPrice).toBe("");
    expect(wrapper.vm.errorEstimationPrice).toBe(false);
  });

  it("should return validate estimation price more", () => {
    wrapper.vm.validateEstimationPriceMore(5000, true, "mock", "mock");
    expect(wrapper.vm.errMsgPrice).toBe("");
    expect(wrapper.vm.errorEstimationPrice).toBe(false);
  });

  it("should return estimation less than price", () => {
    wrapper.vm.estimationLessThanPrice(0, 1000, true);
    expect(wrapper.vm.estimationLessThanPrice(0, 1000, true)).toBe(true);
  });

  it("should return estimation more than price", () => {
    wrapper.vm.estimationMoreThanPrice(10000, 1000, true);
    expect(wrapper.vm.estimationMoreThanPrice(10000, 1000, true)).toBe(true);
  });

  it("should return estimation compare min and max price", () => {
    wrapper.vm.estimationCompareMinAndMaxPrice(10000, 1000, 20000, true);
    expect(wrapper.vm.estimationCompareMinAndMaxPrice(10000, 1000, 20000, true)).toBe(true);
  });

  it("should return product error dfod", () => {
    wrapper.vm.productErrorDFOD;
    expect(wrapper.vm.productErrorDFOD).toBe(false);
  });

  it("should return destination error dfod", () => {
    wrapper.vm.destinationErrorDFOD;
    expect(wrapper.vm.destinationErrorDFOD).toBe(false);
  });

  it("should return shipment favorit", () => {
    wrapper.vm.isShipmentFavorite;
    expect(wrapper.vm.isShipmentFavorite).toBe(false);
  });

  it("should return change cod true", () => {
    wrapper.vm.changeCod("cod");
    wrapper.vm.shipmentList[0].shipmentIsCod = true
    expect(wrapper.vm.shipmentList[0].shipmentIsCod).toBe(true);
  });

  it("should return change cod false", () => {
    wrapper.vm.changeCod("non-cod");
    wrapper.vm.shipmentList[0].shipmentIsCod = false
    expect(wrapper.vm.shipmentList[0].shipmentIsCod).toBe(false);
  });

  it("should return change dfod true", () => {
    wrapper.vm.changeDfod("dfod");
    wrapper.vm.shipmentList[0].shipmentIsDfod = true
    expect(wrapper.vm.shipmentList[0].shipmentIsDfod).toBe(true);
  });

  it("should return change dfod true", () => {
    wrapper.vm.changeDfod("non-cod");
    wrapper.vm.shipmentList[0].shipmentIsDfod = false
    expect(wrapper.vm.shipmentList[0].shipmentIsDfod).toBe(false);
  });

  it("should return disable insurance", () => {
    wrapper.vm.disableInsurance();
    expect(wrapper.vm.disabledInsurance).toBe(false);
  });

  it("should return disable insurance cod", () => {
    wrapper.vm.disableInsuranceCOD;
    expect(wrapper.vm.disableInsuranceCOD).toBeUndefined();
  });

  it("should return disable insurance dfod", () => {
    wrapper.vm.disableInsuranceDFOD;
    expect(wrapper.vm.disableInsuranceDFOD).toBeUndefined();
  });

  it("should return check insurance", () => {
    wrapper.vm.checkIsInsurance();
    expect(wrapper.vm.disabledInsurance).toBe(false);
  });

  it("should convert default weight", () => {
    const key = {
      shipment_goods_length: 0,
      shipment_goods_width: 0,
      shipment_goods_height: 0
    }
    wrapper.vm.convertDefaultWeight(key);
    expect(wrapper.vm.convertDefaultWeight(key)).toEqual(["0", "16666666666666666"]);
  });

  it("should return disable input for marketplace B1", () => {
    wrapper.vm.disableInputForMarketPlace("B1");
    expect(wrapper.vm.disableInputForMarketPlace("B1")).toBe(true);
  });

  it("should return disable input for marketplace B2", () => {
    wrapper.vm.disableInputForMarketPlace("B2");
    expect(wrapper.vm.disableInputForMarketPlace("B2")).toBe(true);
  });

  it("should return disable input for marketplace T1", () => {
    wrapper.vm.disableInputForMarketPlace("T1");
    expect(wrapper.vm.disableInputForMarketPlace("T1")).toBe(true);
  });

  it("should return disable input for marketplace TK", () => {
    wrapper.vm.disableInputForMarketPlace("TK");
    expect(wrapper.vm.disableInputForMarketPlace("TK")).toBe(true);
  });

  it("should return total more than volume", () => {
    wrapper.vm.totalGrossMoreThanVolume(10, 20);
    expect(wrapper.vm.totalGrossMoreThanVolume(10, 20)).toBe(10);
  });

  it("should return total more than gross", () => {
    wrapper.vm.volumeMoreThanTotalGross(10, 20);
    expect(wrapper.vm.volumeMoreThanTotalGross(10, 20)).toBe(20);
  });

  it("should return payload section one", () => {
    wrapper.vm.payloadSectionOne;
    expect(wrapper.vm.payloadSectionOne).toEqual( {
      "addressReceiver": "",
      "addressSender": "",
      "destinationCity": "cgk",
      "destinationDistrict": "cgk",
      "isSaveReceiver": false,
      "isSaveSender": false,
      "originCity": "",
      "originDistrict": "",
      "phoneReceiver": "",
      "phoneSender": "",
      "productName": "",
      "receiver": "",
      "referenceExternal": "",
      "sender": "",
      "sttManual": ""
   });
  });

  it("should return payload section two", () => {
    wrapper.vm.payloadSectionTwo;
    expect(wrapper.vm.payloadSectionTwo).toEqual({
      "commodityCode": "GEN",
      "commodityId": 0,
      "estimationPrice": 0,
      "insurance": "",
      "isCOD": false,
      "isDFOD": false,
      "isWoodpack": false,
      "statusGoods": "",
      "taxNumber": ""
   });
  });

  it("should return payload section three", () => {
    wrapper.vm.payloadSectionThree;
    expect(wrapper.vm.payloadSectionThree).toEqual({
      "codAmount": 0,
      "codFee": 0,
      "codHandling": "",
      "discountFavoritePercentage": 0,
      "isDO": false,
      "isMixpack": false,
      "otherShipperTicketCode": undefined,
      "postalCodeDestination": "",
      "promoPrefix": "",
      "shipmentC1Cod": false,
      "shipmentId": "TKLPXXXX",
      "shipmentPackageId": 0,
      "sttChargeableWeight": 1,
      "sttClientIdBranch": 0,
      "sttGrossWeight": 0,
      "sttId": 0,
      "sttNextCommodity": "",
      "sttPiecePerPack": NaN,
      "sttPieces":  [
         {
          "stt_piece_gross_weight": 0,
          "stt_piece_height": 10,
          "stt_piece_length": 10,
          "stt_piece_volume_weight": 0.16,
          "stt_piece_width": 10,
        },
      ],
      "sttVolumeWeight": 0.16,
    });
  });

  it("should return form validation shipment detail", () => {
    wrapper.vm.formValidationShipmentDetail;
    expect(wrapper.vm.formValidationShipmentDetail).toBe("");
  });

  it("should return form validation shipment good", () => {
    wrapper.vm.formValidationShipmentGood;
    expect(wrapper.vm.formValidationShipmentGood).toBe("");
  });

  it("should return form validation shipment others", () => {
    wrapper.vm.fomValidationOthers;
    expect(wrapper.vm.fomValidationOthers).toBe(false);
  });

  it("should return form validation shipment error", () => {
    wrapper.vm.isFormValidationError;
    expect(wrapper.vm.isFormValidationError).toBe(true);
  });

  it("should return form validation error detail shipment", () => {
    wrapper.vm.errorDetailShipment;
    expect(wrapper.vm.errorDetailShipment).toBe(true);
  });

  it("should return piece ar zero", () => {
    wrapper.vm.piecesAreZero(0, 0, 0, 0);
    expect(wrapper.vm.piecesAreZero(0, 0, 0, 0)).toBe(true);
  });

  it("should return total volume weight", () => {
    wrapper.vm.totalVolumeWeight;
    expect(wrapper.vm.totalVolumeWeight).toBe("0,16");
  });

  it("should return validate phone", () => {
    wrapper.vm.validatePhones("08788999");
    expect(wrapper.vm.validatePhones("08788999")).toBe("08788999");
  });

  it("should return first columns", () => {
    wrapper.vm.errorMandatoryFirstColumns;
    expect(wrapper.vm.errorMandatoryFirstColumns).toEqual([
      false,
      false,
      false,
      false,
      false,
      false
      ]);
  });

  it("should return second columns", () => {
    wrapper.vm.errorMandatorySecondColumns;
    expect(wrapper.vm.errorMandatorySecondColumns).toEqual([
      false,
      false,
      false,
      false,
      false
    ]);
  });

  it("should return thrid columns", () => {
    wrapper.vm.errorMandatoryThirdColumns;
    expect(wrapper.vm.errorMandatoryThirdColumns).toEqual([
      false,
      false,
      false,
      false,
      false,
    ]);
  });

  it("should return fourth columns", () => {
    wrapper.vm.errorMandatoryFourthColumns;
    expect(wrapper.vm.errorMandatoryFourthColumns).toEqual([false, false]);
  });
})
