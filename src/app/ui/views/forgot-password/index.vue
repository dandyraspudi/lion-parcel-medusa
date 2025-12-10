<template>
  <div
    class="bg-gray-lp-100 h-full min-h-screen w-screen items-center justify-center flex flex-col font-montserrat px-8"
  >
    <div
      class="flex flex-col w-full max-w-400px mx-auto text-12px xxl:text-14px"
    >
      <img
        src="@/app/ui/assets/svg/logo-genesis.svg"
        class="w-44 xxl:w-64"
        alt="logo genesis"
      />
      <span
        class="font-semibold text-black-lp-100 text-28px lg:text-36px xxl:text-42px py-4"
      >
        Forgot Password
      </span>
      <div
        class="flex flex-row p-6 bg-gray-lp-200 rounded-md text-gray-lp-300 mt-2 items-start"
      >
        <img
          src="@/app/ui/assets/svg/sparkles.svg"
          class="w-5 mr-3"
          alt="sparkles"
        />
        <span>
          Don't worry! Input your email address to reset your password
        </span>
      </div>
      <div class="inline-block relative w-full">
        <input
          type="email"
          name="email"
          placeholder="Input email"
          class="block appearance-none w-full bg-white border
        focus:border-red-lp-100 px-3 xxl:px-4 py-2 xxl:py-3 pr-8 my-4 rounded
        shadow leading-tight focus:outline-none focus:shadow-outline"
          :class="{
            'border-red-500': isError || emptyEmail,
            'border-gray-lp-400': !isError && !emptyEmail
          }"
          v-model="form.email"
        />
        <div
          v-show="isError || emptyEmail"
          class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700"
        >
          <img
            src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
            class="h-4 xxl:h-5 mr-3"
            alt="exclamation circle solid"
          />
        </div>
      </div>
      <p v-show="emptyEmail" class="text-xs text-red-600 px-4 mb-4">
        Input your email !
      </p>
      <p v-show="isError" class="text-xs text-red-600 px-3 xxl:px-4 mb-4">
       Your email is incorrect or not registered. Try again
      </p>
      <button-fill
        title="Reset Password"
        :onClick="submitEmail"
        :isLoading="isLoading"
      />
      <button class="flex flex-row mt-4 focus:outline-none" @click="onLogin">
        <img
          src="@/app/ui/assets/svg/arrow-circle-left.svg"
          class="w-5 mr-3"
          alt="arrow circle left"
        />
        <span class="text-gray-lp-300">Back to Log In</span>
      </button>
    </div>
    <Footer />
  </div>

  <ErrorMessage
    v-if="isErrorInternetOrSystem"
    :onCancel="handleErrorClose"
    :errorType="errorCause"
    :onTryAgain="submitEmail"
    modal
  />

  <Modal
    v-show="openModalFailed || openModalSuccess"
    :onSubmit="closeModal"
    :title="
      isVerified
        ? 'Request Accepted!'
        : 'Unable to Change Password'
    "
    :message="
      isVerified
        ? `Link to reset your password has been sent to <b>${form.email}</b>`
        : `Account with email <b>${form.email}</b> has changed password 3 times. Contact Lion Parcel for further details`
    "
    :email="form.email"
    :image="isVerified ? 'sended' : 'rejected'"
    textSuccess="OK"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { AuthController } from "@/app/ui/controllers/AuthController";
import Footer from "@/app/ui/components/footer/index.vue";

@Options({
  components: {
    Footer
  }
})
export default class ForgotEmail extends Vue {
  form = {
    email: ""
  };
  showError = {
    email: false,
    isOpen: false
  };
  isOpen = false;
  emptyEmail = false;

  public get isLoading() {
    return AuthController.isLoading;
  }
  public get isError() {
    return AuthController.isErrorForget;
  }
  public get isVerified() {
    return AuthController.isverified;
  }
  public get openModalSuccess() {
    return AuthController.openModalSuccess;
  }
  public get openModalFailed() {
    return AuthController.openModalFailed;
  }
  public closeModal() {
    AuthController.setCloseModal(false);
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

  submitEmail() {
    if (this.form.email.length === 0) {
      this.emptyEmail = true;
      this.showError.email = false;
    } else {
      this.showError.email = false;
      this.emptyEmail = false;
      if (!this.showError.email && !this.emptyEmail) {
        this.isOpen = true;
        this.handleErrorClose();
      }
      AuthController.sendEmail(this.form);
    }
  }
  onClose() {
    this.isOpen = false;
    this.$router.push("/");
  }
  onLogin() {
    this.$router.push("/");
  }
}
</script>
