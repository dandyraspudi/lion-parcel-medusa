<template>
  <div
    class="p-4 md:pt-8 bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full"
  >
    <div
      v-show="isAdvancedFilterOpened"
      class="fixed right-0 h-full z-20 advanced-filter-custom-style"
      :style="
        `background-color:rgba(0,0,0,0.3); top: 8.5rem; width: calc(100% - ${
          isAdvancedFilterOpened && isCollapseSidebar ? `70px` : `264px`
        });`
      "
    ></div>
    <Breadcrumb />
    <Header class="items-center">
      <div
        class="flex flex-col px-4 gap-y-2 w-full md:w-auto md:gap-y-0 md:px-0 md:flex-row md:gap-x-2 on-process-stt"
      >
        <div
          class="font-semibold text-20px whitespace-no-wrap text-black-lp-200 capitalize"
        >
          {{ $route.meta.name }}
        </div>
        <Search
          :onInput="onSearch"
          :onClear="clearSearch"
          :value="searchValue"
          class="w-250px"
          :placeholder="$t('onProcessStt.filter.searchPlaceholder')"
        />
        <advanced-filter
          :model-value="advancedFilterData"
          :isOriginDestination="true"
          isProduct
          :isCOD="isAccountForeignMy ? false : true"
          isDFOD
          :addSumFilter="advancedFilterData.DFOD ? 1 : isAccountForeignMyAndConsole ? -1 : 0"
          :isAsuransi="isAccountForeignMy ? false : true"
          :isDisabled="false"
          customDropdownWidth="w-377px"
          @change="onChangeAdvancedFilter"
          @opened="onOpenedAdvancedFilter"
          @reset="onResetAdvancedFilter"
          :productDefaultSelected="defaultProductSelected"
          :isCustomDropdownChevronDisabled="true"
          :isFilterOnlyInterpack="isAccountForeign"
        />
        <Select
          class="w-40"
          :onOpenSelect="onOpenSelectStatus"
          :onCloseSelect="onCloseSelectStatus"
          :isOpenMenu="isOpenSelectStatus"
          :value="filterStatus"
          :onChooseSelect="onSelectStatus"
          :dataSelect="listStatus"
        />
<!--  Command due to enhancement on status adjustment      
        <CustomDropdown
          placeholder="Status adjustment"
          :options="sttAssessmentStatusData"
          @select="onSelectSttAssessmentStatus"
          :selectedItem="sttAssessmentStatus"
          isCustomWidth
          class="w-200px"
        /> -->
      </div>
    </Header>
    <ErrorMessage
      v-if="isError && !isLoading"
      :errorType="errorCause"
      :onTryAgain="onRequest"
    />
    <EmptyState
      data="data On Process STT"
      v-else-if="shipmentBooking.length === 0 && firstRequest && !isLoading"
    />
    <div v-else class="my-2 custom-table-style">
      <TableV2
        :columns="columns"
        :data="shipmentBooking"
        :loading="isLoading"
        v-model:pagination="pagination"
        @request="onRequest"
        :groupOptions="actionGroupOptions"
        @click="goToDetail"
        :isDetailAble="isDetailAble"
        :groupAction="true"
        :isRightFreeze="true"
        :totalColumnFreeze="1"
        delete-tooltip="Batalkan Booking"
        @delete-item="onOpenPopupCancelBooking"
        isPinnedScrollBottom
        pinnedSubstractHeight="220px"
        paginationStyle="v3"
      />
    </div>
  </div>
  <div class="hidden"><Book ref="book" /></div>

  <DetailRejectPopup
    :is-detail="true"
    v-model:isShow="isRejectPopup"
    :sttNumber="sttNumberSelected"
    @success="onRequest"
    v-if="isRejectPopup"
  />
</template>

<script lang="ts">
/* eslint-disable */
import { defineAsyncComponent } from "vue";
import { Vue, Options } from "vue-class-component";
import OverlayPanel from "primevue/overlaypanel";
import debounce from "lodash/debounce";
import { OnProcessSttController } from "@/app/ui/controllers/OnProcessSttController";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import ellipsisString from "@/app/infrastructures/misc/common-library/EllipsisString";
import { AccountController } from "@/app/ui/controllers/AccountController";
import Book from "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue";
import router from "@/app/ui/router";
import { GTMOnProcessSttEvent } from "@/app/infrastructures/misc/gtm-event/custom-events/on-process-stt-events";
import { ChipsStyles } from "@/app/ui/components/chips-v2/modules";
const DetailRejectPopup = defineAsyncComponent({
  loader: () =>
    import(
      "@/app/ui/views/shipment/booking/detail-booking/detail-reject-popup.vue"
    )
});
import { FlagsPermissionOnProcessstt } from "@/feature-flags/flags-permission-on-process-stt";
import { ShipmentBooking } from "@/domain/entities/ShipmentBooking";
import CustomDropdown from "@/app/ui/components/custom-dropdown/index.vue";
import mapProductTypeName from "@/app/infrastructures/misc/common-library/ProductTypeNameMapper";
import { titleCase } from "@/app/ui/modules/receipt-v2/module";

