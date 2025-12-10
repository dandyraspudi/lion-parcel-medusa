<template>
  <div class="flex flex-col lg:flex-row text-12px xxl:text-14px items-center">
    <div
      class="w-full lg:w-2/5 p-8 xl:px-20 relative h-screen flex flex-col justify-center"
    >
      <div class="flex flex-row items-center gap-x-2 mb-8" v-if="showHubList">
        <img
          class="w-5"
          alt="username-account"
          src="@/app/ui/assets/svg/profile-login.svg"
        />
        <p class="font-semibold text-14px font-montserrat text-black-lp-300">
          {{ username }}
        </p>
        <div
          class="flex flex-row items-center gap-x-2 cursor-pointer"
          @click="showPopupLogout = true"
        >
          <img
            class="cursor-pointer w-4"
            alt="change-account"
            src="@/app/ui/assets/svg/refresh.svg"
          />
          <p
            class="font-semibold text-12px font-montserrat"
            style="color: #b82025"
          >
            Ubah Akun
          </p>
        </div>
      </div>
      <img
        :src="require(`@/app/ui/assets/${loginModuleData.logo}`)"
        class="w-44 xxl:w-64"
        alt="logo genesis"
      />
      <p
        v-if="!showHubList"
        class="text-28px xxl:text-36px text-custom-100 font-semibold mt-4 mb-8 font-montserrat"
      >
        Log In to <span v-sanitize-html="loginModuleData.title" />
      </p>
      <p
        v-else
        class="text-28px xxl:text-36px text-custom-100 font-semibold mt-4 mb-8 font-montserrat"
      >
        Choose HUB Consol
      </p>
      <form @submit.prevent="submit" v-if="!showHubList">
        <LpInput
          v-model="email"
          id="email"
          autocomplete="username"
          :type="loginModuleData.type"
          :prefix="loginModuleData.prefix"
          :placeholder="loginModuleData.placeholderEmail"
          :error="loginModuleData.isErrorEmail"
          :errorCaption="loginModuleData.emailErrorMessage"
          :format="onFormatEmailPhone"
          @change="onInputEmail"
          @focus="onInvalidInput"
          @blur="onInvalidInput"
        />
        <div class="inline-block relative w-full">
          <input
            :type="passwordType"
            v-model="password"
            autocomplete="current-password"
            :placeholder="loginModuleData.placeholderPassword"
            class="block appearance-none w-full bg-white border
        focus:border-red-lp-100 px-3 xxl:px-4 py-2 xxl:py-3 pr-8 xxl:pr-8 my-4 rounded
        shadow leading-tight focus:outline-none focus:shadow-outline"
            :class="{
              'border-red-lp-700': invalidPassword || errorPassword,
              'border-2': !invalidPassword || !errorPassword
            }"
            @input="onInputPassword"
          />
          <button
            type="button"
            @click="showPassword"
            class="cursor-pointer absolute inset-y-0 right-0 flex items-center px-3 xxl:px-6 text-gray-500 focus:outline-none"
          >
            <img
              v-if="iconType === 'eye'"
              src="@/app/ui/assets/svg/eye.svg"
              alt="eye"
              class="h-4 xxl:h-6"
            />
            <img
              v-else
              src="@/app/ui/assets/svg/invisible.svg"
              alt=""
              class="h-4 xxl:h-6"
            />
          </button>
          <div
            v-show="invalidPassword || errorPassword"
            class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 pr-5 md:pr-0"
          >
            <img
              src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
              class="w-5 mr-3"
              alt="exclamation circle solid"
            />
          </div>
        </div>
        <p
          v-if="invalidPassword"
          class="text-12px xxl:text-14px text-red-lp-700 mb-2 mx-4 font-montserrat"
        >
          Input your password
        </p>
        <p
          v-if="errorPassword"
          class="text-red-lp-700 mb-2 mx-4 text-12px xxl:text-14px font-montserrat"
        >
          Your password is incorrect. Check or reset
        </p>
        <div class="flex flex-row justify-between my-6">
          <div class="flex flex-row items-center">
            <input
              type="checkbox"
              class="bg-red-lp-100"
              v-model="checked"
              @click="setChecked"
            />
            <p
              class="ml-2 text-custom-100 text-12px xxl:text-sm opacity-75 font-montserrat"
            >
              Remember Me
            </p>
          </div>
          <div
            @click="onForgotPassword"
            class="text-red-lp-700 font-medium text-12px xxl:text-sm cursor-pointer font-montserrat"
          >
            Forgot Password?
          </div>
        </div>
        <button-fill
          id="login"
          type="submit"
          custom="bg-red-lp-200 w-full"
          title="Log In"
          :isLoading="isLoading"
        />
        <div v-if="deviceAuthEnabled" class="mt-4 text-gray-lp-600 ">This site is protected by reCAPTCHA and the Google
          <a href="https://policies.google.com/privacy" class="text-red-lp-1700">Privacy Policy</a> and
          <a href="https://policies.google.com/terms" class="text-red-lp-1700">Terms of Service</a> apply.</div>
        <div
          v-if="isSenderAccount"
          class="flex flex-row mt-6 font-montserrat justify-center"
        >
          <div class="text-custom-100 text-12px xxl:text-sm">
            Belum punya akun Lion Parcel?
          </div>
          <a
            href="https://lionparcel.com/register"
            target="_blank"
            class="ml-1 text-red-lp-700 font-bold text-12px xxl:text-sm cursor-pointer"
            >Daftar</a
          >
        </div>
        <Footer />
      </form>
      <div v-else class="flex-grow overflow-auto">
        <div
          v-for="key in hubList"
          :key="key"
          class="card-console"
          @click="onClickHub(key)"
        >
          <div class="w-11/12 flex flex-row">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 17"
              fill="currentColor"
              class="icon-card-console"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M2.85714 3.49967C2.85714 3.05765 3.03775 2.63372 3.35925 2.32116C3.68074 2.0086 4.11677 1.83301 4.57143 1.83301H11.4286C11.8832 1.83301 12.3193 2.0086 12.6408 2.32116C12.9622 2.63372 13.1429 3.05765 13.1429 3.49967V13.4997C13.3702 13.4997 13.5882 13.5875 13.749 13.7438C13.9097 13.9 14 14.112 14 14.333C14 14.554 13.9097 14.766 13.749 14.9223C13.5882 15.0785 13.3702 15.1663 13.1429 15.1663H10V12.4997C10 11.3951 9.10457 10.4997 8 10.4997C6.89543 10.4997 6 11.3951 6 12.4997V15.1663H2.85714C2.62981 15.1663 2.4118 15.0785 2.25105 14.9223C2.09031 14.766 2 14.554 2 14.333C2 14.112 2.09031 13.9 2.25105 13.7438C2.4118 13.5875 2.62981 13.4997 2.85714 13.4997V3.49967ZM5.33333 5.16634C5.33333 4.79815 5.63181 4.49967 6 4.49967H6.66667C7.03486 4.49967 7.33333 4.79815 7.33333 5.16634C7.33333 5.53453 7.03486 5.83301 6.66667 5.83301H6C5.63181 5.83301 5.33333 5.53453 5.33333 5.16634ZM6 7.16634C5.63181 7.16634 5.33333 7.46482 5.33333 7.83301C5.33333 8.2012 5.63181 8.49967 6 8.49967H6.66667C7.03486 8.49967 7.33333 8.2012 7.33333 7.83301C7.33333 7.46482 7.03486 7.16634 6.66667 7.16634H6ZM8.66667 5.16634C8.66667 4.79815 8.96514 4.49967 9.33333 4.49967H10C10.3682 4.49967 10.6667 4.79815 10.6667 5.16634C10.6667 5.53453 10.3682 5.83301 10 5.83301H9.33333C8.96514 5.83301 8.66667 5.53453 8.66667 5.16634ZM9.33333 7.16634C8.96514 7.16634 8.66667 7.46482 8.66667 7.83301C8.66667 8.2012 8.96514 8.49967 9.33333 8.49967H10C10.3682 8.49967 10.6667 8.2012 10.6667 7.83301C10.6667 7.46482 10.3682 7.16634 10 7.16634H9.33333Z"
              />
            </svg>
            <p class="title-card-console">{{ key.hubName }}</p>
          </div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            class="icon-card-console"
            viewBox="0 0 20 20"
          >
            <path
              fill-rule="evenodd"
              d="M7.293 14.707C7.106 14.519 7 14.265 7 14c0-.265.106-.52.293-.707L10.586 10 7.293 6.707c-.096-.092-.172-.203-.224-.325-.053-.122-.08-.253-.081-.386-.001-.132.024-.264.074-.387.05-.123.125-.235.219-.328.093-.094.205-.169.328-.219.123-.05.255-.075.387-.074.133 0 .264.028.386.08.122.053.233.13.325.225l4 4c.188.188.293.442.293.707 0 .265-.105.52-.293.707l-4 4C8.519 14.894 8.265 15 8 15c-.265 0-.52-.106-.707-.293z"
              clip-rule="evenodd"
            />
          </svg>
        </div>
        <div class="flex flex-row justify-center gap-x-1 mt-6">
          <p class="text-12px font-normal text-gray-lp-800">
            Tidak memilih Hub?
          </p>
          <p
            class="text-12px font-medium text-red-lp-200 cursor-pointer"
            @click="unChooseHub"
          >
            Klik disini
          </p>
        </div>
      </div>
    </div>
    <img
      class="w-full lg:w-3/5 object-cover h-screen"
      src="@/app/ui/assets/svg/login-img.svg"
      alt="banner"
    />
  </div>

  <ErrorMessage
    v-if="isErrorInternetOrSystem"
    :onCancel="handleErrorClose"
    :errorType="errorCause"
    :onTryAgain="submit"
    modal
  />

  <Modal
    v-else-if="errorInactiveAccount || isForgotPassword"
    :title="loginModuleData.dialogData.title"
    :message="loginModuleData.dialogData.message"
    :image="loginModuleData.dialogData.image"
    :textSuccess="loginModuleData.dialogData.textSuccess"
    :onSubmit="loginModuleData.dialogData.onClose"
  />

  <Modal
    v-else-if="loginErrorMessage && !isErrorEmail && !errorPassword"
    :title="popupErrorGeneral.title"
    :message="popupErrorGeneral.message"
    :image="popupErrorGeneral.image"
    :textSuccess="popupErrorGeneral.textSuccess"
    :textCancel="popupErrorGeneral.textCancel"
    :onSubmit="popupErrorGeneral.onSubmit"
    :onClose="popupErrorGeneral.onClose"
  />

  <Modal
    v-if="showPopupLogout"
    :title="popupLogout.title"
    :message="popupLogout.message"
    :image="popupLogout.image"
    :textSuccess="popupLogout.textSuccess"
    :textCancel="popupLogout.textCancel"
    :onSubmit="popupLogout.onSubmit"
    :onClose="popupLogout.onClose"
  />

  <Modal
    v-if="isHubError"
    :title="popupErrorHub.title"
    :message="popupErrorHub.message"
    :image="popupErrorHub.image"
    :textSuccess="popupErrorHub.textSuccess"
    :textCancel="popupErrorHub.textCancel"
    :onSubmit="popupErrorHub.onSubmit"
    :onClose="popupErrorHub.onClose"
  />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { AuthController } from "@/app/ui/controllers/AuthController";
