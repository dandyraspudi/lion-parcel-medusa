<template>
  <watermark-page :key="rerenderWatermark" />
  <div
    class="flex flex-col font-montserrat overflow-hidden h-screen relative"
    :class="`${getCurrentRoute.meta.isMobileMode ? 'rensponsive-mobile-mode' : 'md:flex-row'}`"
  >
    <div
      v-show="!isSidebarAndBreadcrumbV2"
      class="w-full flex justify-between border-b px-4 py-2 bg-white"
      :class="`${getCurrentRoute.meta.isMobileMode ? '' : 'md:hidden'}`"
    >
      <Icons
        name="bars"
        class="w-5 text-gray-lp-800"
        @click="openCollapseSidebar"
      />
      <img
        :src="require('@/app/ui/assets/svg/logo-genesis-with-text.svg')"
        class="w-24 cursor-pointer hidden"
        alt="logo"
        @click="toDashboard"
      />
    </div>
    
    <SidebarV2 v-if="isSidebarAndBreadcrumbV2" />
    <sidebar v-else />

    <!-- Normal Layout -->
    <div
      v-if="!getCurrentRoute.meta.isFreeze"
      :class="
        `${
          getCurrentRoute.name === 'dashboard'
            ? 'px-8 pt-4'
            : getCurrentRoute.name === 'detail-send-and-win' || layoutNoPadding
            ? 'px-0 pt-0'
            : newLayoutDesign ? 'px-0 pt-4'
            : 'px-8 pt-4'
        } flex flex-col w-full overflow-hidden relative ${isShowRunningText ? 'pb-4' : ''}`
      "
    >
      <Breadcrumb
       v-if="$route.meta.header"
        :class="`${newLayoutDesign ? 'px-8': ''}`"
      />
      <router-view />
    </div>

    <!-- Freeze Layout -->
    <div
      v-if="getCurrentRoute.meta.isFreeze"
      class="pl-4 md:pl-8 pt-4 md:pt-8 flex flex-col"
    ></div>
    <router-view v-if="getCurrentRoute.meta.isFreeze" />
    <div
      v-if="getCurrentRoute.meta.isFreeze"
      class="pr-4 md:pr-8 pt-4 md:pt-8 flex flex-col"
    ></div>

    <!--    modal error   -->
    <Modal
      v-if="errorModal"
      :textCancel="errorTextCancel"
      :onClose="closeErrorModal"
      :onSubmit="errorOnSubmit"
      :textSuccess="errorTextSuccess"
      :title="$t(errorEntities.title)"
      :message="$t(errorEntities.message)"
      :image="errorEntities.image"
    />

    <!--    modal message   -->
    <Modal v-if="messageModal" v-bind="messageEntities">
      <template #custom>
        <div
          v-if="messageEntities.totalFailed"
          class="flex justify-center w-full mt-2"
        >
          <div class="flex flex-col space-y-1">
            <div
              v-if="messageEntities.totalSuccess"
              class="flex flex-row space-x-2 items-center"
            >
              <img
                src="@/app/ui/assets/svg/check-circle.svg"
                class="w-5"
                alt="ok"
              />
              <div class="text-12px text-black-lp-300">
                {{
                  !!messageEntities.customTotalSuccess
                    ? messageEntities.customTotalSuccess
                    : messageEntities.isBulkUpload
                    ? `Total Sukses ${messageEntities.totalSuccess}`
                    : `${messageEntities.totalSuccess} No. STT Sukses`
                }}
              </div>
            </div>
            <div class="flex flex-row space-x-2 items-center">
              <img src="@/app/ui/assets/svg/x-circle.svg" class="w-5" alt="x" />
              <div class="text-12px text-black-lp-300">
                {{
                  !!messageEntities.customTotalFailed
                    ? messageEntities.customTotalFailed
                    : messageEntities.isBulkUpload
                    ? `Total Gagal ${messageEntities.totalFailed}`
                    : `${messageEntities.totalFailed} No. STT Gagal`
                }}
              </div>
            </div>
          </div>
        </div>
      </template>
    </Modal>

    <!--    loading   -->
    <loading v-model="loadingModal" />

    <!-- snackbar -->
    <Snackbar
      :key="snackbarRerender"
      :model-value="snackbar"
      @update:modelValue="toggleSnackbar"
      :iconLeft="snackbarPositive ? 'snackbar-success' : 'icon-x-white'"
      :message="snackbarMessage"
      :is-positive="snackbarPositive"
      :timeout="snackbarTimeout"
      :autoClose="snackbarAutoClose"
      :snackbarBackgroundColor="snackbarBackgroundColor"
    />

    <MultipleSnackbar
      v-if="
        isShowBalanceNotification ||
          isShowCargoNotification ||
          isShowBulkBookingNotif
      "
      :title="detailMultipleSnackBar.title"
      :isClickable="detailMultipleSnackBar.isClickable"
      :isEditable="detailMultipleSnackBar.isEditable"
    />

    <FloatingBooking v-if="!isAccountForeign" />

    <!-- Running Text -->
    <div v-if="textArray.length" class="absolute bottom-0">
      <div class="relative flex overflow-x-hidden bg-black" style="z-index: 99999999999;">
        <div class="flex animate-marquee whitespace-nowrap marquee-container" :style="{ animationDuration: totalTimeRunningText}">
          <div
            v-for="(text, index) in textArray"
            :key="`text-${index}`"
            class="flex items-center mr-6"
          >
            <p class="text-white marquee-text pr-2 font-semibold">{{ text }}</p>
            <img class="marquee-lion-logo" src="@/app/ui/assets/svg/logo-lion.svg" alt="up" />
          </div>
        </div>

        <div class="flex absolute animate-marquee2 whitespace-nowrap marquee-container"  :style="{ animationDuration: totalTimeRunningText}">
          <div
            v-for="(text, index) in textArray"
            :key="`text-duplicate-${index}`"
            class="flex items-center mr-6"
          >
            <p class="text-white pr-2 marquee-text font-semibold">{{ text }}</p>
            <img class="marquee-lion-logo"  src="@/app/ui/assets/svg/logo-lion.svg" alt="up" />
          </div>
        </div>
      </div>
    </div>

    <Dialog
      v-model="responseModal"
      :header="false"
      persistent
      :onReset="setCloseResponseModal"
    >
      <div class="flex flex-col items-center space-y-6 max-w-sm">
        <Icons
          :name="errorEntities.isSuccess ? 'badge-success' : 'badge-failed'"
          class="w-36"
        />
        <span class="text-14px text-black-lp-300 font-semibold items-center">
          {{ errorEntities.message }}
        </span>
        <LpButton
          @click="setConfirmResponseModal"
          customClass="px-10 py-2"
          textColor="white"
          title="OK"
          class="mt-10"
        />
      </div>
    </Dialog>
  </div>

  <!-- Banner -->
  <Banner />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Sidebar from "@/app/ui/components/sidebar/index.vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import Loading from "@/app/ui/components/loading/index.vue";
