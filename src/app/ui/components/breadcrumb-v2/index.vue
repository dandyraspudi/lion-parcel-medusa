<template>
  <div id="breadcrumb" class="flex flex-row justify-between bg-white w-full border-b pb-2" :class="$attrs.class">
    <div
      class="flex overflow-hidden flex-row items-center text-12px xxl:text-14px text-gray-lp-500"
    >
      <img
        src="@/app/ui/assets/svg/dashboard.svg"
        @click="goHome"
        class="w-5 cursor-pointer"
        alt="dashboard"
      />
      <span
        class="text-gray-lp-500 font-semibold text-xs cursor-pointer hover:text-red-lp-2000 pl-2"
        @click="goHome"
      >
        Home
      </span>
      <div
        v-for="(item, index) in getCurrentRoute?.matched"
        :key="index"
        class="flex flex-row font-medium"
        :class="{ 'font-semibold text-sm': isSemiboldBreadcrumb }"
      >
        <!-- Have no children -->
        <div
          v-if="!item.meta.children && index === 0"
          class="flex flex-row items-center"
        >
          <span
            class="mx-1 flex items-center w-max"
            style="padding-left: 5.33px; padding-right: 5.33px;"
          >
            <Icons name="chevron-right-thin" style="width: 6px;" />
          </span>
          <div
            :class="
              `${nameUpdateFeature(item.meta.name) === getCurrentRoute.meta.name && !isDashboardDetail &&
                decideBreadcrumbColor} hover:${decideBreadcrumbColor} ${isDashboardDetail ? 'cursor-pointer' : ''}`
            "
            @click="isDashboardDetail ? goHome(): {}"
          >
            {{ nameUpdateFeature($t((item.meta.customName || item.meta.name) ?? "")) }}
          </div>
        </div>

        <div class="flex flex-row items-center" v-if="!!customBreadcrumbTitle && index === 0">
          <span
            class="mx-1 flex items-center w-max"
            style="padding-left: 5.33px; padding-right: 5.33px;"
          >
            <Icons name="chevron-right-thin" style="width: 6px;" />
          </span>
          <div
            class="text-red-lp-2000"
          >
            {{ customBreadcrumbTitle }}
          </div>
        </div>

        <!-- Have children -->
        <div v-if="item.meta.children" class="flex flex-row items-center">
          <span
            class="mx-1 flex items-center w-max"
            style="padding-left: 5.33px; padding-right: 5.33px;"
          >
            <Icons name="chevron-right-thin" style="width: 6px;" />
          </span>
          <div v-for="(item, index) in item.children" :key="index">
            <div
              v-show="nameUpdateFeature(item.meta.name) === getCurrentRoute.meta.name"
              :class="
                `${nameUpdateFeature(item.meta.name) === getCurrentRoute.meta.name &&
                  'text-red-lp-2000 font-bold'} hover:text-red-lp-2000`
              "
            >
              {{ nameUpdateFeature($t((item.meta.customName || item.meta.name) ?? "")) }}
            </div>
          </div>
        </div>

        <!-- Children -->
        <div v-if="item.meta.parent" class="flex flex-row items-center">
          <span
            v-show="item.meta.name"
            class="mx-1 flex items-center w-max"
            style="padding-left: 5.33px; padding-right: 5.33px;"
          >
            <Icons name="chevron-right-thin" style="width: 6px;" />
          </span>
          <div
            v-if="index !== getCurrentRoute?.matched.length - 1"
            class="hover:text-red-lp-2000 cursor-pointer"
            @click="() => goPath(item.meta['parent-path'] || item.path)"
          >
            {{ nameUpdateFeature($t(item.meta.parent ?? "")) }}
          </div>
          <div v-if="item.children[0]?.meta?.before" class="flex items-center">
            <span
              class="mx-1 flex items-center w-max"
              style="padding-left: 5.33px; padding-right: 5.33px;"
            >
              <Icons name="chevron-right-thin" style="width: 6px;" />
            </span>
            <div
              class="cursor-pointer hover:text-red-lp-2000 flex flex-row items-center"
              @click="
                () =>
                  goDetail(
                    item.children[0]?.meta?.before,
                    getCurrentRoute.params.id
                  )
              "
            >
              <span
                v-if="params.params"
                :class="
                  `text-red-lp-2000 font-bold ${id &&
                    index !== getCurrentRoute?.matched.length - 1}`
                "
              >
                {{ params.params }}
              </span>
              <span v-else-if="item.children[0].meta.pathBefore">
                {{ item.children[0].meta.pathBefore }}
              </span>
              <span
                v-else
                :class="
                  `${id && index !== getCurrentRoute?.matched.length - 1}`
                "
              >
                {{ id }}
              </span>
            </div>
            <span
              v-show="id && item.meta.parent && !params.params"
              class="mx-1 flex items-center w-max"
              style="padding-left: 5.33px; padding-right: 5.33px;"
            >
              <Icons name="chevron-right-thin" style="width: 6px;" />
            </span>
            <span class="text-red-lp-2000 font-bold" v-show="!params.params">
              {{
                !item.children[0].meta.title
                  ? $route.params.id
                  : $t(item.children[0].meta.name ?? "")
              }}
            </span>
            <template v-if="item.children[0].meta.lastBreadCrumb">
              <span
                class="mx-1 flex items-center w-max"
                style="padding-left: 5.33px; padding-right: 5.33px;"
              >
                <Icons name="chevron-right-thin" style="width: 6px;" />
              </span>
              <span class="text-red-lp-2000 font-bold">
                {{ $t(item.children[0].meta.lastBreadCrumb ?? "") }}
              </span>
            </template>
          </div>
          <div v-else class="flex items-center">
            <span
              class="mx-1 flex items-center w-max"
              style="padding-left: 5.33px; padding-right: 5.33px;"
            >
              <Icons name="chevron-right-thin" style="width: 6px;" />
            </span>
            <span class="text-red-lp-2000 font-bold">
              {{ id }}
            </span>
          </div>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-5">
      <!-- Pusat Resolusi -->
      <button
        v-if="!isClientAccount && !isCustomerService"
        :class="`flex items-center text-12px ${isPusatResolusiMenu ? 'text-red-lp-2000 font-bold' : 'text-gray-lp-300 hover:text-red-lp-2000'}`"
        @click="goPath('/pusat-resolusi-v2')"
      >
        <Icons name="customer-service-breadcrumb" class="w-5 h-5 mr-1" />
        Pusat Resolusi
      </button>

      <!-- Notifikasi -->
      <CustomOverlay
        overlayWidth="362px"
        arrowPosition="right-16"
        :isContentHavePadding="false"
      >
        <template #trigger>
          <div
            v-if="isNotificationsExist"
            :class="
              `rounded-full border border-white absolute top-0 left-2 bg-red-lp-2000`
            "
            style="width: 10px; height: 10px"
          />
          <button
            :class="`flex items-center text-12px ${getCurrentRoute.meta.name === 'Notifikasi' ? 'text-red-lp-2000 font-bold' : 'text-gray-lp-300 hover:text-red-lp-2000'}`"
            @click="getUnreadList"
          >
            <Icons name="bell" class="w-5 h-5 mr-1" />
            Notifikasi
          </button>
        </template>

        <template #header>
          <div class="flex items-center justify-between text-xs">
            <span class="font-semibold">Notifikasi</span>
            <span
              class="font-semibold text-red-lp-2000 cursor-pointer"
              @click="goAllNotification"
              >Lihat semua pesan</span
            >
          </div>
        </template>
        <div
          :class="
            `${isNotificationsExist ? 'max-h-80' : 'max-h-40'} overflow-y-auto`
          "
        >
          <div
            v-if="!isNotificationsExist"
            class="w-full bg-white justify-center items-center flex flex-col mx-auto text-12px xxl:text-14px overflow-hidden rounded-b-md"
          >
            <img
              src="@/app/ui/assets/svg/no-notif.svg"
              class="w-32 mx-auto"
              alt=""
            />
            <div
              class="text-12px xxl:text-14px text-gray-lp-800 font-normal py-2 px-10 text-center"
            >
              Belum ada pesan yang dapat ditampilkan
            </div>
          </div>
          <div
            v-else
            class="flex flex-col items-start hover:bg-gray-50 cursor-pointer"
          >
            <div v-for="(notif, i) in allData" :key="i">
              <div class="px-6 py-4 text-12px text-gray-lp-500">
                {{ i }}
              </div>
              <div v-for="(item, index) in notif" :key="index.toString()">
                <a
                  :class="
                    `${!item.read && 'bg-gray-lp-700'} ${index ===
                      notif.length - 1 &&
                      'border-b border-gray-lp-400'} cursor-pointer px-6 py-2 xxl:py-3 flex flex-row items-start`
                  "
                  @click="goDetailNotification(item.id)"
                >
                  <div class="w-6 mr-2">
                    <div
                      :class="
                        `${
                          initialNameNotification(item.createdBy).color
                        } w-6 h-6 font-semibold text-10px items-center tracking-wider flex flex-col justify-center text-white rounded-full`
                      "
                    >
                      {{ initialNameNotification(item.createdBy).initial }}
                    </div>
                  </div>
                  <div class="flex flex-col text-12px w-full">
                    <div class="flex flex-row justify-between">
                      <div class="text-gray-lp-300 mr-6">
                        <span class="font-semibold">{{ item.createdBy }}</span>
                        <span>{{
                          item.createdBy.length + item.title.length > 90
                            ? `${firstCapitalize(
                                item.createdBy +
                                  " membagikan berita baru : " +
                                  item.title
                              ).substr(
                                item.createdBy.length,
                                90 - item.createdBy.length
                              )}...`
                            : ` membagikan berita baru : ${firstCapitalize(
                                item.title
                              )}`
                        }}</span>
                      </div>
                      <div class="text-gray-lp-500 whitespace-no-wrap">
                        {{ dateToTime(item.createdAt) }}
                      </div>
                    </div>
                    <img
                      v-if="item.bannerImage"
                      :src="item.bannerImage"
                      class="pt-4 object-cover h-20"
                      alt=""
                    />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </CustomOverlay>

      <!-- Toggle Aktif -->
      <div
        v-if="isCustomerService"
        class="flex flex-row rounded-3xl bg-gray-lp-200 px-2 items-center justify-center gap-2 py-1"
      >
        <p class="text-xs text-gray-lp-300 font-semibold">
          {{ statusAccount.status ? "Aktif" : "Tidak Aktif" }}
        </p>
        <div
          id="toggle_hide_info_detail"
          @click="() => onClickToggleStatus(!statusAccount.status)"
          :class="
            `toggle-switch inline-block cursor-pointer ${
              statusAccount.status
                ? `toggle-active ${'bg-red-lp-2000'}`
                : `${'bg-gray-lp-200'}`
            }`
          "
        >
          <div class="toggle-knob bg-white inline-block"></div>
        </div>
      </div>

      <!-- Avatar -->
      <CustomOverlay arrowPosition="right-2">
        <template #trigger>
          <!-- Avatar Trigger -->
          <div
            :class="
              `w-8 h-8 rounded-full ${initialName.color} text-white flex items-center justify-center font-semibold cursor-pointer`
            "
          >
            <div
              v-if="isCustomerService"
              :class="
                `rounded-full border border-white absolute top-0 right-0 ${
                  statusAccount.status ? 'bg-green-lp-400' : 'bg-red-lp-2000'
                }`
              "
              style="width: 10px; height: 10px"
            />
            <span>
              {{ initialName.initial }}
            </span>
          </div>
        </template>

        <template #header>
          <div class="flex items-center gap-2">
            <div
              :class="
                `w-8 h-8 rounded-full ${initialName.color} text-white flex items-center justify-center`
              "
            >
              {{ initialName.initial }}
            </div>
            <span class="font-semibold text-xs">{{ dataProfile.name }}</span>
          </div>
        </template>

        <button
          class="flex items-center gap-2 w-full p-2 hover:bg-gray-50 rounded text-xs"
          @click="goPath('/account')"
        >
          <Icons name="profile" class="w-5 h-5 mr-1" />
          Profil
        </button>
        <button
          class="flex items-center gap-2 w-full p-2 hover:bg-gray-50 rounded text-xs"
          @click="onClickLogout"
        >
          <Icons name="logout-breadcrumb" class="w-5 h-5 mr-1" />
          Keluar
        </button>
      </CustomOverlay>
    </div>
    <!-- <slot name="additional-label"></slot> -->
  </div>

  <Modal
    v-if="isOpenModalLogout"
    :onClose="onSubmit"
    :onSubmit="onClose"
    :textSuccess="$t('Tidak')"
    :textCancel="$t('Ya')"
    :title="$t('profile.logoutConfirmTitle')"
    :message="
      $t(
        'Sebelum Anda keluar pastikan kembali tidak ada proses aktivitas yang berjalan atau semua aktivitas sudah selesai.'
      )
    "
    image="logout-image"
  />