import {
  getAccessRemember,
  getExpired,
  getToken,
  getTokenMiddleware,
  setHubData
} from "@/app/infrastructures/misc/Cookies";
import Input from "@/app/ui/components/input/index.vue";
import Footer from "@/app/ui/components/footer/index.vue";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import {
  IS_SENDER_ACCOUNT,
  validatePhoneNumberAdvanced
} from "@/app/infrastructures/misc/Utils";
import router from "../../router";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { HubController } from "../../controllers/HubController";
import { AccountController } from "../../controllers/AccountController";
import { Hub } from "@/domain/entities/Hub";
import { flags } from "@/feature-flags";
import { FirebaseController } from "@/app/ui/controllers/FirebaseController";
import { PairTokenRequest } from "@/data/payload/api/AccountRequest";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { recaptchaV3 } from "@/app/infrastructures/misc/common-library/RecaptchaV3";
import { DeviceAuthApiRequest } from "@/data/payload/api/AuthRequest";
import { getGeoLocation } from "@/app/infrastructures/misc/common-library/GeoLocation";
import Rox from "rox-browser";

@Options({
  name: "LoginPage",
  components: {
    Input,
    Footer
  }
})
export default class Login extends Vue {
  get loginModuleData() {
    if (IS_SENDER_ACCOUNT) {
      return {
        logo: "images/logo-lion-parcel.png",
        type: "text",
        title: "Akun<br/>Lion Parcel",
        prefix: "+62",
        placeholderEmail: "Contoh: 81289826272",
        placeholderPassword: "Masukan password",
        isErrorEmail:
          this.isEmailEmpty || this.invalidEmail || this.isErrorEmail,
        emailErrorMessage: this.emailErrorMessage,
        dialogData: {
          title: "Akses Lupa Password Melalui Aplikasi",
          message:
            "Akses fitur lupa password Anda melalui aplikasi Lion Parcel",
          image: "account-pin-lock",
          textSuccess: "Tutup",
          onClose: () => (this.isForgotPassword = false)
        }
      };
    }
    return {
      logo: "svg/logo-genesis.svg",
      type: "text",
      title: "Genesis",
      prefix: "",
      placeholderEmail: "Input email or username",
      placeholderPassword: "Input password",
      isErrorEmail: this.isEmailEmpty || this.invalidEmail || this.isErrorEmail,
      emailErrorMessage: this.emailErrorMessage,
      dialogData: {
        title: "Your Account is Inactive",
        message: `Account with user name ${this.email} is inactive or cannot be used, please contact Lion Parcel CS for more info`,
        image: "inactive-account",
        textSuccess: "Back",
        onClose: this.handleErrorClose
      }
    };
  }