@Options({
  components: {
    DetailRejectPopup,
    OverlayPanel,
    Book,
    CustomDropdown
  }
})
export default class OnProcessSTT extends Vue {
  get isMigratingFromElexys() {
    return process.env.VUE_APP_MIGRATE_FROM_ELEXYS === "true";
  }

  mounted() {
    this.refs = this.$refs;
    OnProcessSttController.initOnProcessSttList();
  }

  get defaultProductSelected() {
    if (this.isAccountForeignMyAndConsole) return "INTERPACK"
  }

  get isDetailAble() {
    return FlagsPermissionOnProcessstt.on_process_stt_detail_edit.isEnabled();
  }
  get isEditAble() {
    return FlagsPermissionOnProcessstt.on_process_stt_detail_edit.isEnabled();
  }
  isEditAbleBasedOnAccountType(lastStatus: string) {
    if (this.dataProfile.isConsoleAccount) {
      return lastStatus === "STI";
    }
    return false;
  }
  get isCancelAble() {
    return FlagsPermissionOnProcessstt.on_process_stt_detail_cancel.isEnabled();
  }

  onRequest() {
    OnProcessSttController.fetchOnProcessSttList();
  }

  get firstRequest() {
    return OnProcessSttController.firstRequest;
  }

  get shipmentBooking() {
    return OnProcessSttController.onProcessSttData.data.map(item => {
      return {
        ...item,
        customDeleteAction: this.isMigratingFromElexys
          ? false
          : this.isCancelAble &&
            this.isEditAbleBasedOnAccountType(item.sttLastStatusId)
      };
    });
  }

  //Filter Search
  onSearch(value = "") {
    OnProcessSttController.setSearch(value);
    OnProcessSttController.resetPage();
    OnProcessSttController.fetchOnProcessSttList();
  }
  get searchValue() {
    return OnProcessSttController.search;
  }
  clearSearch() {
    OnProcessSttController.setSearch("");
    OnProcessSttController.fetchOnProcessSttList();
  }

  // advance filter
  isAdvancedFilterOpened = false;
  onChangeAdvancedFilter = debounce(event => {
    OnProcessSttController.setFilter(event);
    OnProcessSttController.resetPage();
    this.onRequest();
  }, 500);
  onOpenedAdvancedFilter(event: any) {
    this.isAdvancedFilterOpened = event;
  }
  onResetAdvancedFilter = debounce(() => {
    OnProcessSttController.resetFilter();
    this.onRequest();
  }, 500);
  get advancedFilterData() {
    return OnProcessSttController.filter;
  }

  // Pagination Table
  get pagination() {
    return OnProcessSttController.onProcessSttData.pagination;
  }

  //Loading
  get isLoading() {
    return OnProcessSttController.isLoading;
  }

  //Error
  get isError() {
    return OnProcessSttController.isError;
  }

  //Error Cause
  get errorCause() {
    return OnProcessSttController.isErrorCause;
  }

  //misc
  refs: any = {};

  // Table
  get columns() {
    return [
      ...this.columnsFirst,
      ...this.columnsSecond,
      ...this.columnsThird
    ]
  }

  get columnsFirst() {
    return [
      {
        name: this.$t("onProcessStt.table.sttNumber"),
        styleHead: "w-50 text-left whitespace-no-wrap",
        styleBody: "text-red-lp-200 text-center",
        render: (item: ShipmentBooking) => {
          return `
              <div class="flex flex-row items-center">
                <div class='text-left mr-1'>${item.sttNo}</div>
                ${
                  item.sttIsCod
                    ? item.sttIsDfod
                      ? `<img src="${require("@/app/ui/assets/svg/dfod-badge.svg")}" />`
                      : `<img src="${require("@/app/ui/assets/svg/cod-badge.svg")}" />`
                    : ""
                }
              </div>
            `;
        }
      },
      {
        name: this.$t("onProcessStt.table.shipmentNumber"),
        styleHead: "w-40 text-left whitespace-no-wrap",
        styleBody: "",
        render: (item: ShipmentBooking) => {
          return `<div class="text-black-lp-300">${item.sttShipmentId}</div>`;
        }
      },
      {
        name: this.$t("onProcessStt.table.destinationCity"),
        styleHead: "w-64 text-left",
        render: (item: ShipmentBooking) => {
          return `<div class="overflow-ellipsis text-black-lp-300 line-clamp-2">${this.mapDestinationCityLabel(item)}</div>`;
        }
      }
      //   Command due to enhancement on status adjustment 
      // {
      //   name: "Status adjustment",
      //   styleHead: "w-44 text-left whitespace-no-wrap",
      //   render: (item: ShipmentBooking) => {
      //     return `<div class="${this.mapAdjustmentStatusColor(
      //                 item.sttAssessmentStatus || ""
      //               )}">${this.mapAdjustmentStatusText(item.sttAssessmentStatus || "")}</div>`;
      //   }
      // },
    ];
  }

