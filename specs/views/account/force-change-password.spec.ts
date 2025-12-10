/* eslint-disable @typescript-eslint/camelcase */
import { mount, shallowMount } from "@vue/test-utils";
import ChangePassword from "@/app/ui/views/force-change-password/index.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import {
  convertPhoneNumber,
  maxLengthPhoneNumber,
  validateInputEmail,
  validatePhoneNumber
} from "@/app/infrastructures/misc/Utils";
import { AuthController } from "@/app/ui/controllers/AuthController";
import { handleError } from "../../mocks/controllers/auth-controller";

describe("Test Force Change Password Page", () => {
  test("if mounted force change password page", () => {
    const wrapper = mount(ChangePassword);
    AccountController.accountData.email = "mock";

    wrapper.vm.initPage();
    expect(wrapper.vm.dataProfile).toBeDefined();
    expect(wrapper.vm.isInternal).toBeDefined();
    expect(wrapper.vm.isClient).toBeDefined();
    expect(wrapper.vm.contact).toBeDefined();
    expect(wrapper.vm.isErrorInternetOrSystem).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.captionError).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.emailOrUsername).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.methodsPartnerClient).toBeDefined();
    expect(wrapper.vm.form).toBeDefined();
    expect(wrapper.vm.typeForm).toBeDefined();
    expect(wrapper.vm.showError).toBeDefined();
    expect(wrapper.vm.isOpen).toBeDefined();
    expect(wrapper.vm.showModalOtherMethod).toBeDefined();
  });

  test("should handle validation phone number", () => {
    const wrapper = shallowMount(ChangePassword);
    wrapper.vm.validatePhoneNumber("628989788676");
    expect(validatePhoneNumber("628989788676")).toBe(false);
  });
  test("should handle error form email", () => {
    const email = "email@mail.com";
    const wrapper = shallowMount(ChangePassword);
    wrapper.vm.errorFormEmail(email);
    expect(!validateInputEmail(email)).toBe(false);
  });
  test("should handle max lenght phone number", () => {
    const wrapper = shallowMount(ChangePassword);
    wrapper.vm.maxLengthPhoneNumber("628989788676");
    expect(maxLengthPhoneNumber("628989788676")).toBe(15);
  });
  test("should handle convert phone number", () => {
    const wrapper = shallowMount(ChangePassword);
    wrapper.vm.convertPhoneNumber("628989788676");
    expect(convertPhoneNumber("08989788676")).toBe("628989788676");
  });
  test("should handle format phone number", () => {
    const wrapper = shallowMount(ChangePassword);
    wrapper.vm.formatNumber("628989788676");
  });
  test("should handle error close", () => {
    const wrapper = shallowMount(ChangePassword);
    wrapper.vm.handleErrorClose();
    expect(handleError).toBeCalled();
  });
  test("should handle error", () => {
    const wrapper = shallowMount(ChangePassword);
    wrapper.vm.handleError();
    expect(AuthController.setError).toBeCalledWith(false);
  });
  test("should handle submit verification", () => {
    const wrapper = shallowMount(ChangePassword);
    wrapper.vm.submitVerification();
    expect(AuthController.verificationAccount).toBeCalled();
  });
  test("should handle close modal other method", () => {
    const wrapper = shallowMount(ChangePassword);
    wrapper.vm.closeModalOtherMethod();
    expect(wrapper.vm.showModalOtherMethod).toBe(true);
  });
  test("should handle on click method verification", () => {
    const wrapper = shallowMount(ChangePassword);
    wrapper.vm.onClickMethodVerification({
      title: "mock",
      type: "mock",
      placeholder: "mock",
      value: "mock"
    });
  });
  test("should handle on click method verification internal", () => {
    const wrapper = shallowMount(ChangePassword);
    wrapper.vm.onClickMethodInternal();
  });
  test("type form if account is internal", () => {
    const wrapper = shallowMount(ChangePassword);
    AccountController.accountData.account_type = "internal";
    expect(wrapper.vm.typeForm).toBeDefined();
    wrapper.vm.submitVerification();
    wrapper.vm.onClickMethodInternal();
  });
  it("default variable if account is client", () => {
    const wrapper = shallowMount(ChangePassword);
    AccountController.accountData.account_type = "client";

    expect(wrapper.vm.typeForm).toBeDefined();
    expect(wrapper.vm.contact).toBeDefined();
    expect(wrapper.vm.methodsPartnerClient).toBeDefined();
  });
});
