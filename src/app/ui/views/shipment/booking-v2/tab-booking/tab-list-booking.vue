<template>
  <div class="bg-gray-lp-1000 px-3 py-2.5 h-full flex flex-col gap-y-3">
    <div
      v-show="isAccountPOS"
      class="bg-white rounded-lg flex flex-col gap-y-1 pt-2"
    >
      <div class="flex items-center gap-x-4 justify-between px-2">
        <span class="text-sm text-black-lp-300 font-semibold">
          Ringkasan handover
        </span>

        <div class="flex justify-end items-center ">
          <div class="text-14px font-normal text-gray-500">
            Data diupdate setiap 10 menit
          </div>
          <img class="ml-2" src="@/app/ui/assets/svg/refresh.svg" />
          <div
            class="text-14px font-normal text-red-500 ml-1 cursor-pointer underline"
            @click="onRefreshSTISummary"
          >
            Refresh
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between px-1">
        <!-- Kartu pertama (STT Harus STI) -->
        <div
          class="relative flex items-center justify-center w-full cursor-pointer"
          @click="gotoNeedToStiPage(true, false)"
        >
          <img
            class="w-full h-full object-fill"
            src="../components/bg-handover-sti-now.svg"
          />

          <div
            class="flex items-center justify-between w-full absolute inset-0 px-5 text-white"
          >
            <div class="flex items-center gap-x-2">
              <div class="text-base font-semibold leading-5">
                Handover STI sekarang, <br />
                hindari telat!
              </div>

              <Icons name="chevron-right" class="w-3" />
            </div>

            <skeleton v-if="isLoadingSTTSummary" width="250px" height="62px" />
            <div v-else class="flex items-end">
              <div class="font-bold text-5xl">
                {{ formatPriceWithoutCurrency(STISTTDueSummaryData.totalNow) }}
              </div>

              <div class="text-2xl font-bold">
                STT
              </div>
            </div>
          </div>
        </div>

        <!-- Kartu kedua (STT Telat STI) -->
        <div
          class="relative flex items-center justify-center w-full cursor-pointer"
          @click="gotoNeedToStiPage(false, true)"
        >
          <img
            class="w-full h-full object-fill"
            src="../components/bg-handover-sti-late.svg"
          />

          <div
            class="flex items-center justify-between w-full absolute inset-0 px-5 text-white"
          >
            <div class="flex items-center gap-x-2 text-white">
              <div class="text-base font-semibold leading-5">
                Handover STI telat, <br />
                proses sekarang!
              </div>

              <Icons name="chevron-right" class="w-3" />
            </div>

            <skeleton v-if="isLoadingSTTSummary" width="250px" height="62px" />
            <div v-else class="flex items-end">
              <div class="font-bold text-5xl">
                {{
                  formatPriceWithoutCurrency(STISTTDueSummaryData.totalOverdue)
                }}
              </div>

              <div class="text-2xl font-bold">
                STT
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      class="bg-white flex flex-col text-xs overflow-hidden h-screen relative w-full px-3 py-2 rounded-lg"
    >
      <div
        v-show="isAdvancedFilterOpened"
        class="fixed right-0 h-full z-20"
        :style="
          `background-color:rgba(0,0,0,0.3); top: 9rem; width: calc(100% - ${
            isAdvancedFilterOpened && isCollapseSidebar ? `4px` : `24px`
          });`
        "
      />

      <div class="flex items-center justify-between gap-x-4">
        <div class="flex items-center">
          <Search
            :onInput="onSearch"
            :onClear="clearSearch"
            :value="searchValue"
            :placeholder="$t('bookingV3.list.searchStt')"
            class="w-300px"
          />
          <AdvancedFilter
            v-if="isAbleToAdvanceFilter"
            :model-value="advancedFilterData"
            @changeFilter="onChangeAdvancedFilter"
            @resetFilter="onResetAdvancedFilter"
            :customSenderPhone="getPhoneNumber"
          />
        </div>

        <div class="flex items-center space-x-2">
          <LpButton
            v-if="isCreateButtonV3LionPro"
            @click="handleButtonBookingV3"
            title="Create Booking"
            textColor="white"
            :disabled="!validationAccount"
          />
          <LpButton
            v-else-if="isBookingRetail"
            title="Booking Retail"
            textColor="white"
            @click="onBookingRetail"
            :disabled="!validationAccount"
          />

          <LpButton
            v-if="createBookingClientAccount"
            @click="handleButtonBookingClientV3"
            title="Booking Klien"
            textColor="white"
            :disabled="!validationAccount"
          />
          <LpButton
            v-else-if="permissionBookingOtherList.total"
            @click="
              (event) => {
                hitGtmBookingClicked();
                openBookingOthers(event);
              }
            "
            title="Lainnya"
            color="red-lp-100"
            textColor="red-lp-100"
            outline
            iconV2
            :icon="isOpenBookingOthers ? 'chevron-up' : 'chevron-down'"
            iconColor="red-lp-100"
            :disabled="!validationAccount"
          />
          <OverlayPanel
            ref="opBookingOthers"
            appendTo="body"
            style="width: auto;"
          >
            <LpButton
              v-if="isBookingClient"
              @click="handleButtonBookingClientV3"
              class="w-72"
              flat
              dense
              iconV2
              iconLeft="booking-client-v2"
              sizeIcon="w-10"
              title="Booking klien"
            />

            <hr v-if="isAbleToCreateShipmentId" />

            <LpButton
              v-if="isAbleToCreateShipmentId"
              @click="
                (event) => {
                  goToCreateShipmentBook();
                  openBookingOthers(event);
                }
              "
              class="w-72"
              flat
              dense
              customClass="text-left"
              iconV2
              iconLeft="booking-shipment-v2"
              sizeIcon="w-10"
              title="Booking aplikasi & marketplace"
            />

            <hr v-if="isAbleToCreateInstantBooking" />

            <LpButton
              v-if="isAbleToCreateInstantBooking"
              @click="
                (event) => {
                  tncModal = true;
                  openBookingOthers(event);
                }
              "
              class="w-72"
              flat
              dense
              iconV2
              iconLeft="booking-instant-v2"
              sizeIcon="w-10"
              title="Booking instant"
            />
          </OverlayPanel>
        </div>
      </div>

      <div class="py-2">
        <hr />
      </div>

      <div class="overflow-auto">
        <TableV2
          :columns="columns"
          :data="shipmentBooking"
          :isEmpty="isErrorList"
          :emptyHeaderMessage="isEmpty ? 'Belum ada daftar booking' : 'Data tidak ditemukan'"
          :emptyMessage="isEmpty ? 'Yuk! Mulai booking pengiriman customer Anda.' : 'Cek dan atur ulang data yang anda cari'"
          :loading="isLoading"
          v-model:pagination="pagination"
          @request="onRequest"
          :isSpaceTop="false"
          :borderTop="false"
          :isDetailAble="false"
          isRightFreeze
          :totalColumnFreeze="2"
          :totalPercentFreeze="25"
          bgHeader="bg-white"
          isBorderOnHeadBgWhite
          delete-tooltip="Batalkan Booking"
          @delete-item="onOpenPopupCancelBooking"
          isPinnedScrollBottom
          :pinnedSubstractHeight="isAccountPOS ? '400px' : '300px'"
          :paginationStyle="paginationStyle"
          customClassPagination="absolute w-full bottom-0 pr-6"
        />
      </div>
    </div>
  </div>

  <ModalErrorBalance v-if="balanceUnderLimit" v-model="balanceUnderLimit" />

  <DetailRejectPopup
    :is-detail="true"
    v-model:isShow="isRejectPopup"
    :sttNumber="sttNumberSelected"
    @success="onRequest"
    v-if="isRejectPopup"
  />

  <ModalInstantBoookingConfirmation
    :isOpen="tncModal"
    :onClose="onCloseTncModal"
    @action="goToInstantBooking"
  />

  <Notification
    v-model="notification"
    isCustom
    :message="copyStyles.message"
    :customStyles="copyStyles"
    :isAutoDisplay="false"
    isAutoClose
    :timeout="3"
    :class="copyStyles.width"
    :showIconClose="false"
  />