  onFormatEmailPhone(value: string) {
    if (IS_SENDER_ACCOUNT) {
      return value.replaceAll(/\D+/g, "");
    }
    return value;
  }
  onInvalidInput() {
    this.isEmailEmpty = !this.email;
  }
  onInputEmail(value: string) {
    AuthController.setErrorWrongEmail(false);
    this.isEmailEmpty = false;
    this.invalidEmail = false;

    if (IS_SENDER_ACCOUNT) {
      this.invalidEmail = !validatePhoneNumberAdvanced(
        this.loginModuleData.prefix + value
      );
    }
  }
  onInputPassword() {
    AuthController.setErrorPassword(false);
  }

  rememberMe = getAccessRemember();
  email = !this.rememberMe.email ? "" : this.rememberMe.email;
  password = !this.rememberMe.password ? "" : this.rememberMe.password;
  isEmailEmpty = false;
  invalidEmail = false;
  invalidPassword = false;
  isForgotPassword = false;

  get hubList() {
    return HubController.hubList.data;
  }

  get popupLogout() {
    return new ModalMessageEntities({
      image: "are-you-sure",
      title: "Are you sure you want to change your account?",
      message: "You will repeat the login process again",
      textSuccess: "Change Account",
      textCancel: "Stay Here",
      onSubmit: () => this.showPopupToLogout(),
      onClose: () => (this.showPopupLogout = false)
    });
  }