  get columnsSecond() {
    return [
      {
        name: this.$t("onProcessStt.table.status"),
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
        name: this.$t("onProcessStt.table.serviceType"),
        styleHead: "w-40 text-left",
        render: (item: ShipmentBooking) => {
          return `<div class="text-black-lp-300 flex">
                    <div class="rounded px-2 py-0 bg-gray-lp-400">
                        ${mapProductTypeName(item.sttProductType)}
                    </div>
                  </div>`;
        }
      },
      {
        name: this.$t("onProcessStt.table.bookingDate"),
        styleHead: "w-64 text-left",
        render: (item: ShipmentBooking) => {
          return `<div class="text-black-lp-300">${formatDate(
            item.sttCreatedAt
          )}</div>
                    <div class="capitalize text-gray-lp-500">${ellipsisString(
                      item.sttCreatedName,
                      30
                    )}</div>`;
        }
      }
    ]
  }

  get columnsThird() {
    return [
      {
        name: this.$t("onProcessStt.table.lastUpdate"),
        styleHead: "w-64 text-left",
        render: (item: ShipmentBooking) => {
          return `<div class="text-black-lp-300">${formatDate(
            item.sttUpdatedAt
          )}</div>
                    <div class="capitalize text-gray-lp-500">${ellipsisString(
                      item.sttUpdateBy || "-",
                      30
                    )}</div>`;
        }
      },
      {
        name: this.$t("onProcessStt.table.bookingFor"),
        styleHead: "w-64 text-left",
        render: (item: ShipmentBooking) => {
          return `<div class="text-black-lp-300">${item.sttBilledTo ||
            "-"}</div>`;
        }
      },
      {
        name: "Action",
        key: "actionable_column",
        styleHead: "w-40 text-center",
        showButton: () => {
          return true;
        }
      }
    ]
  }

  get isEditable(): boolean {
    return this.isMigratingFromElexys || !this.isEditAble;
  }

  actionGroupOptions = (item: ShipmentBooking) => {
    const language = item.sttProductType === "INTERPACK" ? "en" : "id";
    const groupOptions = [
      {
      icon: "pencil-alt-disable",
      label: "Ubah Booking",
      clickFunction: () => this.goToEdit(item.sttId, item.sttNo)
      },
      {
      icon: "printer",
      label: "Print Thermal Resi",
      clickFunction: () => this.print(item.sttId, "thermal", language, item.sttNo)
      },
      {
      icon: "document-download-outline-grey",
      label: "Print Thermal Resi PDF",
      clickFunction: () => this.print(item.sttId, "thermal-pdf", language, item.sttNo)
      },
      {
      icon: "document-download-outline-grey",
      label: "Print Basic/Save to PDF",
      clickFunction: () => this.print(item.sttId, "basic", language, item.sttNo)
      }
    ];

    // Only show "Print Commercial Invoice" for INTERPACK
    if (item.sttProductType === "INTERPACK") {
      groupOptions.push({
      icon: "document-download-outline-grey",
      label: "Print Commercial Invoice",
      clickFunction: () => this.printInvoice({ sttId: item.sttId, type: "commercial-invoice", language, isNewForm: Boolean(item.isNewForm), sttNo: item.sttNo })
      });
    }
    if (
      this.isEditable ||
      !this.isEditAbleBasedOnAccountType(item.sttLastStatusId)
    ) {
      return groupOptions.slice(1, 5);
    }
    return groupOptions;
  };

  async print(sttId: number, type = "", language = "id", sttNo = "") { 
    const book: any = await import(
      "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue"
    );
    const printType: any = {
      thermal: () => book.default.methods.printThermal(sttId, language, sttNo),
      "thermal-pdf": () =>
        book.default.methods.printBasic(sttId, 0, language, false, true, sttNo),
      basic: () => book.default.methods.printBasic(sttId, 1, language, undefined, undefined, sttNo)
    };

    printType[type]();
  }

