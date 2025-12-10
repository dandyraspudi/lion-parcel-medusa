<template>
  <div class="flex flex-col justify-center items-center">
    <img
      class="mb-6"
      style="width: 184px; height: 50px;"
      src="@/app/ui/assets/svg/logo-genesis-with-text.svg"
      alt="logo-genesis"
    />
    <h1 class="force-change-password-title">Verifikasi kode OTP</h1>
    <div class="flex flex-col gap-2 items-center ">
      <h2 class="text-gray-lp-600">
        Masukkan kode verifikasi yang dikirimkan lewat
      </h2>
      <div
        class="rounded-lg p-2 border border-gray-lp-1600 flex flex-col gap-1"
        style="width: 457px;"
      >
        <div
          v-if="email"
          class="flex flex-row items-center justify-between text-gray-lp-300"
        >
          <div>Email user</div>
          <div class="font-bold">{{ email }}</div>
        </div>
        <div
          v-if="emailPartner"
          class="flex flex-row items-center justify-between text-gray-lp-300"
        >
          <div>Email partner/klien</div>
          <div class="font-bold">{{ emailPartner }}</div>
        </div>
        <div
          v-if="phoneNumber"
          class="flex flex-row items-center justify-between text-gray-lp-300"
        >
          <div>Nomor telpon partner/klien</div>
          <div class="font-bold">{{ phoneNumber }}</div>
        </div>
      </div>
    </div>
    <div class="otp-input-wrapper">
      <div class="otp-input">
        <template v-for="i in 6" :key="i">
          <div class="force-change-password-otp-input">
            <LpInput
              type="number"
              :modelValue="otp[i - 1]"
              :maxLength="1"
              :max="1"
              :error="errorOTP"
              @event="onInput($event, i - 1)"
              @keydown="onKeyDown"
              @paste="onPaste"
              @enter="verifyOTP"
            />
          </div>
        </template>
      </div>
      <div v-if="errorMessageOTP" class="text-sm text-red-lp-100">
        {{ errorMessageOTP }}
      </div>
    </div>
    <div class="force-change-password-otp-button">
      <LpButton
        title="Verifikasi"
        isWidthFull
        fontWeight="semibold"
        :disabled="!isOTPValid || loadingVerifyOTP"
        @click="verifyOTP"
      />
    </div>
    <div class="force-change-password-otp-countdown">
      <template v-if="!canRequestOTP">
        Kirim ulang kode OTP dalam {{ countDown }}
      </template>
      <template v-else>
        Belum menerima kode?
        <button class="font-bold text-red-lp-100" @click="requestOTP">
          Kirim Ulang
        </button>
      </template>
    </div>
    <div v-show="showOTP" id="otp-captcha"></div>
    <div class="force-change-password-help">
      Butuh bantuan? Hubungi via WhatsApp
      <a
        class="text-red-lp-100 underline"
        :href="`https://wa.me/${cleanPhoneNumber('085180763985')}`"
        target="_blank"
        >0851-8076-3985</a
      >
      atau email ke
      <a
        class="text-red-lp-100 underline"
        href="mailto:system@thelionparcel.com"
        >system@thelionparcel.com</a
      >
    </div>
  </div>
</template>
<script lang="ts">
import { cleanPhoneNumber } from "@/app/infrastructures/misc/common-library/Whatsapp";
import { AuthController } from "@/app/ui/controllers/AuthController";
import { VerificationOTPRequest } from "@/data/payload/api/AuthRequest";
import moment from "moment";
import { Options, prop, Vue } from "vue-class-component";

declare const grecaptcha: {
  render: (
    container: string,
    options: { sitekey: string; callback: (e: any) => void }
  ) => number;
  reset: (id?: number) => void;
  execute: (args: any) => void;
};

@Options({
  watch: {
    "$route.name"() {
      if (this.countDownInterval) clearInterval(this.countDownInterval);
      localStorage.removeItem("otp-countdown");
      this.showOTP = false;
      if (this.scriptEl) this.scriptEl.remove();
      delete (window as any).__recaptchaLoaded;
    }
  }
})
export default class OTP extends Vue {
  otp: string[] = [];
  countDown = "01:21.";
  countDownInterval: NodeJS.Timeout | null = null;
  canRequestOTP = true;
  scriptEl: HTMLScriptElement | string = "";
  widgetId: any = "";
  showOTP = false;
  errorOTP = false;
  errorMessageOTP = "";
  loadingVerifyOTP = false;
  cleanPhoneNumber = cleanPhoneNumber;