  get popupErrorGeneral() {
    return new ModalMessageEntities({
      image: "image-modal-failed",
      title: "Login gagal",
      message: AuthController.loginErrorMessage,
      textSuccess: "Coba lagi",
      textCancel: "Tutup",
      onSubmit: () => {
        this.submit()
        AuthController.setLoginErrorMessage("")
      },
      onClose: () => (AuthController.setLoginErrorMessage(""))
    });
  }

  get loginErrorMessage() {
    return AuthController.loginErrorMessage
  }

  get popupErrorHub() {
    return new ModalMessageEntities({
      image: "image-modal-failed",
      title: "Failed to get the Hub List!",
      textSuccess: "OK",
      onSubmit: () => HubController.setError(false)
    });
  }

  async showPopupToLogout() {
    await AuthController.logout();
    this.showPopupLogout = false;
    this.setShowHubList(false);
  }

  get isHubError() {
    return HubController.isError;
  }

  showPopupLogout = false;

  onClickHub(key: any) {
    this.redirectPageHomeConsole();
    setHubData(key);
    this.setShowHubList(false);
    FirebaseController.getTokenFirebase()
      .then(currentToken => {
        AccountController.pairToken(
          new PairTokenRequest(
            currentToken,
            AccountController.accountData.account_id
          )
        );
      })
      .catch(err => {
        console.log(err);
      });
  }

  redirectPageHomeConsole() {
    if (AccountController.accountData.accountIsForeign) {
      router.replace("/shipment-rates");
    } else {
      router.replace(flags.flag_default_path_genesis.getValue());
    }
  }

  unChooseHub() {
    setHubData(new Hub());
    this.$router.replace(flags.flag_default_path_genesis.getValue());
    this.setShowHubList(false);
    FirebaseController.getTokenFirebase()
      .then(currentToken => {
        AccountController.pairToken(
          new PairTokenRequest(
            currentToken,
            AccountController.accountData.account_id
          )
        );
      })
      .catch(err => {
        console.log(err);
      });
  }

  get username() {
    return AccountController.accountData.username;
  }

  setShowHubList(param: boolean) {
    AuthController.setShowHubList(param);
  }

