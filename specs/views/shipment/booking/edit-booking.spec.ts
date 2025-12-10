import { shallowMount, VueWrapper } from "@vue/test-utils";
import EditBooking from "@/app/ui/views/shipment/booking/edit-booking/edit.vue";

import { BookingController } from "@/app/ui/controllers/BookingController";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import {
  InsuranceTypeDeliveryData,
  ProductDeliveryData,
} from "@/domain/entities/Booking";

import {
  setNameRecipientToEdit,
  setNameSenderToEdit,
  setShowModalSuccess,
  setIsLoadingCustomer,
  addCustomer,
  setSenderPhoneToEdit,
  setSenderPhoneCodeToEdit,
  setSenderPhoneFlagToEdit,
  setReceiverPhoneToEdit,
  setReceiverPhoneCodeToEdit,
  setReceiverPhoneFlagToEdit,
  setPostalCodeDestination,
} from "../../../mocks/controllers/booking-controllers";
import { getCommodityList } from "../../../mocks/controllers/commodity-controller";
import { DefaultDimensions, ShipmentBookingDetail } from "@/domain/entities/ShipmentBooking";

describe("Test Edit Booking", () => {
  BookingController.productsDelivery.data = [new ProductDeliveryData()];
  BookingController.insuranceTypeDelivery.data = [
    new InsuranceTypeDeliveryData({
      id: 1,
      name: "mock",
      value: "mock",
      status: "active",
      cost: 1000,
      commissionPos: 1000
    }),
  ];

  const factory = () => shallowMount(EditBooking);

  let wrapper: VueWrapper<any>;
  const mockRouter = {
    push: jest.fn((value) => value),
  };
  const mockRoute = {
    meta: {
      customPath: "",
      isAuth: true,
    },
    params: {
      id: 1,
    },
  };
  beforeEach(() => {
    wrapper = shallowMount(EditBooking, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: mockRoute,
        },
      },
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render create booking successfully", () => {
    expect(wrapper.vm.tabKey).toBe(0);
    expect(wrapper.vm.errorMandatory).toBeDefined();
    expect(wrapper).toBeTruthy();
  });

  it("Should call setShowModalSuccess to false before route leave", () => {
    const to = { name: "login" };
    const from = jest.fn();
    const next = jest.fn();
    const beforeRouteLeave: any = wrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    expect(setShowModalSuccess).toHaveBeenLastCalledWith(false);
    ShipmentBookingController.shipmentBookingDetail.sttIsAllowEdit = true;
  });

  it("Should test before route leave", () => {
    mockRoute.meta.customPath = "mock";
    const to = { name: "login" };
    const from = jest.fn();
    const next = jest.fn();
    const beforeRouteLeave: any = wrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    to.name = "";
    wrapper.vm.answer = true;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    expect(wrapper.vm.answer).toBeFalsy();
  });

  it("should close modal error", () => {
    BookingController.isErrorEmbargo = true;
    wrapper.vm.closeModalError();
    expect(wrapper.vm.errorEmbargo.originCity).toBeTruthy();
  });

  it("should go back on close success", () => {
    wrapper.vm.onCloseSuccess();
    expect(mockRouter.push).toHaveBeenCalledWith("/shipment/mock");
  });

  it("should handle close", () => {
    wrapper.vm.handlerClose();
    expect(wrapper.vm.answer).toBeTruthy();
    expect(wrapper.vm.isEditTerminated).toBeFalsy();
    expect(mockRouter.push).toHaveBeenCalledWith(wrapper.vm.newPath);
  });

  it("should handle cancel close", () => {
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.answer).toBeFalsy();
    expect(wrapper.vm.isEditTerminated).toBeFalsy();
  });

  it("should check focus", async () => {
    wrapper.vm.listKGs.push({
      volumeWeight: 1,
      grossWeight: 1.5,
      dimension: {
        length: 10,
        width: 20,
        height: 30,
      },
    });
    wrapper.vm.checkFocus();
    await wrapper.vm.getDetail();
    expect(wrapper.vm.focusedText).toBeTruthy();
    expect(wrapper.vm.isEditTerminated).toBeFalsy();
  });

  it("should format float", () => {
    wrapper.vm.manualBooking.sttNo = "11LP";
    expect(wrapper.vm.formatFloat("0.5")).toBe("0,5");
  });

  it("should format and validate tax number", () => {
    expect(wrapper.vm.formatted("222222222222222")).toBe(
      "22.222.222.2-222.222"
    );
    wrapper.vm.validateTaxNumber("222222222222222");
    expect(wrapper.vm.error.taxNumber).toBeTruthy();
    wrapper.vm.validateTaxNumber("22.222.222.2-222.222");
    expect(wrapper.vm.error.taxNumber).toBeFalsy();
  });

  it("should format estimation price", () => {
    expect(wrapper.vm.formatEstimationPrice("100000")).toBe("100.000");
  });

  it("should format piece per pack", () => {
    expect(wrapper.vm.formatPiecePerPack("0100000")).toBe("100000");
  });

  it("should close, open and select address type", () => {
    wrapper.vm.onOpenSelectAddressType();
    expect(wrapper.vm.isOpenSelectAddressType).toBeTruthy();
    wrapper.vm.onCloseSelectAddressType();
    expect(wrapper.vm.isOpenSelectAddressType).toBeFalsy();
    wrapper.vm.onSelectAddressType("mock", "mock");
    expect(wrapper.vm.focusedText).toBeTruthy();
    expect(wrapper.vm.manualBooking.sttRecipientAddressType).toBe("mock");
  });

  it("should close, open and select status insurance", () => {
    wrapper.vm.onOpenSelectInsurance();
    expect(wrapper.vm.isOpenSelectInsurance).toBeTruthy();
    wrapper.vm.onCloseSelectInsurance();
    expect(wrapper.vm.isOpenSelectInsurance).toBeFalsy();
    wrapper.vm.onSelectStatusInsurance("mock", "mock");
    expect(wrapper.vm.focusedText).toBeTruthy();
    expect(wrapper.vm.manualBooking.sttInsuranceName).toBe("mock");
  });

  it("should close, open and select status", () => {
    wrapper.vm.onOpenSelect();
    expect(wrapper.vm.isStatusGoods).toBeTruthy();
    wrapper.vm.onCloseSelect();
    expect(wrapper.vm.isStatusGoods).toBeFalsy();
    wrapper.vm.onSelectStatus("mock", "mock");
    expect(wrapper.vm.focusedText).toBeTruthy();
    expect(wrapper.vm.manualBooking.sttSenderStatus).toBe("mock");
  });

  it("should fetch commodity list", async () => {
    await wrapper.vm.fetchCommodityList();
    expect(getCommodityList).toHaveBeenCalled();
  });

  it("should set destination", () => {
    wrapper.vm.setDestination("mock");
    expect(wrapper.vm.focusedText).toBeTruthy();
    expect(wrapper.vm.errorEmbargo.originCity).toBeFalsy();
  });

  it("should select product", () => {
    wrapper.vm.onSelectProduct({ status: "ACTIVE", name: "mock" });
    expect(wrapper.vm.manualBooking.sttProductTypeName).toBe("mock");
    wrapper.vm.onSelectProduct({ status: "INACTIVE", name: "mock" });
    expect(wrapper.vm.error.product).toBeTruthy();
  });

  it("should set name customer", () => {
    wrapper.vm.setNameCustomer("", "senders");
    expect(setNameSenderToEdit).toHaveBeenCalled();
    wrapper.vm.setNameCustomer("mock", "receivers");
    expect(setNameRecipientToEdit).toHaveBeenCalled();
    expect(setIsLoadingCustomer).toHaveBeenCalledWith(true);
  });

  it("should set customer", () => {
    wrapper.vm.setCustomer("mock", "senders");
    expect(setNameSenderToEdit).toHaveBeenCalled();
    wrapper.vm.setCustomer("mock", "receivers");
    expect(setNameRecipientToEdit).toHaveBeenCalled();
  });

  it("should choose senders", () => {
    wrapper.vm.onChooseSenders({
      customerName: "mock",
      customerAddress: "mock",
      customerPhoneNumber: "0888888",
    });
    expect(wrapper.vm.manualBooking.sttSenderName).toBe("mock");
  });

  it("should choose receiver", () => {
    wrapper.vm.onChooseReceivers({
      customerName: "mock",
      customerAddress: "mock",
      customerPhoneNumber: "0888888",
    });
    expect(wrapper.vm.manualBooking.sttRecipientName).toBe("mock");
  });

  it("should save customer", async () => {
    await wrapper.vm.onSaveCustomer({ target: { checked: false } }, "sender");
    await wrapper.vm.onSaveCustomer({ target: { checked: true } }, "sender");
    await wrapper.vm.onSaveCustomer({ target: { checked: true } }, "receiver");
    expect(addCustomer).toHaveBeenCalled();
  });

  it("should validate next commodity", () => {
    wrapper.vm.validateNextCommodity("");
    expect(wrapper.vm.error.nextCommodity).toBe("");
  });

  it("should test maxLengthPhoneNumber", () => {
    expect(wrapper.vm.maxLengthPhoneNumber("08888888")).toBe(14);
  });

  it("should enter booking", () => {
    wrapper.vm.onEnterBooking({ key: "Enter" });
  });

  it("should get delivery type", () => {
    wrapper.vm.deliveryFeeType;
    wrapper.vm.manualBooking.sttIsCod = false 
    wrapper.vm.manualBooking.sttIsDfod = false 
    expect(wrapper.vm.deliveryFeeType).toBe("non-cod");
  });

  it("should get delivery types", () => {
    wrapper.vm.deliveryFeeTypes;
    expect(wrapper.vm.deliveryFeeTypes).toEqual([
      { name: "Non COD", value: "non-cod", disabled: true, logo: "" },
      { name: "Cash On Delivery", value: "cod", disabled: true, logo: "cod-logo" },
      { name: "Delivery Fee on Delivery", value: "dfod", disabled: true, logo: "dfod-logo" },
    ]);
  });

  it("should enter booking", () => {
    wrapper.vm.onEnterBooking({ key: "Enter" });
    expect(wrapper.vm.currentFieldIndex).toBe(14);
  });

  it("should replace new line", () => {
    expect(wrapper.vm.replaceNewLine("mock    mock")).toBe("mock mock");
  });

  it("should test phone sender", () => {
    wrapper.vm.setPhoneSender("088888");
    expect(setSenderPhoneToEdit).toHaveBeenCalled();
    wrapper.vm.setPhoneCodeSender("62");
    expect(setSenderPhoneCodeToEdit).toHaveBeenCalled();
    wrapper.vm.setPhoneFlagSender("id");
    expect(setSenderPhoneFlagToEdit).toHaveBeenCalled();
    wrapper.vm.setErrorPhoneSender("0888abc");
    expect(wrapper.vm.error.phoneSender).toBeTruthy();
    wrapper.vm.setErrorCharMinimalSender(false);
    expect(wrapper.vm.error.phoneCharMinimalSender).toBeFalsy();
    wrapper.vm.setErrorPhoneCodeSender(false);
    expect(wrapper.vm.error.phoneCodeSender).toBeFalsy();
  });

  it("should test phone receiver", () => {
    wrapper.vm.setErrorPhoneReceiver("0888abc");
    expect(wrapper.vm.error.phoneReceiver).toBeTruthy();
    wrapper.vm.setErrorPhoneCodeReceiver(false);
    expect(wrapper.vm.error.phoneCodeReceiver).toBeFalsy();
    wrapper.vm.setErrorCharMinimalReceiver(false);
    expect(wrapper.vm.error.phoneCharMinimalReceiver).toBeFalsy();
    wrapper.vm.setPhoneReceiver("088888");
    expect(setReceiverPhoneToEdit).toHaveBeenCalled();
    wrapper.vm.setPhoneCodeReceiver("62");
    expect(setReceiverPhoneCodeToEdit).toHaveBeenCalled();
    wrapper.vm.setPhoneFlagReceiver("id");
    expect(setReceiverPhoneFlagToEdit).toHaveBeenCalled();
  });

  it("should postal code destination", () => {
    wrapper.vm.setPostalCodeDestination("mock");
    expect(setPostalCodeDestination).toHaveBeenCalledWith("mock");
  });

  it("should format price", () => {
    expect(wrapper.vm.formatPrice("10000")).toBe("Rp10.000");
  });

  it("should set discount", () => {
    wrapper.vm.setDiscount({
      isDiscount: true,
      totalTariff: 10000,
      totalAfterDiscount: 8000,
    });
    expect(wrapper.vm.discount.isDiscount).toBeTruthy();
  });

  it("should calculate volume weight", () => {
    wrapper.vm.listKGs.push({
      volumeWeight: 1,
      grossWeight: 1,
      dimension: {
        length: 10,
        width: 20,
        height: 30,
      },
    });
    wrapper.vm.manualBooking.sttProductTypeName = "BIGPACK";
    wrapper.vm.calculationVolumeWeight(0);
    wrapper.vm.manualBooking.sttProductTypeName = "INTERPACK";
    wrapper.vm.calculationVolumeWeight(0);
    expect(wrapper.vm.listKGs[0].convertVolumeWeight).toBe("1");
  });

  it("should process error estimation", () => {
    const price = "4.000.000";
    const isOto = true;
    wrapper.vm.processErrorEstimationPrice(price, isOto);
    wrapper.vm.disabledInsurancePremium = true;
    wrapper.vm.errorEstimationPrice = true;
    expect(wrapper).toBeTruthy();
  });

  it("should set status insurance", async () => {
    wrapper.vm.setStatusInsurance("OTOPACK150", "Active");
    wrapper.vm.manualBooking.sttInsuranceName = "premium";
    wrapper.vm.disabledInsurancePremium = true;
    wrapper.vm.processErrorEstimationPrice("4.000.000", true)
    expect(wrapper).toBeTruthy();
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
    expect(wrapper.vm.shipmentC1Cod).toBe(false);
  });

  it("should return promo prefix", async () => {
    wrapper.vm.promoPrefix;
    expect(wrapper.vm.promoPrefix).toBeFalsy();
  });

  it("should return cod section", async () => {
    wrapper.vm.showCodSection;
    expect(wrapper.vm.showCodSection).toBeFalsy();
  });

  it("should update commodity detail", () => {
    wrapper.vm.updateCommodity("mock");
    expect(wrapper.vm.checkFocus).toBeDefined();
    expect(wrapper.vm.manualBooking.sttCommodityDetail).toBe("mock");
  });

  it("should update files", () => {
    wrapper.vm.updateFiles(["mock"]);
    expect(wrapper.vm.manualBooking.sttAttachFiles).toEqual(["mock"])
  });

  it("should reset photo", () => {
    wrapper.vm.resetPhoto();
    expect(wrapper.vm.manualBooking.sttAttachFiles).toEqual([]);
    expect(wrapper.vm.manualBooking.sttCommodityDetail).toBe("")
    expect(wrapper.vm.tabKey).toBe(1)
  });

  it("should get disable detail commodity non-interpack", () => {
    ShipmentBookingController.shipmentBookingDetail.sttProductTypeName = "BIGPACK"
    ShipmentBookingController.shipmentBookingDetail.sttCommodityDetail = "mock"
    const wrapper = shallowMount(EditBooking);
    wrapper.vm.disableDetailCommodity;
    expect(wrapper.vm.disableDetailCommodity).toBe(false)
  });

  it("should get disable detail commodity interpack", () => {
    ShipmentBookingController.shipmentBookingDetail.sttProductTypeName = "INTERPACK"
    ShipmentBookingController.shipmentBookingDetail.sttCommodityDetail = ""
    const wrapper = shallowMount(EditBooking);
    wrapper.vm.disableDetailCommodity;
    expect(wrapper.vm.disableDetailCommodity).toBe(true)
  });

  it("should get disable proof detail commodity non-interpack", () => {
    ShipmentBookingController.shipmentBookingDetail.sttProductTypeName = "BIGPACK"
    ShipmentBookingController.shipmentBookingDetail.sttAttachFiles = ["mock", "mock", "mock"]
    const wrapper = shallowMount(EditBooking);
    wrapper.vm.disableProofCommodity;
    expect(wrapper.vm.disableProofCommodity).toBe(false)
  });

  it("should get disable proof detail commodity interpack", () => {
    ShipmentBookingController.shipmentBookingDetail.sttProductTypeName = "INTERPACK"
    ShipmentBookingController.shipmentBookingDetail.sttAttachFiles = []
    const wrapper = shallowMount(EditBooking);
    wrapper.vm.disableProofCommodity;
    expect(wrapper.vm.disableProofCommodity).toBe(true)
  });

  it("should get eligible additional photo", () => {
    wrapper.vm.eligibleAdditionalInfo;
    expect(wrapper.vm.eligibleAdditionalInfo).toBe(false)
  });

  it("should get mandatory", () => {
    wrapper.vm.errorMandatory;
    expect(wrapper.vm.errorMandatory).toEqual([
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false
    ])
  });

  it("should get gross weight for validation", () => {
    wrapper.vm.totalGrossWeightForValidation;
    expect(wrapper.vm.totalGrossWeightForValidation).toBe("20")
  });

  it("should get volume weight for validation", () => {
    wrapper.vm.totalVolumeWeightForValidation;
    expect(wrapper.vm.totalVolumeWeightForValidation).toBe("20")
  });

  it("should get default dimension", () => {
    ShipmentBookingController.shipmentBookingDetail = new ShipmentBookingDetail({
      defaultDimensions: [new DefaultDimensions({
        lengthOfDimension: 10,
        widthOfDimension: 10,
        heightOfDimension: 10
      })]
    })
    wrapper.vm.defaultDimension;
    expect(wrapper.vm.defaultDimension).toEqual([{
      lengthOfDimension: 10,
      widthOfDimension: 10,
      heightOfDimension: 10
    }])
  })
  
  it("should get validate prefix", () => {
    wrapper.vm.validatePrefixs;
    expect(wrapper.vm.validatePrefixs).toBe(true)
  });

  it("should get validate prefix manual", () => {
    ShipmentBookingController.shipmentBookingDetail = new ShipmentBookingDetail({
      sttNo: "11LP"
    })
    wrapper.vm.validatePrefixManual;
    expect(wrapper.vm.validatePrefixManual).toBe(true)
  });

  it("should get validate prefix favorite", () => {
    ShipmentBookingController.shipmentBookingDetail = new ShipmentBookingDetail({
      sttShipmentId: "AP"
    })
    wrapper.vm.validatePrefixFavorite;
    expect(wrapper.vm.validatePrefixFavorite).toBe(true)
  });

  it("should get gross more than volume", () => {
    wrapper.vm.grossMoreThanVolume(0);
    expect(wrapper.vm.grossMoreThanVolume(0)).toBe(1)
  });

  it("should get gross less than volume", () => {
    wrapper.vm.grossLessThanVolume(0);
    expect(wrapper.vm.grossLessThanVolume(0)).toBe(1)
  });

  it("should get pieces are zero", () => {
    wrapper.vm.piecesAreZero(10, 10, 10, 10);
    expect(wrapper.vm.piecesAreZero(10, 10, 10, 10)).toBe(false)
  });

  it("should get payload section one", () => {
    wrapper.vm.payloadSectionOne;
    expect(wrapper.vm.payloadSectionOne).toEqual({
      "id": 0,
      "isMixpack": false,
      "sttDestinationCityId": "",
      "sttDestinationDistrictId": "",
      "sttGoodsEstimatePrice": 0,
      "sttGoodsStatus": "",
      "sttNoRefExternal": "",
      "sttOriginCityId": "",
      "sttOriginDistrictId": "",
      "sttSenderName": "",
      "sttSenderPhone": "",
      "sttTaxNumber": ""
    })
  });

  it("should get payload section two", () => {
    wrapper.vm.payloadSectionTwo;
    expect(wrapper.vm.payloadSectionTwo).toEqual(   {
      "sttClientSttId": 0,
      "sttCommodityCode": "",
      "sttCommodityId": 0,
      "sttInsuranceType": undefined,
      "sttIsCod": false,
      "sttIsDfod": false,
      "sttIsSaveRecipient": undefined,
      "sttIsSaveSender": undefined,
      "sttProductType": "",
      "sttRecipientAddress": "",
      "sttRecipientAddressType": "",
      "sttRecipientName": "",
      "sttRecipientPhone": "",
      "sttSenderAddress": "",
      "sttVendorSttId": 0,
    })
  });

  it("should get payload section three", () => {
    wrapper.vm.payloadSectionThree;
    expect(wrapper.vm.payloadSectionThree).toEqual({
      "clientIdBranch": 0,
      "codHandling": "",
      "discountFavoritePercentage": 0,
      "postalCodeDestination": "",
      "promoPrefix": "",
      "shipmentC1Cod": false,
      "shipmentReverseJourney": "",
      "sttAttachFiles": [],
      "sttBooked": {
        "sttBookedByCode": "",
        "sttBookedById": 0,
        "sttBookedByType": "",
        "sttBookedForCode": "",
        "sttBookedForId": 0,
        "sttBookedForType": "",
        "sttShipmentId": "AP",
      },
      "sttChargeableWeight": 0,
      "sttCodAmount": 0,
      "sttCommodityDetail": "",
      "sttGrossWeight": "0",
      "sttIsDo": false,
      "sttIsPad": false,
      "sttIsWoodpacking": false,
      "sttLastStatus": "",
      "sttNextCommodity": "",
      "sttNo": "",
      "sttPiecePerPack": NaN,
      "sttPieces": [],
      "sttShipmentId": "AP",
      "sttVolumeWeight": 0,
    })
  });

  it("should get form valid shipment detail", () => {
    wrapper.vm.formValidationShipmentDetail;
    expect(wrapper.vm.formValidationShipmentDetail).toBe("")
  });

  it("should get form valid shipment good", () => {
    wrapper.vm.formValidationShipmentGood;
    expect(wrapper.vm.formValidationShipmentGood).toBe("")
  });

  it("should get form valid shipment error", () => {
    wrapper.vm.isFormValidationError;
    expect(wrapper.vm.isFormValidationError).toBe(true)
  });

  it("should get form weight volume", () => {
    wrapper.vm.isFormValidationWeightVolume;
    expect(wrapper.vm.isFormValidationWeightVolume).toBe(true)
  });

  it("should get form weight other", () => {
    wrapper.vm.isFormValidationOther;
    expect(wrapper.vm.isFormValidationOther).toBe(false)
  });

  it("should get condition form type", () => {
    wrapper.vm.conditionFormType();
    expect(wrapper.vm.conditionFormType()).toBe("manual")
  });

  it("should get estimation more than zero and is otopack", () => {
    wrapper.vm.otoAndEstimationMoreThanZero(true, 10);
    expect(wrapper.vm.otoAndEstimationMoreThanZero(true, 10)).toBe(true)
  });

  it("should get estimation less than zero and is otopack", () => {
    wrapper.vm.otoAndEstimationMoreThanZero(true, -1);
    expect(wrapper.vm.otoAndEstimationMoreThanZero(true, -1)).toBe(false)
  });

  it("should get error mandatory destination column", () => {
    wrapper.vm.errorMandatoryDestinationColumn;
    expect(wrapper.vm.errorMandatoryDestinationColumn).toBe(false)
  });

  it("should get error mandatory estimation price column", () => {
    wrapper.vm.errorMandatoryEstimationPriceColumn;
    expect(wrapper.vm.errorMandatoryEstimationPriceColumn).toBe(false)
  });

  it("should get error mandatory commodity column", () => {
    wrapper.vm.errorMandatoryCommodityColumn;
    expect(wrapper.vm.errorMandatoryCommodityColumn).toBe(false)
  });

  it("should get error mandatory good status column", () => {
    wrapper.vm.errorMandatoryGoodStatusColumn;
    expect(wrapper.vm.errorMandatoryGoodStatusColumn).toBe(false)
  });

  it("should get error mandatory attachment", () => {
    wrapper.vm.errorMandatoryFileAttachmentProduct;
    expect(wrapper.vm.errorMandatoryFileAttachmentProduct).toBe(false)
  });
});

