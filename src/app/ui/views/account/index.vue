<template>
  <div class="account h-full overflow-auto">
    <DetailLayout
      :display-back="false"
      :loading="isLoading || isLoadingAccount"
      :error="isErrorInternetOrSystem"
      :errorType="errorCause"
      :onTryAgain="fetchDataProfile"
      :title="$t(getCurrentRoute)"
    >
      <template v-if="!isLoading" #data>
        <user-profile-section @change-email="openModalChangeEmail" />
        <hr />
        <data-account-section />
        <hr v-if="listDeviceAuth.length && !isSenderDashboard" />
        <device-auth-section class="pb-6" v-if="listDeviceAuth.length && !isSenderDashboard" v-model="listDeviceAuth"/>
      </template>
      <template #sub-data>
        <div id="change-password">
          <div
            class="font-semibold text-12px xxl:text-14px text-gray-lp-300 mb-6"
          >
            Password
          </div>
          <div class="flex pb-1">
            <lp-button
              @click="openModalChangePassword"
              outline
              text-color="red-lp-100"
              color="red-lp-100"
              :title="$t('Ubah Password')"
            />
          </div>
        </div>
        <div id="logout" class="pt-6 border-t border-gray-lp-400 isScroll">
          <div class="font-semibold text-12px xxl:text-14px text-gray-lp-300">
            {{ $t("profile.logout") }}
          </div>
          <div class="flex flex-row mt-2 mb-6 text-12px text-gray-lp-500">
            {{
              $t(
                "Sebelum keluar silahkan pastikan kembali tidak ada aktivitas yang sedang berjalan."
              )
            }}
          </div>
          <button
            type="submit"
            :onClick="onOpenLogout"
            class="text-white px-8 py-3 text-12px xxl:text-14px font-bold rounded-md focus:outline-none bg-red-lp-300 flex flex-row"
          >
            <div
              v-if="isLoading"
              class="loader rounded-full border-2 border-t-1 h-5 w-5 mx-auto"
            />
            <Logout class="w-5 mr-3" />
            <span v-if="!isLoading">{{ $t("profile.logout") }}</span>
          </button>
        </div>
        <template v-if="partnerDetail.roleType">
          <div class="py-1">
            <hr />
          </div>
          <DataWrapper label="QR Code">
            <LpButton
              @click="downloadQRCode"
              class="mt-3 w-48"
              flat
              dense
              iconLeft="qrcode"
              title="Download QR Code"
              textColor="gray-lp-600"
            />
          </DataWrapper>
        </template>
      </template>
    </DetailLayout>
  </div>

  <Modal
    v-show="isOpenModal || isSenderChangePassword"
    :onClose="dialogData?.onClose"
    :onSubmit="dialogData?.onSuccess"
    :title="dialogData.title"
    :message="dialogData.message"
    :image="dialogData.image"
    :textCancel="dialogData.textClose"
    :textSuccess="dialogData.textSuccess"
  />
  <ErrorMessage
    v-show="isErrorInternetOrSystemLogout"
    :errorType="errorCauseLogout"
    modal
    :onCancel="handleCloseError"
    :onTryAgain="onSubmitLogout"
  />
  <ModalChangePassword
    ref="modal-change-password"
    v-model="modalChangePassword"
    @open-otp="onOpenOtp"
    @error-request-otp="onUpdateOpenOtp"
  />
  <ModalChangeEmail
    v-if="modalChangeEmail"
    v-model="modalChangeEmail"
    @success="fetchDataProfile"
  />
  <QRCodeProfile
    :partner-id="partnerDetail.id"
    :partner-name="partnerDetail.name"
    :partner-address="partnerDetail.address"
    ref="qrcodeProfile"
  />
  <ModalOtp
    v-model="openOtp"
    @update:modelValue="onUpdateOpenOtp"
    :email="emailUser"
    :phone="phoneUser"
    :password="otpData.password"
    :action="otpData.action"
    @verify="onEditPassword"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { AuthController } from "@/app/ui/controllers/AuthController";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import UserProfileSection from "@/app/ui/views/account/user-profile-section.vue";
import DataAccountSection from "@/app/ui/views/account/data-account-section.vue";
import Logout from "@/app/ui/components/icons/modules/logout.vue";
import ModalChangePassword from "@/app/ui/views/account/modal-change-password.vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import ModalChangeEmail from "@/app/ui/views/account/modal-change-email.vue";
import QRCodeProfile from "@/app/ui/components/qr-code-hub/index.vue";
import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Utils";
import { TokenVerificationAccountEntities } from "@/domain/entities/Auth";
import { DeviceAuth } from '@/domain/entities/Account';
import DeviceAuthSection from "@/app/ui/views/account/device-auth-section.vue";