</template>

<script lang="ts">
import {
  dateToTime,
  firstCapitalize,
  initialName,
  parsingErrorResponse
} from "@/app/infrastructures/misc/Utils";
import { flags } from "@/feature-flags";
import { Options, Vue, prop } from "vue-class-component";
import { AccountController } from "../../controllers/AccountController";
import OverlayPanel from "primevue/overlaypanel";
import CustomOverlay from "./overlayPanelCustom.vue";
import { NotificationController } from "../../controllers/NotificationController";
import { GTMNotificationEvent } from "@/app/infrastructures/misc/gtm-event/custom-events/notification-events";
import { AuthController } from "../../controllers/AuthController";
import { MainAppController } from "../../controllers/MainAppController";
import isEmpty from "lodash/isEmpty";
import { debounce } from "lodash";
import { PostCsAccountApiRequest } from "@/data/payload/api/AccountRequest";
import { AccountStatus } from "@/domain/entities/Account";
import updateFeatureName from "@/app/infrastructures/misc/common-library/UpdateFeatureName";

class Prop {
  customBreadcrumbTitle = prop<string>({
    default: "",
    type: String
  });
}

@Options({
  components: {
    OverlayPanel,
    CustomOverlay
  }
})
export default class Breadcrumb extends Vue.with(Prop) {
  isOpenModalLogout = false;
  get getCurrentRoute(): any {
    return this.$route;
  }
  get id() {
    return this.$route.meta.customPath
      ? this.$route.meta.title || this.$route.meta.name
      : this.$route.params.id;
  }
  get params() {
    return this.$route.query;
  }

