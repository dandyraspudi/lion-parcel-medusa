/* eslint-disable @typescript-eslint/camelcase */
import { VueWrapper, mount } from "@vue/test-utils";
import Form from "@/app/ui/views/customer-service/config-quota-ticket/form.vue";
import { mockRouter } from "../../../mocks/general";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { FlagsPermissionConfigQuotaTicket } from "@/feature-flags/flags-permission-config-quota-ticket";
import Rox from "rox-browser";
import {
  editConfig,
  editAccount
} from "../../../mocks/controllers/config-quota-ticket-controller";
import { ConfigQuotaTicketDetail } from "@/domain/entities/ConfigQuotaTicket";
import { ConfigQuotaTicketController } from "@/app/ui/controllers/ConfigQuotaTicketController";
import { getRole } from "../../../mocks/controllers/user-controller";
import { UserController } from "@/app/ui/controllers/UserController";
import {
  QuotaTicketAccount,
  RoleEntities,
  UserData,
  UserEntities
} from "@/domain/entities/User";
import { Pagination } from "@/domain/entities/Pagination";
import {
  showErrorMessage,
  showMessageModal
} from "../../../mocks/controllers/main-app-controller";
import { debounce } from "lodash";

FlagsPermissionConfigQuotaTicket.permission_config_quota_ticket_enable = new Rox.Flag(
  true
);

/* user */
UserController.roleData = [new RoleEntities(1, "mock")];
const detailUser = new UserData({
  account_id: 1,
  username: "mock-username",
  account_role: "mock-role",
  dexBucketTicketAccount: new QuotaTicketAccount({
    dbtaBucketTicket: "10"
  }),
  account_email: "mock-email",
  account_phone_number: "0812121212",
  status: "active",
  isError: false
});
const responseUserData = new UserEntities(new Pagination(1, 20, 24), [
  detailUser
]);
UserController.getUserList = jest.fn().mockResolvedValue(responseUserData);
UserController.userData = responseUserData;
/* end user */

/* detail */
const detailData = new ConfigQuotaTicketDetail({
  dbtcId: "XXXXXXX",
  dbtcName: "Dex Assesmen",
  dbtcDescription: "Kuota tiket DEX untuk CS L1 & L2",
  dbtcCreatedAt: "2023-09-21T18:33:38+07:00",
  dbtcCreatedBy: "admin",
  dbtcUpdatedAt: "2023-09-21T18:33:38+07:00",
  dbtcUpdatedBy: "admin",
  dbtcStatus: "active",
  userList: [detailUser]
});
const detailEntities = new ResponsePayloadV2({
  data: detailData
});
ConfigQuotaTicketController.getDetail = jest
  .fn()
  .mockResolvedValue(detailEntities);
/* end detail */

describe("Test Config Quota Ticket Edit", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Form, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: {
            params: {
              id: 1
            },
            path: "/id/mock-edit"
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

  it("define static data", () => {
    expect(wrapper.vm.isEdit).toBeTruthy();
    expect(wrapper.vm.subData).toMatchObject({
      isEditable: false
    });

    wrapper.vm.detailEntities.data.userList[0] = detailUser;
    if (wrapper.vm.detailData.userList) {
      for (const item of wrapper.vm.columns) {
        if (item.key === "input-cell") {
          item.render(detailUser, 0)?.onChange("mock");
          debounce(editAccount, 500);

          item.render(detailUser, 0)?.["onUpdate:isError"](false);
        } else {
          item.render(detailUser);
        }
      }
    }
  });

  it("should be trigger beforeRouteLeave when leave router", async () => {
    // to login
    wrapper.vm.onLeavePage();
    let to: any = { name: "login" };
    let from = {};
    let next = jest.fn();
    await Form.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    // to other than login
    wrapper.vm.onLeavePage();
    to = {};
    from = {};
    next = jest.fn();
    await Form.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
  });

  it("toggle", () => {
    wrapper.vm.onClickToggleStatus(false);
    expect(wrapper.vm.detailData.dbtcStatus).toBe("inactive");
    wrapper.vm.onClickToggleStatus(true);
  });

  it("edit save", async () => {
    await wrapper.vm.onSave();
    expect(editConfig).toHaveBeenCalled();
    expect(editAccount).toHaveBeenCalled();
    expect(showMessageModal).toHaveBeenCalled();

    ConfigQuotaTicketController.editConfig = jest
      .fn()
      .mockRejectedValue(new Error(""));
    await wrapper.vm.onSave();
    expect(editConfig).toHaveBeenCalled();
    expect(showErrorMessage).toHaveBeenCalled();
  });

  it("edit account", async () => {
    ConfigQuotaTicketController.editAccount = jest
      .fn()
      .mockRejectedValue(new Error(""));
    wrapper.vm.onChangeEditAccount({
      value: "mock-reject",
      item: detailUser,
      index: 0
    });
    debounce(editAccount, 500);
    expect(showErrorMessage).toHaveBeenCalled();

    wrapper.vm.onChangeEditAccount({
      value: "",
      item: detailUser,
      index: 0
    });
    debounce(editAccount, 500);
  });

  it("go router", () => {
    wrapper.vm.goBack();
    wrapper.vm.goEdit();
  });
});

describe("Test Config Quota Ticket Detail", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(Form, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: {
            params: {
              id: 1
            },
            path: "/mock-detail"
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


  it("define static data", () => {
    expect(wrapper.vm.id).toEqual("1");
    expect(wrapper.vm.isEdit).toBeFalsy();
    expect(wrapper.vm.isEditable).toBeTruthy();
    expect(wrapper.vm.detailEntities).toMatchObject(detailEntities);
    expect(wrapper.vm.detailData).toMatchObject(detailData);
    expect(wrapper.vm.roleData.length).toBe(1);
    expect(wrapper.vm.statusData.length).toBe(2);

    for (const item of wrapper.vm.columns) {
      item.render(detailUser);
    }

    expect(wrapper.vm.subData).toMatchObject({
      isEditable: true
    });
  });

  it("should be trigger beforeRouteLeave when leave router", async () => {
    // to other than login
    wrapper.vm.onLeavePage();
    const to: any = {};
    const from = {};
    const next = jest.fn();
    await Form.beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
  });

  it("filter", async () => {
    wrapper.vm.onFilter();
    expect(wrapper.vm.userRequest.pagination.page).toBe(1);

    UserController.getRole = jest.fn().mockRejectedValue(new Error(""));
    UserController.getUserList = jest.fn().mockRejectedValue(new Error(""));

    UserController.userData = new UserEntities(new Pagination(1, 20), []);
    wrapper = factory();
    wrapper.vm.userRequest = {
      search: "",
      status: {
        value: ""
      },
      role: {
        value: ""
      }
    };
    expect(wrapper.vm.isEmpty).toBeTruthy();
  });

  it("search", async () => {
    ConfigQuotaTicketController.getDetail = jest
      .fn()
      .mockRejectedValue(new Error(""));

    wrapper.vm.onSearch("mock");
    expect(wrapper.vm.userRequest.search).toBe("mock");
  });

  it("go router", () => {
    wrapper.vm.goBack();
    wrapper.vm.goEdit();
  });
});
