<template>
  <Dialog
    :model-value="modelValue"
    :persistent="true"
    :title="$t('Ubah Password')"
    @update:modelValue="onClose"
  >
    <div style="width: 60vw;" class="relative edit-body overflow-y-auto">
      <DataWrapper :label="$t('Password Lama')" class="mb-6">
        <div class="inline-block relative w-full">
          <input
            @input="validateOldPassword"
            :type="oldPasswordType"
            v-model="oldPassword"
            autocomplete="current-password"
            :placeholder="$t('Masukan password lama')"
            class="block appearance-none w-full bg-white border px-4 py-3 pr-8 my-2 rounded shadow leading-tight focus:outline-none"
            :class="{
              'border-red-lp-700': isWrongOldPassword,
              'border-2': !isWrongOldPassword
            }"
          />
          <button
            type="button"
            @click="showOldPassword"
            class="cursor-pointer absolute inset-y-0 right-0 flex items-center px-6 text-gray-500 focus:outline-none"
          >
            <img
              v-if="oldPasswordType === 'password'"
              src="@/app/ui/assets/svg/eye.svg"
              alt=""
              class="h-6"
            />
            <img
              v-else
              src="@/app/ui/assets/svg/invisible.svg"
              alt=""
              class="h-6"
            />
          </button>
        </div>
        <div
          v-show="isWrongOldPassword"
          class="text-red-lp-100 flex gap-x-2 text-12px"
        >
          <img
            src="@/app/ui/assets/svg/exclamation-triangle.svg"
            alt="warning"
          />
          {{ $t("Password lama Anda salah") }}
        </div>
      </DataWrapper>
      <DataWrapper :label="$t('Password Baru')" class="mb-6">
        <div class="inline-block relative w-full">
          <input
            :type="passwordType"
            v-model="newPassword"
            :placeholder="$t('Masukan password baru')"
            class="block appearance-none w-full bg-white border px-4 py-3 pr-8 my-2 rounded shadow leading-tight focus:outline-none"
            :class="{
              'border border-red-lp-100': newPasswordInvalid,
              'border-2': !newPasswordInvalid
            }"
          />
          <button
            type="button"
            @click="showPassword"
            class="cursor-pointer absolute inset-y-0 right-0 flex items-center px-6 text-gray-500 focus:outline-none"
          >
            <img
              v-if="passwordType === 'password'"
              src="@/app/ui/assets/svg/eye.svg"
              alt=""
              class="h-6"
            />
            <img
              v-else
              src="@/app/ui/assets/svg/invisible.svg"
              alt=""
              class="h-6"
            />
          </button>
        </div>
        <div
          v-if="newPasswordInvalid"
          class="text-red-lp-100 flex gap-x-2 text-12px"
        >
          <img
            src="@/app/ui/assets/svg/exclamation-triangle.svg"
            alt="warning"
          />
          {{ newPasswordInvalid }}
        </div>
        <div v-else class="text-gray-lp-800 text-12px">
          {{ $t("Password minimal 8 karakter") }}
        </div>
      </DataWrapper>
      <DataWrapper :label="$t('Konfirmasi Password Baru')">
        <div class="inline-block relative w-full">
          <input
            :type="confirmationNewPasswordType"
            v-model="confirmationNewPassword"
            :placeholder="$t('Konfirmasi password baru')"
            class="block appearance-none w-full bg-white border px-4 py-3 pr-8 my-2 rounded shadow leading-tight focus:outline-none"
            :class="{
              'border border-red-lp-100': confirmationNewPasswordInvalid,
              'border-2': !confirmationNewPasswordInvalid
            }"
          />
          <button
            type="button"
            @click="showConfirmationPassword"
            class="cursor-pointer absolute inset-y-0 right-0 flex items-center px-6 text-gray-500 focus:outline-none"
          >
            <img
              v-if="confirmationNewPasswordType === 'password'"
              src="@/app/ui/assets/svg/eye.svg"
              alt=""
              class="h-6"
            />
            <img
              v-else
              src="@/app/ui/assets/svg/invisible.svg"
              alt=""
              class="h-6"
            />
          </button>
        </div>
        <div
          v-if="confirmationNewPasswordInvalid"
          class="text-red-lp-100 text-12px flex gap-x-2"
        >
          <img
            src="@/app/ui/assets/svg/exclamation-triangle.svg"
            alt="warning"
          />
          {{ confirmationNewPasswordInvalid }}
        </div>
      </DataWrapper>

      <OtpDisclaimer :show="FlagsOtp.otp_enable_change_password.isEnabled()" />

      <div class="bg-gray-lp-200 p-3 rounded-md mt-4">
        <div class="flex items-start gap-x-3">
          <img
            :src="require(`@/app/ui/assets/svg/info-red.svg`)"
            class="ml-2 w-5"
            alt="warning"
          />
          <div class="text-12px xxl:text-14px font-normal text-gray-lp-800">
            {{
              $t(
                "Setelah password berhasil terubah, gunakan password baru untuk Log In."
              )
            }}
          </div>
        </div>
      </div>

      <div
        v-if="errorMessageOtp"
        class="text-sm text-red-lp-100 font-semibold bg-red-lp-1300 rounded-md px-5 py-2.5 text-center flex items-center gap-x-3 mt-4"
      >
        <div class="rounded-full bg-white p-2">
          <div
            class="rounded-full bg-red-lp-100 flex items-center justify-center p-1"
          >
            <Icons name="close" class="w-3 h-3 text-white" />
          </div>
        </div>

        {{ errorMessageOtp }}
      </div>

      <div class="flex justify-end mt-12">
        <lp-button
          :disabled="!isFormValid"
          text-color="white"
          custom-class="px-10"
          @click="confirmationChangePassword"
          :title="$t('Simpan')"
        />
      </div>
    </div>
  </Dialog>
