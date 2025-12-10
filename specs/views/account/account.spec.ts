/* eslint-disable @typescript-eslint/camelcase */
import { VueWrapper, mount, shallowMount } from "@vue/test-utils";
import { AccountController } from "@/app/ui/controllers/AccountController";
import Profile from "@/app/ui/views/account/index.vue";
import ModalChangeEmail from "@/app/ui/views/account/modal-change-email.vue";
import ModalChangePassword from "@/app/ui/views/account/modal-change-password.vue";
import DataAccountSection from "@/app/ui/views/account/data-account-section.vue";
import {
  dataProfile,
  _getData,
  handleErrorLogout
} from "../../mocks/controllers/account-controller";
import {
  setSnackbar,
  setSnackbarMessage
} from "../../mocks/controllers/main-app-controller";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { AuthController } from "@/app/ui/controllers/AuthController";

describe("Test Profile Page", () => {
  let wrapper: VueWrapper<any>;
  const factory = () => mount(Profile);
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });
  it("should render get detail", async () => {
    AccountController.isError = false;
    AccountController.accountData.account_id = 1;

    expect(dataProfile).toBeDefined();
    expect(wrapper.text()).toContain("Profil User");
    expect(wrapper.vm.dataProfile.account_id).toBeGreaterThan(0);
  });

  test("display system Error", () => {
    AccountController.isError = true;

    // expect(wrapper.text()).toContain(
    //   "Jangan khawatir ini bukan kesalahan Anda."
    // );
    expect(wrapper.text()).toContain("Oops, System Error");
    expect(wrapper).toBeTruthy();
  });
  test("display internet Error", () => {
    AccountController.isError = true;
    AccountController.errorCause = "internet";
    wrapper = factory();

    // expect(wrapper.text()).toContain("Jaringan Internet Terputus");
    // expect(wrapper.text()).toContain("Silahkan periksa jaringan internet Anda");
    expect(wrapper).toBeTruthy();

    wrapper.vm.handleCloseError();
    AccountController.isError = false;
    AccountController.errorCause = "";
  });
  test("should fetch data profile", () => {
    wrapper.vm.fetchDataProfile();
    expect(_getData).toHaveBeenCalled();
  });
  test("should show and close modal logout", () => {
    wrapper.vm.onOpenLogout();
    expect(wrapper.text()).toContain("Yakin Ingin Keluar?");
    expect(wrapper.text()).toContain(
      "Sebelum keluar, pastikan kembali tidak ada aktivitas yang sedang berjalan."
    );

    wrapper.vm.dialogData.onClose();
    expect(wrapper.vm.isOpenModal).toBeFalsy();
    wrapper.vm.dialogData.onSuccess();
    expect(wrapper.vm.isOpenModal).toBeFalsy();

    wrapper.vm.isSenderChangePassword = true;
    wrapper.vm.onOpenLogout();
    wrapper.vm.dialogData.onSuccess();
    expect(wrapper.vm.isSenderChangePassword).toBeFalsy();
  });
  test("should open modal change email", () => {
    wrapper.vm.openModalChangeEmail();
    expect(wrapper.vm.modalChangeEmail).toBeTruthy();
  });
  test("should open modal change password", () => {
    wrapper.vm.downloadQRCode();
    wrapper.vm.openModalChangePassword();
    expect(wrapper.vm.modalChangePassword).toBeTruthy();
  });
});

