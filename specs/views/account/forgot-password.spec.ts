/* eslint-disable @typescript-eslint/camelcase */
import { mount } from "@vue/test-utils";
import ForgotPassword from "@/app/ui/views/forgot-password/index.vue";
import ForgotPasswordExpired from "@/app/ui/views/forgot-password/component/expired.vue";
import {
  setCloseModal,
  handleError,
  sendEmail
} from "../../mocks/controllers/auth-controller";

const mockRouter = {
  push: jest.fn()
};

describe("Test Forgot Password Page", () => {
  const factory = () =>
    mount(ForgotPassword, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
    const factoryExpired = () =>
    mount(ForgotPasswordExpired, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  test("if mounted forgot password page", () => {
    const wrapper = mount(ForgotPassword);
    expect(wrapper.vm.isErrorInternetOrSystem).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
    expect(wrapper.vm.isVerified).toBeDefined();
    expect(wrapper.vm.isError).toBeDefined();
    expect(wrapper.vm.openModalFailed).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.openModalSuccess).toBeDefined();
    expect(wrapper.vm.form).toBeDefined();
    expect(wrapper.vm.showError).toBeDefined();
    expect(wrapper.vm.isOpen).toBeDefined();
  });
  test("should handle error close", () => {
    const wrapper = mount(ForgotPassword);
    wrapper.vm.handleErrorClose();
    expect(handleError).toBeCalled();
  });
  test("should handle on close & on login", () => {
    const wrapper = factory();
    wrapper.vm.onClose();
    expect(wrapper.vm.isOpen).toBe(false);
    wrapper.vm.onLogin();
    expect(mockRouter.push).toHaveBeenCalledWith("/");
  });
  test("should handle submit email", () => {
    const wrapper = mount(ForgotPassword);
    wrapper.vm.submitEmail();
    expect(wrapper.vm.emptyEmail).toBe(true);
    expect(wrapper.vm.showError.email).toBe(false);
  });
  test("should handle submit email if email not empty", () => {
    const wrapper = mount(ForgotPassword);
    wrapper.vm.form = {
      email: "mock"
    };
    wrapper.vm.submitEmail();
    expect(sendEmail).toBeCalled();
  });
  test("should handle close modal", () => {
    const wrapper = mount(ForgotPassword);
    wrapper.vm.closeModal();
    expect(setCloseModal).toBeCalled();
  });
  test("should handle forgot password expired", () => {
    const wrapper = factoryExpired();
    wrapper.vm.onHome();
    expect(mockRouter.push).toHaveBeenCalledWith("/");
  });
});
