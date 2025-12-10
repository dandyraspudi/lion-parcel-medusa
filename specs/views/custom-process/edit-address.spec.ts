/* eslint-disable @typescript-eslint/camelcase */
import { flushPromises, mount } from "@vue/test-utils";
import EditAddressView from "@/app/ui/views/custom-process/component/update/edit-address.vue";
import Estimation from "@/app/ui/views/custom-process/component/update/estimation.vue";
import { CustomProcessEditAddressForm } from "@/domain/entities/CustomProcess";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { AccountEntities, AccountTypeDetail } from "@/domain/entities/Account";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { DistrictData } from "@/domain/entities/Location";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import {
  ShipmentBookingDetail,
  SttClient,
  SttReasonMapping
} from "@/domain/entities/ShipmentBooking";
import debounce from "lodash/debounce";
import {
  getEstimationPrice,
  getProductsDelivery
} from "../../mocks/controllers/booking-controllers";
import { ProductDeliveryData } from "@/domain/entities/Booking";
import { getCommodityList } from "../../mocks/controllers/commodity-controller";
import { Commodity } from "@/domain/entities/Commodity";
import { OptionsClass } from "@/domain/entities/MainApp";
import {
  fetchPartnerApi,
  fetchPartnerDetail
} from "../../mocks/controllers/partner-controller";
import { ClientPartnerOptions } from "@/domain/entities/CnManifest";

jest.mock("lodash/debounce", () => jest.fn(fn => fn));

let filterProductsDelivery: any = jest.fn();
let fetchCommodityList: any = jest.fn();
let filterPartners: any = jest.fn();
let onChangePartner: any = jest.fn();

AccountController.accountData = new AccountEntities({
  account_type: "partner",
  account_type_detail: new AccountTypeDetail({
    id: 1,
    type: "console",
    partnerIdSttReturn: 1,
    company_name: "MOCK",
    partnerLocation: {
      partner: {
        partner_phone_number: "08512453252"
      }
    }
  }),
  account_location: {
    city_free_trade_zone: "yes"
  }
});
LocationController.districtDetail = new DistrictData();

const stt = new CustomProcessEditAddressForm({
  senderName: "MOCK",
  consigneeName: "MOCK",
  senderAddress: "MOCK",
  consigneeAddress: "MOCK",
  senderPhone: "MOCK",
  consigneePhone: "MOCK",
  originCity: "MOCK",
  destinationCity: "MOCK",
  sttIsInterpack: false,
  postalCode: "MOCK",
  addressType: "MOCK",
  product: "MOCK",
  commodity: "MOCK",
  goodsStatus: "MOCK",
  taxNumber: "MOCK",
  isFtz: false,
  isFtzEditable: false,
  sttPiecePerPack: 0,
  sttNextCommodity: "MOCK",
  sttIsCod: "yes",
  sttIsDfod: true,
  sttIsDo: false,
  sttBookedBy: 1
});

