/* eslint-disable @typescript-eslint/camelcase */
import { mount, VueWrapper } from "@vue/test-utils";
import AdvanceFilter from "@/app/ui/views/route/cargo-configuration/components/advance-filter-cargo-configuration.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";

import {
  getReference,
  resetFilter,
  selectStatusAction,
  selectTypeAction
} from "../../../mocks/controllers/user-controller";

describe('Test cargo config advance filter', () => {
  let wrapper: VueWrapper<any>;
  AccountController.accountData.account_type_detail.type = "";
  const elem = document.createElement("div");
  if (document.body) {
    document.body.appendChild(elem);
  }
  beforeEach(() => {
    wrapper = mount(AdvanceFilter, {
      attachTo: elem
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render successfully", async () => {
    expect(wrapper).toBeTruthy();
    await wrapper.trigger("click")
  });

  it("should set statusSelect to true when onOpenStatusSelect called", () => {
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBeTruthy();
  });

  it("should set statusName and close status select when onSelectStatus called", () => {
    wrapper.vm.onSelectStatus("Active", "active");
    wrapper.vm.onCloseStatusSelect();
    expect(wrapper.vm.filterData.status).toBe("active");
    expect(wrapper.vm.statusSelect).toBeFalsy();
  });
  it("should handle reset filter", () => {
    wrapper.vm.resetFilter();
    expect(wrapper.vm.transportType).toEqual({"code": "", "id": 0, "key": "", "label": "", "name": "", "shcCode": "", "shcName": "", "value": ""});
    expect(wrapper.vm.filterData.status).toBe("");
    expect(wrapper.vm.clientValue).toBe("");
    expect(wrapper.vm.filterData.clientId).toBe(0);
    expect(wrapper.vm.filterData.clientName).toBe("");
  });
  it("should handle on change client", () => {
    wrapper.vm.onChangeClient({id: 1, display: "Mock"})
    expect(wrapper.vm.filterData.clientId).toBe(1);
    expect(wrapper.vm.filterData.clientName).toBe("Mock");
  });
  it("should get list when change pagination", () => {
    wrapper.vm.onChangePagination(2);
    expect(wrapper.vm.cargoConfigList.pagination.page).toBe(2);
  });
});