  private load(): Promise<void> {
    if (typeof grecaptcha !== "undefined") return Promise.resolve();
    return new Promise((res, rej) => {
      (window as any).__recaptchaLoaded = () => res();
      this.scriptEl = document.createElement("script");
      this.scriptEl.src =
        "https://www.google.com/recaptcha/api.js?onload=__recaptchaLoaded&render=explicit";
      this.scriptEl.async = true;
      this.scriptEl.defer = true;
      this.scriptEl.onerror = () =>
        rej(new Error("Failed to load reCAPTCHA script"));
      document.head.appendChild(this.scriptEl);
    });
  }

  get isOTPValid() {
    return this.otp.filter((o) => !!o).length === 6;
  }

  get recaptchSiteKey() {
    return process.env.VUE_APP_RECAPTCHA_SITEKEY;
  }

  get token() {
    return this.$route.query.token || "";
  }

  get username() {
    return this.$route.query.username || "";
  }

  get answer() {
    return this.$route.query.answer || "";
  }

  get question() {
    return this.$route.query.question || "";
  }

  get email() {
    return this.$route.query.email || "";
  }

  get emailPartner() {
    return this.$route.query.email_partner || "";
  }

  get phoneNumber() {
    return this.$route.query.phone_number || "";
  }

  created() {
    if (!this.token && !this.question && !this.answer) {
      this.$router.replace("/account/verification-account");
    }
    this.load();
  }

  mounted() {
    this.setOTPCountDown();
  }

  unmounted() {
    if (this.countDownInterval) clearInterval(this.countDownInterval);
    localStorage.removeItem("otp-countdown");
  }

  findNextInput(element: Element): any {
    const nextElement =
      element.parentElement?.parentElement?.nextElementSibling
        ?.firstElementChild?.firstElementChild;

    if (!nextElement) return;
    return nextElement.nodeName === "INPUT"
      ? nextElement
      : this.findNextInput(nextElement);
  }

  findPrevInput(element: Element): any {
    const prevElement =
      element.parentElement?.parentElement?.previousElementSibling
        ?.firstElementChild?.firstElementChild;

    if (!prevElement) return;
    return prevElement.nodeName === "INPUT"
      ? prevElement
      : this.findPrevInput(prevElement);
  }

  moveToPrev(event: any) {
    const prevInput = this.findPrevInput(event.target);
    if (prevInput) {
      prevInput.focus();
      prevInput.select();
    }
  }

  moveToNext(event: any) {
    const nextInput: any = this.findNextInput(event.target);
    if (nextInput) {
      nextInput.focus();
      nextInput.select();
    }
  }

  onInput(event: any, index = 0) {
    this.otp[index] = event.target.value;
    this.otp = this.otp.filter((o) => !!o);
    this.errorMessageOTP = "";
    this.errorOTP = false;
    if (event.inputType === "deleteContentBackward") {
      this.moveToPrev(event);
    } else if (
      event.inputType === "insertText" ||
      event.inputType === "deleteContentForward"
    ) {
      this.moveToNext(event);
    }
  }

  onKeyDown(event: any) {
    if (event.ctrlKey || event.metaKey) {
      return;
    }

    switch (event.code) {
      case "ArrowLeft":
        this.moveToPrev(event);
        event.preventDefault();

        break;

      case "ArrowUp":
      case "ArrowDown":
        event.preventDefault();

        break;

      case "Backspace":
        if (event.target.value.length === 0) {
          this.moveToPrev(event);
          event.preventDefault();
        }

        break;

      case "ArrowRight":
        this.moveToNext(event);
        event.preventDefault();

        break;

      case "Enter":
      case "NumpadEnter":
      case "Tab":
        break;

      default:
        if (
          !(
            event.code !== "Space" &&
            Number(event.key) >= 0 &&
            Number(event.key) <= 9
          ) ||
          (this.otp.join("").length >= 6 && event.code !== "Delete")
        ) {
          event.preventDefault();
        }

        break;
    }
  }