import Banner from "@/app/ui/views/banner/index.vue";
import FloatingBooking from "@/app/ui/components/floating-booking/index.vue";
import MultipleSnackbar from "@/app/ui/components/multiple-snackbar/index.vue";
import { FirebaseController } from "../controllers/FirebaseController";
import { playNotification } from "@/app/infrastructures/misc/UtilsAudio";
import replaceDoubleBraces from "@/app/infrastructures/misc/common-library/ReplaceDoubleBraches";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import { CargoController } from "../controllers/CargoController";
import { AccountController } from "../controllers/AccountController";
import { BalanceMinusPenaltyController } from "@/app/ui/controllers/BalanceMinusPenaltyController";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { NotificationsAll } from "@/domain/entities/BalanceMinusPenalty";
import router from "../router";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import WatermarkPage from "@/app/ui/layout/watermark-page.vue";
import SidebarV2 from "@/app/ui/layout/sidebar/index.vue";
import { FlagsSidebar } from "@/feature-flags/flags-sidebar";
import { getDataLocalStorage, storeDatatoLocalStorage } from "@/app/infrastructures/misc/LocalStorage";
import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Constants";
import { getWatermark } from '@/app/infrastructures/misc/Utils';
import { ActivityController } from '../controllers/ActivityController';
import { SendActivityApiRequest } from '@/data/payload/api/ActivityApiRequest';

@Options({
  components: {
    WatermarkPage,
    Loading,
    sidebar: Sidebar,
    Banner,
    FloatingBooking,
    MultipleSnackbar,
    SidebarV2
  },
  computed: {
    getCurrentRoute() {
      return this.$route;
    }
  }
})
export default class Layout extends Vue {
  rerenderWatermark = 0;
  watermarkInterval: any = null;
  watermarkOuterHtml = "";

