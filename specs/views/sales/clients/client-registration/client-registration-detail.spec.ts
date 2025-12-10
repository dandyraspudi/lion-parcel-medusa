/* eslint-disable @typescript-eslint/camelcase */
import { shallowMount } from "@vue/test-utils";
import ClientRegistrationDetail from "@/app/ui/views/sales/clients/client-registration/detail/index.vue";

import {
  getDetail,
  approveClientRegistration,
  rejectClientRegistration,
  handleError
} from "../../../../mocks/controllers/client-registration-controller";
import { retryUploadClientRate } from "../../../../mocks/controllers/client-controller";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import {
  ClientBilling,
  clientCodConfigAmountData,
  clientPaymentMethodData
} from "@/domain/entities/ClientRegistration";
import { OptionsClass } from "@/domain/entities/MainApp";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";

process.env = Object.assign(process.env, {
  VUE_APP_ENABLE_NEW_COD_BOOKING: "true",
  VUE_APP_ENABLE_COD_ONGKIR: "true"
});

const mockRouter = {
  push: jest.fn()
};

describe("test client registration detail", () => {
  (FlagsMedusa as any) = {
    config_cod_ongkir_enable: {
      isEnabled: () => true
    },
    config_new_cod_booking_enable: {
      isEnabled: () => true
    },
    config_extra_receipt: {
      isEnabled: () => false
    }
  };
  const factory = () =>
    shallowMount(ClientRegistrationDetail, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("should mounted client registration detail", () => {
    const wrapper = factory();
    expect(wrapper.vm.isEnableCodBooking).toBeTruthy();
    expect(wrapper.vm.isEnableCodOngkir).toBeTruthy();
    expect(getDetail).toBeCalled();
    expect(wrapper.vm.detailData).toBeDefined();
    expect(wrapper.vm.isElexys).toBeDefined();
    expect(wrapper.vm.isEditDetail).toBeDefined();
    expect(wrapper.vm.clientCategory).toBeDefined();
    expect(wrapper.vm.convertCreatedAt).toBeDefined();
    expect(wrapper.vm.convertUpdatedAt).toBeDefined();
    expect(wrapper.vm.customRatePeriod).toBeDefined();
    expect(wrapper.vm.rejectedBy).toBeDefined();
    expect(wrapper.vm.rejectedAt).toBeDefined();
    expect(wrapper.vm.priceTypeRenewRates).toBeDefined();
  });

  test("should go back", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(`/client/client-registration`);
  });

  test("should change tabs", () => {
    const wrapper = factory();
    wrapper.vm.changeTabs(false, "detail-induk-client");
  });

  test("should open modal fixing rates", () => {
    const wrapper = factory();
    wrapper.vm.onConfirmFixingRates(true);
  });

  test("should handle approval client", () => {
    const wrapper = factory();
    wrapper.vm.onApproved();
    expect(approveClientRegistration).toBeCalled();
  });

  test("should handle rejected client", () => {
    const wrapper = factory();
    wrapper.vm.onRejected();
    expect(rejectClientRegistration).toBeCalled();
  });

  test("should handle retry upload client rate", () => {
    const wrapper = factory();
    wrapper.vm.retryUploadClientRate();
    expect(retryUploadClientRate).toBeCalled();
  });

  test("should handle error", () => {
    const wrapper = factory();
    wrapper.vm.handleError();
    expect(handleError).toBeCalled();
  });

  test("should reset modal", () => {
    const wrapper = factory();
    wrapper.vm.onResetModal();
  });

  it("should show data detail", () => {
    const data = {
      id: 14163,
      clientCode: "CL14163",
      clientCodeElexys: "",
      clientName: " surya",
      clientPhone: "8323232323",
      clientEmail: "test@gmail.com",
      clientType: "Client Induk",
      clientCategory: "B2B",
      clientTaxNumber: "12.132.323.2-323.232",
      clientStatus: "Rejected",
      clientAddress: "jln testing",
      clientDistrict: {
        id: 87211,
        code: "DIY67",
        name: "SLEMAN, SLEMAN",
        cityCode: "JOG"
      },
      clientCity: {
        id: 282,
        code: "JOG",
        name: "JOGJAKARTA",
        cityCode: "JOG"
      },
      clientStatusUpdatedAt: "2022-12-23T18:19:09+07:00",
      clientStatusUpdatedBy: "admin",
      clientStatusUpdatedReason:
        "Berkas harga custom salah, mohon download ulang berkas yang salah untuk melihat error message & resubmit ulang berkas",
      clientParentId: 0,
      clientParentName: "",
      clientPartner: {
        clientPartnerId: 0,
        clientPartnerName: "",
        clientPartnerQuantifierCommission: "",
        clientPartnerCommissionAmount: 0,
        clientPartnerNumeratorCommision: ""
      },
      clientContact: {
        clientContactName: "asad",
        clientContactJobTitle: "admin",
        clientContactPhone: "832323232",
        clientContactEmail: "test@gmail.com"
      },
      clientIsCustomRate: "custom",
      clientIsRenewalCustomRate: false,
      clientIsCod: false,
      clientIsMixpack: false,
      clientIsDo: false,
      clientCreatedAt: "2022-12-23T18:19:09+07:00",
      clientUpdatedAt: "2022-12-23T18:20:19+07:00",
      clientCreatedBy: "admin",
      clientUpdatedBy: "admin",
      clientCurrentRate: {
        clientCustomRateId: 3465,
        clientStatusCustomRate: "rejected",
        clientRateVersionStartDate: "2022-12-24T00:00:00+07:00",
        clientRateVersionEndate: "2022-12-25T00:00:00+07:00",
        clientStatusUpdatedAt: "",
        clientStatusUpdatedBy: "",
        clientStatusUpdatedReason:
          "Berkas harga custom salah, mohon download ulang berkas yang salah untuk melihat error message & resubmit ulang berkas",
        clientVersionBaseRate: "",
        clientDiscountBaseRate: 0,
        clientFileNameBaseRate: "-",
        clientFileBaseRate: "",
        clientVersionCustomRate: "dfr",
        clientFileNameCustomRate: "bulk_upload1671794349.csv",
        clientFileCustomRate: "",
        clientErrorNameCustomRate: "error_log_bulk_upload1671794349.csv",
        clientErrorFileCustomRate: "",
        clientStatusBulk: "partially"
      },
      clientRenewalRate: null,
      clientCodReject: {
        clientCodName: "",
        clientCodAddress: "",
        clientCodDistrict: {
          id: 0,
          code: "",
          name: "",
          cityCode: ""
        },
        clientCodPhone: "",
        clientCodCommission: "0"
      },
      clientCodRejectAsDefault: {
        defaultCodName: "",
        defaultCodAddress: "",
        defaultCodDistrict: {
          id: 0,
          code: "",
          name: "",
          cityCode: ""
        },
        defaultCodPhone: ""
      },
      clientBankName: "",
      clientBankNumber: "",
      clientBankEmail: "",
      clientBankLabel: "",
      dataProcessed: 991,
      totalData: 991,
      clientCompanySize: "Small",
      clientTax: {
        NIK: "",
        NIKName: "",
        NIKAddress: "",
        isTaxPayer: false,
        taxNumber: "12.132.323.2-323.232",
        taxPayerName: "3232323232323",
        taxPayerAddress: "jln abcd",
        transactionCode: "05 Besaran Tertentu"
      },
      clientBilling: new ClientBilling({
        noWhatsApp: "83232323",
        billingSchedule: "daily",
        timeRangePayment: "07",
        email: ["test@gmail.com"],
        startDate: "2022-12-23T00:00:00+07:00",
        endDate: "2022-12-31T23:59:59+07:00",
        attachment: "",
        attachmentUrl: ""
      }),
      bankDetail: {
        bankLabel: "",
        bankName: "",
        accountNo: "",
        accountName: "",
        email: "",
        logo: ""
      },
      bankSettlement: {
        bankLabel: "VA ",
        bankName: "",
        accountNo: "",
        accountName: "",
        email: "",
        logo: ""
      },
      clientPaymentMethod:
        clientPaymentMethodData.find(
          (payment: OptionsClass) => payment.value === "split_bill"
        ) || new OptionsClass(),
      clientCodConfigAmount:
        clientCodConfigAmountData.find(
          (cod: OptionsClass) => cod.value === "goods_price,total_tarif"
        ) || new OptionsClass(),
      clientCodShipmentDiscount: "12",
      clientPadFee: 0
    };
    ClientRegistrationController.clientRegistrationDetail = data;
    const wrapper = factory();

    expect(wrapper.vm.isClientParent).toBeTruthy();
    expect(wrapper.vm.detailData).toEqual(data);
  });
});
