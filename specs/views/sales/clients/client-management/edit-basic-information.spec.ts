/* eslint-disable @typescript-eslint/camelcase */

import { shallowMount, VueWrapper } from "@vue/test-utils";
import EditBasicInformation from "@/app/ui/views/sales/clients/client-management/component/edit-basic-information.vue";
import { ClientBilling, ClientTax } from "@/domain/entities/ClientManagement";
import { OptionsClass } from "@/domain/entities/MainApp";
import {
  clientCodConfigAmountData,
  clientPaymentMethodData
} from "@/domain/entities/ClientRegistration";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";

process.env = Object.assign(process.env, {
  VUE_APP_ENABLE_NEW_COD_BOOKING: "true",
  VUE_APP_ENABLE_COD_ONGKIR: "true"
});

ClientManagementController.detailClientManagement.clientType = "Client Induk";

describe("Test Client Management", () => {
  (FlagsMedusa as any) = {
    config_cod_ongkir_enable: {
      isEnabled: () => true
    },
    config_new_cod_booking_enable: {
      isEnabled: () => true
    }
  };
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = shallowMount(EditBasicInformation);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render successfully", () => {
    wrapper.vm.modelValue.clientType = "Client Induk";
    expect(wrapper.vm.isClientParent).toBeTruthy();
    expect(wrapper.vm.clientPaymentMethodData.length).toBe(2);
    expect(wrapper.vm.clientCodConfigAmountData.length).toBe(2);
    wrapper.vm.modelValue.clientPaymentMethod = clientPaymentMethodData.find(
      (payment: OptionsClass) => payment.value === "split_bill"
    );
    wrapper.vm.modelValue.clientCodConfigAmount = clientCodConfigAmountData.find(
      (cod: OptionsClass) => cod.value === "goods_price,total_tarif"
    );
    wrapper.vm.modelValue.clientCodShipmentDiscount = "12";
    expect(wrapper.vm.isEnableCodBooking).toBeTruthy();
    expect(wrapper.vm.isEnableCodOngkir).toBeTruthy();
    wrapper.vm.modelValue.clientTax = new ClientTax();
    wrapper.vm.modelValue.clientBilling = new ClientBilling();
    wrapper.vm.modelValue.clientType = "cabang client";
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.errorFormContactEmail).toBeDefined();
    expect(wrapper.vm.errorFormBankEmail).toBeDefined();
    expect(wrapper.vm.bankDetail).toBeDefined();
    expect(wrapper.vm.bankDetailSettlement).toBeDefined();
    expect(wrapper.vm.detailClient).toBeDefined();
    expect(wrapper.vm.districtList).toBeDefined();
    expect(wrapper.vm.loadingDistrictList).toBeDefined();
    expect(wrapper.vm.posList).toBeDefined();
    expect(wrapper.vm.loadingPosList).toBeDefined();
    expect(wrapper.vm.clientCategoryList).toBeDefined();
    expect(wrapper.vm.numeratorCommisionList).toBeDefined();
    expect(wrapper.vm.clientParentCommisionTypeList).toBeDefined();
    expect(wrapper.vm.anyFormError).toBeDefined();
    expect(wrapper.vm.clientType).toBeDefined();
    expect(wrapper.vm.isCodMandatory).toBeDefined();
    expect(wrapper.vm.isFormValidBillingSection).toBeDefined();
    expect(wrapper.vm.isFormValidTaxSection).toBeDefined();
  });
  test("form validation", () => {
    wrapper.vm.modelValue.clientPhone = wrapper.vm.formatPhoneNumber(
      "628123456"
    );
    expect(wrapper.vm.modelValue.clientPhone).toBe("8123456");
    expect(wrapper.vm.errorFormPhoneNumber).toBeFalsy();
    wrapper.vm.modelValue.clientNpwp = wrapper.vm.formatNPWP("A123B");
    expect(wrapper.vm.modelValue.clientNpwp).toBe("123");
    expect(wrapper.vm.errorFormNPWP).toBeTruthy();
    wrapper.vm.modelValue.clientBankAccountNumber = wrapper.vm.formatRekening(
      "A123B"
    );
    expect(wrapper.vm.modelValue.clientBankAccountNumber).toBe("123");
  });
  test("select function", () => {
    // client category
    wrapper.vm.onOpenSelectClientCategory();
    expect(wrapper.vm.isOpenClientCategory).toBeTruthy();
    wrapper.vm.onSelectClientCategory(
      wrapper.vm.clientCategoryList[1].name,
      wrapper.vm.clientCategoryList[1].value
    );
    expect(wrapper.vm.modelValue.clientCategory).toBe(
      wrapper.vm.clientCategoryList[1].value
    );
    expect(wrapper.vm.isOpenClientCategory).toBeFalsy();

    // commission numerator
    wrapper.vm.onOpenSelectNumeratorCommision();
    expect(wrapper.vm.isOpenSelectNumeratorCommision).toBeTruthy();
    wrapper.vm.onSelectNumeratorCommision(
      wrapper.vm.numeratorCommisionList[1].name,
      wrapper.vm.numeratorCommisionList[1].value
    );
    expect(wrapper.vm.modelValue.clientParentNumeratorCommision).toBe(
      wrapper.vm.numeratorCommisionList[1].value
    );
    expect(wrapper.vm.isOpenSelectNumeratorCommision).toBeFalsy();

    // commission type
    wrapper.vm.onOpenSelectCommissionType();
    expect(wrapper.vm.isOpenCommissionType).toBeTruthy();
    wrapper.vm.onSelectCommissionType(
      wrapper.vm.clientParentCommisionTypeList[1].name,
      wrapper.vm.clientParentCommisionTypeList[1].value
    );
    expect(wrapper.vm.modelValue.clientParentCommisionType).toBe(
      wrapper.vm.clientParentCommisionTypeList[1].value
    );
    expect(wrapper.vm.isOpenCommissionType).toBeFalsy();

    // company size
    wrapper.vm.onOpenSelectCompanySize();
    expect(wrapper.vm.isOpenCompanySize).toBeTruthy();
    wrapper.vm.onSelectCompanySize(
      wrapper.vm.companySizeList[1].name,
      wrapper.vm.companySizeList[1].value
    );
    expect(wrapper.vm.modelValue.clientCompanySize).toBe(
      wrapper.vm.companySizeList[1].value
    );
    expect(wrapper.vm.isOpenCompanySize).toBeFalsy();
  });

  test("it should submit pyaload", async () => {
    wrapper.vm.submitPayload();
    wrapper.vm.setSuccessSubmit();
    await wrapper.vm.handlerClose();
    expect(wrapper.emitted().resetData).toBeTruthy();
  });

  test("should error pad fee below 0", () => {
    wrapper.vm.detailClient.clientPadFeePercentage = -1;
    expect(wrapper.vm.errorPadFee.error).toBeTruthy();
    expect(wrapper.vm.errorPadFee.caption).toBe("Biaya PAD tidak boleh kosong");
  });

  test("should error pad fee more than 100%", () => {
    wrapper.vm.detailClient.clientPadFeePercentage = 111;
    expect(wrapper.vm.errorPadFee.error).toBeTruthy();
    expect(wrapper.vm.errorPadFee.caption).toBe(
      "Biaya PAD tidak boleh lebih dari 100%"
    );
  });

  test("should not pad fee", () => {
    wrapper.vm.detailClient.clientPadFeePercentage = 20;
    expect(wrapper.vm.errorPadFee.error).toBeFalsy();

    expect(wrapper.vm.clientCodShipmentDiscountTootltipDescription).toBe(
      "<ol class='ml-4 text-12px text-black-lp-300 number list-decimal'> <li> Klien akan dibebankan biaya booking STT COD sebesar <span class='font-bold'>ongkir klien setelah diskon.</span> </li> <li> Tipe COD amount harga barang + ongkir akan menggunakan <span class='font-bold'>ongkir klien sebelum diskon</span> </li> </ol>"
    );

    ClientManagementController.detailClientManagement.clientCodShipmentDiscount =
      "-1";
    wrapper = shallowMount(EditBasicInformation);
    expect(wrapper.vm.errorClientCodShipmentDiscount.error).toBeFalsy();
    expect(wrapper.vm.errorClientCodShipmentDiscount.caption).toBe("");
    ClientManagementController.detailClientManagement.clientCodShipmentDiscount =
      "31";
    wrapper = shallowMount(EditBasicInformation);
    expect(wrapper.vm.errorClientCodShipmentDiscount.error).toBeFalsy();
    expect(wrapper.vm.errorClientCodShipmentDiscount.caption).toBe("");
    ClientManagementController.detailClientManagement.clientCodShipmentDiscount =
      "12";
    wrapper = shallowMount(EditBasicInformation);
    expect(wrapper.vm.errorClientCodShipmentDiscount.error).toBeFalsy();
    expect(wrapper.vm.errorClientCodShipmentDiscount.caption).toBe("");
  });

  test("it should be get client type", async () => {
    wrapper = shallowMount(EditBasicInformation);
    wrapper.vm.modelValue.clientType = "induk client";
    expect(wrapper.vm.clientTypeValue).toBe("parent");

    wrapper = shallowMount(EditBasicInformation);
    wrapper.vm.modelValue.clientType = "cabang client";
    expect(wrapper.vm.clientTypeValue).toBe("branch");
  });

  test("it should be format number from string", async () => {
    expect(wrapper.vm.formatNumber("11,24")).toBe(11.24);
    expect(wrapper.vm.formatNumber("")).toBe("");
  });

  test("should get error form commission", () => {
    wrapper = shallowMount(EditBasicInformation);
    wrapper.vm.errorFormCommision
    expect(wrapper.vm.errorFormCommision).toEqual({
      error: false,
      errorCaption: ""
    })
  })

  test("shouuld validate error commission more than 100 %", () => {
    wrapper = shallowMount(EditBasicInformation);
    wrapper.vm.validateErrorcommission("101")
    expect(wrapper.vm.errorFormCommision.error).toBe(true)
    expect(wrapper.vm.errorFormCommision.errorCaption).toBe("Komisi POS tidak boleh lebih dari 100%")
  })

  test("shouuld validate error commission less than 100 %", () => {
    wrapper = shallowMount(EditBasicInformation);
    wrapper.vm.validateErrorcommission("80")
    expect(wrapper.vm.errorFormCommision.error).toBe(false)
    expect(wrapper.vm.errorFormCommision.errorCaption).toBe("")
  })

  test("should submit data", () => {
    wrapper = shallowMount(EditBasicInformation);
    wrapper.vm.onSubmit()
    wrapper.vm.showConfirmModal =  false;
    expect(wrapper.vm.showConfirmModal).toBe(false)
    expect(wrapper.vm.submitPayload).toBeDefined()
  })

  test("should test isEditDetailInvalid", () => {
    Object.assign(wrapper.vm.modelValue, {
      clientType: "cabang client",
      clientName: "mock",
      clientAddress: "mock",
      clientDistrict: "mock",
      clientEmail: "mock@mail.com",
      clientParentName: "mock",
      clientParentPOSCommision: "mock",
      clientContactName: "mock",
      clientContactJobTitle: "mock",
      clientContactEmail: "mock@mail.com",
      clientContactPhone: "898987978989",
      clientIsDeliveryOrder: false,
      clientBranchDoPaymentType: ""
    });

    expect(wrapper.vm.isEditDetailInvalid).toBeTruthy();

    wrapper = shallowMount(EditBasicInformation);
    wrapper.vm.modelValue.clientIsDeliveryOrder = true;
    expect(wrapper.vm.isEditDetailInvalid).toBeFalsy();

    wrapper = shallowMount(EditBasicInformation);
    wrapper.vm.modelValue.clientBranchDoPaymentType = "free";
    expect(wrapper.vm.isEditDetailInvalid).toBeTruthy();
  })
});