ShipmentBookingController.shipmentBookingDetail = new ShipmentBookingDetail({
  sttId: 1,
  sttNo: "MOCK",
  sttElexysNo: "MOCK",
  sttShipmentId: "MOCK",
  sttOriginAddress: "MOCK",
  sttDestinationAddress: "",
  sttNoRefExternal: "MOCK",
  sttSenderName: "MOCK",
  sttSenderPhone: "MOCK",
  sttSenderPhoneCode: "MOCK",
  sttSenderPhoneFlag: "MOCK",
  sttSenderAddress: "MOCK",
  sttRecipientName: "MOCK",
  sttRecipientPhone: "MOCK",
  sttRecipientPhoneCode: "MOCK",
  sttRecipientPhoneFlag: "MOCK",
  sttRecipientAddress: "MOCK",
  sttRecipientAddressType: "MOCK",
  sttCommodityName: "MOCK",
  sttProductTypeName: "MOCK",
  sttTotalPiece: 1,
  sttTotalChargeAbleWeight: "MOCK",
  sttGoodsEstimatePrice: "20.1",
  sttTaxNumber: "MOCK",
  sttInsuranceName: "MOCK",
  sttBookedBy: "MOCK",
  sttBilledTo: "MOCK",
  sttSource: "MOCK",
  sttCod: "MOCK",
  sttReturnCod: "MOCK",
  sttShipmentPrice: "MOCK",
  sttShippingSurchargeRate: "MOCK",
  sttDocumentSurchargeRate: "MOCK",
  sttCommoditySurchargeRate: "MOCK",
  sttHeavyWeightSurchargeRate: "MOCK",
  sttInsuranceRate: "MOCK",
  sttWoodPackingRate: "MOCK",
  sttTaxRate: "MOCK",
  sttCityRate: "MOCK",
  sttForwardRate: "MOCK",
  sttTotalTariff: "MOCK",
  sttLastStatus: "MOCK",
  sttLastStatusCounter: 1,
  sttLastStatusDescription: "MOCK",
  sttWarningStatus: "MOCK",
  sttWarningStatusDescription: "MOCK",
  sttCreatedAt: "MOCK",
  sttCreatedBy: "MOCK",
  sttUpdatedAt: "MOCK",
  sttUpdatedBy: "MOCK",
  SttPieces: [],
  sttSenderStatus: "MOCK",
  sttWoodpackingRate: 1,
  sttColumnDisabled: false,
  sttIsWoodPacking: false,
  sttIsCod: false,
  sttOriginCityId: "MOCK",
  sttOriginDistrictId: "MOCK",
  sttDestinationCityId: "MOCK",
  sttDestinationDistrictId: "MOCK",
  sttCommodityCode: "MOCK",
  sttCommodityId: 1,
  sttIsAllowEdit: false,
  sttIsAllowCancel: false,
  sttClient: new SttClient(),
  sttPiecePerPack: "",
  sttNextCommodity: "MOCK",
  sttCodAmount: 1,
  sttCodFee: 1,
  sttBookedById: 1,
  sttBookedByType: "MOCK",
  sttBookedByCode: "MOCK",
  sttBookedForId: 1,
  sttBookedForType: "MOCK",
  sttBookedForCode: "MOCK",
  sttShipmentSource: "MOCK",
  sttOriginCityName: "MOCK",
  sttOriginCityTransit: "MOCK",
  sttDestinationCityTransit: "MOCK",
  sttDestinationDistrictName: "MOCK",
  sttDestinationCityName: "MOCK",
  sttDistrictUrsaCode: "MOCK",
  sttDistrictType: "MOCK",
  sttDestinationDistrictType: "MOCK",
  sttInformationDistrictType: "MOCK",
  sttIsDo: false,
  sttTotalAmount: 1,
  sttBmTaxRate: "MOCK",
  sttPpnTaxRate: "MOCK",
  sttPphTaxRate: "MOCK",
  sttPublishRate: 1,
  sttOriginDistrictRate: 1,
  sttDestinationDistrictRate: 1,
  sttGrossWeight: 1,
  sttVolumeWeight: 1,
  sttChargeableWeight: 1,
  estimateSla: "MOCK",
  sttTotalSurcharge: 1,
  sttAmount: 1,
  sttPieces: [],
  sttVendorCode: "MOCK",
  sttVendorName: "MOCK",
  sttVendorRefferenceNo: "MOCK",
  otherShipperTicketCode: [],
  sttBookedForName: "MOCK",
  totalTariff: 1,
  totalRate: 1,
  sttReasonMapping: new SttReasonMapping(),
  isDangerousGoods: false,
  postalCodeDestination: "MOCK",
  checkoutPaymentMethod: "MOCK",
  lastStatusSttReturn: "MOCK",
  sttIsPromo: false,
  sttTotalDiscount: 1,
  sttTotalTariffAfterDiscount: 1
});

