import { shallowMount, VueWrapper } from "@vue/test-utils";
import CreateBooking from "@/app/ui/views/shipment/booking/create-booking/add.vue";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { AddManualBooking } from "@/data/payload/api/BookingRequest";
import { getInsuranceTypesDelivery, setCOD, setDfod, addManualBooking, addBookingCorporate } from "../../../mocks/controllers/booking-controllers";
import { wrap } from "module";
import { AccountController } from "@/app/ui/controllers/AccountController";
import {
  ValidateInputPhoneNumber,
  ValidateMsisdn
} from "@/app/infrastructures/misc/common-library/ValidateInputPhoneNumber";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { RoxNumber } from "rox-browser";

describe("Test Create Booking Retail & Client", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    jest.resetModules();
    wrapper = shallowMount(CreateBooking);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render create booking successfully", () => {
    FlagsMedusa.config_max_address = new RoxNumber(250)
    expect(wrapper.vm.isErrorSpesificRate).toBeDefined();
    expect(wrapper.vm.forceRouter).toBeDefined();
    expect(wrapper.vm.maxAddressLength).toBe(250);
    expect(wrapper.vm.totalCampaignChargeableWeight).toBe("-");
    expect(wrapper.vm.isFreeTradeZone).toBeDefined();
    expect(wrapper.vm.isErrorCity).toBeDefined();
    expect(wrapper.vm.checkIsDOForClientManual).toBeDefined();
    expect(wrapper.vm.isErrorCommodity).toBeDefined();
    expect(wrapper.vm.validationVendorNinja).toBeDefined();
    expect(wrapper.vm.commodities).toBeDefined();
    expect(wrapper.vm.isLoadingCommodity).toBeDefined();
    expect(wrapper.vm.productsDelivery).toBeDefined();
    expect(wrapper.vm.isLoadingProduct).toBeDefined();
    expect(wrapper.vm.listAddressType).toBeDefined();
    expect(wrapper.vm.senders).toBeDefined();
    expect(wrapper.vm.receivers).toBeDefined();
    expect(wrapper.vm.isLoadingCustomer).toBeDefined();
    expect(wrapper.vm.accountRefId).toBeDefined();
    expect(wrapper.vm.isClientPartner).toBeDefined();
    expect(wrapper.vm.errorDestinationCity).toBeDefined();
    expect(wrapper.vm.isLoadingDestinationCity).toBeDefined();
    expect(wrapper.vm.isValidPostalCodeDestination).toBeDefined();
    expect(wrapper.vm.urlVersion).toBeDefined();
    expect(wrapper.vm.loadingModal).toBeDefined();
    expect(wrapper.vm.clients).toBeDefined();
    expect(wrapper.vm.isLoadingClients).toBeDefined();
    expect(wrapper.vm.isLoadingOriginCity).toBeDefined();
    expect(wrapper.vm.addressTypeValue).toBeDefined();
    expect(wrapper.vm.checkIsDO).toBeDefined();
    expect(wrapper.vm.checkIsOrigincityFilled).toBeDefined();
    expect(wrapper.vm.detailClientID).toBeDefined();
    expect(wrapper.vm.isDisabledSttManual).toBeDefined();
    expect(wrapper.vm.isShipperAndConsigneeAddressIdentical).toBeDefined();
    expect(wrapper.vm.isFtzRequiredForm).toBeDefined();
    expect(wrapper.vm.errorPhoneSender).toBeDefined();
    expect(wrapper.vm.errorPhoneReceiver).toBeDefined();
    expect(wrapper.vm.discount).toBeDefined();
    expect(wrapper.vm.checkIsInsurance).toBeDefined();
    expect(wrapper.vm.checkIsFirstRowIsInsurance).toBeDefined();
    expect(wrapper.vm.checkIsCodRetail).toBeDefined();
    expect(wrapper.vm.checkEstimateInsurance).toBeDefined();
    expect(wrapper.vm.checkIsOtopackProduct).toBeDefined();
    expect(wrapper.vm.phoneMustMSISDN).toBeDefined();
    expect(wrapper.vm.loadUpsellingProduct).toBeDefined();
    expect(wrapper.vm.resetProductUpselling).toBeDefined();
    expect(wrapper.vm.errorProduct).toBeDefined();
    expect(wrapper.vm.clientlientIdForProductUpselling).toBeDefined();
    expect(wrapper.vm.pickProductUpselling).toBeDefined();
    expect(wrapper.vm.loadUpsellingProductByCondition).toBeDefined();
    expect(wrapper.vm.setProductUpsellingcityOrigin).toBeDefined();
    expect(wrapper.vm.errorProduct).toBeDefined();
    expect(wrapper.vm.calculationVolumeWeight).toBeDefined();
    expect(wrapper.vm.dfodStatus).toBeDefined();
    expect(wrapper.vm.dfodStatusRetail).toBeDefined();
    expect(wrapper.vm.fullFilledCOD).toBeDefined();
    expect(wrapper.vm.processErrorEstimationPrice).toBeDefined();
    expect(wrapper.vm.deliveryFeeTypes).toBeDefined();
    expect(wrapper.vm.onChangeDeliveryFeeType).toBeDefined();
    expect(wrapper.vm.changeCod).toBeDefined();
    expect(wrapper.vm.changeDfod).toBeDefined();
    expect(wrapper.vm.totalGrossMoreThanVolume).toBeDefined();
    expect(wrapper.vm.conditionInsuranceForManualBook).toBeDefined();
    expect(wrapper.vm.additionalInfo).toEqual({
      commodity: "",
      files: []
    });
    expect(wrapper.vm.tabKey).toBe(1);
    expect(wrapper).toBeTruthy();
  });
  test("function sender receivers", () => {
    wrapper.vm.setNameCustomer("", "");
    wrapper.vm.setCustomer("", "");
    wrapper.vm.onChooseReceivers("", false);
    wrapper.vm.onChooseSenders("", false);
    wrapper.vm.onSaveCustomer(
      {
        target: {
          checked: false
        }
      },
      ""
    );
    wrapper.vm.setErrorPhoneCodeSender(false);
    wrapper.vm.setPhoneSender("");
    wrapper.vm.setPhoneCodeSender("");
    wrapper.vm.setPhoneFlagSender("");
    wrapper.vm.setErrorPhoneCodeReceiver(false);
    wrapper.vm.setPhoneReceiver("");
    wrapper.vm.setPhoneCodeReceiver("");
    wrapper.vm.setPhoneFlagReceiver("");
    wrapper.vm.validatePhoneReceiver("898388");
    wrapper.vm.detectPhoneNumber(["0889282"]);
    expect(wrapper).toBeTruthy();
  });
  test("function origin destination city", () => {
    wrapper.vm.onOpenSelectAddressType();
    wrapper.vm.onCloseSelectAddressType();
    wrapper.vm.onSelectAddressType("kantor", "office");
    wrapper.vm.onFocusDestinationCity();
    wrapper.vm.fetchDestinationCity("");
    wrapper.vm.setIsVendorNinjaDestination(false);
    wrapper.vm.checkVendorDestinationDistrict();
    wrapper.vm.setPostalCodeDestination("");
    wrapper.vm.onFocusOriginCity();
    wrapper.vm.onFocusDestinationCity();
    expect(wrapper).toBeTruthy();
  });
  test("function insurance", () => {
    wrapper.vm.onOpenSelectInsurance();
    wrapper.vm.onCloseSelectInsurance();
    wrapper.vm.onSelectStatusInsurance("basic", "basic");
    wrapper.vm.conditionInsuranceForManualBook("basic");
    wrapper.vm.typeDeliveryForInsuranceProfit(1000, true, true);
    wrapper.vm.checkProfitInsurance(1000, true, true);
    wrapper.vm.resetProfitInsurance();
    wrapper.vm.changeToInsuranceProfit();
    wrapper.vm.isInsuranceBasic;
    wrapper.vm.insuranceDetail;
    wrapper.vm.insuranceProfit;
    expect(wrapper).toBeTruthy();
  });
  test("function list pieces", () => {
    wrapper.vm.addKGs();
    wrapper.vm.removeKGs(0);
    wrapper.vm.checkIntersection();
    wrapper.vm.onChangeDimension({
      length: 5,
      width: 5,
      height: 5
    });
    wrapper.vm.validateGrossWeightPerKoli(10);
    expect(wrapper).toBeTruthy();
  });
  test("function create booking", () => {
    wrapper.vm.onOpenClosePage({
      path: "shipment/booking"
    });
    wrapper.vm.handlerClose();
    wrapper.vm.handlerCancelClose();

    wrapper.vm.onCloseCommodity();

    wrapper.vm.setFieldIndex(1);
    expect(wrapper.vm.currentFieldIndex).toBe(1);
    wrapper.vm.isHoverEnter(2);
    expect(wrapper.vm.cacheIndex).toBe(2);
    expect(wrapper.vm.formatted("1")).toBe("1");

    wrapper.vm.formatFloat("30");

    wrapper.vm.validateTaxNumber("2");
    wrapper.vm.handleErrorTaxNumber();
    wrapper.vm.formatEstimationPrice("200");
    wrapper.vm.formatPiecePerPack("3");
    wrapper.vm.onOpenSelect();
    expect(wrapper.vm.isStatusGoods).toBeTruthy();
    wrapper.vm.onSelectStatus("mock", "mock");
    wrapper.vm.onCloseSelect();
    expect(wrapper.vm.isStatusGoods).toBeFalsy();
    wrapper.vm.onSelectProduct({
      status: "ACTIVE",
      name: "REGPACK"
    });

    wrapper.vm.closeModalError();
    wrapper.vm.updateStatusErrorEmbargo(false);

    wrapper.vm.fetchClients("");
    wrapper.vm.filterClients("");
    wrapper.vm.getClientStatus({
      status: "active"
    });

    wrapper.vm.statusGoodValueForclients = "mock";
    wrapper.vm.insuranceForClients = "mock";
    wrapper.vm.codStatus("manual", "internal");
    wrapper.vm.validateSttManual("2299");
    wrapper.vm.onEnterBooking("");
    wrapper.vm.onUpdateEmbargoStatusFail();
    wrapper.vm.replaceNewLine("");

    wrapper.vm.booking();
    wrapper.vm.onCloseSuccess();
    wrapper.vm.goBack();
    expect(wrapper).toBeTruthy();
  });

  it("should get insurance list", async () => {
    wrapper.vm.getInsurancesTypeDelivery();
    expect(getInsuranceTypesDelivery).toBeCalled();
  });

  it("should return disable insurance", async () => {
    wrapper.vm.disableInsurance();
    expect(wrapper.vm.disabledInsurance).toBe(false);
  });

  it("should process error estimation", async () => {
    const price = "4.000.000";
    wrapper.vm.processErrorEstimationPrice(price);
    wrapper.vm.disableAsuranceOtoPack = true;
    wrapper.vm.errorEstimationPrice = true;
    expect(wrapper).toBeTruthy();
  });

  it("should set status insurance", async () => {
    wrapper.vm.setStatusInsurance("OTOPACK150", "Active");
    wrapper.vm.insuranceForClients = "premium";
    wrapper.vm.disableAsuranceOtoPack = true;
    wrapper.vm.processErrorEstimationPrice("4.000.000");
    expect(wrapper).toBeTruthy();

    // set data for next test
    AccountController.accountData.account_type_detail.isCodBooking = true;
    AccountController.accountData.account_type_detail.type = "pos";
    (BookingController.manualBooking.destinationCity as any) = {
      isCod: "yes"
    };
  });

  it("should return cod status", () => {
    expect(wrapper.vm.codStatus("manual", "partner")).toBeFalsy();
  });

  it("should estimaate insurance under 5000000", () => {
    wrapper.vm.estimateInsuranceUnderValue(4000000);
    expect(wrapper.vm.disabledInsurance).toBe(false);
  });

  it("should DFOD status retail", () => {
    wrapper.vm.dfodStatusRetail();
    wrapper.vm.listDfodActive = [{
      ccoStatus: 'active',
      ccoProductType: "REGPACK,JAGOPACK",
      ccoMinPrice: 1000,
      ccoMaxPrice: 1000
    }]
    wrapper.vm.isEligibleDFOD = true;
    wrapper.vm.dfodMinPrice = 1000;
    wrapper.vm.dfodMaxPrice = 1000;
    expect(wrapper.vm.isEligibleDFOD).toBe(true);
    expect(wrapper.vm.dfodMinPrice).toBe(1000);
    expect(wrapper.vm.dfodMaxPrice).toBe(1000);
  });

  it("should estimaate insurance more than 5000000", () => {
    wrapper.vm.estimateInsuranceUnderValue(6000000);
    expect(wrapper.vm.setInsuranceBasicPackage).toBeDefined();
  });

  it("should set insurance basic package", () => {
    wrapper.vm.setInsuranceBasicPackage();
    expect(wrapper.vm.disabledInsurance).toBe(true);
    expect(wrapper.vm.manualBooking.insurance).toBe("basic");
    expect(wrapper.vm.insuranceForClients).toBe("basic");
  });

  it("should check phone number is nmsisdn", () => {
    wrapper.vm.phoneMustMSISDN();
    wrapper.vm.isEligibleCOD = true;
    wrapper.vm.manualBooking.isCOD = true;
    expect(
      ValidateMsisdn("09888", "Masukkan nomor telepon dengan tipe MSISDN")
    ).toEqual({
      error: true,
      message: "Masukkan nomor telepon dengan tipe MSISDN",
      success: false
    });
    expect(ValidateInputPhoneNumber("09888")).toEqual({
      error: true,
      message: "Nomor telepon tidak valid, mohon ulangi kembali",
      success: false
    });
  });

  it("should call product delivery onepack", () => {
    wrapper.vm.productsDeliveryWithoutOnePack;
    wrapper.vm.productsDelivery = [
      {
        id: 1,
        name: "ONEPACK",
        status: "ACTIVE"
      }
    ];
    expect(wrapper.vm.productsDeliveryWithoutOnePack).toEqual([]);
  });

  it("should get cod retail applied", () => {
    wrapper.vm.isCodRetailApplied;
    wrapper.vm.isEligibleCOD = true;
    wrapper.vm.manualBooking.isCOD = true;

    wrapper.vm.isEligibleDFOD = true;
    wrapper.vm.manualBooking.isDFOD = true;
    expect(wrapper.vm.isCodRetailApplied).toBe(true);
  });

  it("should update commodity detail", () => {
    wrapper.vm.updateCommodity("mock");
    expect(wrapper.vm.additionalInfo.commodity).toBe("mock");
  });

  it("should get delivery types", () => {
    wrapper.vm.deliveryFeeTypes;
    expect(wrapper.vm.deliveryFeeTypes).toEqual([
      { name: "Non COD", value: "non-cod", disabled: false, logo: "" },
      { name: "Cash On Delivery", value: "cod", disabled: false, logo: "cod-logo" },
      { name: "Delivery Fee on Delivery", value: "dfod", disabled: false, logo: "dfod-logo" },
    ]);
  });

  it("should change delivery types", () => {
    wrapper.vm.onChangeDeliveryFeeType("cod");
    expect(wrapper.vm.deliveryFeeType).toBe("cod");
  });


  it("should update files", () => {
    wrapper.vm.updateFiles(["mock"]);
    expect(wrapper.vm.additionalInfo.files).toEqual(["mock"])
  });

  it("should get product interpack false", () => {
    wrapper.vm.isProductInterpack;
    expect(wrapper.vm.isProductInterpack).toBe(false)
  });

  it("should get product interpack true", () => {
    BookingController.manualBooking.productName = "INTERPACK"
    const wrapper = shallowMount(CreateBooking);
    wrapper.vm.isProductInterpack;
    expect(wrapper.vm.isProductInterpack).toBe(true)
  });

  it("should get disable detail commodity non-interpack", () => {
    BookingController.manualBooking.productName = "BIGPACK"
    const wrapper = shallowMount(CreateBooking);
    wrapper.vm.disableDetailCommodity;
    expect(wrapper.vm.disableDetailCommodity).toBe(false)
  });

  it("should get disable detail commodity interpack", () => {
    BookingController.manualBooking.productName = "INTERPACK"
    const wrapper = shallowMount(CreateBooking);
    wrapper.vm.disableDetailCommodity;
    wrapper.vm.additionalInfo.commodity = "mock";
    expect(wrapper.vm.disableDetailCommodity).toBe(false)
  });

  it("should get disable proof detail commodity non-interpack", () => {
    BookingController.manualBooking.productName = "BIGPACK"
    const wrapper = shallowMount(CreateBooking);
    wrapper.vm.disableProofCommodity;
    expect(wrapper.vm.disableProofCommodity).toBe(false)
  });

  it("should get disable proof detail commodity interpack", () => {
    BookingController.manualBooking.productName = "INTERPACK"
    const wrapper = shallowMount(CreateBooking);
    wrapper.vm.disableProofCommodity;
    expect(wrapper.vm.disableProofCommodity).toBe(true)
  });

  it("should reset photo", () => {
    wrapper.vm.resetPhoto();
    expect(wrapper.vm.additionalInfo).toEqual({
      commodity: "",
      files: []
    })
    expect(wrapper.vm.tabKey).toBe(2)
  });

  it("should get eligible additional photo", () => {
    wrapper.vm.eligibleAdditionalInfo;
    expect(wrapper.vm.eligibleAdditionalInfo).toBe(false)
  });

  it("should get total gross more than volume", () => {
    wrapper.vm.totalGrossMoreThanVolume(0, 1);
    expect(wrapper.vm.totalGrossMoreThanVolume(0, 1)).toBe(1)
  });

  it("should get volume more than total gross", () => {
    wrapper.vm.volumeMoreThanTotalGross(1,  0);
    expect(wrapper.vm.volumeMoreThanTotalGross(1, 0)).toBe(1)
  });

  it("should get payload section one", () => {
    wrapper.vm.payloadSectionOne;
    expect(wrapper.vm.payloadSectionOne).toEqual({
      "addressReceiver": "address receiver",
      "addressSender": "address sender",
      "destinationCity": undefined,
      "destinationDistrict": undefined,
      "originCity": undefined,
      "originDistrict": undefined,
      "phoneCodeReceiver": "0",
      "phoneCodeSender": "0",
      "phoneFlagReceiver": "indonesia",
      "phoneFlagSender": "indonesia",
      "phoneReceiver": "89999999999",
      "phoneSender": "89999999999",
      "productName": "INTERPACK",
      "receiver": "receiver",
      "referenceExternal": "",
      "sender": "sender",
      "sttManual": ""
    })
  });

  it("should get payload section two", () => {
    wrapper.vm.payloadSectionTwo;
    expect(wrapper.vm.payloadSectionTwo).toEqual({
      "addressReceiverType": "office",
      "clientName": "",
      "codAmount": 0,
      "commodityCode": undefined,
      "estimationPrice": 0,
      "insurance": "free",
      "isCOD": true,
      "isDFOD": true,
      "isDO": false,
      "isMixpack": false,
      "isPAD": false,
      "isSaveReceiver": false,
      "isSaveSender": false,
      "isWoodpack": false,
      "postalCodeDestination": "",
      "statusGoods": "",
      "sttAttachFiles": [],
      "sttChargeableWeight": 1,
      "sttCommodityDetail": "",
      "sttGrossWeight": 0,
      "sttNextCommodity": "",
      "sttPiecePerPack": 0,
      "sttPieces": [
        {
          "stt_piece_gross_weight": 0,
          "stt_piece_height": 10,
          "stt_piece_length": 10,
          "stt_piece_volume_weight": 0.16666666666666666,
          "stt_piece_width": 10
        }
      ],
      "sttVolumeWeight": 0.16,
      "taxNumber": ""
    }
    )
  });

  it("should get form validation shipment detail", () => {
    wrapper.vm.formValidationShipmentDetail;
    expect(wrapper.vm.formValidationShipmentDetail).toBe("office")
  });

  it("should get form validation shipment good", () => {
    wrapper.vm.formValidationShipmentGood;
    expect(wrapper.vm.formValidationShipmentGood).toBe(undefined)
  });

  it("should get form validation shipment others", () => {
    wrapper.vm.fomValidationOthers;
    expect(wrapper.vm.fomValidationOthers).toBe(undefined)
  });

  it("should get form validation shipment error", () => {
    wrapper.vm.isFormValidationError;
    expect(wrapper.vm.isFormValidationError).toBe(false)
  });

  it("should get product column", () => {
    wrapper.vm.errorProductcolumn;
    expect(wrapper.vm.errorProductcolumn).toBe(false)
  });

  it("should get error mandatory client column", () => {
    wrapper.vm.errorMandatoryClientColumn;
    expect(wrapper.vm.errorMandatoryClientColumn).toBe(false)
  });

  it("should get error mandatory external ref column", () => {
    wrapper.vm.errorMandatoryExternalReffColumn;
    expect(wrapper.vm.errorMandatoryExternalReffColumn).toBe(false)
  });

  it("should get error mandatory destination column", () => {
    wrapper.vm.errorMandatoryDestinationColumn;
    expect(wrapper.vm.errorMandatoryDestinationColumn).toBe(false)
  });

  it("should get error mandatory shipment status", () => {
    wrapper.vm.errorManadatoryShipmentStatus;
    expect(wrapper.vm.errorManadatoryShipmentStatus).toBe(false)
  });

  it("should get error mandatory piece per pack", () => {
    wrapper.vm.errorMandatoryPiecePerPack;
    expect(wrapper.vm.errorMandatoryPiecePerPack).toBe(false)
  });

  it("should get error mandatory next commodity", () => {
    wrapper.vm.errorMandatoryNextCommodity;
    expect(wrapper.vm.errorMandatoryNextCommodity).toBe(false)
  });

  it("should get error mandatory additional info", () => {
    wrapper.vm.errorMandatoryAdditionalInfo;
    expect(wrapper.vm.errorMandatoryAdditionalInfo).toBe(false)
  });

  it("should get fullfiled origin and destination manual book", () => {
    wrapper.vm.OriginAndDestinationFullfilledForManualBook;
    expect(wrapper.vm.OriginAndDestinationFullfilledForManualBook).toBe(0)
  });

  it("should get is form booking manual", () => {
    wrapper.vm.isFormBookManual;
    expect(wrapper.vm.isFormBookManual).toBe(false)
  });

  it("should get fullfiled origin manual book", () => {
    wrapper.vm.originFullfilledForManualBook;
    expect(wrapper.vm.originFullfilledForManualBook).toBe(0)
  });

  it("should get client and destination fullfiled manual book", () => {
    wrapper.vm.originFullfilledForManualBook;
    expect(wrapper.vm.originFullfilledForManualBook).toBe(0)
  });

  it("should get full filled upselling proudct for client", () => {
    wrapper.vm.fullFilledUpsellingProductForClient;
    expect(wrapper.vm.fullFilledUpsellingProductForClient).toBe(0)
  });

  it("should get is form booking client", () => {
    wrapper.vm.isFormBookClient;
    expect(wrapper.vm.isFormBookClient).toBe(false)
  });

  it("should get vendor type destination", () => {
    wrapper.vm.vendorTypeForDestinationDistrict;
    expect(wrapper.vm.vendorTypeForDestinationDistrict).toBe(false)
  });

  it("should get vendor code destination", () => {
    wrapper.vm.vendorCodeForDestinationDistrict;
    expect(wrapper.vm.vendorCodeForDestinationDistrict).toBe(false)
  });

  it("should get disable button book manual", () => {
    wrapper.vm.disableButtonBookManual;
    expect(wrapper.vm.disableButtonBookManual).toBe(true)
  });

  it("should get disable button book client", () => {
    wrapper.vm.disableButtonClient;
    expect(wrapper.vm.disableButtonClient).toBe(true)
  });

  it("should get form validation client shipment detail", () => {
    wrapper.vm.formValidationClientShipmentDetail;
    expect(wrapper.vm.formValidationClientShipmentDetail).toBe(undefined)
  });

  it("should get form validation client shipment good", () => {
    wrapper.vm.formValidationClientShipmentGood;
    expect(wrapper.vm.formValidationClientShipmentGood).toBe(0)
  });

  it("should get form validation client shipment others", () => {
    wrapper.vm.formValidationClientShipmentOthers;
    expect(wrapper.vm.formValidationClientShipmentOthers).toBe("")
  });

  it("should get form validation client shipment error", () => {
    wrapper.vm.formValidationClientShipmentError;
    expect(wrapper.vm.formValidationClientShipmentError).toBe(false)
  });

  it("should get status of cod", () => {
    wrapper.vm.statusOfCod;
    expect(wrapper.vm.statusOfCod).toEqual({
      "client": { "internal": false, "partner": false },
      "manual": { "client": false, "partner": undefined }
    })
  });

  it("should get status of cod for book manual", () => {
    wrapper.vm.statusCodForBookManual;
    expect(wrapper.vm.statusCodForBookManual).toEqual({
      "client": {
        "internal": false,
        "partner": false,
      },
      "manual": {
        "client": true,
        "partner": undefined,
      },
    })
  });

  it("should get status of cod for book client", () => {
    wrapper.vm.statusCodForBookClient;
    expect(wrapper.vm.statusCodForBookClient).toEqual({
      "client": {
        "internal": false,
        "partner": false,
      },
      "manual": {
        "client": false,
        "partner": undefined,
      },
    })
  });

  it("should get validate otopack", () => {
    wrapper.vm.validateOttopack(1000);
    expect(wrapper.vm.errorEstimationPrice).toBe(false)
  });

  it("should get is invalid cod and dfod", () => {
    wrapper.vm.isInvalidCodAndDfod(false, false);
    expect(wrapper.vm.isInvalidCodAndDfod(false, false)).toBe(false)
  });

  it("should get estimation for otopack", () => {
    wrapper.vm.estimationForOttopack(1000);
    expect(wrapper.vm.estimationForOttopack(1000)).toBe(true)
  });

  it("should get min price zero", () => {
    wrapper.vm.minPriceZero();
    expect(wrapper.vm.minPriceZero()).toBe(undefined)
  });

  it("should get max price zero", () => {
    wrapper.vm.maxPriceZero();
    expect(wrapper.vm.maxPriceZero()).toBe(undefined)
  });

  it("should get estimation less than price", () => {
    wrapper.vm.estimationLessThanPrice(0, 1000, true);
    expect(wrapper.vm.estimationLessThanPrice(0, 1000, true)).toBe(true)
  });

  it("should get estimation more than price", () => {
    wrapper.vm.estimationMoreThanPrice(1000, 100, true);
    expect(wrapper.vm.estimationMoreThanPrice(1000, 100, true)).toBe(true)
  });

  it("should get estimation compare min and max", () => {
    wrapper.vm.estimationCompareMinAndMaxPrice(1000, 100, 2000, true);
    expect(wrapper.vm.estimationCompareMinAndMaxPrice(1000, 100, 2000, true)).toBe(true)
  });

  it("should get check phone validation", () => {
    wrapper.vm.checkPhoneValidation;
    expect(wrapper.vm.checkPhoneValidation).toBe(false)
  });

  it("should get check cod validation", () => {
    wrapper.vm.codValidation;
    expect(wrapper.vm.codValidationclear).toBe(undefined)
  });

  it("should submit booking manual", () => {
    wrapper.vm.submitBookManualParam();
    expect(addManualBooking).toBeCalled()
  });

  it("should submit booking coorporate", () => {
    wrapper.vm.submitBookCoorporateParam();
    expect(addBookingCorporate).toBeCalled()
  });
});