</template>

<script lang="ts">
import { defineAsyncComponent } from "vue";
import { Vue, Options } from "vue-class-component";
import OverlayPanel from "primevue/overlaypanel";
import debounce from "lodash/debounce";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import ellipsisString from "@/app/infrastructures/misc/common-library/EllipsisString";
import convertDecimalWithComma from "@/app/infrastructures/misc/common-library/ConvertDecimalWithComma";
import { AccountController } from "@/app/ui/controllers/AccountController";
import router from "@/app/ui/router";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import { ChipsStyles } from "@/app/ui/components/chips-v2/modules";
import { FlagsPermissionBooking } from "@/feature-flags/flag-booking";
import { InstantBookingController } from "@/app/ui/controllers/InstantBookingController";
import { ShipmentBooking } from "@/domain/entities/ShipmentBooking";
import { STIController } from "@/app/ui/controllers/STIController";
import { STISTTDueSummaryListRequest } from "@/data/payload/api/StiApiRequest";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import CustomDropdown from "@/app/ui/components/custom-dropdown/index.vue";
import { FlagsPermissionPusatResolusiV2 } from "@/feature-flags/flags-pusat-resolusi-v2";
import { FlagsPermissionBookingV3 } from "@/feature-flags/flag-booking-v3";
import { paginationStyle } from "../../booking/booking-utils";
import ModalInstantBoookingConfirmation from "../../booking/component/modal-instant-booking-confirmation.vue";
import {
  formatDateNormal,
  formatPriceWithoutCurrency
} from "@/app/infrastructures/misc/Utils";
import copy from "copy-text-to-clipboard";
import Notification from "@/app/ui/components/notification/index.vue";
import AdvancedFilter from "../components/advanced-filter.vue";
import { QueryParamsEntities2 } from "@/domain/entities/MainApp";
import Pill from "@/app/ui/components/pill/index.vue";
import mapProductTypeName from "@/app/infrastructures/misc/common-library/ProductTypeNameMapper";