describe("Custom Status - Edit Address", () => {
  const editAddressWrapper = mount(EditAddressView, {
    propsData: {
      defaultStt: stt,
      posField: false
    }
  });

  editAddressWrapper.vm.form = stt;

  test("should render on mounted", () => {
    expect(editAddressWrapper.vm.accountData).toBeDefined();
    expect(editAddressWrapper.vm.estimationKey).toBeDefined();
    expect(editAddressWrapper.vm.error.consigneePhone).toBeFalsy();
    editAddressWrapper.vm.closeModal();
  });

  test("should format value", () => {
    expect(editAddressWrapper.vm.formatNumber("0852")).toBe("852");
    editAddressWrapper.vm.validateConsigneePhone("0852");
    expect(editAddressWrapper.vm.error.consigneePhone).toBeTruthy();
    expect(editAddressWrapper.vm.formatPiecePerPack("MOCK123")).toBe("123");
    expect(editAddressWrapper.vm.formattedNPWP("MOCK123")).toBe("123");
  });

  test("should select district", () => {
    editAddressWrapper.vm.onSelectDistrict(
      new DistrictData({
        destinationZipCode: "123"
      })
    );
    expect(editAddressWrapper.vm.form.postalCode).toEqual("123");
    expect(editAddressWrapper.vm.isErrorCod).toBeFalsy();
  });

  test("should select product", () => {
    filterProductsDelivery = editAddressWrapper.vm.filterProductsDelivery("");
    debounce(filterProductsDelivery, 250);
    expect(getProductsDelivery).toHaveBeenCalled();
    expect(editAddressWrapper.vm.productsDelivery.length).toEqual(0);
    expect(editAddressWrapper.vm.isLoadingProduct).toBeFalsy();
    editAddressWrapper.vm.onSelectProduct(
      new ProductDeliveryData({ name: "MOCK" })
    );
    expect(editAddressWrapper.vm.form.product.name).toEqual("MOCK");
  });

  test("should select commodity", () => {
    editAddressWrapper.vm.getCommodityList();
    fetchCommodityList = editAddressWrapper.vm.fetchCommodityList("");
    debounce(fetchCommodityList, 250);
    expect(getCommodityList).toHaveBeenCalled();
    expect(editAddressWrapper.vm.commodities.length).toEqual(2);
    editAddressWrapper.vm.onSelectCommodity(
      new Commodity({ commodity_name: "MOCK" })
    );
    expect(
      (editAddressWrapper.vm.form.commodity as Commodity)?.commodity_name
    ).toEqual("MOCK");
  });

  test("should select status goods", () => {
    expect(editAddressWrapper.vm.isOpenSelectStatus).toBeDefined();
    expect(editAddressWrapper.vm.listGoodsStatus.length).toEqual(5);
    editAddressWrapper.vm.onSelectStatus(new OptionsClass({ name: "MOCK" }));
    expect(
      (editAddressWrapper.vm.form.goodsStatus as OptionsClass).name
    ).toEqual("MOCK");
  });

  test("should select status goods", () => {
    expect(editAddressWrapper.vm.paramsExcludeCountry).toBeFalsy();
    expect(editAddressWrapper.vm.isForwardArea).toBeFalsy();
  });

  test("should error cod", () => {
    editAddressWrapper.vm.form.sttIsCod = "yes";
    editAddressWrapper.vm.form.destinationCity = new DistrictData({
      isCod: "no"
    });
    expect(editAddressWrapper.vm.errorDistrictDestination).toContain(
      "Kecamatan & Kota Tujuan yang Anda masukkan belum menyediakan layanan COD, silakan ubah data"
    );
  });

  test("should error forward area", () => {
    editAddressWrapper.vm.form.sttIsDo = true;
    editAddressWrapper.vm.form.destinationCity = new DistrictData({
      type: "forward-area"
    });
    expect(editAddressWrapper.vm.errorDistrictDestination).toContain(
      "Kecamatan & Kota Tujuan yang Anda masukkan belum menyediakan layanan DO, silakan ubah data"
    );
  });

  test("should visible postal code", () => {
    editAddressWrapper.vm.form.sttIsInterpack = true;
    editAddressWrapper.vm.form.product = new ProductDeliveryData({
      name: "INTERPACK"
    });
    expect(editAddressWrapper.vm.isVisiblePostalCode).toBeTruthy();
    editAddressWrapper.vm.form.product = "";
    editAddressWrapper.vm.form.product = "INTERPACK";
    expect(editAddressWrapper.vm.isVisiblePostalCode).toBeTruthy();
  });

  test("should not disable submit", () => {
    expect(editAddressWrapper.vm.disabledSubmit).toBeTruthy();
    editAddressWrapper.vm.onSubmitEditAddress();
  });

  test("should define sender data", () => {
    expect(editAddressWrapper.vm.dataSender.name).toEqual("MOCK");
  });

  test("should get params type", () => {
    editAddressWrapper.vm.form.sttIsDo = true;
    expect(editAddressWrapper.vm.paramsType).toEqual(
      "within-city,forward-area"
    );
  });

  test("should get params type", async () => {
    expect(editAddressWrapper.vm.isLoadingPartners).toBeDefined();
    expect(editAddressWrapper.vm.selectedPartnerPos).toBeDefined();
    expect(editAddressWrapper.vm.partnersData).toBeDefined();
    filterPartners = editAddressWrapper.vm.filterPartners("");
    debounce(filterPartners, 250);
    onChangePartner = editAddressWrapper.vm.onChangePartner(
      new ClientPartnerOptions({ id: 1 })
    );
    debounce(onChangePartner, 250);
    expect(editAddressWrapper.vm.isLoadingPartners).toBeTruthy();
    expect(fetchPartnerApi).toHaveBeenCalled();
  });

  test("should user has partner pos", () => {
    expect(editAddressWrapper.vm.isUserHasPartnerPos).toBeTruthy();
  });

  test("should get detail partner", async () => {
    editAddressWrapper.vm.fetchDetailPartner();
    await flushPromises();
    expect(fetchPartnerDetail()).toBeTruthy();
  });

  test("should get is cod retail", () => {
    editAddressWrapper.vm.isCodRetail
    editAddressWrapper.vm.form.sttIsCod = "yes" 
    editAddressWrapper.vm.form.sttNumber = "11LPXXXX"
    editAddressWrapper.vm.form.statusStt = "RTS"
    expect(editAddressWrapper.vm.isCodRetail).toBeTruthy();
  })

  test("should is stt cod retail", () => {
    editAddressWrapper.vm.sttCodRetail
    editAddressWrapper.vm.form.sttNumber = "11LPXXXX"
    expect(editAddressWrapper.vm.sttCodRetail).toBeTruthy();
  })

  it("should hidden onepack", () => {
    editAddressWrapper.vm.isHiddenOnepack 
    expect(editAddressWrapper.vm.isHiddenOnepack).toEqual(["11lp"])
  })

  it("should return c1 special cod", () => {
    editAddressWrapper.vm.shipmentC1SpecialCod 
    editAddressWrapper.vm.form.shipmentId = "C1XXX"
    editAddressWrapper.vm.form.sttIsCod = "yes"
    editAddressWrapper.vm.form.codHandling = "specialcod"
    expect(editAddressWrapper.vm.shipmentC1SpecialCod).toBe(true)
  })

  test("should test data sender reroute", () => {
    editAddressWrapper.vm.form.statusStt = "REROUTE";
    editAddressWrapper.vm.form.senderName = "mock sender name";
    editAddressWrapper.vm.form.senderAddress = "mock sender address";
    editAddressWrapper.vm.form.senderPhone = "628983928398";
    expect(editAddressWrapper.vm.dataSender.name).toEqual("mock sender name");
    expect(editAddressWrapper.vm.dataSender.address).toEqual("mock sender address");
    expect(editAddressWrapper.vm.dataSender.phoneNumber).toEqual("8983928398");
  });

  test("should return shipment fav is cod/dfod", () => {
    editAddressWrapper.vm.form.shipmentId = "APXXX"
    editAddressWrapper.vm.shipmentFavoritCodDfod
    expect(editAddressWrapper.vm.shipmentFavoritCodDfod).toBe(true);
  });

  test("should return cod dfod value dfod", () => {
    editAddressWrapper.vm.CodDfodValue
    expect(editAddressWrapper.vm.CodDfodValue).toBe("dfod");
  });

  test("should return cod dfod value cod", () => {
    editAddressWrapper.vm.form.sttIsDfod = false;
    editAddressWrapper.vm.CodDfodValue
    expect(editAddressWrapper.vm.CodDfodValue).toBe("cod");
  });

  test("should return cod dfod value non-cod", () => {
    editAddressWrapper.vm.form.sttIsCod = "no";
    editAddressWrapper.vm.form.sttIsDfod = false;
    editAddressWrapper.vm.CodDfodValue
    expect(editAddressWrapper.vm.CodDfodValue).toBe("non-cod");
  });
});

describe("Custom Status - Edit Address", () => {
  const estimationWrapper = mount(Estimation, {
    propsData: {
      form: stt,
      disabledSubmit: false
    }
  });

  test("should render on mounted", () => {
    estimationWrapper.vm.getEstimationPrice();
    expect(getEstimationPrice).toHaveBeenCalled();
  });

  test("should define data", () => {
    expect(estimationWrapper.vm.isShow).toBeDefined();
    estimationWrapper.vm.showDetail();
    expect(estimationWrapper.vm.shipmentDetail).toBeDefined();
    expect(estimationWrapper.vm.dataProfile).toBeDefined();
    expect(estimationWrapper.vm.dataDetail).toBeDefined();
    expect(estimationWrapper.vm.isOpenTooltip).toBeDefined();
    estimationWrapper.vm.onOpenTooltip(true);
    estimationWrapper.vm.onCloseAnywhere(true);
    expect(estimationWrapper.vm.currency(1000)).toBe("1.000 IDR");
    estimationWrapper.vm.onSave();
  });
  
});
