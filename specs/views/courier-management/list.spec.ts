/* eslint-disable @typescript-eslint/camelcase */
import { VueWrapper, mount } from "@vue/test-utils";
import List from "@/app/ui/views/courier-management/index.vue";
import {
  getList,
  downloadFile
} from "../../mocks/controllers/courier-management-controller";
import { OptionsClass } from "@/domain/entities/MainApp";
import { mockRouter } from "../../mocks/general";
import { COURIER_MANAGEMENT } from "@/app/infrastructures/misc/RolePermission";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { ApiRequestCourierManagementList } from "@/data/payload/api/CourierManagementApiRequest";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { CourierManagementDetail } from "@/domain/entities/CourierManagement";
import { CourierManagementController } from "@/app/ui/controllers/CourierManagementController";
import {
  closeLoading,
  showErrorMessage,
  showLoading
} from "../../mocks/controllers/main-app-controller";
import { ClientPartnerOptions } from "@/domain/entities/CnManifest";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";

COURIER_MANAGEMENT.ENABLE = "allowed";
COURIER_MANAGEMENT.DETAIL = "allowed";
COURIER_MANAGEMENT.CREATE = "allowed";

process.env = Object.assign(process.env, {
  VUE_APP_MODIFY_COURIER_ONLY_INTERNAL: "false"
});

const listData = new ResponsePayloadV2({
  data: [
    new CourierManagementDetail({
      courierId: 112,
      fullname: "John Doe",
      phoneNumber: "+6282212341234",
      partnerType: "POS",
      announcementCourierType: "POS",
      courierType: "POS",
      vehiclePlate: "B0239HTK",
      partner: new ClientPartnerOptions({name: "POS Kedoya"}),
      courierStatus: "active"
    })
  ]
});

