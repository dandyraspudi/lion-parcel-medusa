/* eslint-disable @typescript-eslint/camelcase */
import { mount, VueWrapper } from "@vue/test-utils";
import ModalEditDetail from "@/app/ui/views/sales/clients/client-registration/component/modal-edit-detail.vue";
import { PosController } from "@/app/ui/controllers/PosController";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import { PosData } from "@/domain/entities/Pos";
import {
  setDetailClientCategory,
  setErrorDocument,
  setOpenModal,
  setOpenModalSuccess,
  setPartnerPos
} from "../../../../mocks/controllers/client-registration-controller";
import {
  clientCodConfigAmountData,
  clientPaymentMethodData
} from "@/domain/entities/ClientRegistration";
import { OptionsClass } from "@/domain/entities/MainApp";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";

process.env = Object.assign(process.env, {
  VUE_APP_ENABLE_NEW_COD_BOOKING: "true",
  VUE_APP_ENABLE_COD_ONGKIR: "true"
});

describe("Test Client Registration", () => {
  (FlagsMedusa as any) = {
    config_cod_ongkir_enable: {
      isEnabled: () => true
    },
    config_new_cod_booking_enable: {
      isEnabled: () => true
    }
  };
  let wrapper: VueWrapper<any>;
  ClientRegistrationController.clientRegistrationDetail.clientType =
    "Client Induk";
  PosController.posList.data = [new PosData()];
  const mockDetailClient = {
    clientName: "mock",
    clientAddress: "mock address",
    clientCompanySize: "small",
    clientDistrict: "cgk",
    clientEmail: "mail@mail.co",
    clientPhone: "89999999",
    clientIsCod: true,
    clientTax: {
      NIK: "mock",
      NIKName: "mock",
      NIKAddress: "mock",
      isTaxPayer: true,
      taxNumber: "444444",
      transactionCode: "05 Besaran Tertentu"
    },
    clientBilling: {
      noWhatsApp: "0899999999",
      billingSchedule: "bi-mock",
      timeRangePayment: "mock",
      email: ["mail@mail.co"],
      startDate: new Date(),
      endDate: new Date(new Date().setDate(new Date().getDate() + 6)),
      attachment: "mock"
    },
    clientPartner: {
      clientPartnerId: 5520,
      clientPartnerName: "LION PARCEL PEMUDA KEU",
      clientPartnerQuantifierCommission: "shipping_surcharge",
      clientPartnerCommissionAmount: 78.89,
      clientPartnerNumeratorCommision: "retail-rate"
    },
    clientPaymentMethod: clientPaymentMethodData.find(
      (payment: OptionsClass) => payment.value === "split_bill"
    ),
    clientCodConfigAmount: clientCodConfigAmountData.find(
      (cod: OptionsClass) => cod.value === "goods_price,total_tarif"
    ),
    clientCodShipmentDiscount: "12"
  };

  const mockRouter = {
    push: jest.fn()
  };
  const mockRoute = {
    params: {
      id: 1
    }
  };

  beforeEach(() => {
    wrapper = mount(ModalEditDetail, {
      props: {
        modelValue: true
      },
      global: {
        mocks: {
          $route: mockRoute,
          $router: mockRouter
        }
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  // client type induk
  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.isEnableCodBooking).toBeTruthy();
    expect(wrapper.vm.isEnableCodOngkir).toBeTruthy();
    expect(wrapper.vm.isClientParent).toBeTruthy();
    expect(wrapper.vm.clientPaymentMethodData.length).toBe(2);
    expect(wrapper.vm.clientCodConfigAmountData.length).toBe(2);
  });

  it("Should confirm before route leave", () => {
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
    ClientRegistrationController.openModalSuccess = true;
  });

  it("Should close modal success before route leave", () => {
    const to = { name: "" };
    const from = jest.fn();
    const next = jest.fn();
    const beforeRouteLeave: any = wrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    expect(setErrorDocument).toHaveBeenCalledWith(false);
    expect(setOpenModalSuccess).toHaveBeenCalledWith(false);
  });

  it("should set isEditTerminated on close", () => {
    wrapper.vm.onClose();
    expect(wrapper.vm.isEditTerminated).toBeTruthy();
  });

  it("should handle close when edit client success", async () => {
    await wrapper.vm.editClient();
    const emitModelValue: any = wrapper.emitted()["update:modelValue"][0];
    expect(wrapper.vm.answer).toBeTruthy();
    expect(wrapper.vm.isEditTerminated).toBeFalsy();
    expect(wrapper.emitted().resetData).toBeDefined();
    expect(emitModelValue[0]).toBeFalsy();
    Object.assign(wrapper.vm.bankDetailSettlement, {
      bankName: null,
      accountNo: null,
      accountName: null
    });
    wrapper.vm.detailClient.clientBilling.attachment = "attachment.csv";
    wrapper.vm.detailClient.clientBilling.billingSchedule = "bi";
    await wrapper.vm.editClient();
  });

  it("should change partner pos", () => {
    wrapper.vm.onChangePartnerPos("pos");
    expect(setPartnerPos).toHaveBeenCalledWith("pos");
  });

  it("should auto fill client codrej", () => {
    wrapper.vm.autoFill();
    expect(wrapper.vm.error.codRejPhone).toBeFalsy();
    expect(wrapper.vm.autoFillColumnDisabled).toBeTruthy();
    wrapper.vm.isFill = true;
    wrapper.vm.autoFill();
    expect(wrapper.vm.autoFillColumnDisabled).toBeFalsy();
    expect(wrapper.vm.clientCodShipmentDiscountTootltipDescription).toBe(
      "<ol class='ml-4 text-12px text-black-lp-300 number list-decimal'> <li> Klien akan dibebankan biaya booking STT COD sebesar <span class='font-bold'>ongkir klien setelah diskon.</span> </li> <li> Tipe COD amount harga barang + ongkir akan menggunakan <span class='font-bold'>ongkir klien sebelum diskon</span> </li> </ol>"
    );

    expect(wrapper.vm.errorCaptionCodShipmentDiscount).toBe("");
    wrapper.vm.validateCodShipmentDiscount("-1");
    expect(wrapper.vm.error.codShipmentDiscount).toBeTruthy();
    expect(wrapper.vm.errorCaptionCodShipmentDiscount).toBe(
      "Persentase Diskon COD tidak boleh nol/kosong"
    );
    wrapper.vm.validateCodShipmentDiscount("31");
    expect(wrapper.vm.error.codShipmentDiscount).toBeTruthy();
    expect(wrapper.vm.errorCaptionCodShipmentDiscount).toBe(
      "Persentase Diskon COD tidak boleh lebih dari 30%"
    );
    wrapper.vm.validateCodShipmentDiscount("12");
    expect(wrapper.vm.error.codShipmentDiscount).toBeFalsy();
    expect(wrapper.vm.errorCaptionCodShipmentDiscount).toBe("");
  });

  it("should handle cancel close", () => {
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.answer).toBeFalsy();
    expect(wrapper.vm.isEditTerminated).toBeFalsy();
  });

  it("should format number", () => {
    expect(wrapper.vm.formatNumber("620899999")).toBe("899999");
    expect(wrapper.vm.formatNumber("a6b2c8d99999")).toBe("62899999");
  });

  it("should format float", () => {
    expect(wrapper.vm.formatFloat("12.5")).toEqual("12,5");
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

  it("should validate email", () => {
    wrapper.vm.validateEmail("contactemail");
    expect(wrapper.vm.error.email).toBeTruthy();
    wrapper.vm.validateEmail("contact@mail.co");
    expect(wrapper.vm.error.email).toBeFalsy();
  });

  it("should validate phone number", () => {
    wrapper.vm.validatePhone("+628888");
    expect(wrapper.vm.error.phone).toBeTruthy();
    wrapper.vm.isFill = true;
    wrapper.vm.validatePhone("62888899");
    expect(wrapper.vm.error.phone).toBeFalsy();
  });

  it("should validate contact email", () => {
    wrapper.vm.validateContactEmail("contactemail");
    expect(wrapper.vm.error.contactEmail).toBeTruthy();
    wrapper.vm.validateContactEmail("contact@mail.co");
    expect(wrapper.vm.error.contactEmail).toBeFalsy();
  });

  it("should validate contact phone", () => {
    wrapper.vm.validateContactPhone("+628888");
    expect(wrapper.vm.error.contactPhone).toBeTruthy();
    wrapper.vm.validateContactPhone("62888899");
    expect(wrapper.vm.error.contactPhone).toBeFalsy();
  });

  it("should validate commission", () => {
    wrapper.vm.validateCommision("-1");
    expect(wrapper.vm.error.commission).toBeTruthy();
    expect(wrapper.vm.errorCaptionCommision).toBe(
      "Komisi tidak boleh nol/kosong"
    );
    wrapper.vm.validateCommision("1000");
    expect(wrapper.vm.error.commission).toBeTruthy();
    expect(wrapper.vm.errorCaptionCommision).toBe(
      "Komisi tidak boleh lebih dari 100%"
    );
    wrapper.vm.validateCommision("50");
    expect(wrapper.vm.error.commission).toBeFalsy();
  });

  it("should validate Cod Rej commission", () => {
    wrapper.vm.validateCodRejCommision("-1");
    expect(wrapper.vm.error.codRejCommision).toBeTruthy();
    expect(wrapper.vm.errorCaptionCodRejCommision).toBe(
      "Biaya COD tidak boleh nol/kosong"
    );
    wrapper.vm.validateCodRejCommision("1000");
    expect(wrapper.vm.error.codRejCommision).toBeTruthy();
    expect(wrapper.vm.errorCaptionCodRejCommision).toBe(
      "Biaya COD tidak boleh lebih dari 100%"
    );
    wrapper.vm.validateCodRejCommision("50");
    expect(wrapper.vm.error.codRejCommision).toBeFalsy();
  });

  it("should validate PAD commission", () => {
    wrapper.vm.validatePadCommision("-1");
    expect(wrapper.vm.error.padCommision).toBeTruthy();
    expect(wrapper.vm.errorCaptionPadCommision).toBe(
      "Biaya PAD tidak boleh nol/kosong"
    );
    wrapper.vm.validatePadCommision("1000");
    expect(wrapper.vm.error.padCommision).toBeTruthy();
    expect(wrapper.vm.errorCaptionPadCommision).toBe(
      "Biaya PAD tidak boleh lebih dari 100%"
    );
    wrapper.vm.validatePadCommision("50");
    expect(wrapper.vm.error.padCommision).toBeFalsy();
  });

  it("should validate cod rej phone", () => {
    wrapper.vm.validateCodRejPhone("+628888");
    expect(wrapper.vm.error.codRejPhone).toBeTruthy();
    wrapper.vm.isFill = true;
    wrapper.vm.validateCodRejPhone("62888899");
    expect(wrapper.vm.error.codRejPhone).toBeFalsy();
  });

  it("should open modal save", () => {
    wrapper.vm.openModalSave();
    expect(setOpenModal).toHaveBeenCalledWith(true);
  });

  it("should close modal success", () => {
    wrapper.vm.onCloseModalSuccess();
    expect(setOpenModal).toHaveBeenCalledWith(true);
  });

  it("should select start date", () => {
    wrapper.vm.startDateSelected(new Date());
    expect(wrapper.vm.error.priceRateStartDate).toBeFalsy();
  });

  it("should select end date", () => {
    wrapper.vm.endDateSelected(
      new Date(new Date().setDate(new Date().getDate() + 6))
    );
    expect(mockRouter.push).toHaveBeenCalledWith(
      `/client/client-registration/${mockRoute.params.id}`
    );
  });

  it("should go back", () => {
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(
      `/client/client-registration/${mockRoute.params.id}`
    );
  });

  it("should set client cod name", () => {
    wrapper.vm.isFill = true;
    wrapper.vm.fullFilledCodReceiver("cod name");
    expect(wrapper.vm.detailClient.clientCodReject.clientCodName).toBe(
      "cod name"
    );
  });

  it("should set client cod address", () => {
    wrapper.vm.isFill = true;
    wrapper.vm.fullFilledCodAddressReceiver("cod address");
    expect(wrapper.vm.detailClient.clientCodReject.clientCodAddress).toBe(
      "cod address"
    );
  });

  it("should set isOpenNumeratorCommission to true when onOpenSelectNumeratorCommission called", () => {
    wrapper.vm.onOpenSelectNumeratorCommission();
    expect(wrapper.vm.isOpenNumeratorCommission).toBeTruthy();
  });

  it("should set clientPartnerNumeratorCommision and close commission type when onSelectNumeratorCommission called", () => {
    wrapper.vm.onSelectNumeratorCommission("Harga Retail", "retail-rate");
    expect(wrapper.vm.isOpenNumeratorCommission).toBeFalsy();
    expect(
      wrapper.vm.detailClient.clientPartner.clientPartnerNumeratorCommision
    ).toBe("retail-rate");
  });

  it("should set isOpenCommissionType to true when onOpenSelectCommissionType called", () => {
    wrapper.vm.onOpenSelectCommissionType();
    expect(wrapper.vm.isOpenCommissionType).toBeTruthy();
  });

  it("should set clientPartnerQuantifierCommission and close commission type when onSelectCommissionType called", () => {
    wrapper.vm.onSelectCommissionType("Publish Rate", "publish_rate");
    expect(wrapper.vm.isOpenCommissionType).toBeFalsy();
    expect(
      wrapper.vm.detailClient.clientPartner.clientPartnerQuantifierCommission
    ).toBe("publish_rate");
  });

  it("should set isOpenCompanySize to true when onOpenSelectCompanySize called", () => {
    wrapper.vm.onOpenSelectCompanySize();
    expect(wrapper.vm.isOpenCompanySize).toBeTruthy();
  });

  it("should set clientCompanySize and close commission type when onSelectCompanySize called", () => {
    wrapper.vm.onSelectCompanySize("Small", "small");
    expect(wrapper.vm.isOpenCompanySize).toBeFalsy();
    expect(wrapper.vm.detailClient.clientCompanySize).toBe("small");
  });

  it("should set isOpenClientCategory to true when onOpenSelectClientCategory called", () => {
    wrapper.vm.onOpenSelectClientCategory();
    expect(wrapper.vm.isOpenClientCategory).toBeTruthy();
  });

  it("should call setDetailClientCategory and close commission type when onChooseSelectClientCategory called", () => {
    wrapper.vm.onChooseSelectClientCategory("Business to Business", "B2B");
    expect(setDetailClientCategory).toHaveBeenCalledWith("B2B");
    expect(wrapper.vm.isOpenClientCategory).toBeFalsy();
    Object.assign(wrapper.vm.detailClient, mockDetailClient);
    ClientRegistrationController.clientRegistrationDetail.clientType =
      "Client Cabang";
  });

  it("should validate form", () => {
    wrapper.vm.error.emailBilling = false;
    expect(wrapper.vm.isFormValid).toBeTruthy();

    wrapper.vm.detailClient.clientIsDo = true;
    wrapper.vm.detailClient.clientBranchDoPaymentType = "free";
    expect(wrapper.vm.isFormValid).toBeTruthy();

    // set error for next test
    ClientRegistrationController.isError = true;
    ClientRegistrationController.isErrorCause = "internet";
    ClientRegistrationController.clientRegistrationDetail.clientPartner.clientPartnerId = 0;
    ClientRegistrationController.clientRegistrationDetail.clientIsCod = false;
    wrapper.vm.error.email = true;
  });

  it("should show error", () => {
    expect(wrapper.vm.isError).toBeTruthy();
    expect(wrapper.vm.errorCause).toBe("internet");
  });

  // client type cabang
});
