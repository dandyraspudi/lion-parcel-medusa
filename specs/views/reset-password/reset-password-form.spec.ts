import ResetPassword from "@/app/ui/views/reset-password/index.vue";
import { shallowMount, mount, VueWrapper } from "@vue/test-utils";
import { AuthController } from "@/app/ui/controllers/AuthController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ErrorMessageEntities } from "@/domain/entities/MainApp";
import { closeErrorMessage } from "../../mocks/controllers/main-app-controller";

const $route = {
  query: "",
  email: ""
};

const changePassword = jest.fn();
const setModalSuccess = jest.fn();
jest.mock("@/app/ui/controllers/AuthController", () => ({
  AuthController: {
    isLoading: false,
    changePassword: () => changePassword(),
    setModalSuccess: () => setModalSuccess(),
    handleError: jest.fn()
  }
}));

describe("Test reset password", () => {
  describe("Positive case", () => {
    const validPassword = "Aa1aaaaa";

    it("should show icon valid if password length are 8 characters or more", async () => {
      const wrapper = shallowMount(ResetPassword, {
        global: {
          mocks: {
            $route
          }
        }
      });
      const inputPassword = wrapper.findAll("input")[0];
      inputPassword.setValue("aaaaaaaa");
      await inputPassword.trigger("input");
      expect(wrapper.vm.containsEightCharacters).toBe(true);
    });

    it("should show icon valid if password contains number", async () => {
      const wrapper = shallowMount(ResetPassword, {
        global: {
          mocks: {
            $route
          }
        }
      });
      const inputPassword = wrapper.findAll("input")[0];
      inputPassword.setValue("aa1aaaa");
      await inputPassword.trigger("input");

      expect(wrapper.vm.containsNumber).toBe(true);
    });

    it("should show icon valid if password contains upper case", async () => {
      const wrapper = shallowMount(ResetPassword, {
        global: {
          mocks: {
            $route
          }
        }
      });
      const inputPassword = wrapper.findAll("input")[0];
      inputPassword.setValue("Aaaaaaaa");
      await inputPassword.trigger("input");

      expect(wrapper.vm.containsUppercase).toBe(true);
    });

    it("should show icon valid if confirm password does not match password", async () => {
      const wrapper = shallowMount(ResetPassword, {
        global: {
          mocks: {
            $route
          }
        }
      });
      const inputPassword = wrapper.findAll("input")[0];
      const inputConfirmPassword = wrapper.findAll("input")[1];
      inputPassword.setValue(validPassword);
      await inputPassword.trigger("input");
      inputConfirmPassword.setValue(validPassword);
      await inputConfirmPassword.trigger("input");

      expect(wrapper.vm.validPassword).toBe(true);
    });

    it("should enable submit button if form is valid", async () => {
      const wrapper = shallowMount(ResetPassword, {
        global: {
          mocks: {
            $route
          }
        }
      });
      const inputPassword = wrapper.findAll("input")[0];
      const inputConfirmPassword = wrapper.findAll("input")[1];
      inputPassword.setValue(validPassword);
      await inputPassword.trigger("input");
      inputConfirmPassword.setValue(validPassword);
      await inputConfirmPassword.trigger("input");
      const buttonSubmit = wrapper.findAll("button")[2];

      expect(wrapper.vm.containsEightCharacters).toBe(true);
      expect(wrapper.vm.containsNumber).toBe(true);
      expect(wrapper.vm.containsUppercase).toBe(true);
      expect(wrapper.vm.validPassword).toBe(true);
      expect(buttonSubmit.classes()).toContain("bg-red-lp-100");
    });

    it("should call api if submit button clicked", async () => {
      const wrapper = shallowMount(ResetPassword, {
        global: {
          mocks: {
            $route
          }
        }
      });
      const inputPassword = wrapper.findAll("input")[0];
      const inputConfirmPassword = wrapper.findAll("input")[1];
      inputPassword.setValue(validPassword);
      await inputPassword.trigger("input");
      inputConfirmPassword.setValue(validPassword);
      await inputConfirmPassword.trigger("input");
      const buttonSubmit = wrapper.findAll("button")[2];
      await buttonSubmit.trigger("click");

      expect(wrapper.vm.containsEightCharacters).toBe(true);
      expect(wrapper.vm.containsNumber).toBe(true);
      expect(wrapper.vm.containsUppercase).toBe(true);
      expect(wrapper.vm.validPassword).toBe(true);
      expect(changePassword).toHaveBeenCalled();
    });

    it("should show success popup if success", async () => {
      AuthController.openModalSuccess = true;
      const wrapper = mount(ResetPassword, {
        global: {
          mocks: {
            $route
          }
        }
      });

      expect(wrapper.text()).toContain("Password Changed!");
    });
  });
  describe("Negative case", () => {
    const wrapper = shallowMount(ResetPassword, {
      global: {
        mocks: {
          $route
        }
      }
    });
    const inputPassword = wrapper.findAll("input")[0];
    const inputConfirmPassword = wrapper.findAll("input")[1];

    it("should show icon invalid if password length are less than 8 characters", async () => {
      inputPassword.setValue("a");
      await inputPassword.trigger("input");
      expect(wrapper.vm.containsEightCharacters).toBe(false);
    });

    it("should show icon invalid if password does not contain number", async () => {
      inputPassword.setValue("a");
      await inputPassword.trigger("input");

      expect(wrapper.vm.containsNumber).toBe(false);
    });

    it("should show icon invalid if password does not contain upper case", async () => {
      inputPassword.setValue("a");
      await inputPassword.trigger("input");

      expect(wrapper.vm.containsUppercase).toBe(false);
    });

    it("should show icon invalid if confirm password does not match password", async () => {
      inputPassword.setValue("a");
      await inputPassword.trigger("input");
      inputConfirmPassword.setValue("b");
      await inputConfirmPassword.trigger("input");

      expect(wrapper.vm.validPassword).toBe(false);
    });

    it("should disable submit button if form is invalid", async () => {
      inputPassword.setValue("");
      await inputPassword.trigger("input");
      inputConfirmPassword.setValue("");
      await inputConfirmPassword.trigger("input");
      const buttonSubmit = wrapper.findAll("button")[2];

      expect(wrapper.vm.containsEightCharacters).toBe(false);
      expect(wrapper.vm.containsNumber).toBe(false);
      expect(wrapper.vm.containsUppercase).toBe(false);
      expect(wrapper.vm.validPassword).toBe(false);
      expect(buttonSubmit.classes()).toContain("bg-gray-lp-600");
    });
  });

  describe("Test Any Reset Password", () => {
    let wrapper: VueWrapper<any>;
    beforeEach(() => {
      MainAppController.errorMessageModal = true;
      MainAppController.errorMessageEntities = new ErrorMessageEntities({ onTryAgain: () => jest.fn(), onClose: () => jest.fn() })
      wrapper = mount(ResetPassword);
    });
    afterEach(() => {
      wrapper.unmount();
    });
    test("on close modal reset password", () => {
      wrapper.vm.onClose();
      expect(setModalSuccess).toBeCalled();
    });
    test("on modal error", () => {
      expect(wrapper.vm.errorModal).toBeTruthy();
      expect(wrapper.vm.errorTextCancel).toStrictEqual("Back");
      expect(wrapper.vm.errorTextSuccess).toStrictEqual("Try Again");
    });
    test("on modal not error", () => {
      MainAppController.errorMessageModal = false;
      MainAppController.errorMessageEntities = new ErrorMessageEntities()
      wrapper = mount(ResetPassword);
      expect(wrapper.vm.errorModal).toBeFalsy();
      expect(wrapper.vm.errorTextCancel).toStrictEqual("");
      expect(wrapper.vm.errorTextSuccess).toStrictEqual("OK");
      expect(wrapper.vm.errorOnSubmit()).toBeFalsy();

    });
    test("on close error modal", () => {
      wrapper.vm.closeErrorModal();
      expect(closeErrorMessage).toBeCalled();
    });
    test("on show new password", () => {
      wrapper.vm.showNewPassword();
      expect(wrapper.vm.newPasswordType).toStrictEqual("text");
      expect(wrapper.vm.iconType).toStrictEqual("eye");
    });
    test("on show new password else condition", () => {
      wrapper.vm.newPasswordType = "text";
      wrapper.vm.iconType = "eye";
      wrapper.vm.showNewPassword();
      expect(wrapper.vm.newPasswordType).toStrictEqual("password");
      expect(wrapper.vm.iconType).toStrictEqual("eye-slash");
    });
    test("on show confirm password", () => {
      wrapper.vm.showConfirmPassword();
      expect(wrapper.vm.confirmPasswordType).toStrictEqual("text");
      expect(wrapper.vm.iconTypeConfirm).toStrictEqual("eye");
    })
    test("on show confirm password else condition", () => {
      wrapper.vm.confirmPasswordType = "text";
      wrapper.vm.iconTypeConfirm = "eye";
      wrapper.vm.showConfirmPassword();
      expect(wrapper.vm.confirmPasswordType).toStrictEqual("password");
      expect(wrapper.vm.iconTypeConfirm).toStrictEqual("eye-slash");
    })
  })
});