const ModalErrorBalance = defineAsyncComponent({
  loader: () =>
    import("@/app/ui/views/shipment/booking/component/modal-error-balance.vue")
});
const DetailRejectPopup = defineAsyncComponent({
  loader: () =>
    import(
      "@/app/ui/views/shipment/booking/detail-booking/detail-reject-popup.vue"
    )
});

@Options({
  components: {
    DetailRejectPopup,
    OverlayPanel,
    ModalErrorBalance,
    ModalInstantBoookingConfirmation,
    Skeleton,
    CustomDropdown,
    Notification,
    AdvancedFilter,
    Pill
  }
})
export default class TabListBooking extends Vue {
  get isDetailAble() {
    return FlagsPermissionBooking.permission_booking_view_detail.isEnabled();
  }
  get isAbleToCreateShipmentId() {
    return FlagsPermissionBooking.permission_booking_create_shipment_id.isEnabled();
  }
  get isCreateManualAble() {
    return FlagsPermissionBooking.permission_booking_create_manual.isEnabled();
  }
  get isCreateForCorporateAble() {
    return (
      FlagsPermissionBooking.permission_booking_create_for_corporate.isEnabled() &&
      !this.dataProfile.isPosChildAccount
    );
  }
  get isAbleToCreateInstantBooking() {
    return FlagsPermissionBooking.permission_instant_booking_create.isEnabled();
  }
  get isAbleToAdvanceFilter() {
    return FlagsPermissionBooking.permission_advance_filter_client_partner_click.isEnabled();
  }

  formatPriceWithoutCurrency = formatPriceWithoutCurrency;

  tncModal = false;
  intervalId: any = "";
  get isMigratingFromElexys() {
    return process.env.VUE_APP_MIGRATE_FROM_ELEXYS === "true";
  }

  paginationStyle = paginationStyle;

  get isBookingEnable() {
    return FlagsPermissionBooking.permission_booking_enable.isEnabled();
  }
  get isBookingRetail() {
    return (
      AccountController.accountData.isPosAccount &&
      FlagsPermissionBookingV3.permission_booking_v3_create_manual.isEnabled()
    );
  }

  get isBookingClient() {
    return AccountController.accountData.isPosAccount
      ? FlagsPermissionBookingV3.permission_booking_v3_create_client.isEnabled()
      : FlagsPermissionBookingV3.permission_booking_v3_create_manual.isEnabled();
  }

  phoneNumber = "";

  beforeMount() {
    this.fetchNeedStiSummary();
  }

  mounted() {
    this.phoneNumber = this.$route.query.phoneNumber?.toString() || "";
    this.onSetRefs();
    ShipmentBookingController.initShipmentBooking(this.phoneNumber);
    BalanceController.getBalance(true);
    this.intervalId = setInterval(() => {
      this.fetchNeedStiSummary();
    }, 600000); // 600000 millisecond = 10 minute
  }