@Options({
  components: {
    ModalChangeEmail,
    DataAccountSection,
    UserProfileSection,
    DetailLayout,
    Logout,
    ModalChangePassword,
    QRCodeProfile,
    DeviceAuthSection
  },
  computed: {
    getCurrentRoute() {
      return this.$route.name;
    }
  }
})
export default class Account extends Vue {
  listDeviceAuth: DeviceAuth[] = []

  mounted() {
    this.getListDeviceAuth();
  }

  get isSenderDashboard() {
    return IS_SENDER_ACCOUNT;
  }

  // data profile account
  fetchDataProfile() {
    return AccountController._getData();
  }
  get dataProfile() {
    return AccountController.accountData;
  }
  get isLoading() {
    return AuthController.isLoading;
  }
  get isErrorInternetOrSystem() {
    return AccountController.isError;
  }
  get isLoadingAccount() {
    return AccountController.isLoading;
  }
  get errorCause() {
    return AccountController.errorCause;
  }
  get emailUser() {
    return this.otpData.emailUser;
  }
  get phoneUser() {
    return this.otpData.phoneUser;
  }

  // logout
  isOpenModal = false;
  onOpenLogout() {
    this.isOpenModal = true;
  }
  onCloseLogout() {
    this.isOpenModal = false;
  }
  async onSubmitLogout() {
    this.isOpenModal = false;
    await AuthController.logout();
  }
  handleCloseError() {
    return AuthController.handleErrorLogout();
  }
  get errorCauseLogout() {
    return AuthController.errorCause;
  }
  get isErrorInternetOrSystemLogout() {
    return AuthController.isErrorLogout;
  }

  // modal change password
  modalChangePassword = false;
  isSenderChangePassword = false;
  openModalChangePassword() {
    if (this.isSenderDashboard) {
      this.isSenderChangePassword = true;
    } else {
      MainAppController.setSnackbar(false);
      this.modalChangePassword = true;
    }
  }
  get dialogData() {
    if (this.isSenderChangePassword) {
      return {
        title: this.$t("Ubah Password Melalui Aplikasi"),
        message: this.$t(
          "Silahkan ubah password Anda melalui aplikasi Lion Parcel"
        ),
        image: "account-pin-lock",
        textSuccess: this.$t("Tutup"),
        onSuccess: () => (this.isSenderChangePassword = false)
      };
    }
    return {
      title: this.$t("profile.logoutConfirmTitle"),
      message: this.$t(
        "Sebelum keluar, pastikan kembali tidak ada aktivitas yang sedang berjalan."
      ),
      image: this.$t("logout-image"),
      textClose: this.$t("Ya"),
      onClose: this.onSubmitLogout,
      textSuccess: this.$t("Tidak"),
      onSuccess: this.onCloseLogout
    };
  }

  // modal change email
  modalChangeEmail = false;
  openModalChangeEmail() {
    MainAppController.setSnackbar(false);
    this.modalChangeEmail = true;
  }

  //  download qr code
  get partnerDetail() {
    const partner = this.dataProfile.account_type_detail;
    return {
      id: partner.id,
      name: partner.company_name,
      address: partner.address,
      roleType: this.dataProfile.account_type.toLowerCase() === "partner"
    };
  }
  downloadQRCode() {
    const qrcodeProfile: any = this.$refs.qrcodeProfile;
    qrcodeProfile.download();
  }

  openOtp = false;
  otpData = new TokenVerificationAccountEntities();
  async onEditPassword(otp: string, token: string) {
    const ref: any = this.$refs?.["modal-change-password"];
    await ref?.submitChangePassword?.(otp, token);

    this.openOtp = false;
  }
  onOpenOtp(data: TokenVerificationAccountEntities) {
    this.otpData = data;
    this.modalChangePassword = false;
    this.openOtp = true;
  }
  onUpdateOpenOtp(value: boolean) {
    if (!value) this.modalChangePassword = true;
  }

  async getListDeviceAuth() {
    try {
      MainAppController.showLoading();
      const resp = await AccountController.getListDeviceAuth();
      this.listDeviceAuth = resp;
    } catch(err) {
      console.log(err)
    } finally {
      MainAppController.closeLoading();
    }
  }
}
</script>
<style scoped>
@media only screen and (max-width: 820px) {
  .account {
    overflow-y: auto;
    padding-bottom: 100px;
  }
  .account ::v-deep(.detail-parent) {
    flex-direction: column;
    gap: 1;
  }
  .account ::v-deep(#detailLayoutData) {
    width: 100%;
    overflow-y: unset;
    padding-right: 0;
    padding-bottom: 3rem;
  }
  .account ::v-deep(#detailLayoutData > div) {
    padding-left: 0;
    padding-right: 0;
  }
  .account ::v-deep(.detail-parent > div:nth-child(2)) {
    width: 100%;
    margin-bottom: 100px;
    border-top-width: 1px;
    padding-top: 2rem;
    padding-left: 0;
    border-left-width: 0;
    padding-bottom: 100px;
  }
}
</style>