  get isGrayBreadcrumb() {
    return (
      this.$route.name === "kulioner-detail" ||
      this.$route.name === "kulioner-list"
    );
  }

  get isSemiboldBreadcrumb() {
    return [
      "pusat-resolusi-v2-list",
      "ticket_escalate",
      "my_ticket",
      "ticket_followed"
    ].includes(this.$route.name as string);
  }

  get decideBreadcrumbColor() {
    if (this.isGrayBreadcrumb) {
      return "text-gray-lp-500 font-semibold text-xs";
    }

    return "text-red-lp-2000 font-semibold text-xs";
  }

  get isPusatResolusiMenu() {
    return this.$router.currentRoute.value.path.includes("/pusat-resolusi-v2");
  }

  goHome() {
    this.$router.push(flags.flag_default_path_genesis.getValue());
  }
  goPath(path: any) {
    this.$router.push(path);
  }
  goDetail(path: any, id: string) {
    const detail = id && path.replace(":id", id);
    this.$router.push(detail);
  }
  get dataProfile() {
    return AccountController.accountData;
  }
  get initialName(): any {
    return initialName(this.dataProfile.name);
  }
  get isCustomerService(): boolean {
    return this.dataProfile.account_type === "customer-service";
  }
  get isClientAccount(): boolean {
    return this.dataProfile.isAllClient;
  }
  goAllNotification() {
    this.$router.push("/notifications");
  }
  goDetailNotification(id: number) {
    GTMNotificationEvent("notification_display_detail", {
      notificationId: id
    });
    this.$router.push(`/notifications/${id}`);
    NotificationController._getDetail(id);
  }
  onClickLogout() {
    this.isOpenModalLogout = true;
  }
  onClose() {
    this.isOpenModalLogout = false;
  }
  async onSubmit() {
    this.onClose();
    MainAppController.showLoading();
    await AuthController.logout();
    MainAppController.closeLoading();
  }