  async printInvoice(params: {
    sttId: number;
    type?: string;
    language?: string;
    isNewForm: boolean;
    sttNo?: string;
  }) {
    const { sttId, type = "", language = "id", isNewForm, sttNo = "" } = params;
    const book: any = await import(
      "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue"
    );
    const printType: any = {
      "commercial-invoice": () => {
        if (isNewForm) { 
           book.default.methods.directPrintInterpack(sttId, sttNo)
        } else {
           book.default.methods.directPrintInterpackV1(sttId, sttNo)
        }
      },
    };

    printType[type]();
  }

  goToDetail(item: ShipmentBooking) {
    if (item.sttLastStatusId === "MIS-ROUTE") return;

    GTMOnProcessSttEvent("on_process_stt_detail", {
      status: item.sttLastStatusId,
      sttNumber: item.sttNo
    });
    this.$router.push(`/shipment/on-process-stt/${item.sttNo}`);
  }
  goToEdit(id: number, sttNo = "") {
    router.push(`/shipment/on-process-stt/${sttNo}/edit?id=${id}`);
  }

  get isCollapseSidebar() {
    return AccountController.isCollapseSidebar;
  }

  get dataProfile() {
    return AccountController.accountData;
  }

  get isAccountForeignMy() {
    return this.dataProfile.account_type_detail.countryCode?.toLowerCase() === "my";
  }

  get isAccountForeignMyAndConsole() {
    return this.dataProfile.account_type_detail.countryCode?.toLowerCase() === "my" && this.dataProfile.isConsoleAccount;
  }

  get listStatusConsole() {
    let listStatus = [
        { name: "ALL", value: "ALL" },
        { name: "STI", value: "STI" },
        { name: "STI DEST", value: "STI-DEST" },
        { name: "BAGGING", value: "BAGGING" },
        { name: "TRANSIT", value: "TRANSIT" },
        { name: "MISROUTE", value: "MIS-ROUTE" },
        { name: "HANDOVER", value: "HND" },
        { name: "DEL", value: "DEL" },
        { name: "DEX", value: "DEX" },
        { name: "CARGO PLANE", value: "CARGO PLANE" },
        { name: "CARGO TRUCK", value: "CARGO TRUCK" },
        { name: "CARGO TRAIN", value: "CARGO TRAIN" },
        { name: "CARGO SHIP", value: "CARGO SHIP" },
        { name: "REJECTED", value: "REJECTED" },
        { name: "REROUTE", value: "REROUTE" },
        { name: "MISBOOKING", value: "MISBOOKING" },
        { name: "RTS", value: "RTS" },
        { name: "RTSHQ", value: "RTSHQ" },
        { name: "IN-HUB", value: "IN-HUB" },
        { name: "OUT-HUB", value: "OUT-HUB" },
        { name: "KONDISPATCH", value: "KONDISPATCH" },
        { name: "STLDISPATCH", value: "STLDISPATCH" }
    ];
    
    if (this.isAccountForeignMy) {
      listStatus.push(
        { name: "NOT RECEIVED", value: "NOT RECEIVED" },
        { name: "HAL", value: "HAL" },
        { name: "OCC-HAL", value: "OCC-HAL" },
        { name: "RCC-IMP", value: "RCC-IMP" }
      )
    }

    return listStatus;
  }

  get listStatus() {
    if (this.dataProfile.isConsoleAccount) {
      return this.listStatusConsole
    }

    if (this.dataProfile.isSubConsoleAccount) {
      return [
        { name: "STI-SC", value: "STI-SC" },
        { name: "STI DEST-SC", value: "STI DEST-SC" },
        { name: "BAGGING", value: "BAGGING" },
        { name: "TRANSIT", value: "TRANSIT" },
        { name: "MISROUTE", value: "MIS-ROUTE" },
        { name: "CARGO PLANE", value: "CARGO PLANE" },
        { name: "CARGO TRUCK", value: "CARGO TRUCK" },
        { name: "CARGO TRAIN", value: "CARGO TRAIN" },
        { name: "CARGO SHIP", value: "CARGO SHIP" },
        { name: "REJECTED", value: "REJECTED" },
        { name: "REROUTE", value: "REROUTE" },
        { name: "MISBOOKING", value: "MISBOOKING" },
        { name: "RTS", value: "RTS" },
        { name: "RTSHQ", value: "RTSHQ" }
      ];
    }

    if (this.dataProfile.isPosParentAccount) {
      return [{ name: "PUP", value: "PUP" }];
    }

    if (this.dataProfile.isPosChildAccount) {
      return [
        { name: "PUP", value: "PUP" },
        { name: "PUP-C", value: "PUP-C" }
      ];
    }

    return [{ name: "", value: "" }];
  }
  isOpenSelectStatus = false;