  onForgotPassword() {
    if (IS_SENDER_ACCOUNT) {
      this.isForgotPassword = true;
    } else {
      router.push("/account/forgot-password");
    }
  }

  //Error Internet or System
  get isErrorInternetOrSystem() {
    return AuthController.isErrorInternetOrSystem;
  }
  //Error Cause
  get errorCause() {
    return AuthController.errorCause;
  }

  get showHubList() {
    return AuthController.showHubList;
  }

  handleErrorClose() {
    AuthController.handleError();
  }

  get isErrorEmail() {
    return AuthController.isErrorWrongEmail;
  }
  get emailErrorMessage() {
    if (IS_SENDER_ACCOUNT) {
      if (this.isEmailEmpty) {
        return "Masukan no. handphone anda";
      } else if (this.invalidEmail) {
        return "Masukan no. handphone dengan benar";
      } else if (this.isErrorEmail) {
        return AuthController.emailErrorMessage;
      }
    } else {
      if (this.invalidEmail || this.isEmailEmpty) {
        return "Input your email or username";
      } else if (this.isErrorEmail) {
        return "Your email or username is incorrect. Check or try again";
      }
    }
    return "";
  }
  get errorPassword() {
    return AuthController.isErrorWrongPassword;
  }
  get errorInactiveAccount() {
    return AuthController.isInactiveAccount;
  }
  get checked() {
    return AuthController.isChecked;
  }
  get setChecked() {
    return AuthController.setRemember;
  }
  get isLoading() {
    return AuthController.isLoading;
  }

  created() {
    getGeoLocation()
    this.checkAuth();
  }

  checkAuth() {
    const accessToken = getToken();
    const expiredToken = getExpired();
    const formatExpireToken = this.$moment(expiredToken).format("DD");
    const currentdate = new Date();
    const datetime = currentdate.getDate();
    if (accessToken || datetime < Number(formatExpireToken)) {
      this.$router.push("/dashboard");
    }
  }

  passwordType = "password";
  iconType = "eye-slash";

  showPassword() {
    if (this.passwordType === "password" && this.iconType === "eye-slash") {
      this.passwordType = "text";
      this.iconType = "eye";
    } else {
      this.passwordType = "password";
      this.iconType = "eye-slash";
    }
  }

  get deviceAuthEnabled() {
    Rox.setCustomStringProperty("input email login", () => {
      return this.email.toLowerCase();
    });
    return FlagsMedusa.config_device_auth_enable.isEnabled() && !IS_SENDER_ACCOUNT;
  }

  submit() {
    const eventName = IS_SENDER_ACCOUNT
      ? "sender_login_button_click"
      : "login_button_click";
    dataLayer(eventName, {}, [
      "distincId",
      "browserVersion",
      "osVersion",
      "deviceType",
      "timestamp"
    ]);
    if (!this.email || !this.password) {
      this.invalidEmail = !this.email;
      this.invalidPassword = !this.password;
      return
    }
    if (this.deviceAuthEnabled) {
      AuthController.setLoading(true)
      recaptchaV3.executeRecaptcha("login").then((recaptchaToken) => {
        AuthController.sendDeviceAuth(new DeviceAuthApiRequest({
          email: this.email,
          password: this.password,
          recaptchaToken
        }));
      })
      .catch(() => {
        AuthController.setLoading(false)
      })
      return;
    }
    AuthController.sendLogin({
      email: this.email,
      password: this.password
    });
    this.handleErrorClose();
  }

  unmounted() {
    AuthController.setLoginErrorMessage("");
    AuthController.setErrorWrongEmail(false);
    AuthController.setErrorPassword(false);
    HubController.setError(false);
  }

  get isSenderAccount() {
    return IS_SENDER_ACCOUNT;
  }
}
</script>

<style scoped>
.card-console {
  color: #4d4d4d;
  @apply cursor-pointer my-3 font-medium border-gray-lp-400 hover:border-red-lp-100 hover:bg-red-lp-50 leading-tight px-5 font-normal text-black-lp-300 bg-white flex flex-wrap flex-row items-center justify-between border rounded-t-md py-4 rounded-md;
}

.card-console:hover .title-card-console {
  color: #b82025;
}

.card-console:hover .icon-card-console {
  fill: #b82025;
}

.title-card-console {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  @apply text-14px ml-2;
}

.icon-card-console {
  fill: #a7a8aa;
  @apply w-4;
}
</style>
