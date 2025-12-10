import { UserController } from "@/app/ui/controllers/UserController";
import UserManagementEdit from "@/app/ui/views/user-management/component/edit.vue";
import { mount, VueWrapper } from "@vue/test-utils";

import {
  _onEditUser,
  setRoute,
  setOpenModal,
  getDetailUser,
  setOpenModalSuccess,
} from "../../../mocks/controllers/user-controller";

describe("Test edit user management", () => {
  let wrapper: VueWrapper<any>;
  const mockRouter = {
    back: jest.fn(),
    push: jest.fn(),
  };
  beforeEach(() => {
    wrapper = mount(UserManagementEdit, {
      global: {
        mocks: {
          $router: mockRouter,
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

  it("should fetch user data", () => {
    wrapper.vm.fetchUserData();
    expect(getDetailUser).toHaveBeenCalled();
  });

  it("should open route", () => {
    wrapper.vm.onOpenRoute();
    expect(wrapper.vm.openRoute).toBeTruthy();
  });

  it("should close route", () => {
    wrapper.vm.onCloseRoute();
    expect(wrapper.vm.openRoute).toBeFalsy();
  });

  it("should change route", () => {
    wrapper.vm.changeRoute();
    expect(setRoute).toHaveBeenCalledWith(!UserController.isRoute);
    expect(wrapper.vm.openRoute).toBeFalsy();
  });

  it("should go to detail on close success", () => {
    wrapper.vm.onCloseSuccess();
    expect(mockRouter.push).toHaveBeenCalledWith(
      `/user-management/${wrapper.vm.$route.params.id}`
    );
  });

  it("should open modal on open save", () => {
    wrapper.vm.onOpenSave();
    expect(setOpenModal).toHaveBeenCalledWith(true);
  });

  it("should close modal on close save", () => {
    wrapper.vm.onCloseSave();
    expect(setOpenModal).toHaveBeenCalledWith(false);
  });

  it("should edit user", () => {
    wrapper.vm._onEdit();
    expect(_onEditUser).toHaveBeenCalled();
  });

  it("should handle close page", () => {
    wrapper.vm.handlerClose();
    expect(mockRouter.push).toHaveBeenCalled();
    expect(wrapper.vm.answer).toBeTruthy();
    expect(wrapper.vm.isEditTerminated).toBeFalsy();
  });

  it("should handle cancel close page", () => {
    wrapper.vm.handlerCancelClose();
    expect(wrapper.vm.answer).toBeFalsy();
    expect(wrapper.vm.isEditTerminated).toBeFalsy();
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
    UserController.isRoute = true;
    UserController.userDetail.updated_at = "0001-01-01T00:00:00Z";
  });

  it("Should close modal before route leave", () => {
    wrapper.vm._onEdit();
    const to = { name: "" };
    const from = jest.fn();
    const next = jest.fn();
    const beforeRouteLeave: any = wrapper.vm.$options.beforeRouteLeave;
    beforeRouteLeave.call(wrapper.vm, to, from, next);
    expect(next).toHaveBeenCalled();
    expect(setOpenModalSuccess).toHaveBeenCalledWith(false);

    // set error for next test
    UserController.isError = true;
    UserController.errorCause = "internet";
  });

  it("should show error", () => {
    expect(wrapper.vm.isError).toBeTruthy();
    expect(wrapper.vm.errorCause).toBe("internet");
  });
});
