<template>
  <div
    class="
      bg-gray-lp-100
      h-full
      min-h-screen
      w-screen
      items-center
      justify-center
      flex flex-col
      font-montserrat
    "
  >
    <OTP v-if="isVerificationOTPPage" />
    <div v-else class="flex flex-col w-full max-w-400px mx-auto text-14px">
      <img
        src="@/app/ui/assets/svg/logo-genesis-with-text.svg"
        class="h-12"
        alt="logo genesis"
      />
      <span class="font-semibold text-black-lp-100 text-42px py-6 leading-none flex justify-center"
        >Verifikasi Akun</span
      >
      <div
        class="
          flex flex-row
          py-6
          px-4
          bg-gray-lp-200
          rounded-md
          text-gray-lp-300
          mt-2
          items-start
        "
      >
        <img
          src="@/app/ui/assets/svg/ics_o_info_circle.svg"
          class="mr-3"
          alt="info-circle"
        />
        <span
          >Untuk keamanan akun, lakukan verifikasi {{ typeForm.caption }} untuk
          atur ulang password Anda</span
        >
      </div>
      <div class="inline-block relative w-full mt-4 mb-2.5">
        <LpInput
          :type="typeForm.type"
          :format="typeForm.value.includes('phone') ? formatNumber : ''"
          :debounce="500"
          @change="handleError"
          :prefix="typeForm.value.includes('phone') ? '+62' : ''"
          :max="typeForm.value.includes('phone') ? '13' : ''"
          :maxLength="
            typeForm.value.includes('phone')
              ? maxLengthPhoneNumber(typeForm.form)
              : ''
          "
          :name="typeForm.type"
          :placeholder="typeForm.placeholder"
          :error="isError"
          :errorCaption="captionError"
          v-model="typeForm.form"
        />
      </div>
      <ReCaptcha 
        class="mb-8 flex justify-center" 
        @onSuccess="onSuccessReCaptcha"
        @onExpire="onResetReCaptcha"
        @onError="onResetReCaptcha"
        @grecaptcha="onGetGrecaptcha"
      />
      <button-fill
        title="Kirim"
        custom="bg-red-lp-100 h-10"
        :isDisabled="
          !typeForm.form ||
            (typeForm.value.includes('email') &&
              errorFormEmail(typeForm.form)) ||
            (typeForm.value.includes('phone') &&
              validatePhoneNumber(typeForm.form)) || !captchaToken
        "
        :onClick="submitVerification"
        :isLoading="isLoading"
      />
      <button
        v-if="!isInternal"
        class="text-14px mt-8 text-red-lp-1700 font-semibold"
        @click="closeModalOtherMethod"
      >
        Gunakan metode verifikasi lain
      </button>
      <button
        v-else-if="isInternal"
        class="text-14px mt-8 text-red-lp-1700 font-semibold"
        @click="onClickMethodInternal"
      >
        Gunakan metode verifikasi dengan
        {{ typeForm.value.includes("phone") ? "email" : "no. handphone" }}
      </button>
      <p class="text-center text-14px mt-8">
        Butuh bantuan? Hubungi via WhatsApp
        <a
          href="https://wa.me/6285180763985"
          class="text-red-lp-100 underline"
          target="_blank"
          rel="noopener noreferrer"
          >0851-8076-3985</a
        >
        atau email ke 
        <a
          href="mailto:system@thelionparcel.com"
          class="text-red-lp-100 underline"
          >system@thelionparcel.com</a
        >
      </p>
    </div>
    <Footer />
  </div>

  <ErrorMessage
    v-if="isErrorInternetOrSystem"
    :onCancel="handleErrorClose"
    :errorType="errorCause"
    :onTryAgain="submitVerification"
    modal
  />

  <ModalOtherMethod
    v-show="showModalOtherMethod"
    title="Pilih Metode Verifikasi"
    :onClose="closeModalOtherMethod"
  >
    <template #content>
      <div
        v-for="(key, index) in methodsPartnerClient"
        :key="index"
        class="font-medium text-12px xxl:text-14px"
      >
        <LpButton
          id="method-verification"
          @click="onClickMethodVerification(key)"
          outline
          :title="key.title"
          :disabled="showError.form"
          type="submit"
          color="gray-lp-1300"
          colorHover="red-lp-100"
          textColorHover="red-lp-100"
          customClass="
            w-full
            my-4
            font-semibold
          "
        />
      </div>
    </template>
  </ModalOtherMethod>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { AuthController } from "@/app/ui/controllers/AuthController";
import Footer from "@/app/ui/components/footer/index.vue";
import { defineAsyncComponent } from "@vue/runtime-core";
import { AccountController } from "../../controllers/AccountController";
import {
  convertPhoneNumber,
  maxLengthPhoneNumber,
  validateInputEmail,
  validatePhoneNumber
} from "@/app/infrastructures/misc/Utils";
import ReCaptcha from "./component/recaptcha.vue";
const ModalOtherMethod = defineAsyncComponent(() =>
  import("./component/modal-method-verification.vue")
);
import OTP from "./component/otp.vue";

@Options({
  components: {
    Footer,
    ModalOtherMethod,
    OTP,
    ReCaptcha
  },
  watch: {
    "$route.name"() {
      this.onResetReCaptcha();
      this.handleError();
      this.form.email = "";
      if (this.scriptEl) this.scriptEl.remove();
      delete (window as any).__recaptchaLoaded;
    }
  }
})
export default class ForgotEmail extends Vue {
  captchaToken = "";
  grecaptcha: any = null;
  widgetId: any = null;
  scriptEl: any = null;