describe("Test Change Email", () => {
  let wrapper: VueWrapper<any>;
  let newEmail = "jojo@gmail.com";
  const factory = () =>
    mount(ModalChangeEmail, {
      global: {
        mocks: {
          newEmail
        }
      },
      propsData: {
        modelValue: true
      }
    });
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });
  test("able to show modal change email", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.text()).toContain("Ubah Email");
    expect(wrapper.text()).toContain("Email Lama");
    expect(wrapper.text()).toContain("Email Baru");
  });
  test("if new email is valid", async () => {
    expect(wrapper.vm.errorFormEmail).toBe(false);
    expect(wrapper.vm.newEmail).toBe("jojo@gmail.com");
  });
  test("if new email is invalid", async () => {
    newEmail = "jojo";
    wrapper = factory();
    wrapper.vm.submitChangeEmail();
    expect(wrapper.vm.errorFormEmail).toBe(true);
    expect(wrapper.vm.newEmail).toBe("jojo");
  });
  test("should confirm and change email", async () => {
    AccountController.editEmailAccount = jest.fn().mockResolvedValue(true);
    MainAppController.showMessageModal = jest.fn(
      (params: ModalMessageEntities) => {
        params.onSubmit();
        params.onClose();
      }
    );
    wrapper.vm.confirmationChangeEmail();
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();
    expect(setSnackbarMessage).toHaveBeenCalled();
    expect(setSnackbar).toHaveBeenCalled();
  });
});

describe("Show Modal Change Password", () => {
  let wrapper: VueWrapper<any>;
  const factory = () =>
    mount(ModalChangePassword, {
      propsData: {
        modelValue: true
      }
    });
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });
  test("able to show modal change password", () => {
    expect(wrapper).toBeTruthy();
    expect(wrapper.text()).toContain("Ubah Password");
    expect(wrapper.text()).toContain("Password Lama");
    expect(wrapper.text()).toContain("Password Baru");
    expect(wrapper.text()).toContain("Konfirmasi Password Baru");
  });
  test("should confirm and change password", async () => {
    AuthController.editPassword = jest.fn().mockResolvedValue(true);
    MainAppController.showMessageModal = jest.fn(
      (params: ModalMessageEntities) => {
        params.onSubmit();
        params.onClose();
      }
    );
    wrapper.vm.confirmationChangePassword();
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();
    expect(setSnackbarMessage).toHaveBeenCalled();
    expect(setSnackbar).toHaveBeenCalled();
  });
  test("should toggle show password", () => {
    wrapper.vm.confirmationNewPassword = "testt";
    wrapper.vm.showPassword();
    expect(wrapper.vm.passwordType).toEqual("text");
    wrapper.vm.showPassword();
    expect(wrapper.vm.passwordType).toEqual("password");

    wrapper.vm.showConfirmationPassword();
    expect(wrapper.vm.confirmationNewPasswordType).toEqual("text");
    wrapper.vm.showConfirmationPassword();
    expect(wrapper.vm.confirmationNewPasswordType).toEqual("password");

    wrapper.vm.showOldPassword();
    expect(wrapper.vm.oldPasswordType).toEqual("text");
    wrapper.vm.showOldPassword();
    expect(wrapper.vm.oldPasswordType).toEqual("password");
  });
  test("should validate password", async () => {
    AuthController.setErrorPassword = jest.fn();
    AuthController._onCheckPassword = jest.fn().mockResolvedValue(true);
    wrapper.vm.newPassword = "newpassword";
    wrapper.vm.confirmationNewPassword = "newpassword";
    await wrapper.vm.validateOldPassword({
      target: {
        value: ""
      }
    });
    await wrapper.vm.validateOldPassword({
      target: {
        value: "oldpassword"
      }
    });
    expect(wrapper.vm.isFormValid).toBeTruthy();
  });
});

describe("Show Modal Change Password", () => {
  let wrapper: VueWrapper<any>;
  const factory = () => mount(DataAccountSection);
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render type code by user profile", () => {
    AccountController.accountData.account_type_detail.type = "pos";
    wrapper = factory();
    expect(wrapper.vm.typeCode).toEqual("POS Code");

    AccountController.accountData.account_type_detail.type = "sub-console";
    wrapper = factory();
    expect(wrapper.vm.typeCode).toEqual("Sub-Consolidator Code");

    AccountController.accountData.account_type_detail.type = "console";
    wrapper = factory();
    expect(wrapper.vm.typeCode).toEqual("Consolidator Code");

    AccountController.accountData.account_type_detail.type = "client";
    wrapper = factory();
    expect(wrapper.vm.typeCode).toEqual("Client Code");
  });
});
