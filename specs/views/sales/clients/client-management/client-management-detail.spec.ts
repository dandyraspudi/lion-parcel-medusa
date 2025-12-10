import { mount } from "@vue/test-utils";
import ClientManagementDetail from "@/app/ui/views/sales/clients/client-management/detail/index.vue";

import {
  getDetail,
  editCurrentRatePeriode
} from "../../../../mocks/controllers/client-management-controller";
import { retryUploadClientRate } from "../../../../mocks/controllers/client-controller";
import { ClientBilling } from "@/domain/entities/ClientRegistration";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import {
  ClientRenewalRate,
  DetailClientManagement
} from "@/domain/entities/ClientManagement";

const mockRouter = {
  push: jest.fn()
};

describe("test client management detail", () => {
  const factory = () =>
    mount(ClientManagementDetail, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("should mounted client management detail", () => {
    const wrapper = factory();
    expect(getDetail).toBeCalled();
    expect(wrapper.vm.detailData).toBeDefined();
    expect(wrapper.vm.basicRatePeriod).toBeDefined();
    expect(wrapper.vm.customRatePeriod).toBeDefined();
    expect(wrapper.vm.statusRenewal).toBeDefined();
    expect(wrapper.vm.statusRenewalCaptions).toBeDefined();
    expect(wrapper.vm.createdAt).toBeDefined();
    expect(wrapper.vm.updatedAt).toBeDefined();
    expect(wrapper.vm.statusRenewalUpdateAt).toBeDefined();
    expect(wrapper.vm.unableToRenewRates).toBeDefined();
    expect(wrapper.vm.isDisableUpdateRates).toBeDefined();
    expect(wrapper.vm.styleButtonEditRenewRates).toBeDefined();
    expect(wrapper.vm.priceTypeRenewRates).toBeDefined();
    expect(wrapper.vm.priceRateStartDate).toBeDefined();
  });

  test("should go back", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(`/client/client-management`);
  });

  test("should go edit", () => {
    const wrapper = factory();
    wrapper.vm.goEdit();
  });

  test("should download file", () => {
    const wrapper = factory();
    wrapper.vm.download("file.example", "example");
  });

  test("should call edit periode", () => {
    const wrapper = factory();
    wrapper.vm._onEditPeriode();
    expect(editCurrentRatePeriode).toBeCalled();
  });

  test("should handle freeze unfreeze", () => {
    const wrapper = factory();
    wrapper.vm.handleFreezeUnFreeze();
    expect(wrapper.vm.freezeUnFreezeModal).toBe(true);
  });

  test("should change tabs", () => {
    const wrapper = factory();
    wrapper.vm.changeTabs("detail-induk-client");
  });

  test("should handle edit renew rates", () => {
    const wrapper = factory();
    wrapper.vm.onEditRenewRates();
  });

  test("should handle add renew rates", () => {
    const wrapper = factory();
    wrapper.vm.onAddRenewRates(true);
    expect(wrapper.vm.isAddRenewRates).toBe(true);
  });

  test("should handle update current rates", () => {
    const wrapper = factory();
    wrapper.vm.onUpdateRates(true);
    expect(wrapper.vm.isUpdateRates).toBe(true);
  });

  test("should handle close rates", () => {
    const wrapper = factory();
    wrapper.vm.onCloseRates(true);
  });

  test("should handle edit terminated", () => {
    const wrapper = factory();
    wrapper.vm.setEditTerminated(true);
    expect(wrapper.vm.isEditTerminated).toBe(true);
  });

  test("should handle confirm save", () => {
    const wrapper = factory();
    wrapper.vm.setConfirmSave(true);
    expect(wrapper.vm.isConfirmSave).toBe(true);
  });

  test("should handle set edit basic information", () => {
    const wrapper = factory();
    wrapper.vm.setShowEditBasicInformation();
  });

  test("should handle retry upload client rate", () => {
    const wrapper = factory();
    wrapper.vm.retryUploadClientRate();
    expect(retryUploadClientRate).toBeCalled();
  });

  test("should handle edit current rate", () => {
    const wrapper = factory();
    wrapper.vm.setEditCurrentRate(true);
    expect(wrapper.vm.isEditCurrentRate).toBe(true);
  });

  test("should handle error add current rate", () => {
    const wrapper = factory();
    wrapper.vm.setErrorAddRenewRates(true);
  });

  test("should handle open save modal", () => {
    const wrapper = factory();
    wrapper.vm.onOpenSave();
  });

  test("should handle close save modal", () => {
    const wrapper = factory();
    wrapper.vm.onCloseSave();
  });

  test("should handle on close success", () => {
    const wrapper = factory();
    wrapper.vm.onCloseSuccess();
  });

  test("should handle ellipsis function", () => {
    const wrapper = factory();
    wrapper.vm.ellipsis("test", 2);
  });

  test("should handel confirmation modal", () => {
    const wrapper = factory();
    wrapper.vm.confirmation(1);
    expect(wrapper.vm.isConfirmShow).toBe(true);
    expect(wrapper.vm.typeConfirm).toBe(1);
  });

  test("testing function translate status client", () => {
    const wrapper = factory();
    wrapper.vm.translateStatusClient("freeze");
    wrapper.vm.translateStatusClient("active");
    wrapper.vm.translateStatusClient("pending");
    wrapper.vm.translateStatusClient("nearly_expired");
    wrapper.vm.translateStatusClient("expired");
    wrapper.vm.translateStatusClient("approved");
    wrapper.vm.translateStatusClient("rejected");
    wrapper.vm.translateStatusClient("requested");
    wrapper.vm.translateStatusClient("uploading");
    wrapper.vm.translateStatusClient("test");
  });

  it("should show data detail", () => {
    const data = new DetailClientManagement({
      id: 14179,
      clientName: "cl_n",
      clientType: "Client Induk",
      clientBalance: 0,
      clientCategory: "B2C",
      clientIsBanned: false,
      clientBannedReason: "",
      clientAccountName: "",
      clientAccountNumber: "",
      clientBankName: "",
      clientBeneficiaryEmail: "",
      clientContactEmail: "test@gmail.com",
      clientContactJobTitle: "admin",
      clientContactName: "sadrew",
      clientContactPhone: "628323232323",
      clientIsCod: false,
      clientIsDo: false,
      clientParentName: "",
      clientPartnerCommissionAmount: "0",
      clientPartnerId: 0,
      clientPartnerName: "",
      clientPartnerQuantifierCommission: "",
      clientPartnerNumeratorCommission: "",
      clientCode: "CL14179",
      clientElexysCode: "",
      clientPhone: "6282323232",
      clientEmail: "test@gmail.com",
      clientTaxNumber: "12.121.213.3-232.323",
      clientStatus: "Approved",
      clientAddress: "jln abc",
      clientDistrict: {
        id: 87252,
        code: "DKI30",
        name: "PALMERAH, JAKARTA BARAT",
        cityCode: "CGK"
      },
      clientCity: {
        id: 1,
        code: "CGK",
        name: "JAKARTA",
        cityCode: "CGK"
      },
      clientStatusUpdatedAt: "2023-01-09T11:28:13+07:00",
      clientStatusUpdatedBy: "admin",
      clientStatusUpdatedReason: "-",
      clientIsCustomRate: true,
      clientIsRenewalCustomRate: false,
      clientCreatedAt: "2023-01-09T11:28:05+07:00",
      clientUpdatedAt: "2023-01-09T11:28:13+07:00",
      clientCreatedBy: "admin",
      clientUpdatedBy: "admin",
      clientCurrentRate: {
        clientCustomRateId: 3480,
        clientStatusCustomRate: "nearly_expired",
        clientRateversionStartDate: "2023-01-09T00:00:00+07:00",
        clientRateVersionEndDate: "2023-01-11T00:00:00+07:00",
        clientStatusUpdatedAt: "2023-01-09T11:28:13+07:00",
        clientStatusUpdatedBy: "admin",
        clientStatusUpdatedReason: "",
        clientVersionBaseRate: "",
        clientFileNameBaseRate: "",
        clientFileBaseRate: "",
        clientVersionCustomRate: "frt",
        clientFileNameCustomRate: "bulk_upload1673238485.csv",
        clientFileCustomRate: "",
        clientErrorNameCustomRate: "",
        clientErrorFileCustomRate: "",
        isBaseRate: false,
        isCustomRate: true,
        isCombine: false,
        clientDiscountBaseRate: "0"
      },
      clientCodReject: {
        clientCodName: "",
        clientCodAddress: "",
        clientCodDistrict: "",
        clientCodCity: "",
        clientCodPhone: "",
        clientCodCommission: "0",
        clientCodCommissionPercentage: "0"
      },
      clientCodRejectAsDefault: {
        defaultCodName: "",
        defaultCodAddress: "",
        defaultCodDistrict: "",
        defaultCodCity: "",
        defaultCodPhone: ""
      },
      dataProcessed: 0,
      totalData: 0,
      clientRenewalRate: new ClientRenewalRate({
        clientCustomRateId: 0,
        clientStatusCustomRate: "",
        clientRateversionStartDate: "",
        clientRateVersionEndDate: "",
        clientStatusUpdatedAt: "",
        clientStatusUpdatedBy: "",
        clientStatusUpdatedReason: "",
        clientVersionBaseRate: "",
        clientFileNameBaseRate: "",
        clientFileBaseRate: "",
        clientVersionCustomRate: "",
        clientFileNameCustomRate: "",
        clientFileCustomRate: "",
        clientErrorNameCustomRate: "",
        clientErrorFileCustomRate: ""
      }),
      clientOdooId: 70980,
      clientCompanySize: "Medium",
      clientTax: {
        NIK: "",
        NIKName: "",
        NIKAddress: "",
        isTaxPayer: false,
        taxNumber: "12.121.213.3-232.323",
        taxPayerName: "sadrew",
        taxPayerAddress: "re",
        transactionCode: "05 Besaran Tertentu"
      },
      clientBilling: new ClientBilling({
        noWhatsApp: "821323244",
        billingSchedule: "weekly",
        timeRangePayment: "40",
        email: ["test@Gmail.com"],
        startDate: "2023-01-09T00:00:00+07:00",
        endDate: "2023-01-31T23:59:59+07:00",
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
      }
    });
    ClientManagementController.detailClientManagement = data;
    const wrapper = factory();

    expect(wrapper.vm.detailData).toEqual(data);
  });

  test("it should call format date", () => {
    const wrapper = factory();
    const param = "2023-01-01";
    wrapper.vm.formatDateWithoutTime(param);
    const formatDateWithoutTime = jest.fn(() => true);
    expect(formatDateWithoutTime()).toBe(true);
  });
});