  created() {
    // handle scanner press CTRL+Shift+J
    document.addEventListener.call(
      window,
      "keydown",
      (event: any) =>
        event.ctrlKey &&
        event.shiftKey &&
        event.keyCode == 74 && // J
        event.preventDefault()
    );
  }
  mounted() {
    this.checkSidebarV2();

    // toast realtime notification
    FirebaseController.onMessageFirebase((payload: any) => {
      console.log(
        "🚀 ~ Layout ~ FirebaseController.onMessageFirebase ~ payload:",
        payload
      );
      const severityMap: Record<string, string> = {
        success: "success",
        error: "error",
        failed: "error"
      };

      const { status } = payload.data;
      const isConsole =
        AccountController.accountData.isConsoleAccount ||
        AccountController.accountData.isSubConsoleAccount;

      this.detailMultipleSnackBar.severityNotif = status.toLowerCase();
      this.detailMultipleSnackBar.isFcmNotif = true;
      console.log(
        "🚀 ~ Layout ~ FirebaseController.onMessageFirebase ~ this.detailMultipleSnackBar.severityNotif:",
        this.detailMultipleSnackBar.severityNotif
      );

      if (isConsole) {
        console.log(
          "🚀 ~ Layout ~ FirebaseController.onMessageFirebase ~ cargo:"
        );
        playNotification(
          status.toLowerCase() === "failed" ? "failed_cargo" : "success_cargo"
        );
        CargoController.updateLastReadCargo();

        this.$toast.add({
          severity: severityMap[status.toLowerCase()],
          detail: `${this.messageFirebaseNotification(payload)}`,
          life: 10000
        });
      } else if (payload.data?.is_kulioner) {
        console.log(
          "🚀 ~ Layout ~ FirebaseController.onMessageFirebase ~ payload.data?.data?.is_kulioner:",
          payload.data?.is_kulioner
        );
        this.$toast.add({
          severity: "success",
          summary: payload.data.notification_title,
          detail: `<div class="text-green-lp-400 truncate overflow-hidden" style="max-width: 345px;">${payload.data.notification_body}</div> <a href="/kulioner?tab=ORDWTC" class="font-bold cursor-pointer text-green-lp-400">Cek Pesanan!</a>`,
          life: 10000,
          closable: true,
          iconClosePosition: "start"
        });
      } else {
        this.$toast.add({
          severity: severityMap[status.toLowerCase()] || "warning",
          detail: payload.data?.notification_title || payload.notification.title,
          life: 10000,
          closable: false,
          id: payload.data.id,
          editable: true
        });
      }
    });
    this.getBalanceMinus();
    this.defineMultipleSnackBar();
    this.checkRunningText()

    // handle watermark changes activity;
    this.watermarkOuterHtml = document.getElementsByClassName("watermark")?.[0]?.outerHTML || "";
    this.watermarkInterval = setInterval(() => {
      const watermark = document.getElementsByClassName("watermark")?.[0] as HTMLElement;
      if (!watermark) return this.handleRerenderWatermark();
      const encrypted = getWatermark().backgroundImage;
      if (!encrypted) return;
      const after = watermark.outerHTML;
      const isModified = after !== this.watermarkOuterHtml;
      const isChanged = watermark.style.backgroundImage !== encrypted;
      if (isChanged || isModified) this.handleRerenderWatermark(after);
    }, 250)
  }

  unmounted() {
    if (this.watermarkInterval) clearInterval(this.watermarkInterval);
  }