  unmounted(): void {
    this.onResetAdvancedFilter();
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  handleButtonBookingV3(event: any) {
    this.goToCreateV3();
    this.openBookingOthers(event);
  }

  handleButtonBookingClientV3() {
    this.goToCreateClientV3();
    this.hitGtmBookingClicked();
  }

  get getPhoneNumber() {
    return this.phoneNumber;
  }

  onSetRefs() {
    this.refs = this.$refs;
  }

  get validationAccount() {
    return AccountController.validationAccount;
  }

  onRequest() {
    ShipmentBookingController.fetchShipmentBooking();
  }

  get firstRequest() {
    return ShipmentBookingController.firstRequest;
  }

  get shipmentBooking() {
    return ShipmentBookingController.shipmentBookingData.data.map(
      (item: ShipmentBooking) => {
        return {
          ...item,
          customDeleteAction: this.isMigratingFromElexys
            ? false
            : this.isEditAbleBasedOnAccountType(item.sttLastStatusId)
        };
      }
    );
  }
  get isErrorList() {
    return (
      !this.shipmentBooking.length &&
      !this.isLoading
    );
  }
  get isEmpty() {
    const isAllEmpty = Object.values(this.advancedFilterData).every((v) =>
      Array.isArray(v) ? v.length === 0 : !v
    );

    return (
      isAllEmpty &&
      !this.searchValue &&
      !this.shipmentBooking.length &&
      !this.isLoading
    );
  }

  //Filter Search
  onSearch(value: string) {
    ShipmentBookingController.searchAction(value);
  }
  get searchValue() {
    return ShipmentBookingController.search;
  }
  clearSearch() {
    ShipmentBookingController.clear();
  }

  // advance filter
  isAdvancedFilterOpened = false;
  onChangeAdvancedFilter(event: any) {
    ShipmentBookingController.setAdvanceFilterData(event);
    this.pagination.page = 1;
    this.onRequest();
  }
  onOpenedAdvancedFilter(event: any) {
    this.isAdvancedFilterOpened = event;
  }
  onResetAdvancedFilter() {
    ShipmentBookingController.setAdvanceFilterData({
      periodeStart: "",
      periodeEnd: "",
      originCode: "",
      destinationCode: "",
      clientPartnerId: "",
      status: "",
      product: [],
      COD: false,
      PAD: false,
      DFOD: false,
      asuransi: [],
      nestedStatus: []
    });
    this.pagination.page = 1;
    this.onRequest();
  }

  get advancedFilterData() {
    return ShipmentBookingController.advanceFilterData;
  }

  //Filter assesstment status
  sttAssessmentStatus: any = {};
  get sttAssessmentStatusData() {
    return [
      { name: "Semua", value: "" },
      { name: "Menunggu", value: "waiting" },
      { name: "Ditolak", value: "rejected" },
      { name: "Diterima", value: "approved" }
    ];
  }

  onSelectSttAssessmentStatus(item: any) {
    this.sttAssessmentStatus = item.value;
    ShipmentBookingController.selectSttAssessmentStatusAction(item.value);
  }

  // Pagination Table
  get pagination() {
    return ShipmentBookingController.shipmentBookingData.pagination;
  }

  //Loading
  get isLoading() {
    return ShipmentBookingController.isLoading || BalanceController.isLoading;
  }

  get isLoadingSTTSummary() {
    return STIController.isLoadingSTTSummary;
  }

  //Error
  get isError() {
    return ShipmentBookingController.isError;
  }

  //Error Cause
  get errorCause() {
    return ShipmentBookingController.isErrorCause;
  }

  //misc
  modalInputShipmentId = false;
  refs: any = {};
  openBookingRetail(event: any) {
    this.onSetRefs();
    const refs: any = this.refs;
    refs["opBookingRetail"]?.toggle(event);
  }
  get isOpenBookingRetail() {
    return this.refs.opBookingRetail?.visible;
  }
  openBookingOthers(event: any) {
    this.onSetRefs();
    const refs: any = this.refs;
    refs["opBookingOthers"]?.toggle(event);
  }
  get isOpenBookingOthers() {
    return this.refs.opBookingOthers?.visible;
  }

  fetchNeedStiSummary() {
    if (this.isAccountPOS) {
      const payload = new STISTTDueSummaryListRequest({
        bookedId: AccountController.accountData.account_type_detail.id,
        bookedType: "pos"
      });

      STIController.getSTISTTDueSummary(payload);
    }
  }

  onRefreshSTISummary = debounce(() => {
    this.fetchNeedStiSummary();
  }, 250);

  get STISTTDueSummaryData() {
    return STIController.STISTTDueSummaryData;
  }

  gotoNeedToStiPage(isNow = false, isOverdue = false) {
    router.push({
      name: "need-to-sti-booking",
      query: { isNow: String(isNow), isOverdue: String(isOverdue) }
    });
  }

  get isAccountPOS() {
    return AccountController.accountData.isPosAccount;
  }

  get columnsOne() {
    return [
      {
        key: "actionable_column",
        name:
          "<div class='flex flex-col leading-5 justify-start'><span>No. STT</span><span class='text-gray-lp-600 font-normal'>No. shipment</span></div>",
        styleHead: "w-60 text-left whitespace-no-wrap",
        styleBody: "text-red-lp-200 text-center",
        render: (item: ShipmentBooking) => {
          return `
            <div class="flex flex-col leading-5">
              <div class="flex items-center space-x-1">
                <div class='text-left text-red-lp-100 underline'>
                  ${item.sttNo}
                </div>
                ${
                  item.sttIsCod
                    ? item.sttIsDfod
                      ? `<img src="${require("@/app/ui/assets/svg/new-dfod.svg")}" class="h-2.5" />`
                      : `<img src="${require("@/app/ui/assets/svg/new-cod.svg")}" class="h-2.5" />`
                    : ""
                }
              </div>
              ${
                item.sttShipmentId
                  ? `<div class="text-black-lp-300">${item.sttShipmentId}</div>`
                  : ""
              }
            </div>
        `;
        },
        onClickValueCell: this.goToDetail,
        showButton: () => true,
        icon: "copy-clipboard",
        iconStyle: "ml-1",
        iconColor: "red-lp-100",
        onClickValue: (item: ShipmentBooking) => {
          const result = copy(item.sttNo);
          if (result) {
            this.setNotification();
          }
        },
        iconTooltip: () => "Salin nomor STT"
      }
    ];
  }

  get columnsTwo() {
    return [
      {
        name: "Status terakhir",
        styleHead: "w-40 text-left",
        render: (item: ShipmentBooking) => {
          return `<div class="text-black-lp-300 flex">
                    <div class="rounded capitalize px-2 py-0 ${this.mapLastStatusColor(
                      item.sttLastStatusId
                    )}">
                        ${item.sttLastStatusId}
                    </div>
                  </div>`;
        },
        toolTip: (item: ShipmentBooking) => {
          if (item.sttLastStatusId === "CODREJ") {
            return `<div class='flex text-black-lp-300 text-12px max-w-xs'>${item.dexCodrejReason}</div>`;
          }
          if (item.sttLastStatusId === "DEX") {
            return `
              <div class="text-xs">
                <h5 class="text-gray-lp-300 font-semibold">Percobaan DEX ke ${item.totalSttDex}</h5>
                <p class="text-gray-lp-600">${item.dexCodrejReason}</p>
              </div>
            `;
          }
        }
      },
      {
        name: "Kota tujuan",
        styleHead: "w-40 text-left",
        render: (item: ShipmentBooking) => {
          return `<div class="break-all text-black-lp-300 line-clamp-2" title="${item.sttDestinationCity} - ${item.sttDestinationCityName}">${item.sttDestinationCity} - ${item.sttDestinationCityName}</div>`;
        }
      }
    ];
  }

  get columnThree() {
    return [
      {
        name:
          "<div class='flex flex-col leading-5 justify-start'><span>Jenis pengiriman</span><span class='text-gray-lp-600 font-normal'>Berat dikenakan biaya</span></div>",
        styleHead: "w-56 text-left",
        render: (item: ShipmentBooking) => {
          return `<div class="flex flex-col leading-5">
                    <div class="capitalize text-black-lp-300">
                      ${mapProductTypeName(item.sttProductType)}
                    </div>
                    <div class='text-gray-lp-600 font-normal'>
                      ${convertDecimalWithComma(item.sttChargeAbleWeight, 2)} kg
                    </div>
                  </div>`;
        }
      },
      {
        name: "Tanggal booking",
        styleHead: "w-64 text-left",
        render: (item: ShipmentBooking) => {
          return `<div class="text-black-lp-300">
                    ${formatDateNormal(
                      item.sttCreatedAt,
                      "DD MMMM YYYY, HH:mm"
                    )}
                    </div>
                    <div class="capitalize text-gray-lp-500">
                    ${ellipsisString(item.sttCreatedName || "-", 30)}
                  </div>`;
        }
      },
      {
        name: "Dibooking untuk",
        styleHead: "w-64 text-left",
        render: (item: ShipmentBooking) => {
          return `<div class="text-black-lp-300 line-clamp-2">${item.sttBookedForName ||
            "-"}</div>`;
        },
        vtooltip: (item: ShipmentBooking) => item.sttBookedForName
      }
    ];
  }

  get columnAction() {
    return [
      {
        name: "Atur",
        key: "button_column",
        styleHead: "w-24 justify-center",
        styleButton: (item: ShipmentBooking) => ({
          outline: true,
          iconV2: true,
          icon: "duplicate",
          textColor: "red-lp-100",
          color: "red-lp-100",
          clickFunction: () => null,
          groupOptionsClass: "w-64 text-red-lp-100",
          groupOptions: [
            {
              icon: "duplicate",
              iconV2: true,
              id: "retail",
              label: "Duplicate STT untuk retail",
              textColor: "gray-lp-300",
              iconColor: "gray-lp-600",
              sizeIcon: "w-5",
              clickFunction: () => {
                this.$router.push({ path: `/booking-v2/${item.sttNo}/create` });
              }
            },
            {
              icon: "duplicate",
              iconV2: true,
              id: "client",
              label: "Duplicate STT untuk client",
              textColor: "gray-lp-300",
              iconColor: "gray-lp-600",
              sizeIcon: "w-5",
              clickFunction: async () => {
                this.$router.push({ path: `/booking-v2/${item.sttNo}/create-client` });
              }
            }
          ].filter(this.filterDuplicateOptions)
        })
      },
      {
        name: "",
        key: "button_column",
        styleHead: "w-24 text-left",
        styleButton: (item: ShipmentBooking) => ({
          outline: true,
          iconV2: true,
          icon: "option",
          textColor: "gray-lp-600",
          color: "gray-lp-600",
          clickFunction: () => null,
          groupOptionsClass: "w-56 text-gray-lp-400",
          groupOptions: this.actionGroupOptions(item)
        })
      }
    ];
  }

  filterDuplicateOptions(option: any) {
    if (!this.accountIsNonForeign) return option.id !== "client";
    if (!this.isAccountPOS) return option.id !== "retail";
    return option;
  }

  // Table
  get columns() {
    return [
      ...this.columnsOne,
      ...this.columnsTwo,
      ...this.columnThree,
      ...this.columnAction
    ];
  }

  notification = false;
  setNotification() {
    this.notification = false;

    setTimeout(() => {
      this.notification = true;
    }, 10);
  }

  get isEditable(): boolean {
    return this.isMigratingFromElexys || !this.isEditAble;
  }

  renderDfod(cod: boolean, dfod: boolean) {
    const result = {
      is: false,
      label: "-"
    };

    if (cod && dfod) {
      (result.is = true), (result.label = "DFOD");
    } else if (cod && !dfod) {
      (result.is = true), (result.label = "COD");
    }

    return result;
  }

  renderCodType(data: ShipmentBooking) {
    const newCod = this.renderDfod(data.sttIsCod, data.sttIsDfod);

    const isCod = { is: newCod.is, label: newCod.label };
    const isPad = { is: data.sttIsPad, label: "PAD" };
    const sttCodType = [] as string[];
    [isCod, isPad].forEach((e: any) => {
      if (e.is) {
        sttCodType.push(e.label);
      }
    });
    return sttCodType.length
      ? sttCodType
          .map((stt) =>
            ChipsStyles({ status: "gray", title: stt, square: true })
          )
          .join("")
      : "-";
  }

  get isEditAble() {
    return FlagsPermissionBooking.permission_booking_edit.isEnabled();
  }
  isEditAbleBasedOnAccountType(lastStatus: string) {
    if (this.dataProfile.account_type === "internal") {
      return (
        lastStatus !== "CNX" &&
        lastStatus !== "SCRAP" &&
        lastStatus !== "POD" &&
        lastStatus !== "CODREJ"
      );
    }
    return false;
  }
  generateTrackButton(item: ShipmentBooking) {
    return {
      icon: "track",
      label: "Lacak pengiriman",
      iconV2: true,
      textColor: "gray-lp-300",
      iconColor: "gray-lp-600",
      sizeIcon: "w-5",
      clickFunction: () =>
        this.$router.push(
          `/shipment/tracking/stt?${
            new QueryParamsEntities2({
              "stt-no": item.sttNo
            }).queryString
          }`
        )
    };
  }

  actionGroupOptions(item: ShipmentBooking) {
    const language =
      item.sttProductType === "INTERPACK" ||
      item.sttProductType === "INTERPACKMAXI"
        ? "en"
        : "id";

    const thermal = {
      icon: "printer-v2",
      label: "Print thermal resi PDF",
      iconV2: true,
      textColor: "gray-lp-300",
      iconColor: "gray-lp-600",
      sizeIcon: "w-5",
      clickFunction: () => this.print(item.sttId, item, "thermal-pdf", language)
    };

    const basicA4 = {
      icon: "print-summary",
      label: "Print resi A4 PDF",
      iconV2: true,
      textColor: "gray-lp-300",
      iconColor: "gray-lp-600",
      sizeIcon: "w-5",
      clickFunction: () => this.print(item.sttId, item, "basic", language)
    };

    const invoice = {
      icon: "print-summary",
      iconV2: true,
      label: "Print commercial invoice",
      textColor: "gray-lp-300",
      iconColor: "gray-lp-600",
      sizeIcon: "w-5",
      clickFunction: () =>
        this.printInvoice(
          item.sttId,
          item,
          "commercial-invoice",
          Boolean(item.isNewForm)
        )
    };

    const track = {
      icon: "track",
      label: "Lacak pengiriman",
      iconV2: true,
      textColor: "gray-lp-300",
      iconColor: "gray-lp-600",
      sizeIcon: "w-5",
      clickFunction: () =>
        this.$router.push(
          `/shipment/tracking/stt?${
            new QueryParamsEntities2({
              "stt-no": item.sttNo
            }).queryString
          }`
        )
    };

    const help = {
      icon: "sto-sc",
      label: "Laporkan kendala",
      iconV2: true,
      textColor: "gray-lp-300",
      iconColor: "gray-lp-600",
      sizeIcon: "w-5",
      clickFunction: () => this.goToCreatePusatResolusi(item.sttNo)
    };

    const list = [
      thermal,
      basicA4,
      item.sttProductType === "INTERPACK" ||
      item.sttProductType === "INTERPACKMAXI"
        ? invoice
        : undefined,
      track
    ];

    const groupOptions =
      this.dataProfile.account_type_detail.type === "pos"
        ? [...list, help]
        : list;

    return groupOptions.filter((e) => e);
  }

  async print(
    sttId: number,
    item: ShipmentBooking,
    type = "",
    language = "id"
  ) {
    const book: any = await import(
      "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue"
    );
    const printType: any = {
      thermal: () =>
        book.default.methods.printThermal(sttId, language, item.sttNo),
      "thermal-pdf": () =>
        book.default.methods.printBasic(
          sttId,
          0,
          language,
          false,
          true,
          item.sttNo
        ),
      basic: () =>
        book.default.methods.printBasic(sttId, 1, language, undefined, undefined, item.sttNo)
    };

    printType[type]();
  }

  async printInvoice(sttId: number, item: ShipmentBooking, type = "", isNewForm: boolean) {
    const book: any = await import(
      "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue"
    );
    const printType: any = {
      "commercial-invoice": () => {
        if (isNewForm) {
          book.default.methods.directPrintInterpack(sttId, item.sttNo);
        } else {
          book.default.methods.directPrintInterpackV1(sttId, item.sttNo);
        }
      }
    };

    printType[type]();
  }

  goToDetail(item: any) {
    this.$router.push({ path: `/booking-v2/${item.sttNo}` });
  }
  goToEdit(id: number, sttNo: string) {
    router.push({ path: `/booking-v2/${sttNo}/edit` });
  }

  goToCreatePusatResolusi(id: string) {
    dataLayer("laporkan_kendala_booking_list_clicked", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
    let pusatResolusi = `/pusat-resolusi/create?sttNo=${id}`;
    if (
      FlagsPermissionPusatResolusiV2.permission_pusat_resolusi_buat_kendala.isEnabled()
    ) {
      pusatResolusi = `/pusat-resolusi-v2/create?sttNo=${id}`;
    }
    router.push(pusatResolusi);
  }

  onBookingRetail() {
    this.hitGtmBookingClicked();

    this.goToCreateV3();
  }

  goToCreateV3() {
    this.$router.push("/booking-v2/create-v3");
    dataLayer("create_booking_manual_button_clicked", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
  }

  goToCreateClientV3() {
    this.$router.push("/booking-v2/create-client-v3");
    dataLayer("create_booking_client_button_clicked", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
  }

  goToCreateShipmentBook() {
    this.$router.push(`/booking-v2/create/by-shipment-id`);
    dataLayer("create_booking_shipment_button_clicked", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
  }

  goToInstantBooking() {
    this.tncModal = false;
    InstantBookingController.setIsInstantBookingTncConfirmed(true);
    this.$router.push("/booking-v2/create/instant-booking-shipment");
    dataLayer("create_booking_instant_button_clicked", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
  }

  get isCollapseSidebar() {
    return AccountController.isCollapseSidebar;
  }

  get dataProfile() {
    return AccountController.accountData;
  }

  balanceUnderLimit = false;
  get isBalanceUnderLimitForPos() {
    return (
      BalanceController.balanceData.walletBalance <
        this.dataProfile.limit_rule_min_balance &&
      this.dataProfile.account_type === "partner"
    );
  }

  get permissionBookingOtherList() {
    const permissions = [
      {
        status: FlagsPermissionBooking.permission_booking_create_shipment_id.isEnabled(),
        title: "Booking Shipment",
        action: this.goToCreateShipmentBook
      },
      {
        status: FlagsPermissionBooking.permission_booking_create_for_corporate.isEnabled(),
        title: "Booking Klien",
        action: this.goToCreateClientV3
      },
      {
        status: FlagsPermissionBooking.permission_instant_booking_create.isEnabled(),
        title: "Booking Instan",
        action: this.goToInstantBooking
      }
    ];

    const result = permissions.filter((item: any) => item.status);
    return {
      data: result,
      title: result[0]?.title,
      action: result[0]?.action,
      total: result.length
    };
  }

  // cancel booking
  isRejectPopup = false;
  sttNumberSelected = "";
  onOpenPopupCancelBooking(item: any) {
    this.sttNumberSelected = item?.sttNo;
    this.isRejectPopup = true;
  }
  hitGtmBookingClicked() {
    dataLayer("create_booking_button_clicked", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
  }

  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }

  onCloseTncModal() {
    this.tncModal = false;
  }

  // check last status red color
  checkLastStatusRedColor(status: string): boolean {
    return [
      "DEX",
      "SCRAP",
      "SHORTLAND",
      "MIS-ROUTE",
      "CODREJ",
      "MISSING",
      "DAMAGE",
      "NOT RECEIVE",
      "NOT RECEIVED",
      "MISBOOKING",
      "REJECTED"
    ].includes(status);
  }

  // check last status blue color
  checkLastStatusBlueColor(status: string): boolean {
    return [
      "CNX",
      "POD",
      "RTS",
      "CLAIM",
      "CI",
      "RTSHQ",
      "STT ADJUSTED POD",
      "REROUTE"
    ].includes(status);
  }

  // mapping last status color
  mapLastStatusColor(status: string): string {
    const uppercaseStatus = status.toUpperCase();
    if (this.checkLastStatusBlueColor(uppercaseStatus))
      return "bg-blue-lp-600 text-blue-lp-700";
    if (this.checkLastStatusRedColor(uppercaseStatus))
      return "bg-red-lp-1300 text-red-lp text-red-lp-510";
    return "bg-gray-lp-1400 text-gray-lp-300";
  }

  // mapping adjustment status color
  mapAdjustmentStatusColor(status: string): string {
    if (status === "approved") return "text-green-lp-400";
    if (status === "rejected") return "text-red-lp-500";
    if (status === "waiting") return "text-yellow-lp-500";
    return "";
  }

  // mapping adjustment status text
  mapAdjustmentStatusText(status: string): string {
    if (status === "approved") return "Diterima";
    if (status === "rejected") return "Ditolak";
    if (status === "waiting") return "Menunggu";
    return "";
  }

  get isCreateButtonV3LionPro() {
    return (
      FlagsPermissionBookingV3.permission_booking_v3_create_manual.isEnabled() &&
      AccountController.accountData.accountIsForeign
    );
  }

  get createBookingClientAccount() {
    return (
      AccountController.accountData.isAllClient ||
      AccountController.accountData.isInternalAccount
    );
  }

  get copyStyles() {
    return {
      background: "bg-gray-lp-300",
      text: "text-white",
      message: "Nomor STT tersalin ke clipboard",
      width: "w-300px"
    };
  }
}
</script>
<style scoped>
::v-deep .line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.background-gradient-yellow {
  background: linear-gradient(90deg, #ffcb01 0%, #f5a324 98.5%);
}

.line-height-075 {
  line-height: 0.75;
}
</style>
