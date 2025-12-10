<template>
  <ErrorMessage
    v-if="isError && !isLoading"
    :errorType="errorCause"
    :onTryAgain="getDashboardDelivery"
  />
  <div v-else class="flex flex-row w-full">
    <!-- Dashboard -->
    <div :class="`w-full pr-4 md:pr-8`">
      <div v-if="isLoading">
        <!-- Title -->
        <div class="space-y-6 mb-10">
          <skeleton width="30%" height="1.8rem" />
          <skeleton width="65%" height="1.4rem" />
        </div>

        <div :class="`grid grid-cols-${columnCount} gap-6`">
          <template v-for="(_, index) in Array(6)" :key="index">
            <Card :isLoading="isLoading" />
          </template>
        </div>
      </div>

      <div
        v-else-if="isEmpty"
        class="bg-white justify-center items-center flex flex-col mx-auto text-12px xxl:text-14px overflow-hidden h-screen"
      >
        <img
          src="@/app/ui/assets/svg/noData_empty.svg"
          class="w-48 xxl:w-64 mt-8 mx-auto"
          alt="no-data"
        />
        <p class="text-gray-lp-300 py-2">
          Oops.. Belum ada data yang dapat ditampilkan
        </p>
      </div>
      <div v-else-if="!isEmpty" class="h-screen flex flex-col">
        <div class="grid grid-cols-2 gap-2">
          <Title
            :label="`Hai, ${profileData.name} !`"
            bold="bold"
            :fontSize="20"
          />
          <div
            v-if="!!activeMenuTab.match(/^current-stt$|^cod-dashboard$/)"
            class="flex items-center justify-end text-gray-lp-800 text-10px md:text-12px font-normal italic"
          >
            <Icons name="refresh" class="w-5 text-red-lp-300 mr-2" />
            <span v-if="!!activeMenuTab.match(/^current-stt$/)">
              STT diupdate setiap <strong>10 menit</strong> & akan muncul saat
              jam cut off dimulai
            </span>
            <span v-else>
              Sinkronisasi Data Terakhir {{ lastSycnCODDashboard }}
            </span>
          </div>
        </div>
        <p
          v-if="activeMenuTab === 'cod-dashboard'"
          class="text-gray-lp-600 text-12px md:text:14px mt-3"
        >
          Berikut adalah total STT yang Anda proses dalam 3 hari terakhir dengan
          masing-masing status.
        </p>
        <div class="mt-8" v-if="isShortcutEnable">
          <ShortcutBooking />
        </div>
        <DashboardPos v-if="accountTypeDetail === 'pos'" />
        <DashboardConsole v-if="accountTypeDetail === 'console'" />
        <DashboardClient v-if="isDashboardCorporate" />
      </div>

      <!-- Card Information -->
      <div
        v-show="role === 'console' || role === 'sub-console'"
        class="grid grid-cols-1 gap-6 hidden"
      >
        <Card title="Informasi Penting" iconLeft customClass="items-start">
          <div class="font-normal text-12px xxl:text-14px text-gray-lp-600">
            Maaf, terjadi kesalahan pada sistem Genesis yang menyebabkan
            terdapat selisih ongkir untuk STT luar pulau Jawa dengan berat
            dibawah 0,5 kg. Biaya akan dikembalikan ke saldo akun dalam 24 jam.
            Berat 0,5 kg ditutup sementara untuk mencegah kendala.
          </div>
          <div
            class="font-medium text-16px text-red-lp-100 cursor-pointer pt-2"
            @click="onSeeMore"
          >
            Lihat Selengkapnya
          </div>
        </Card>
      </div>
    </div>
  </div>
  <WidgetDownload
    v-if="accountTypeDetail === 'console' && activeMenuTab !== 'cod-dashboard'"
  />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { AccountController } from "../../controllers/AccountController";
import Card from "./component/others/card.vue";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import CardComponent from "@/app/ui/components/card/index.vue";
import {
  checkRolePermission,
  IS_SENDER_ACCOUNT,
} from "@/app/infrastructures/misc/Utils";
import { SHIPMENT_STT_BOOKING } from "@/app/infrastructures/misc/RolePermission";
import { ReportController } from "../../controllers/ReportController";
import { defineAsyncComponent } from "@vue/runtime-core";
import { DashboardController } from "../../controllers/DashboardController";
import { DashboardDeliveryRequest } from "@/data/payload/api/AccountRequest";
import { FlagsPermissionBooking } from "@/feature-flags/flag-booking";
const DashboardConsole = defineAsyncComponent(() =>
  import("@/app/ui/views/dashboard/component/console/index.vue")
);
const DashboardPos = defineAsyncComponent(() =>
  import("@/app/ui/views/dashboard/component/pos/index.vue")
);
const DashboardOthers = defineAsyncComponent(() =>
  import("@/app/ui/views/dashboard/component/others/index.vue")
);
const DashboardPPOB = defineAsyncComponent(() =>
  import("@/app/ui/views/dashboard/component/ppob/index.vue")
);
const DashboardReferal = defineAsyncComponent(() =>
  import("@/app/ui/views/dashboard/component/referral/index.vue")
);
const ShortcutBooking = defineAsyncComponent(() =>
  import("@/app/ui/views/dashboard/component/shortcut-booking/index.vue")
);
const DashboardClient = defineAsyncComponent(() =>
  import("@/app/ui/views/dashboard/component/client/index.vue")
);