  mounted() {
    this.initPage();
  }

  unmounted() {
    this.onResetReCaptcha();
  }

  initPage() {
    if (
      (!this.emailOrUsername || !this.dataProfile.account_type) &&
      !this.isVerificationOTPPage
    ) {
      this.$router.replace("/");
    }
    AuthController.setError(false);
  }

  get isVerificationOTPPage() {
    return this.$route.path === "/account/verification-otp";
  }

  get typeFormValue() {
    if (this.isInternal) return "email_account";
    else if (this.isClient) return "client_code";
    return "partner_code";
  }
  form = {
    email: ""
  };
  typeForm = {
    caption: this.isInternal ? "email" :  "Kode Partner/Klien",
    form: "",
    type: this.isInternal ? "email" : "text",
    placeholder: this.isInternal ? "e.g email@gmail.com" : "Masukkan Kode Partner/Klien",
    value: this.typeFormValue
  };
  showError = {
    form: false
  };
  isOpen = false;
  showModalOtherMethod = false;

  // get profile account
  get dataProfile() {
    return AccountController.accountData;
  }

  get isInternal() {
    const accountType = ["internal", "customer-service"];
    return accountType.includes(this.dataProfile.account_type);
  }

  get isClient() {
    return this.dataProfile.account_type === "client";
  }

  methodsPartnerClient = [
    {
      title: "Kode Partner/Klien",
      value: this.isClient ? "client_code" : "partner_code",
      caption: "Kode Partner/Klien",
      type: "text",
      placeholder: "Masukkan Kode Partner/Klien"
    },
    {
      title: "ID Partner/Klien",
      value: this.isClient ? "client_id" : "partner_id",
      caption: "ID Partner/Klien",
      type: "number",
      placeholder: "Masukkan ID Partner/Klien"
    },
    {
      title: "Email User",
      value: "email_account",
      caption: "email",
      type: "email",
      placeholder: "e.g email@gmail.com"
    },
    {
      title: "No. Handphone User",
      value: "phone_number_account",
      caption: "no. handphone",
      type: "text",
      placeholder: "Masukkan no. handphone Anda"
    },
    {
      title: "Email Partner/Klien",
      value: this.isClient ? "email_client" : "email_partner",
      caption: "email Partner/Klien",
      type: "email",
      placeholder: "e.g email@gmail.com"
    },
    {
      title: "No. Handphone Partner/Klien",
      value: this.isClient ? "phone_number_client" : "phone_number_partner",
      caption: "no. handphone Partner/Klien",
      type: "text",
      placeholder: "Masukkan no. handphone Anda"
    }
  ];

  errorFormEmail(str: string) {
    return !validateInputEmail(str);
  }

  maxLengthPhoneNumber(phone: string) {
    return maxLengthPhoneNumber(phone);
  }

  validatePhoneNumber(str: string) {
    return validatePhoneNumber(str);
  }

  convertPhoneNumber(val: string) {
    return convertPhoneNumber(val);
  }

  formatNumber(value: string) {
    return value.replace(/\D+|\+/g, "");
  }

  //Error Internet or System
  get isErrorInternetOrSystem() {
    return AuthController.isErrorInternetOrSystem;
  }
  //Error Cause
  get errorCause() {
    return AuthController.errorCause;
  }

  handleErrorClose() {
    AuthController.handleError();
  }

  handleError() {
    AuthController.setError(false);
    AuthController.setVerificationAcountErrorMessage("");
  }

  get captionError() {
    return AuthController.verificationAcountErrorMessage;
  }

  get isError() {
    return AuthController.isError;
  }

  get emailOrUsername() {
    return this.dataProfile.email;
  }

  get isLoading() {
    return AuthController.isLoading;
  }

  submitVerification() {
    AuthController.verificationAccount({
      emailOrUsername: this.emailOrUsername,
      question: this.typeForm.value,
      answer: this.typeForm.value.includes("phone")
        ? this.convertPhoneNumber(this.typeForm.form)
        : this.typeForm.form,
      captchaToken: this.captchaToken
    }).catch(() => {
      this.grecaptcha.reset();
      this.captchaToken = "";
    });
  }

  closeModalOtherMethod() {
    this.showModalOtherMethod = !this.showModalOtherMethod;
  }

  onClickMethodVerification(key: any) {
    this.closeModalOtherMethod();
    this.typeForm.form = "";
    this.typeForm.caption = key.title;
    this.typeForm.type = key.type;
    this.typeForm.placeholder = key.placeholder;
    this.typeForm.value = key.value;
    this.handleError();
  }

  onClickMethodInternal() {
    this.typeForm.form = "";
    this.typeForm.caption = this.typeForm.value.includes("phone")
      ? "email"
      : "no. handphone";
    this.typeForm.type = this.typeForm.value.includes("phone")
      ? "email"
      : "text";
    this.typeForm.placeholder = this.typeForm.value.includes("phone")
      ? "e.g email@gmail.com"
      : "Masukkan no. handphone Anda";
    this.typeForm.value = this.typeForm.value.includes("phone")
      ? "email_account"
      : "phone_number_account";
    this.handleError();
  }

  onSuccessReCaptcha(value: string) {
    this.captchaToken = value;
  }

  onResetReCaptcha() {
    this.captchaToken = "";
  }

  onGetGrecaptcha(response: any) {
    this.widgetId = response.widgetId;
    this.grecaptcha = response.grecaptcha;
    this.scriptEl = response.scriptEl;
  }
}
</script>