describe("Test Courier Management List", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(List, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should define static data", () => {
    wrapper.vm.listData = new ResponsePayloadV2();
    expect(wrapper.vm.title).toEqual("MOCK");
    expect(wrapper.vm.isCollapseSidebar).toBeFalsy();
    expect(wrapper.vm.params).toMatchObject(
      new ApiRequestCourierManagementList({
        page: 1,
        perPage: 20,
        q: "",
        courierStatus: new OptionsClass(),
        driverType: new OptionsClass()
      })
    );
    expect(wrapper.vm.statusData.length).toEqual(2);
    expect(wrapper.vm.listData).toMatchObject(
      new ResponsePayloadV2({
        message: "",
        data: []
      })
    );
  });

  it("should render on mounted", () => {
    expect(getList).toHaveBeenCalled();
  });

  it("should get list", async () => {
    // error
    wrapper.vm.listData = new ResponsePayloadV2();
    CourierManagementController.getList = jest
      .fn()
      .mockRejectedValue(new Error());
    await wrapper.vm.fetchList();
    expect(getList).toHaveBeenCalled();
    expect(wrapper.vm.listData).toMatchObject(
      new ResponsePayloadV2({
        message: "internet-error",
        data: []
      })
    );
    expect(wrapper.vm.listData.data.length).toEqual(0);

    // success
    wrapper.vm.listData = new ResponsePayloadV2();
    CourierManagementController.getList = jest.fn().mockResolvedValue(listData);
    await wrapper.vm.fetchList();
    expect(getList).toHaveBeenCalled();
    expect(wrapper.vm.listData).toMatchObject(listData);
    expect(wrapper.vm.listData.data.length).toEqual(1);
  });

  it("should render columns", () => {
    expect(wrapper.vm.columns.length).toEqual(8);
    for (const item of wrapper.vm.columns) {
      item.render(wrapper.vm.listData.data[0], 0);
      if (item.onClickValue) {
        item.onClickValue(wrapper.vm.listData.data[0], 0);
        wrapper.vm.goToWhatsapp(wrapper.vm.listData.data[0]);
      }
    }
  });

  it("should search", () => {
    wrapper.vm.listData = new ResponsePayloadV2();
    wrapper.vm.onSearch("MOCK");
    expect(wrapper.vm.params.q).toBe("MOCK");
    expect(getList).toHaveBeenCalled();
    expect(wrapper.vm.isEmptyList).toBeFalsy();
    wrapper.vm.clearSearch();
    expect(wrapper.vm.isEmptyList).toBeTruthy();
  });

  it("should get data by role account", () => {
    (FlagsMedusa as any) = {
      config_modify_courier_enable: {
        isEnabled: () => true
      }
    };
    AccountController.accountData.account_type_detail.type = "pos";
    wrapper = factory();
    expect(wrapper.vm.typeUser).toBe("pos");
    expect(wrapper.vm.partnerTitle).toBe("POS");
    expect(wrapper.vm.driverTypeData.length).toEqual(2);
    for (const item of wrapper.vm.driverTypeData) {
      expect(item).toHaveProperty("value");
    }
    expect(wrapper.vm.isCreateAble).toBeTruthy();

    AccountController.accountData.account_type_detail.type = "console";
    wrapper = factory();
    expect(wrapper.vm.typeUser).toBe("console");
    expect(wrapper.vm.partnerTitle).toBe("Consolidator");
    expect(wrapper.vm.driverTypeData.length).toEqual(2);
    for (const item of wrapper.vm.driverTypeData) {
      expect(item).toHaveProperty("value");
    }
    expect(wrapper.vm.isCreateAble).toBeTruthy();

    AccountController.accountData.account_type_detail.type = "sub-console";
    wrapper = factory();
    expect(wrapper.vm.typeUser).toBe("sub-console");
    expect(wrapper.vm.partnerTitle).toBe("Consolidator");
    expect(wrapper.vm.driverTypeData.length).toEqual(2);
    for (const item of wrapper.vm.driverTypeData) {
      expect(item).toHaveProperty("value");
    }
    expect(wrapper.vm.isCreateAble).toBeTruthy();

    AccountController.accountData.account_type_detail.type = "";
    wrapper = factory();
    expect(wrapper.vm.typeUser).toBe("");
    expect(wrapper.vm.partnerTitle).toBe("Konsol/POS");
    expect(wrapper.vm.driverTypeData.length).toEqual(3);
    for (const item of wrapper.vm.driverTypeData) {
      expect(item).toHaveProperty("value");
    }
    expect(wrapper.vm.isCreateAble).toBeTruthy();
  });

  it("should filter type", () => {
    AccountController.accountData.account_type_detail.type = "";
    wrapper = factory();
    wrapper.vm.listData = new ResponsePayloadV2();
    wrapper.vm.params.driverType = new OptionsClass({
      value: "POS",
      name: "POS"
    });
    expect(wrapper.vm.params.driverType).toMatchObject(
      new OptionsClass({ value: "POS", name: "POS" })
    );
    wrapper.vm.onResetList();
    expect(wrapper.vm.listData.pagination.page).toBe(1);
    expect(getList).toHaveBeenCalled();
    expect(wrapper.vm.countTotalFilter).toBe(1);
    expect(wrapper.vm.isEmptyList).toBeFalsy();
  });

  it("should filter status", () => {
    wrapper.vm.listData = new ResponsePayloadV2();
    wrapper.vm.params.driverType = new OptionsClass({
      value: "POS",
      name: "POS"
    });
    wrapper.vm.params.courierStatus = new OptionsClass({
      value: "active",
      name: "Tidak Aktif"
    });
    expect(wrapper.vm.params.courierStatus).toMatchObject(
      new OptionsClass({ value: "active", name: "Tidak Aktif" })
    );
    wrapper.vm.onResetList();
    expect(wrapper.vm.listData.pagination.page).toBe(1);
    expect(getList).toHaveBeenCalled();
    expect(wrapper.vm.countTotalFilter).toBe(2);
    expect(wrapper.vm.isEmptyList).toBeFalsy();

    wrapper.vm.onResetAdvancedFilter(true);
    expect(wrapper.vm.countTotalFilter).toBe(0);
    expect(wrapper.vm.isEmptyList).toBeTruthy();
  });

  it("should to router", () => {
    expect(wrapper.vm.isDetailAble).toBeTruthy();
    wrapper.vm.goToCreate();
    wrapper.vm.onClickRow(listData.data[0]);
  });

  it("should download file", async () => {
    // error
    await wrapper.vm.downloadFile();
    expect(showLoading).toHaveBeenCalled();
    expect(downloadFile).toHaveBeenCalled();
    expect(showErrorMessage).toHaveBeenCalled();

    // success
    CourierManagementController.downloadFile = jest.fn().mockResolvedValue(
      new ResponsePayloadV2({
        data:
          "Courier ID,Full Name,Phone,Jenis Kurir,Plate,POS,Status\n114,1bannedtestss,+62880204550,POS,B121SS,LION PARCEL BANYUPUTIH [BXG-7800-4],ACTIVE\n3971,200 stt,+6281336233014,TRUCK,B121SU,LION EXPRESS OWN SALES KEDOYA [CGK-0833-165],BANNED"
      })
    );
    await wrapper.vm.downloadFile();
    expect(downloadFile).toHaveBeenCalled();
    expect(closeLoading).toHaveBeenCalled();
  });
});
