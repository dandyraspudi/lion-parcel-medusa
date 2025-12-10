/* eslint-disable @typescript-eslint/camelcase */
import Form from "@/app/ui/views/courier-management/form/index.vue";
import { VueWrapper, config, mount } from "@vue/test-utils";
import { mockRouter } from "../../mocks/general";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import { ClientPartnerOptions } from "@/domain/entities/CnManifest";
import { closeErrorMessage } from "../../mocks/controllers/main-app-controller";
import { AccountController } from "@/app/ui/controllers/AccountController";
import {
  BankDetail,
  CourierManagementDetail
} from "@/domain/entities/CourierManagement";
import { COURIER_MANAGEMENT } from "@/app/infrastructures/misc/RolePermission";
import { CourierManagementController } from "@/app/ui/controllers/CourierManagementController";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";

COURIER_MANAGEMENT.EDIT = "allowed";

process.env = Object.assign(process.env, {
  VUE_APP_MODIFY_COURIER_ONLY_INTERNAL: "false"
});

describe("Test Courier Management Add", () => {
  (FlagsMedusa as any) = {
    config_modify_courier_enable: {
      isEnabled: () => true
    }
  };
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Form, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  jest.useFakeTimers();

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render form courier", () => {
    AccountController.accountData.account_type = "internal";
    expect(wrapper.vm).toBeDefined();
    expect(wrapper.vm.title).toBe("Tambah Kurir");
    expect(wrapper.text()).toContain("Nama Konsol/POS");
    expect(wrapper.vm.isEdit).toBeFalsy();
  });

  it("should open, close & select courier type", () => {
    wrapper.vm.onOpenSelectCourierType();
    expect(wrapper.vm.isOpenCourierType).toBeTruthy();
    wrapper.vm.onCloseSelectCourierType();
    expect(wrapper.vm.isOpenCourierType).toBeFalsy();
    wrapper.vm.onSelectCourierType("", "");
    expect(wrapper.vm.dataCourier.vehicleType).toBe("");
    wrapper.vm.onSelectCourierType("POS", "POS");
    expect(wrapper.vm.dataCourier.vehicleType).toBe("MOTORCYCLE");
    wrapper.vm.onSelectCourierType("Truck", "TRUCK");
    expect(wrapper.vm.dataCourier.vehicleType).toBe("TRUCK");
  });

  it("should open, close & select announcement courier type", () => {
    wrapper.vm.onOpenSelectAnnouncementCourierType();
    expect(wrapper.vm.isOpenAnnouncementCourierType).toBeTruthy();
    wrapper.vm.onCloseSelectAnnouncementCourierType();
    expect(wrapper.vm.isOpenAnnouncementCourierType).toBeFalsy();
    wrapper.vm.onSelectAnnouncementCourierType("POS", "POS");
    expect(wrapper.vm.dataCourier.announcementCourierType).toBe("POS");
  });

  it("should open, close & select vehicle type", () => {
    wrapper.vm.onOpenSelectVehicleType();
    expect(wrapper.vm.isOpenVehicleType).toBeTruthy();
    wrapper.vm.onCloseSelectVehicleType();
    expect(wrapper.vm.isOpenVehicleType).toBeFalsy();
    wrapper.vm.onSelectVehicleType("Truck", "TRUCK");
    expect(wrapper.vm.dataCourier.vehicleType).toBe("TRUCK");
  });

  it("should open, close & select bank", () => {
    wrapper.vm.onOpenSelectBank();
    expect(wrapper.vm.isOpenBank).toBeTruthy();
    wrapper.vm.onCloseSelectBank();
    expect(wrapper.vm.isOpenBank).toBeFalsy();
    wrapper.vm.onSelectBank("BCA", "BCA");
    expect(wrapper.vm.dataCourier.bank.bankId).toBe("BCA");

    PartnerController.fetchListPartnerOptions = jest
      .fn()
      .mockResolvedValue([new ClientPartnerOptions()]);
  });

  it("should format number", () => {
    expect(wrapper.vm.formatNumber("abc8999")).toBe("8999");
  });

  it("should format plate number", () => {
    expect(wrapper.vm.formatPlateNumber("ab8989c")).toBe("AB8989C");
  });

  it("should go to courier management list", () => {
    wrapper.vm.onBack();
    expect(mockRouter.push).toHaveBeenCalled();
  });

  it("should validate form courier", () => {
    wrapper.vm.dataCourier = new CourierManagementDetail({
      fullname: "mock",
      phoneNumber: "899999999",
      courierType: "TRUCK",
      announcementCourierType: "TRUCK",
      vehicleType: "TRUCK",
      vehiclePlate: "K2333F",
      partner: new ClientPartnerOptions({
        partnerExternalCode: "SUB-111"
      }),
      bank: new BankDetail({
        bankId: "BCA",
        bankAccount: "mock",
        bankAccountName: "mock"
      })
    });

    expect(wrapper.vm.isFormValid).toBeTruthy();
    wrapper.vm.dataCourier = new CourierManagementDetail({
      fullname: "mock",
      phoneNumber: "899999999",
      courierType: "TRUCK",
      announcementCourierType: "TRUCK",
      vehicleType: "TRUCK",
      vehiclePlate: "K2333F",
      partner: new ClientPartnerOptions({
        partnerExternalCode: "SUB-111"
      })
    });

    expect(wrapper.vm.isFormValid).toBeTruthy();
    expect(JSON.stringify(wrapper.vm.subData)).toContain(
      '{"status":"","createdAt":"","createdBy":"","updatedAt":"","updatedBy":"","isEditable":false}'
    );
  });

  it("should validate phone number", () => {
    wrapper.vm.validatePhone("89999");
    expect(wrapper.vm.error.phoneNumber).toBeTruthy();
    wrapper.vm.validatePhone("8989898989");
    expect(wrapper.vm.error.phoneNumber).toBeFalsy();
  });

  it("should validate courier type", () => {
    wrapper.vm.validateCourierType();
    expect(wrapper.vm.error.courierType).toBeTruthy();
    wrapper.vm.onSelectCourierType("POS", "POS");
    wrapper.vm.validateCourierType();
    expect(wrapper.vm.error.courierType).toBeFalsy();
  });

  it("should validate vehicle number", () => {
    AccountController.accountData.account_type = "partner";
    AccountController.accountData.account_type_detail.type = "pos";
    wrapper.vm.validateVehicleNumber();
    expect(wrapper.vm.error.vehiclePlate).toBeTruthy();
    wrapper.vm.dataCourier.vehiclePlate = "K9999F";
    wrapper.vm.validateVehicleNumber();
    expect(wrapper.vm.error.vehiclePlate).toBeFalsy();
  });

  it("should validate bank account", () => {
    AccountController.accountData.account_type_detail.type = "console";
    wrapper.vm.validateBankAccount();
    expect(wrapper.vm.error.bankAccount).toBeTruthy();
    wrapper.vm.dataCourier.bank.bankAccount = "872638712638";
    wrapper.vm.validateBankAccount();
    expect(wrapper.vm.error.bankAccount).toBeFalsy();
  });

  it("should failed on create courier", async () => {
    await wrapper.vm.onSaveCourier();
    await wrapper.vm.onCreateCourier();
    expect(closeErrorMessage).toHaveBeenCalled();
  });
});