@Options({
  components: {
    Card,
    Title,
    Skeleton,
    CardComponent,
    DashboardConsole,
    DashboardPos,
    DashboardOthers,
    DashboardPPOB,
    DashboardReferal,
    ShortcutBooking,
    DashboardClient,
  },
})
export default class Dashboard extends Vue {
  mounted() {
    this.getDashboardData();
  }

  get activeMenuTab() {
    return DashboardController.activeMenuTabs.main;
  }

  getDashboardData() {
    switch (this.accountTypeDetail) {
      case "pos":
        this.getDashboardDelivery();
        break;

      case "console":
        DashboardController.setDashboardConsoleData();
        this.initiateGetListDownloadReport();
        break;

      case "sub-console":
        this.getDashboardDelivery();
        break;

      default:
        break;
    }
  }

  unmounted() {
    clearInterval(this.requestInInterval);
    ReportController.setOpenDownloadRequest(false);
    AccountController.onResetDashboardDeliveryData();
    DashboardController.onResetDashboardConsoleData();
  }

  // widget request download
  requestInInterval: any = null;
  initiateGetListDownloadReport() {
    ReportController.onGetListDownloadReport();
    this.requestInInterval = setInterval(
      () => {
        if (this.findWaitingAndToday()) {
          ReportController.onGetListDownloadReport();
        }
      },
      10000 // interval every 10 seconds
    );
  }
  findWaitingAndToday() {
    const checkWaitingAndToday = this.listDownloadReport.findIndex(
      (data: any) => {
        return (
          data.status === "waiting" &&
          new Date(data.createdAt).getDate() === new Date().getDate()
        );
      }
    );
    return checkWaitingAndToday > -1;
  }
  get listDownloadReport() {
    return ReportController.listDownloadReport.data;
  }

  // dashboard
  getDashboardDelivery() {
    AccountController._getDashboardDeliveryData(
      new DashboardDeliveryRequest({
        cache: true,
      })
    );
  }

  get profileData() {
    return AccountController.accountData;
  }

  get role() {
    return AccountController.accountData.account_type_detail.type;
  }

  get dashboardDeliveryData() {
    return AccountController.dashboardDeliveryData;
  }
  get dashboardConsoleData() {
    return DashboardController.dashboardConsoleData;
  }

  get isError() {
    return AccountController.isErrorDashboard;
  }

  get isLoading() {
    return (
      AccountController.isLoadingDashboard || DashboardController.isLoading
    );
  }

  get errorCause() {
    return AccountController.errorCauseDashboard;
  }

  handleError() {
    return AccountController.handleError;
  }

  isTooltip = false;

  onSeeMore() {
    alert("Opss... to be development");
  }

  // account type
  get dataProfile() {
    return AccountController.accountData;
  }
  get accountType() {
    return this.dataProfile.account_type;
  }
  get accountTypeDetail() {
    return this.dataProfile.account_type_detail.type;
  }

  get columnCount() {
    return 3;
  }
  get isEmpty() {
    return (
      !this.isLoading &&
      !this.isError &&
      !this.dashboardDeliveryData.length &&
      !this.dashboardConsoleData.length &&
      !this.isShortcutEnable &&
      !this.configCorporateDashboard
    );
  }

  get isCreateManualAble() {
    return FlagsPermissionBooking.permission_booking_create_manual.isEnabled();
  }
  get isCreateForCorporateAble() {
    return FlagsPermissionBooking.permission_booking_create_for_corporate.isEnabled();
  }
  get isAbleToCreateShipmentId() {
    return FlagsPermissionBooking.permission_booking_create_shipment_id.isEnabled();
  }
  get isAbleToCreateInstantBooking() {
    return FlagsPermissionBooking.permission_instant_booking_create.isEnabled();
  }

  get isShortcutEnable() {
    if (IS_SENDER_ACCOUNT) {
      return false;
    }
    if (this.accountType === "client" && !this.configCorporateDashboard) {
      return (
        this.isCreateManualAble ||
        this.isCreateForCorporateAble ||
        this.isAbleToCreateShipmentId ||
        this.isAbleToCreateInstantBooking
      );
    }
    return (
      (this.isCreateManualAble ||
        this.isCreateForCorporateAble ||
        this.isAbleToCreateShipmentId ||
        this.isAbleToCreateInstantBooking) &&
      this.accountType === "internal"
    );
  }

  get configCorporateDashboard() {
    return process.env.VUE_APP_CONFIG_CORPORATE_DASHBOARD;
  }
  get isDashboardCorporate() {
    if (IS_SENDER_ACCOUNT) {
      return true;
    }
    return this.accountType === "client" && this.configCorporateDashboard;
  }

  get lastSycnCODDashboard() {
    return DashboardController.lastSyncCODDashboard;
  }
}
</script>

<style>
.p-progressbar {
  border-width: 2px;
  border-color: black;
  border-radius: "100%";
}
.p-progressbar-value {
  background-color: #b82025;
}
.scroll::-webkit-scrollbar {
  background: transparent;
  width: 7px;
}
.scroll::-webkit-scrollbar-thumb {
  background: #d4d5d8;
  @apply rounded-lg;
}
</style>
