import { mount, VueWrapper } from "@vue/test-utils";
import AdvanceFilterUserManagement from "@/app/ui/views/user-management/advance-filter-user-management.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";

import {
  getReference,
  resetFilter,
  selectStatusAction,
  selectTypeAction
} from "../../mocks/controllers/user-controller";

describe('Test user management advance filter', () => {
  let wrapper: VueWrapper<any>;
  AccountController.accountData.account_type_detail.type = "";
  const elem = document.createElement("div");
  if (document.body) {
    document.body.appendChild(elem);
  }
  beforeEach(() => {
    wrapper = mount(AdvanceFilterUserManagement, {
      attachTo: elem
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render successfully", async () => {
    expect(wrapper).toBeTruthy();
    await wrapper.trigger("click")

    // set role account for next test
    AccountController.accountData.account_type = "internal";
  });

  it("should reset filter", () => {
    wrapper.vm.resetFilter()
    expect(resetFilter).toHaveBeenCalled();

    // set role account for next test
    AccountController.accountData.account_type = "console";
  });

  it("should set typeSelect to true when onOpenTypeSelect called", () => {
    wrapper.vm.onOpenTypeSelect();
    expect(wrapper.vm.typeSelect).toBeTruthy();

    // set account type for next test
    AccountController.accountData.account_type = "sub-console";
  });

  it("should set typeName, typeValue and close type select when onSelectType called", () => {
    wrapper.vm.onSelectType(
      "Console",
      "console"
    );
    expect(wrapper.vm.typeName).toBe("Console");
    expect(wrapper.vm.typeValue).toBe("console");
    expect(wrapper.vm.typeSelect).toBeFalsy();
    expect(selectTypeAction).toHaveBeenCalledWith("console")

    // set account type for next test
    AccountController.accountData.account_type = "pos";
  });

  it("should set statusSelect to true when onOpenStatusSelect called", () => {
    wrapper.vm.onOpenStatusSelect();
    expect(wrapper.vm.statusSelect).toBeTruthy();

    // set account type for next test
    AccountController.accountData.account_type = "client";
  });

  it("should set statusName and close status select when onSelectStatus called", () => {
    wrapper.vm.onSelectStatus(
      "Active",
      "active"
    );
    expect(wrapper.vm.statusName).toBe("active");
    expect(wrapper.vm.statusSelect).toBeFalsy();
    expect(selectStatusAction).toHaveBeenCalledWith("active")

    // set parent id for next test
    AccountController.accountData.account_type_detail.parentId = 0;
  });

  it("should set loadingReference to true when focusListReference called", () => {
    wrapper.vm.focusListReference();
    expect(wrapper.vm.loadingReference).toBeTruthy();
  });

  it("should fetch list reference", async () => {
    await wrapper.vm.fetchListReference("ref");
    expect(getReference).toHaveBeenCalledWith("ref");
  });

  it("should set referenceModelValue on select reference", () => {
    wrapper.vm.onSelectReference("");
    wrapper.vm.onSelectReference("ref");
    expect(wrapper.vm.referenceModelValue).toBe("ref");
  });


})