  onPaste(event: any) {
    const paste = event.clipboardData.getData("text");

    if (paste.length) {
      const pastedCode = paste.substring(0, 6);

      if (!isNaN(pastedCode)) {
        this.otp = pastedCode.split("");
      }
    }

    event.preventDefault();
  }

  setOTPCountDown() {
    this.canRequestOTP = false;
    const existingCountdown = localStorage.getItem("otp-countdown");
    let nextTwoMinute = new Date(
      moment()
        .add(2, "minutes")
        .toISOString()
    ).getTime();
    if (existingCountdown) {
      nextTwoMinute = Number(existingCountdown);
    }
    localStorage.setItem("otp-countdown", nextTwoMinute.toString());
    this.countDownInterval = setInterval(() => {
      const now = new Date().getTime();
      this.countDown = moment(nextTwoMinute - now).format("mm:ss.");
      if (now >= nextTwoMinute && this.countDownInterval) {
        this.canRequestOTP = true;
        clearInterval(this.countDownInterval);
      }
    }, 1);
  }

  requestOTP() {
    // request OTP
    this.showOTP = true;
    this.widgetId = grecaptcha.render("otp-captcha", {
      sitekey: this.recaptchSiteKey || "",
      callback: (token: any) => {
        AuthController.verificationAccount({
          answer: String(this.answer),
          captchaToken: token,
          emailOrUsername: String(this.username),
          question: String(this.question),
          isFromOTP: true
        }).then((res: any) => {
          this.$router.replace({
            query: {
              ...this.$route.query,
              token: res.token
            }
          });
          localStorage.removeItem("otp-countdown");
          this.setOTPCountDown();
          this.otp = [];
          this.errorOTP = false;
          this.errorMessageOTP = "";
        });
        this.showOTP = false;
        grecaptcha.reset(this.widgetId);
      }
    });
  }

  async verifyOTP() {
    if (!this.isOTPValid || this.loadingVerifyOTP) return;
    try {
      this.errorMessageOTP = "";
      this.errorOTP = false;
      this.loadingVerifyOTP = true;
      const res = await AuthController.verifyOTP(
        new VerificationOTPRequest({
          otp: this.otp.join(""),
          token: String(this.token)
        })
      );

      if (res) {
        this.$router.replace({
          path: "/account/reset-password",
          query: {
            token: String(this.token),
            email: String(this.username)
          }
        });
      } else {
        this.errorOTP = true;
        this.errorMessageOTP =
          "Kode yang dimasukkan salah, silahkan cek kembali";
      }
    } catch (error) {
      this.errorOTP = true;
      const err = (error as any)?.response;
      const errorEntities = err?.message?.id || err?.data?.message?.id || "Kode yang dimasukkan salah, silahkan cek kembali";
      this.errorMessageOTP = errorEntities;
    } finally {
      this.loadingVerifyOTP = false;
    }
  }
}
</script>
<style>
.force-change-password-title {
  @apply font-semibold align-middle text-black-lp-100;

  font-size: 42px;
  line-height: 80px;
  letter-spacing: 0px;
}
.otp-input {
  @apply flex flex-row items-center gap-3;
}

.otp-input-wrapper {
  @apply flex flex-col gap-3 justify-center items-center;
  padding-top: 44px;
  padding-bottom: 44px;
}

.force-change-password-otp-input > div,
.force-change-password-otp-input > div > input,
.force-change-password-otp-input {
  @apply font-semibold;
  width: 60px !important;
  height: 60px !important;
  padding: 0px !important;
  font-size: 24px;
  line-height: 100%;
  vertical-align: middle;
  text-align: center;
}

.force-change-password-otp-input div:nth-child(2) {
  display: none;
}

.force-change-password-otp-button button {
  @apply text-white font-semibold text-sm;

  width: 420px;
  height: 44px;
}

.force-change-password-otp-countdown {
  @apply text-sm text-gray-lp-300 flex flex-row text-center gap-1;
  margin-top: 44px;
}

.force-change-password-help {
  @apply my-8 text-sm;

  width: 420px;
  text-align: center;
}

#otp-captcha {
  @apply my-4;
}
</style>