</template>
<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { AuthController } from "@/app/ui/controllers/AuthController";
import debounce from "lodash/debounce";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { recaptchaV3 } from "@/app/infrastructures/misc/common-library/RecaptchaV3";
import {
  EditPasswordApiRequest,
  OtpRequest
} from "@/data/payload/api/AuthRequest";
import { TokenVerificationAccountEntities } from "@/domain/entities/Auth";
import { FlagsOtp } from "@/feature-flags/flags-otp";
import OtpDisclaimer from "../../components/modal-otp/otp-disclaimer.vue";

class Props {
  modelValue = prop<boolean>({
    type: Boolean,
    default: false
  });
  message = prop<string>({
    type: String,
    default: ""
  });
}

@Options({
  emits: ["update:modelValue", "open-otp"],
  components: {
    OtpDisclaimer
  }
})
export default class ModalChangePassword extends Vue.with(Props) {
  onReset() {
    this.oldPassword = "";
    AuthController.setErrorPassword(false);

    this.newPassword = "";
    this.confirmationNewPassword = "";

    this.passwordType = "password";
    this.confirmationNewPasswordType = "password";

    this.errorMessageOtp = "";
  }
  onClose() {
    this.toggleModalChangePassword(false);
    this.onReset();
  }

  toggleModalChangePassword(bool: boolean) {
    this.$emit("update:modelValue", bool);
  }

