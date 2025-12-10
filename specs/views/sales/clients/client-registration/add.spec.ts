import { mount, VueWrapper } from "@vue/test-utils";
import AddClientRegistration from "@/app/ui/views/sales/clients/client-registration/component/add.vue";
import downloadFile from "@/app/infrastructures/misc/common-library/DownloadFile";
import {
  setOpenModal,
  setIsExist,
  setErrorDocument,
  setOpenModalSuccess
} from "../../../../mocks/controllers/client-registration-controller";
import { getPosList } from "../../../../mocks/controllers/pos-controller";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import { PosController } from "@/app/ui/controllers/PosController";
import { PosData } from "@/domain/entities/Pos";

jest.mock("@/app/infrastructures/misc/common-library/DownloadFile", () =>
  jest.fn()
);

const mockRouter = {
  push: jest.fn()
};
const mockRoute = {
  meta: {
    form: "parent"
  }
};

describe("Test Client Registration", () => {
  let wrapper: VueWrapper<any>;
  PosController.posList.data = [new PosData()];
  const mockForm = {
    companyName: "mock",
    address: "mock",
    email: "mock@mail.co",
    phone: "899999999",
    district: "cgk",
    parent: {
      parentName: "mock",
      posName: "mock",
      commision: "50",
      commisionType: "mock",
      numeratorCommission: "mock"
    },
    contact: {
      name: "mock",
      level: "mock",
      email: "mock@mail.co",
      phone: "899999999"
    },
    cod: true,
    codRej: {
      receiverName: "mock",
      receiverAddress: "mock",
      district: "mock",
      commision: "50",
      phone: "899999999",
      codAmountType: "good_price",
      codShipmentDiscount: "89.90"
    },
    priceRateStartDate: new Date(),
    priceRateEndDate: new Date(new Date().setDate(new Date().getDate() + 6)),
    clientCategory: "mock",
    companySize: "small",
    discount: "50",
    versionBasic: { rateVersionName: "" },
    tax: {
      NIK: "mock",
      NIKName: "mock",
      NIKAddress: "mock",
      isTaxPayer: true,
      taxNumber: "444444",
      transactionCode: "05 Besaran Tertentu"
    },
    billingInformation: {
      noWhatsApp: "0899999999",
      billingSchedule: "bi-mock",
      timeRangePayment: "mock",
      email: ["mail@mail.co"],
      startDate: "mock",
      endDate: "mock",
      attachment: "mock"
    },
    isCustomRate: 0
  };

  beforeEach(() => {
    wrapper = mount(AddClientRegistration, {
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

  it("should render successfully", () => {
    const paymentMethodList = [
      {
        name: "Pilih metode pembayaran",
        value: ""
      },
      {
        name: "Invoice",
        value: "invoice"
      },
      {
        name: "Split Bill",
        value: "split_bill"
      }
    ];
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.paymentMethodList).toEqual(paymentMethodList);
    const codAmountTypes = [
      {
        name: "Pilih COD amount",
        value: ""
      },
      {
        name: "Harga Barang",
        value: "goods_price"
      },
      {
        name: "Harga Barang & Ongkir Klien",
        value: "goods_price,total_tarif"
      }
    ];
    const tooltipCODShipmentDiscount = `<ol style="list-style: number; padding-left: 15px;">
    <li>Klien akan dibebankan biaya booking STT COD sebesar <strong>ongkir klien setelah <br />diskon.</strong></li>
    <li>Tipe COD amount harga barang + ongkir akan menggunakan <strong>ongkir klien <br/>sebelum diskon</strong></li>
  </ol>`;
    expect(wrapper).toBeTruthy();
    expect(wrapper.vm.codAmountTypes).toEqual(codAmountTypes);
    expect(wrapper.vm.tooltipCODShipmentDiscount).toBe(
      tooltipCODShipmentDiscount
    );
  });

  it("should download file", () => {
    wrapper.vm.download("", "template");
    expect(downloadFile).toHaveBeenCalled();
  });

  it("should validate email", () => {
    wrapper.vm.validateEmail("contactemail");
    expect(wrapper.vm.error.email).toBeTruthy();
    wrapper.vm.validateEmail("contact@mail.co");
    expect(wrapper.vm.error.email).toBeFalsy();
  });

  it("should validate contact email", () => {
    wrapper.vm.validateContactEmail("contactemail");
    expect(wrapper.vm.error.contactEmail).toBeTruthy();
    wrapper.vm.validateContactEmail("contact@mail.co");
    expect(wrapper.vm.error.contactEmail).toBeFalsy();
  });

  it("should validate phone number", () => {
    wrapper.vm.validatePhone("+628888");
    expect(wrapper.vm.error.phone).toBeTruthy();
    wrapper.vm.isFill = true;
    wrapper.vm.validatePhone("62888899");
    expect(wrapper.vm.error.phone).toBeFalsy();
  });

  it("should validate contact phone", () => {
    wrapper.vm.validateContactPhone("+628888");
    expect(wrapper.vm.error.contactPhone).toBeTruthy();
    wrapper.vm.validateContactPhone("62888899");
    expect(wrapper.vm.error.contactPhone).toBeFalsy();
  });

  it("should validate discount", () => {
    wrapper.vm.validateDiscount("-1");
    expect(wrapper.vm.error.discount).toBeTruthy();
    wrapper.vm.validateDiscount("32");
    expect(wrapper.vm.error.discount).toBeTruthy();
    wrapper.vm.validateDiscount("12");
    expect(wrapper.vm.error.discount).toBeFalsy();
  });

  it("should validate commission", () => {
    wrapper.vm.validateCommision("-1");
    expect(wrapper.vm.error.commision).toBeTruthy();
    expect(wrapper.vm.errorCaptionCommision).toBe(
      "Komisi tidak boleh nol/kosong"
    );
    wrapper.vm.validateCommision("1000");
    expect(wrapper.vm.error.commision).toBeTruthy();
    expect(wrapper.vm.errorCaptionCommision).toBe(
      "Komisi tidak boleh lebih dari 100%"
    );
    wrapper.vm.validateCommision("50");
    expect(wrapper.vm.error.commision).toBeFalsy();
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

  it("should open save", () => {
    wrapper.vm.onOpenSave();
    expect(setOpenModal).toHaveBeenCalledWith(true);
  });

  it("should close save", () => {
    wrapper.vm.onCloseSave();
    expect(setOpenModal).toHaveBeenCalledWith(false);
  });

  it("should handle cancel close", () => {
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.answer).toBeFalsy();
    expect(wrapper.vm.isAddTerminated).toBeFalsy();
  });

  it("should handle close", () => {
    wrapper.vm.handlerClose();
    expect(wrapper.vm.answer).toBeTruthy();
    expect(wrapper.vm.isAddTerminated).toBeFalsy();
    expect(mockRouter.push).toHaveBeenCalledWith(wrapper.vm.newPath);
  });

  it("should set is exist", () => {
    wrapper.vm.setIsExist(false);
    expect(setIsExist).toHaveBeenCalledWith(false);
    wrapper.vm.setIsExist(true);
    expect(setIsExist).toHaveBeenCalledWith(true);
  });

  it("should set isOpenClientCategory to true when onOpenSelectClientCategory called", () => {
    wrapper.vm.onOpenSelectClientCategory();
    expect(wrapper.vm.isOpenClientCategory).toBeTruthy();
  });

  it("should set isOpenClientCategory to false when onCloseSelectClientCategory called", () => {
    wrapper.vm.onCloseSelectClientCategory();
    expect(wrapper.vm.isOpenClientCategory).toBeFalsy();
  });

  it("should set form.clientCategory when onSelectClientCategory called", () => {
    wrapper.vm.onSelectClientCategory("Business to Business", "B2B");
    expect(wrapper.vm.form.clientCategory).toBe("B2B");
  });

  it("should set isOpenCompanySize to true when onOpenSelectCompanySize called", () => {
    wrapper.vm.onOpenSelectCompanySize();
    expect(wrapper.vm.isOpenCompanySize).toBeTruthy();
  });

  it("should set form.companySize and close company size when onSelectCompanySize called", () => {
    wrapper.vm.onSelectCompanySize("Small", "small");
    expect(wrapper.vm.form.companySize).toBe("small");
    expect(wrapper.vm.isOpenCompanySize).toBeFalsy();
  });

  it("should get pos by city", () => {
    wrapper.vm.isFill = true;
    wrapper.vm.getPOSByCity({ cityCode: "cgk" });
    expect(wrapper.vm.cityCode).toBe("cgk");
    expect(getPosList).toHaveBeenCalled();
  });

  it("should auto fill form codrej", () => {
    wrapper.vm.autoFill();
    expect(wrapper.vm.error.codRejPhone).toBeFalsy();
    expect(wrapper.vm.autoFillColumnDisabled).toBeTruthy();
    wrapper.vm.isFill = true;
    wrapper.vm.autoFill();
    expect(wrapper.vm.autoFillColumnDisabled).toBeFalsy();
  });

  it("should set codRej.receiverName when fullFilledCodReceiver called", () => {
    wrapper.vm.isFill = true;
    wrapper.vm.fullFilledCodReceiver("receiver name");
    expect(wrapper.vm.form.codRej.receiverName).toBe("receiver name");
  });

  it("should set codRej.receiverAddress when fullFilledCodAddressReceiver called", () => {
    wrapper.vm.isFill = true;
    wrapper.vm.fullFilledCodAddressReceiver("address receiver");
    expect(wrapper.vm.form.codRej.receiverAddress).toBe("address receiver");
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

  it("should set isOpenNumeratorCommission to true when onOpenSelectNumeratorCommission called", () => {
    wrapper.vm.onOpenSelectNumeratorCommission();
    expect(wrapper.vm.isOpenNumeratorCommission).toBeTruthy();
  });

  it("should set form.parent.numeratorCommission and close numerator commission when onSelectNumeratorCommission called", () => {
    wrapper.vm.onSelectNumeratorCommission("Harga Retail", "retail-rate");
    expect(wrapper.vm.form.parent.numeratorCommission).toBe("retail-rate");
    expect(wrapper.vm.isOpenNumeratorCommission).toBeFalsy();
  });

  it("should set isOpenCommissionType to true when onOpenSelectCommissionType called", () => {
    wrapper.vm.onOpenSelectCommissionType();
    expect(wrapper.vm.isOpenCommissionType).toBeTruthy();
  });

  it("should set form.parent.numeratorCommission and close commission type when onSelectCommissionType called", () => {
    wrapper.vm.onSelectCommissionType(
      "Shipping surcharge",
      "shipping_surcharge"
    );
    expect(wrapper.vm.form.parent.commisionType).toBe("shipping_surcharge");
    expect(wrapper.vm.isOpenCommissionType).toBeFalsy();
  });

  it("should add client", async () => {
    await wrapper.vm._onAdd();
    mockForm.isCustomRate = 2;
    Object.assign(wrapper.vm.form, mockForm);
    await wrapper.vm._onAdd();
    expect(wrapper.vm.openSuccess).toBeTruthy();
    expect(mockRouter.push).toHaveBeenCalledWith("/client/client-registration");
    mockForm.isCustomRate = 0;
  });

  it("should set stab on switch stab", () => {
    wrapper.vm.switchStep(0);
    expect(wrapper.vm.isFisrtStep).toBeTruthy();
    wrapper.vm.switchStep(1);
    expect(wrapper.vm.isFisrtStep).toBeFalsy();
  });

  it("should validate start date and end date", () => {
    Object.assign(wrapper.vm.form, mockForm);
    expect(wrapper.vm.validateStartEndDate).toBeFalsy();
  });

  it("should check is form valid", () => {
    Object.assign(wrapper.vm.form, mockForm);
    expect(wrapper.vm.isFormValid).toBeTruthy();
    // set formType for next test
    mockRoute.meta.form = "branch";
  });

  // test add branch client
  it("should check is form valid", () => {
    Object.assign(wrapper.vm.form, mockForm);
    expect(wrapper.vm.isFormValidBranch).toBeTruthy();
  });

  it("should create client branch", async () => {
    await wrapper.vm.createClientBranch();
    Object.assign(wrapper.vm.form, mockForm);
    await wrapper.vm.createClientBranch();
    expect(wrapper.vm.openSuccess).toBeFalsy();
    expect(mockRouter.push).toHaveBeenCalledWith("/client/client-registration");

    // set error for next test
    ClientRegistrationController.isErrorEdit = true;
    ClientRegistrationController.isErrorCause = "internet";
  });

  it("should show error", () => {
    ClientRegistrationController.isErrorEdit = true;
    expect(wrapper.vm.isErrorEdit).toBeTruthy();
    expect(wrapper.vm.errorCause).toBe("internet");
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

    wrapper.vm.openSuccess = true;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    expect(setErrorDocument).toHaveBeenCalledWith(false);
    expect(setOpenModalSuccess).toHaveBeenCalledWith(false);
  });

  it("Should open payment method", () => {
    wrapper.vm.onOpenPaymentMethod();
    expect(wrapper.vm.isOpePaymentMethod).toBe(true);
  });

  it("Should close payment method", () => {
    wrapper.vm.onCloseSelectPaymentMethod();
    expect(wrapper.vm.isOpePaymentMethod).toBe(false);
  });

  it("Should select payment method", () => {
    wrapper.vm.onSelectPaymentMethod("Mock", "mock");
    expect(wrapper.vm.form.paymentMethod).toBe("mock");
  });

  it("should on open cod amount", () => {
    wrapper.vm.onOpenCODAmount();
    expect(wrapper.vm.isOpenCODAmount).toBe(true);
  });

  it("should on close cod amount", () => {
    wrapper.vm.onCloseCODAmount();
    expect(wrapper.vm.isOpenCODAmount).toBe(false);
  });

  it("should on select cod amount", () => {
    wrapper.vm.onSelectCODAmount("Mock", "mock");
    expect(wrapper.vm.form.codRej.codAmountType).toBe("mock");
  });

  it("should validate cod rej shipment discount more than 100", () => {
    const value = "120";
    wrapper.vm.validateCodRejShipmentDiscount(value);
    value.replace(/,/g, ".");
    expect(wrapper.vm.error.codRejShipmentDiscount).toBe(true);
    expect(wrapper.vm.errorCaptionCodRejShipmentDiscount).toBe(
      "Persentase Diskon COD tidak boleh lebih dari 100%"
    );
  });

  it("should validate cod rej shipment discount less than 100", () => {
    const value = "90";
    wrapper.vm.validateCodRejShipmentDiscount(value);
    value.replace(/,/g, ".");
    expect(wrapper.vm.error.codRejShipmentDiscount).toBe(false);
    expect(wrapper.vm.errorCaptionCodRejShipmentDiscount).toBe("");
  });
});