  getUnreadList = debounce(() => {
    NotificationController._getUnreadData(true);
    NotificationController._getNotificationSidebarData({
      page: 1,
      limit: 10,
      status: "",
      search: "",
      isPinned: 0,
      sort: "",
      cache: true
    });
  }, 500);
  get allData() {
    return NotificationController.groupNotificationSidebar;
  }
  get unreadData() {
    return NotificationController.unreadData;
  }
  get isNotificationsExist() {
    const data = NotificationController.groupNotificationSidebar;
    return !isEmpty(data);
  }
  initialNameNotification(value: string) {
    return initialName(value);
  }
  dateToTime(value: any): any {
    return dateToTime(value);
  }
  firstCapitalize(string: string) {
    return firstCapitalize(string);
  }

  get statusAccount(): AccountStatus {
    return AccountController.accountStatus;
  }
  async onClickToggleStatus(value: boolean) {
    try {
      MainAppController.closeMessageModal();
      MainAppController.closeErrorMessage();
      MainAppController.showLoading();
      await AccountController.postCsAccountLog(
        new PostCsAccountApiRequest({
          action: value ? "toggle_status_active" : "toggle_status_inactive"
        })
      );
      AccountController.setAccountStatus(
        new AccountStatus({
          status: value
        })
      );
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Gagal Mengubah Status Akun !", () =>
          this.onClickToggleStatus(value)
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  nameUpdateFeature(name: any) {
    return updateFeatureName(name);
  }

  get isDashboardDetail() {
    return this.$route.name === "dashboard-detail";
  }
}
</script>

<style scoped>
toggle-switch,
.toggle-switch .toggle-knob {
  -moz-transition: all 0.2s ease-in;
  -webkit-transition: all 0.2s ease-in;
  -o-transition: all 0.2s ease-in;
  transition: all 0.2s ease-in;
}

.toggle-switch {
  height: 19px;
  width: 40px;
  margin: 2px;
  margin-bottom: 5px;
  border-radius: 30px;
  border: solid 1px #d2d6de;
  box-shadow: inset 1px 1px 9px -3px rgba(4, 4, 4, 0.08),
    1px 2px 6px -2px rgba(0, 0, 0, 0.01);
}

.toggle-switch .toggle-knob {
  width: 14px;
  height: 15px;
  border: solid 1px rgba(126, 126, 126, 0.07);
  box-shadow: 0 1px 3px rgba(107, 106, 106, 0.26),
    0 5px 1px rgba(107, 106, 106, 0.13);
  border-radius: 26px;
  margin: 1px 1px;
}

.toggle-switch.toggle-active {
  border: solid 1px transparent;
}

.toggle-switch.toggle-active .toggle-knob {
  margin-left: 24px;
}
</style>