  messageFirebaseNotification(payload: any) {
    const successBooking = `${payload.data.destination_city_code} - ${payload.data.destination_city_name}`;
    const failedBooking = payload.data.reason_failed;
    const isRTCNotif = payload.data.title === "RTC Notification";
    const notifRTC = payload.notification?.body.split(",");
    const cancelBooking = payload.data.message.includes("cancel booking");


    if (isRTCNotif) {
      return `<b>${notifRTC[0]}</b> ${notifRTC[1]}`;
    } else if (cancelBooking) { 
      return payload.data.status === "success"
        ? `<b>No. Kargo ${payload.data.cargo_no}</b> Berhasil dibatalkan`
        : `<b>No. Kargo ${payload.data.cargo_no}</b> -  Gagal dibatalkan karena <b>${failedBooking}</b>.`;
    } else {
      return payload.data.status === "success"
        ? `<b>No. Kargo ${payload.data.cargo_no}</b> Berhasil Booking kargo ke <b>${successBooking}</b>`
        : `<b>No. Kargo ${payload.data.cargo_no}</b> Gagal Booking karena <b>${failedBooking}</b>`;
    }
  }
  textArray: string[] = [];
  // error modal
  get responseModal() {
    return MainAppController.responseModal;
  }
  get errorModal() {
    return MainAppController.errorMessageModal;
  }
  get errorEntities() {
    return MainAppController.errorMessageEntities;
  }
  get errorTextCancel() {
    return this.errorEntities.onTryAgain ? this.$t('modalButtonBackTitle') : "";
  }
  get errorTextSuccess() {
    return this.errorEntities.onTryAgain
      ? this.$t('modalButtonTryAgainTitle')
      : this.errorEntities.buttonSuccessText;
  }
  get errorOnSubmit() {
    return this.errorEntities.onTryAgain
      ? this.errorEntities.onTryAgain
      : this.closeErrorModal;
  }
  get isShowRunningText() {
    return !!FlagsMedusa.information_running_text.getValue().replace(" | ", "");
  }
  closeErrorModal() {
    this.errorEntities?.onClose?.();
    MainAppController.closeErrorMessage();
  }
  setCloseResponseModal() {
    MainAppController.closeResponseModal();
  }
  setConfirmResponseModal() {
    this.setCloseResponseModal();
    this.errorEntities?.onClose?.();
  }

  // modal message
  get messageModal() {
    return MainAppController.messageModal;
  }
  get messageEntities() {
    return MainAppController.messageEntities;
  }

  // loading
  get loadingModal() {
    return MainAppController.loadingModal;
  }
  set loadingModal(bool: boolean) {
    MainAppController.setLoadingModal(bool);
  }

  // snackbar
  get snackbarRerender() {
    return MainAppController.snackbarRerenderKey;
  }
  get snackbar() {
    return MainAppController.snackbar;
  }
  get snackbarMessage() {
    return MainAppController.snackbarMessage;
  }
  get snackbarPositive() {
    return MainAppController.snackbarPositive;
  }
  get snackbarTimeout() {
    return MainAppController.snackbarTimeout;
  }
  get snackbarAutoClose() {
    return MainAppController.snackbarAutoClose;
  }
  get snackbarBackgroundColor() {
    return MainAppController.snackbarBackgroundColor;
  }
  toggleSnackbar(bool: boolean) {
    MainAppController.setSnackbar(bool);
  }

  openCollapseSidebar() {
    AccountController.setIsCollapseSidebar(
      !AccountController.isCollapseSidebar
    );
  }
  toDashboard() {
    router.push("/");
  }

  async getBalanceMinus() {
    if (AccountController.accountData.isPosAccount 
      && AccountController.accountData.account_type_detail.isCodDelivery
    ) {
      const res = await BalanceMinusPenaltyController.getAllNotifications();
      if (this.isShowBalanceNotification) {
        res.forEach((item: NotificationsAll) => {
          const status = item.status === "info" ? "warning" : "error"
          const message = item.message;
          const dueDate: any = {
            "np_due_date": formatDate(item.dueDate)
          }
          
          const newMessage = replaceDoubleBraces(message, dueDate)
          this.$toast.add({
            severity: status,
            detail: newMessage
          });
        });
      }
    }
  }

  detailMultipleSnackBar = {
    title: "",
    isClickable: false,
    isEditable: false,
    severityNotif: "",
    isFcmNotif: false
  };

  defineMultipleSnackBar() {
    const account =
      AccountController.accountData.account_type_detail.type ||
      AccountController.accountData.account_type;

    const isSuccess = this.detailMultipleSnackBar.severityNotif === "success";

    const detailAccount: Record<string, { title: string; isClickable: boolean; isEditable: boolean }> = {
      console: {
        title: this.detailMultipleSnackBar.isFcmNotif ? "Notifikasi Kargo" : "",
        isClickable: false,
        isEditable: false
      },
      pos: {
        title: "",
        isClickable: false,
        isEditable: !isSuccess
      },
      internal: {
        title: "",
        isClickable: false,
        isEditable: !isSuccess
      },
      client: {
        title: "",
        isClickable: false,
        isEditable: !isSuccess
      }
    };

    const selectedAccount = detailAccount[account] ?? { title: "", isClickable: false, isEditable: false };

    Object.assign(this.detailMultipleSnackBar, selectedAccount);
  }

  get isShowBalanceNotification() {
    return (
      AccountController.accountData.isPosAccount &&
      BalanceController.balanceData.walletBalance <= 0
    );
  }