describe("Test Courier Management Detail", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Form, {
      global: {
        mocks: {
          ...config.global.mocks,
          $router: mockRouter,
          $route: {
            name: "courier-management-detail",
            params: {
              id: 1
            }
          }
        }
      }
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  let resultDetail = new ResponsePayloadV2();

  it("should get form is detail", async () => {
    expect(wrapper.vm.id).toEqual("1");
    expect(wrapper.vm.title).toEqual("1");
    expect(wrapper.vm.isDetail).toBeTruthy();
  });

  it("should set detail data", async () => {
    // error
    CourierManagementController.getDetail = jest
      .fn()
      .mockRejectedValue(new Error());

    // success internal
    wrapper.vm.detailEntities = new ResponsePayloadV2();
    AccountController.accountData.account_type = "internal";
    resultDetail = new ResponsePayloadV2({
      data: new CourierManagementDetail({
        courierId: 1,
        fullname: "John Doe",
        phoneNumber: "+6282212341234",
        partnerType: "POS",
        announcementCourierType: "POS",
        courierType: "POS",
        vehicleType: "Sepeda Motor",
        vehiclePlate: "B0239HTK",
        partner: new ClientPartnerOptions({ name: "POS Kedoya" }),
        courierStatus: "active",
        bank: new BankDetail({
          bankId: "BCA",
          bankName: "BCA",
          bankAccountName: "John Doe",
          bankAccount: "897952352"
        })
      })
    });
    CourierManagementController.getDetail = jest
      .fn()
      .mockResolvedValue(resultDetail);
    wrapper.vm.detailEntities = resultDetail;
    wrapper.vm.dataCourier = resultDetail.data;
    expect(wrapper.vm.detailEntities).toMatchObject(resultDetail);
    expect(wrapper.vm.dataCourier).toMatchObject(resultDetail.data);

    wrapper.vm.subData.goEdit();
    expect(JSON.stringify(wrapper.vm.subData)).toContain(
      '{"status":"active","createdAt":"","createdBy":"","updatedAt":"","updatedBy":"","isEditable":true}'
    );
    expect(wrapper.vm.isEditable).toBeTruthy();

    // success console uneditable
    wrapper.vm.detailEntities = new ResponsePayloadV2();
    AccountController.accountData.account_type = "partner";
    AccountController.accountData.account_type_detail.type = "console";
    resultDetail = new ResponsePayloadV2({
      data: new CourierManagementDetail({
        courierId: 1,
        fullname: "John Doe",
        phoneNumber: "+6282212341234",
        partnerType: "KVP",
        announcementCourierType: "KVP",
        courierType: "KVP",
        vehicleType: "Sepeda Motor",
        vehiclePlate: "B0239HTK",
        partner: new ClientPartnerOptions({ name: "KVP Kedoya" }),
        courierStatus: "active",
        bank: new BankDetail({
          bankId: "BCA",
          bankName: "BCA",
          bankAccountName: "John Doe",
          bankAccount: "897952352"
        })
      })
    });
    CourierManagementController.getDetail = jest
      .fn()
      .mockResolvedValue(resultDetail);
    wrapper.vm.detailEntities = resultDetail;
    wrapper.vm.dataCourier = resultDetail.data;
    expect(wrapper.vm.detailEntities).toMatchObject(resultDetail);
    expect(wrapper.vm.dataCourier).toMatchObject(resultDetail.data);

    wrapper.vm.subData.goEdit();
    expect(JSON.stringify(wrapper.vm.subData)).toContain(
      '{"status":"active","createdAt":"","createdBy":"","updatedAt":"","updatedBy":"","isEditable":false}'
    );
    expect(wrapper.vm.isEditable).toBeFalsy();

    // success pos editable
    wrapper.vm.detailEntities = new ResponsePayloadV2();
    AccountController.accountData.account_type = "partner";
    AccountController.accountData.account_type_detail.type = "pos";
    resultDetail = new ResponsePayloadV2({
      data: new CourierManagementDetail({
        courierId: 1,
        fullname: "John Doe",
        phoneNumber: "+6282212341234",
        partnerType: "Truck",
        announcementCourierType: "Truck",
        courierType: "Truck",
        vehicleType: "Sepeda Motor",
        vehiclePlate: "B0239HTK",
        partner: new ClientPartnerOptions({ name: "Truck Kedoya" }),
        courierStatus: "active",
        bank: new BankDetail({
          bankId: "BCA",
          bankName: "BCA",
          bankAccountName: "John Doe",
          bankAccount: "897952352"
        })
      })
    });
    CourierManagementController.getDetail = jest
      .fn()
      .mockResolvedValue(resultDetail);
    wrapper.vm.detailEntities = resultDetail;
    wrapper.vm.dataCourier = resultDetail.data;
    expect(wrapper.vm.detailEntities).toMatchObject(resultDetail);
    expect(wrapper.vm.dataCourier).toMatchObject(resultDetail.data);

    wrapper.vm.subData.goEdit();
    expect(JSON.stringify(wrapper.vm.subData)).toContain(
      '{"status":"active","createdAt":"","createdBy":"","updatedAt":"","updatedBy":"","isEditable":true}'
    );
    expect(wrapper.vm.isEditable).toBeTruthy();
  });
});