  // logic confirmation change password
  get isFormValid() {
    return (
      this.confirmationNewPassword &&
      this.newPassword &&
      this.confirmationNewPasswordInvalid === "" &&
      this.newPasswordInvalid === "" &&
      this.isOldPasswordValid
    );
  }
  confirmationChangePassword() {
    this.toggleModalChangePassword(false);
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: this.$t("profile.changePassword.title"),
        message: this.$t(
          "Anda yakin ingin menyimpan perubahan password baru ?"
        ),
        textCancel: this.$t("Kembali"),
        textSuccess: this.$t("Simpan"),
        onSubmit: () => {
          this.errorMessageOtp = "";
          this.otpData = new TokenVerificationAccountEntities();

          if (FlagsOtp.otp_enable_change_password.isEnabled()) {
            this.verifyOtp();
            return;
          }

          this.submitChangePassword();
        },
        onClose: () => {
          this.toggleModalChangePassword(true);
          MainAppController.closeMessageModal();
        },
        image: "are-you-sure"
      })
    );
  }
  errorMessageOtp = "";
  otpData = new TokenVerificationAccountEntities();
  async verifyOtp() {
    try {
      const captchaToken = await recaptchaV3.executeRecaptcha(
        "otp_enable_change_password"
      );

      MainAppController.closeMessageModal();
      MainAppController.showLoading();

      const action = "change_password";
      this.otpData = await AuthController.requestOtp(
        new OtpRequest({
          password: this.oldPassword,
          captchaToken,
          action
        })
      );

      this.$emit(
        "open-otp",
        new TokenVerificationAccountEntities({
          ...this.otpData,
          password: this.oldPassword,
          action
        })
      );
    } catch (error) {
      this.errorMessageOtp = (error as any)?.response?.data?.message?.id;
      this.$emit("error-request-otp");
    } finally {
      MainAppController.closeLoading();
    }
  }
  async submitChangePassword(otp = "", token = "") {
    MainAppController.closeMessageModal();
    const resp = await AuthController.editPassword({
      payload: new EditPasswordApiRequest({
        oldPassword: this.oldPassword,
        newPassword: this.newPassword,
        token: token || this.otpData.token,
        otp,
        version: "v2"
      }),
      callback: this.onReset
    });
    if (resp) {
      this.modalSuccessChangePassword();
      this.onClose();
    }

    return resp;
  }

  modalSuccessChangePassword() {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: "Atur Ulang Password Berhasil",
        message: "Password baru Anda sudah berhasil tersimpan",
        textSuccess: "OKE",
        onSubmit: () => MainAppController.closeMessageModal(),
        image: "ill_badge_success",
        isButtonFull: true
      })
    );
  }

  // snackbar success change password
  openSnackbar() {
    MainAppController.setSnackbarMessage(
      this.$t("Perubahan password berhasil !")
    );
    MainAppController.setSnackbar(true);
  }

  // input field password
  newPassword = "";
  passwordType = "password";
  showPassword() {
    if (this.passwordType === "password") {
      this.passwordType = "text";
    } else {
      this.passwordType = "password";
    }
  }
  get newPasswordInvalid() {
    if (this.newPassword === "") {
      return "";
    }
    if (this.newPassword.length < 8) {
      return this.$t("Password harus berisi minimal 8 karakter");
    }
    return "";
  }

  // input field confirmation password
  confirmationNewPassword = "";
  confirmationNewPasswordType = "password";
  showConfirmationPassword() {
    if (this.confirmationNewPasswordType === "password") {
      this.confirmationNewPasswordType = "text";
    } else {
      this.confirmationNewPasswordType = "password";
    }
  }
  get confirmationNewPasswordInvalid() {
    if (this.confirmationNewPassword === "") {
      return "";
    }
    if (this.confirmationNewPassword !== this.newPassword) {
      return this.$t("Password baru tidak sama");
    }
    return "";
  }

  // input field old password
  oldPassword = "";
  oldPasswordType = "password";
  showOldPassword() {
    if (this.oldPasswordType === "password") {
      this.oldPasswordType = "text";
    } else {
      this.oldPasswordType = "password";
    }
  }
  get isWrongOldPassword() {
    return AuthController.isErrorWrongPassword;
  }
  isOldPasswordValid = false;
  validateOldPassword = debounce(async (e: any) => {
    const value = e.target.value;
    if (value.length === 0) {
      AuthController.setErrorPassword(false);
      this.isOldPasswordValid = false;
      return;
    }
    this.isOldPasswordValid = await AuthController._onCheckPassword({
      email: AccountController.accountData.username,
      password: e.target.value
    });
  }, 500);

  FlagsOtp = FlagsOtp;
}
</script>
