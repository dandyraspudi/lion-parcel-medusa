import { mount, VueWrapper } from "@vue/test-utils";
import AddUserManagement from "@/app/ui/views/user-management/component/add.vue";
import router from "@/app/ui/router";
import {
  getReference,
  setOpenModal,
  _onAddUser,
  setOpenModalSuccess
} from "../../../mocks/controllers/user-controller";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { UserController } from "@/app/ui/controllers/UserController";

router.push = jest.fn();

describe("Test create user management page", () => {
  let wrapper: VueWrapper<any>;
  const mockRouter = {
    back: jest.fn(),
    push: jest.fn()
  };
  AccountController.accountData.account_type_detail.type = "";
  beforeEach(() => {
    wrapper = mount(AddUserManagement, {
      global: {
        mocks: {
          $router: mockRouter,
          password: "mock",
          phoneNumber: "123123",
          username: "mock",
          email: "mock@mail.co",
          validUsername: true,
          validEmail: true,
          roleValue: 1,
          referenceName: "abc",
          isValidReference: true,
        },
      },
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render successfully", () => {
    expect(wrapper).toBeTruthy();
  });

  it("should go back", () => {
    wrapper.vm.goBack();
    expect(mockRouter.back).toHaveBeenCalled();
  });

  it("should go to user-management on close success", () => {
    wrapper.vm.onCloseSuccess();
    expect(router.push).toHaveBeenCalled();
  });

  it("should open modal save", () => {
    wrapper.vm.onOpenSave();
    expect(setOpenModal).toHaveBeenCalledWith(true);

    // set account type for next test
    AccountController.accountData.account_type = "client";
  });

  it("should add user", () => {
    wrapper.vm._onCreate();
    expect(_onAddUser).toHaveBeenCalled();
    expect(setOpenModal).toHaveBeenCalledWith(false);

    // set account type for next test
    AccountController.accountData.account_type = "pos";
  });

  it("should handle close page", () => {
    wrapper.vm.handlerClose();
    expect(router.push).toHaveBeenCalled();
    expect(wrapper.vm.answer).toBeTruthy();
    expect(wrapper.vm.isEditTerminated).toBeFalsy();

    // set account type for next test
    AccountController.accountData.account_type = "sub-console";
  });

  it("should handle cancel close page", () => {
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.answer).toBeFalsy();
    expect(wrapper.vm.isEditTerminated).toBeFalsy();

    // set account type for next test
    AccountController.accountData.account_type = "console";
  });

  it("should set typeSelect to true when onOpenTypeSelect called", () => {
    wrapper.vm.onOpenTypeSelect();
    expect(wrapper.vm.typeSelect).toBeTruthy();

    // set account type for next test
    AccountController.accountData.account_type = "internal";
  });

  it("should set typeName, typeValue and close type select when onSelectType called", () => {
    wrapper.vm.onSelectType(
      "Internal",
      "internal"
    );
    expect(wrapper.vm.typeName).toBe("Internal");
    expect(wrapper.vm.typeValue).toBe("internal");
    expect(wrapper.vm.typeSelect).toBeFalsy();

    // set account type for next test
    AccountController.accountData.account_type = "client";
    AccountController.accountData.account_type_detail.parentId = 0;
  });

  it("should set roleSelect to true when onOpenRoleSelect called", () => {
    wrapper.vm.onOpenRoleSelect();
    expect(wrapper.vm.roleSelect).toBeTruthy();

    wrapper.vm.onSelectType(
      "Client",
      "client"
    );
  });

  it("should set roleName, roleValue and close role select when onSelectRole called", () => {
    wrapper.vm.onSelectRole(
      "Helpdesk",
      "helpdesk"
    );
    expect(wrapper.vm.roleName).toBe("Helpdesk");
    expect(wrapper.vm.roleValue).toBe("helpdesk");
    expect(wrapper.vm.roleSelect).toBeFalsy();
  });

  it("should set loadingReference to true when focusListReference called", () => {
    wrapper.vm.focusListReference();
    expect(wrapper.vm.loadingReference).toBeTruthy();
  });

  it("should fetch list reference", async () => {
    await wrapper.vm.fetchListReference("ref");
    expect(getReference).toHaveBeenCalledWith("ref");
  });

  it("should set referenceName on select reference", () => {
    wrapper.vm.onSelectReference("ref");
    expect(wrapper.vm.referenceName).toBe("ref");
  });

  it("should validate username", () => {
    // negative case
    wrapper.vm.username = "user name";
    wrapper.vm.validateUsername();
    expect(wrapper.vm.validUsername).toBeFalsy();

    // positive case
    wrapper.vm.username = "username";
    wrapper.vm.validateUsername();
    expect(wrapper.vm.validUsername).toBeTruthy();
  });

  it("should validate email", () => {
    // negative case
    wrapper.vm.email = "mock";
    wrapper.vm.validateEmail();
    expect(wrapper.vm.validEmail).toBeFalsy();

    // positive case
    wrapper.vm.email = "mock@mail.co";
    wrapper.vm.validateEmail();
    expect(wrapper.vm.validEmail).toBeTruthy();
  });

  it("should filter input", () => {
    // negative case
    const input = {
      target: {
        value: "abc088999"
      }
    }
    wrapper.vm.filterInput(input);
    expect(input.target.value).toBe("088999");
  });

  it("Should confirm before route leave", () => {
    const to = { name: "login" };
    const from = jest.fn();
    const next = jest.fn();
    const beforeRouteLeave: any = wrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    wrapper.vm.username = "";
    wrapper.vm.email = "";
    wrapper.vm.phoneNumber = "";
    wrapper.vm.typeName = "";
    wrapper.vm.roleName = "";
    to.name = "";
    wrapper.vm.answer = true;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();

    // set modal success for next test
    UserController.openModalSuccess = true;
  });
  
  it("Should close modal before route leave", () => {
    const to = { name: "" };
    const from = jest.fn();
    const next = jest.fn();
    const beforeRouteLeave: any = wrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    expect(setOpenModalSuccess).toHaveBeenCalledWith(false);
  });
});