describe("Test Courier Management Edit", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Form, {
      global: {
        mocks: {
          ...config.global.mocks,
          $router: mockRouter,
          $route: {
            name: "courier-management-edit",
            params: {
              id: 1
            }
          }
        }
      }
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should get form is edit", () => {
    AccountController.accountData.account_type = "sub-console"
    wrapper.vm.$options.watch.$route.call(wrapper.vm)
    expect(wrapper.vm.id).toEqual("1");
    expect(wrapper.vm.title).toEqual("Edit Kurir");
    expect(wrapper.vm.isEdit).toBeTruthy();
  });

  it("should edit courier", () => {
    wrapper.vm.onSaveCourier()
    expect(wrapper.vm.id).toEqual("1");
    expect(wrapper.vm.title).toEqual("Edit Kurir");
    expect(wrapper.vm.isEdit).toBeTruthy();
  });

  it("should update status courier", () => {
    wrapper.vm.onUpdateStatusCourier(true)
    expect(wrapper.vm.dataCourier.courierStatus).toEqual("active");
    wrapper.vm.onUpdateStatusCourier(false)
    expect(wrapper.vm.dataCourier.courierStatus).toEqual("inactive");
  });

  it("should go to courier management detail", () => {
    wrapper.vm.onBack();
    expect(mockRouter.push).toHaveBeenCalled();
  });

  it("should failed edit courier", async () => {
    await wrapper.vm.onEditCourier();
    expect(mockRouter.push).toHaveBeenCalled();
    expect(closeErrorMessage).toHaveBeenCalled();
  });
});