  get isShowCargoNotification() {
    return AccountController.accountData.isConsoleAccount || AccountController.accountData.isSubConsoleAccount;
  }

  get isShowBulkBookingNotif() {
    return (
      AccountController.accountData.isPosAccount ||
      AccountController.accountData.isInternalAccount ||
      AccountController.accountData.isAllClient
    );
  }

  get isAccountForeign() {
    return AccountController.accountData.accountIsForeign;
  }

  get newLayoutDesign() {
    const routeNames = [
      "bulk-v2",
      "kulioner-detail",
      "kulioner-list",
      "dispatch",
      "pusat-resolusi-v2-list",
      "pusat-resolusi-v2-detail",
      "ticket_escalate",
      "my_ticket",
      "ticket_followed",
      "shipment-booking-v3-create",
      "shipment-booking-v3-edit",
      "shipment-booking-v3-create-client",
      "shipment-booking-v2-create",
      "shipment-booking-v2-edit",
      "shipment-booking-v2-create-client",
      "booking-v2-list",
      "booking-v2-client-cbp-list",
      "shipment-booking-v2-duplicate-retail",
      "shipment-booking-v2-duplicate-client",
      "shipment-booking-v3-create-client",
      "edit-on-process-stt-v3",
      "booking-v3-create-client",
      "hub-to-hub-in-hub",
      "hub-to-hub-out-hub",
      "update-in-hub",
      "update-out-hub",
      "hanging-incoming",
      "hanging-lastmile",
      "cari-stt-list",
      "cari-stt-scan",
      "history-follow-up-incoming",
      "history-follow-up-lastmile",
      "history-hanging-incoming",
      "history-hanging-lastmile",
      "daily-deposit"
    ];

    return (
      this.$route.meta?.newLayout ||
      routeNames.includes(this.$route.name as string)
    );
  }

  get layoutNoPadding(): boolean {
    return !!this.$route.meta?.layoutNoPadding;
  }
  checkRunningText() {
    const minimumText = 6;
    if (!this.isShowRunningText) return;
    let textArray = FlagsMedusa.information_running_text.getValue().split(' | ').filter(text => text) as string[];
    const isDoubleArray = textArray.length === 4 || textArray.length === 5
    if (isDoubleArray) {
      textArray = textArray.concat(textArray);
    }
    if (textArray.length < minimumText) {
      const remainingText = minimumText - textArray.length
      const textArrayLength = textArray.length
      let count = 0;
      for (let i = 0; i < remainingText; i++) {
        if (count === textArrayLength) count = 0;
        textArray.push(textArray[count]);
        count++;
      }
    }
    setTimeout(() => {
      this.textArray = textArray;
    }, 1000)
  }

  get totalTimeRunningText() {
    return `${this.textArray.reduce((sum , str) => sum + str.length, 0)/6}s`
  }

  // sidebar v2
  get permissionToggleVersionSidebarEnabled() {
    return FlagsSidebar.permission_toggle_version_sidebar_enabled.isEnabled();
  }
  get permissionSidebarV2Enabled() {
    return FlagsSidebar.permission_sidebar_v2_enabled.isEnabled();
  }
  get isSidebarAndBreadcrumbV2() {
    return (
      MainAppController.isSidebarAndBreadcrumbV2 &&
      this.permissionSidebarV2Enabled &&
      !IS_SENDER_ACCOUNT
    );
  }
  checkSidebarV2() {
    const value = getDataLocalStorage("is-sidebar-and-breadcrumb-v2");
    MainAppController.setSidebarAndBreadcrumbV2(
      value !== null ? JSON.parse(value) : true
    );
  }

  handleRerenderWatermark(after = "") {
    const before = this.watermarkOuterHtml;
    ActivityController.sendActivity(new SendActivityApiRequest({
      after,
      before
    }));
    this.rerenderWatermark++;
  }
}
</script>
<style scoped>
.rensponsive-mobile-mode {
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
}

@media (max-width: 1440px) {
  .marquee-container {
    padding: 0.5px 0px;
  }

  .marquee-text {
    font-size: 0.625rem;
    padding-right: 12.65px;
  }

  .marquee-lion-logo {
    width: 11.38px;
    height: 13.18px;
  }
}

@media (min-width: 1441px) {
  .marquee-text {
    font-size: 0.75rem;
    padding-right: 12.65px;
  }

  .marquee-lion-logo {
    width: 16px;
    height: 16px;
  }
}
</style>