  get filterStatus() {
    return OnProcessSttController.status;
  }

  onOpenSelectStatus() {
    this.isOpenSelectStatus = true;
  }
  onCloseSelectStatus() {
    this.isOpenSelectStatus = false;
  }
  onSelectStatus(_name: string, value = "") {
    OnProcessSttController.setStatus(value);
    OnProcessSttController.resetPage();
    this.onRequest();
    this.onCloseSelectStatus();
  }

  // cancel booking
  isRejectPopup = false;
  sttNumberSelected = "";
  onOpenPopupCancelBooking(item: ShipmentBooking) {
    this.sttNumberSelected = item.sttNo;
    this.isRejectPopup = true;
  }

  renderCodType(data: ShipmentBooking) {
    const codType = this.renderDfod(data.sttIsCod, data.sttIsDfod);
    return codType
      ? ChipsStyles({ status: "gray", title: codType, square: true })
      : "-";
  }

  renderDfod(cod: boolean, dfod: boolean) {
    let label;
    if (cod && dfod) {
      label = "DFOD";
    } else if (cod && !dfod) {
      label = "COD";
    }

    return label;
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
    if (status === "approved")
      return "text-green-lp-400";
    if (status === "rejected")
      return "text-red-lp-500";
    if (status === "waiting")
      return "text-yellow-lp-500";
    return "";
  }

  // mapping adjustment status text
  mapAdjustmentStatusText(status: string): string {
    if (status === "approved")
      return "Diterima";
    if (status === "rejected")
      return "Ditolak";
    if (status === "waiting")
      return "Menunggu";
    return "";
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
  };

  onSelectSttAssessmentStatus(item: any) {
    this.sttAssessmentStatus = item.value
    OnProcessSttController.selectSttAssessmentStatusAction(item.value)
  };

  get isAccountForeign() {
    return AccountController.accountData.accountIsForeign
  }

  mapDestinationCityLabel(item: ShipmentBooking) {
    const { sttDestinationCity, sttDestinationCityName } = item;
    
    if (!sttDestinationCity && !sttDestinationCityName) return "-";
    
    return [sttDestinationCity, titleCase(sttDestinationCityName || "")]
      .filter(Boolean)
      .join(" - ");
  }
}
</script>
<style scoped>
.on-process-stt > ::v-deep(div:nth-child(2) > input),
.on-process-stt > ::v-deep(div:nth-child(3) > div) {
  line-height: unset;
}
.on-process-stt > ::v-deep(div:nth-child(1)) {
  min-width: 180px;
  align-self: center;
}
.on-process-stt > ::v-deep(div:nth-child(3) > div:nth-child(2)) {
  min-width: 300px;
}
@media only screen and (max-width: 870px) {
  .on-process-stt {
    column-gap: 0;
  }
  .on-process-stt > ::v-deep(div) {
    min-width: 150px;
  }
}
@media only screen and (max-width: 820px) {
  .on-process-stt {
    flex-wrap: wrap;
    column-gap: 0;
  }
  .on-process-stt > ::v-deep(div:nth-child(1)) {
    width: calc(100vw / var(--viewport-scale));
    margin-bottom: 8px;
  }
  .on-process-stt > ::v-deep(div) {
    width: 7rem;
  }
  .advanced-filter-custom-style {
    top: 12rem !important;
  }
  .custom-table-style ::v-deep(#Action-14) {
    width: 6rem;
  }
}
@media only screen and (max-width: 768px) {
  .on-process-stt > ::v-deep(div:nth-child(1)) {
    align-self: unset;
  }
  .on-process-stt {
    padding-left: 0;
    padding-right: 0;
  }
  .on-process-stt > ::v-deep(div:nth-child(2)),
  .on-process-stt > ::v-deep(div:nth-child(4)) {
    width: 100%;
  }
  .on-process-stt > ::v-deep(div:nth-child(3)),
  .on-process-stt > ::v-deep(div:nth-child(4) > div:nth-child(1)) {
    margin-right: 0;
  }
  .on-process-stt ::v-deep(div:nth-child(2)) {
    margin-right: 0;
  }
  .on-process-stt ::v-deep(.advanced-filter) {
    width: 100% !important;
  }
  .custom-table-style ::v-deep(#Action-14) {
    width: 5rem;
  }
  .advanced-filter-custom-style {
    width: 100% !important;
    top: 0 !important;
  }
}

::v-deep .line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
</style>
