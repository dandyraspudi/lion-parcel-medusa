<template>
  <div
    class="pt-8 bg-white flex flex-col  text-12px xxl:text-14px overflow-hidden h-screen relative w-full"
    :class="isSidebarAndBreadcrumbV2 ? 'pt-4' : 'pt-8'"
  >
    <UpdateNotification
      :successSttPieces="30"
      :errorSttPieces="10"
      v-model="updateNotificationModel"
    />
    <Breadcrumb />
    <Header class="items-center">
      <div class="flex z-20">
        <div
          class="font-semibold self-center mr-10 text-20px whitespace-no-wrap text-black-lp-200 capitalize"
        >
          {{ getTitle }}
        </div>
      </div>
      <lp-button
        v-if="ableToCreate"
        @click="goToUpdate"
        title="Update STI-DEST"
        textColor="white"
      />
    </Header>
    <div class="overflow-auto mb-3">
      <div class="flex flex-col pt-4 pb-1">
        <div class="flex flex-row justify-end">
          <div class="text-14px text-gray-lp-800">
            Data diupdate setiap 10 menit
          </div>
          <img class="ml-2" src="@/app/ui/assets/svg/refresh.svg" />
          <div class="text-14px font-montserrat font-normal text-red-500 ml-1 cursor-pointer underline" @click="onRefreshStiDestSummary">
            Refresh
          </div>
        </div>
        <div
          class="flex flex-col w-full p-4 my-4 gap-1 border border-1 border-gray-lp-1400 bg-lp-white"
          style="border-radius: 8px;"
        >
          <div class="flex flex-row gap-2 w-full">
            <div class="w-1/2">
              <HeaderBeforeSTIDest
                :totalCargoTruck="stiDestSummary.totalCargoTruck"
                :totalCargoPlane="stiDestSummary.totalCargoPlane"
                :totalCargoShip="stiDestSummary.totalCargoShip"
                :totalSttNeedStiDest="stiDestSummary.totalSttNeedStidest"
                :isLoading="isStiDestSummaryLoading"
              />
            </div>
            <div class="w-3/12">
              <HeaderSttNowDel
                :totalDelNow="stiDestSummary.totalDelNow"
                :totalDelIntracity="stiDestSummary.totalDelNowIntracity"
                :totalDelIntercity="stiDestSummary.totalDelNowIntercity"
                :isLoading="isStiDestSummaryLoading"
              />
            </div>
            <div class="w-3/12">
              <HeaderSttOverdueDel
                :totalDelOverdue="stiDestSummary.totalDelOverdue"
                :totalDelIntracity="stiDestSummary.totalDelOverdueIntracity"
                :totalDelIntercity="stiDestSummary.totalDelOverdueIntercity"
                :isLoading="isStiDestSummaryLoading"
              />
            </div>
          </div>
          <div>
            <HeaderSttBar
              :totalPod="priorityDelSummary.totalPod"
              :totalRts="priorityDelSummary.totalRts"
              :totalHal="priorityDelSummary.totalHal"
              :isLoading="isPriorSummaryLoading"
            />
          </div>
        </div>
      </div>
      <div class="flex flex-row mb-4">
        <Search
          class="w-64 self-center"
          :onInput="onSearch"
          :onClear="clearSearch"
          :value="searchValue"
          placeholder="Cari ID Manifest"
          :minChar="1"
          :timeout="1000"
        />
        <time-range-picker
          default="7 hari terakhir"
          :startDate="startDate"
          :endDate="endDate"
          @select="setDateRange"
        />
      </div>
      <EmptyState
        data="station transit in destination"
        v-if="stiDestList.length === 0 && !searchValue && !startDate && !endDate"
      />
      <TableV2
        v-else
        :columns="columns"
        :data="stiDestList"
        :loading="isLoading"
        v-model:pagination="pagination"
        @request="fetchStiDestList"
        :errorCause="errorCause"
        :customButtonAction="customButton"
        :onTryAgain="fetchStiDestList"
        :isDetailAble="ableToDetail"
        @click="goToDetail"
      />
    </div>
  </div>
  <div class="hidden">
    <Print ref="print" />
  </div>
</template>
<script lang="ts">
import { Vue, Options } from "vue-class-component";
import UpdateNotification from "@/app/ui/views/incoming-process/sti-dest/component/update-notification.vue";
import convertDecimalWithComma from "@/app/infrastructures/misc/common-library/ConvertDecimalWithComma";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";
import dateToDateString from "@/app/infrastructures/misc/common-library/DateToDateString";
import { StiDestController } from "@/app/ui/controllers/StiDestController";
import Print from "../modules/print.vue";
import EmptyState from "@/app/ui/components/empty-list/index.vue";
import { StiDestData, StiDestDetail, StiDestManifestData } from "@/domain/entities/StiDest";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { FlagsPermissionIncomingProcessSTIDest } from "@/feature-flags/flags-incoming-process-sti-dest";
import { formatDateNormal } from "@/app/infrastructures/misc/Utils";
import HeaderBeforeSTIDest from "@/app/ui/views/incoming-process/sti-dest/component/header-before-sti-dest.vue";
import HeaderSttNowDel from "@/app/ui/views/incoming-process/sti-dest/component/header-stt-now-del.vue";
import HeaderSttOverdueDel from "@/app/ui/views/incoming-process/sti-dest/component/header-stt-overdue-del.vue";
import HeaderSttBar from "@/app/ui/views/incoming-process/sti-dest/component/header-stt-bar.vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";

@Options({
  components: {
    UpdateNotification,
    Print,
    EmptyState,
    HeaderBeforeSTIDest,
    HeaderSttNowDel,
    HeaderSttOverdueDel,
    HeaderSttBar
  }
})
export default class STIDestListReverseScan extends Vue {
  refs: any = "";
  print: any = "";
  beforeMount() {
    StiDestController.setFilter({
      startDate: "",
      endDate: "",
      search: "",
    });
  }

  intervalId: number | undefined = undefined;

  mounted() {
    this.refs = this.$refs;
    StiDestController.setFirstPage();
    this.startRefreshTimer();
  }

  unmounted() {
    this.clearTimer();
  }
  updateNotificationModel = false;

  fetchStiDestList() {
    StiDestController.fetchStiDestList("v2");
  }

  fetchSummary() {
    StiDestController.fetchStiDestSummary();
    StiDestController.fetchGetPriorityDelSummary();
  }

  startRefreshTimer() {
    this.fetchSummary();
    // Set the interval to 10 minutes
    this.intervalId = window.setInterval(this.fetchSummary, 10 * 60 * 1000);
  }

  clearTimer() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  onRefreshStiDestSummary() {
    this.clearTimer(); // Clear the existing interval
    this.startRefreshTimer(); // Start a new interval
  }

  get getTitle() {
    return this.$route.meta.title;
  }

  get ableToCreate() {
    return FlagsPermissionIncomingProcessSTIDest.permission_sti_dest_create.isEnabled();
  }

  get ableToDetail() {
    return FlagsPermissionIncomingProcessSTIDest.permission_sti_dest_detail.isEnabled();
  }

  // loading
  get isLoading() {
    return StiDestController.isLoading;
  }

  get isStiDestSummaryLoading() {
    return StiDestController.isStiDestSummaryLoading;
  }

  get isPriorSummaryLoading() {
    return StiDestController.isPriorSummaryLoading;
  }

  // error cause
  get errorCause() {
    return StiDestController.errorCause;
  }

  // filter date
  get startDate() {
    return StiDestController.filter.startDate;
  }

  get endDate() {
    return StiDestController.filter.endDate;
  }

  setDateRange(value: Array<any>) {
    StiDestController.setStartDate(value[0]);
    StiDestController.setEndDate(value[1]);
    StiDestController.setFirstPage();
    value[0] && value[1] && this.fetchStiDestList();
  }

  // filter search
  get searchValue() {
    return StiDestController.filter.search;
  }

  onSearch(value: string) {
    StiDestController.setSearch(value);
    StiDestController.setFirstPage();
    this.fetchStiDestList();
  }

  clearSearch() {
    StiDestController.setSearch("");
    this.fetchStiDestList();
  }

  // go to update sti-dest
  goToUpdate() {
    this.$router.push("/sti-dest/update");
  }

  goToDetail(item: StiDestData) {
    this.$router.push(`/sti-dest/detail/${item.stiDestId}`);
  }

  // Table
  get columns() {
    return [
      {
        name: "No.",
        styleHead: "w-12 text-left whitespace-no-wrap",
        render: (item: any, index: number) => {
          return `<div class="overflow-ellipsis text-left">${index +
            1 +
            this.pagination.limit * (this.pagination.page - 1)}</div>`;
        },
      },
      {
        name: "ID Manifest",
        styleHead: "w-28 text-left whitespace-no-wrap",
        render: (item: StiDestData) => {
          return `<div class="overflow-ellipsis text-left">${item.stiDestId}</div>`;
        },
      },
      {
        name: "Total STT",
        styleHead: "w-24 text-left whitespace-no-wrap",
        render: (item: StiDestData) => {
          return `<div class="overflow-ellipsis text-left">${item.stiDestTotalStt.toLocaleString(
            "id"
          )}</div>`;
        },
      },
      {
        name: "Total Koli",
        styleHead: "w-24 text-left whitespace-no-wrap",
        render: (item: StiDestData) => {
          return `<div class="overflow-ellipsis text-left">${item.stiDestTotalPiece.toLocaleString(
            "id"
          )}</div>`;
        },
      },
      {
        name: "Tanggal Manifest",
        styleHead: "w-40 text-left",
        render: (item: StiDestData) => {
          return `<div class="text-black-lp-300">${formatDateWithoutTime(
            item.stiDestCreatedAt
          )}</div>
            <div class="capitalize text-gray-lp-500 break-all">${
              item.stiDestCreatedBy
            }</div>`;
        },
      },
      {
        name: "Transit",
        styleHead: "w-24 text-left whitespace-no-wrap",
        render: (item: StiDestData) => {
          return `<div class="overflow-ellipsis text-left">${item.stiDestTransit?.toLocaleString(
            "id"
          )}</div>`;
        },
      },
      {
        name: "Misroute",
        styleHead: "w-24 text-left whitespace-no-wrap",
        render: (item: StiDestData) => {
          return `<div class="overflow-ellipsis text-left">${item.stiDestMisroute?.toLocaleString(
            "id"
          )}</div>`;
        },
      },
      {
        name: "Segera POD",
        styleHead: "w-32 text-left whitespace-no-wrap",
        render: (item: StiDestData) => {
          return `<div class="overflow-ellipsis text-left font-semibold">${item.stiDestStatusReturnPod?.toLocaleString(
            "id"
          )}</div>`;
        },
      },
      {
        name: "Segera RTS",
        styleHead: "w-32 text-left whitespace-no-wrap",
        render: (item: StiDestData) => {
          return `<div class="overflow-ellipsis text-left font-semibold">${item.stiDestStatusReturnRts?.toLocaleString(
            "id"
          )}</div>`;
        },
      },
      {
        name: "Segera HAL",
        styleHead: "w-32 text-left whitespace-no-wrap",
        render: (item: StiDestData) => {
          return `<div class="overflow-ellipsis text-left font-semibold">${item.stiDestStatusReturnHal?.toLocaleString(
            "id"
          )}</div>`;
        },
      },
      {
        name: "Atur",
        key: "button_column",
        styleHead: "w-24 text-left",
        styleCustom: "padding-action-sti",
        styleButton: (item: any) => {
          return {
            outline: true,
            icon: "option-gray",
            title: "",
            textColor: "black",
            color: "gray-lp-400",
            customClass: "button-option",
            clickFunction: () => null,
            groupOptions: [
              {
                icon: "print-summary",
                label: "Print Ringkasan",
                clickFunction: () => this.printSummary(item.stiDestId),
              },
              {
                icon: "printer",
                label: "Print PDF",
                clickFunction: () => this.printManifest(item.stiDestId),
              },
              {
                icon: "download-gray",
                label: "Download Excel",
                clickFunction: () =>
                  StiDestController.downloadExcelStiDestV2({id: item.stiDestId, version: "v2"}),
              },
            ],
          };
        },
      },
    ];
  }

  // custom button
  customButton = {
    outline: true,
    title: "Print",
    textColor: "black-lp-300",
    color: "gray-lp-400",
    small: false,
    clickFunction: (item: any) => this.refs.print.printManifest(item.stiDestId),
  };

  get pagination() {
    return StiDestController.stiDestList.pagination;
  }

  get stiDestList() {
    return StiDestController.stiDestList.data;
  }

  get stiDestSummary() {
    return StiDestController.stiDestSummary;
  }

  get priorityDelSummary() {
    return StiDestController.priorityDelSummary;
  }

  async printSummary(id: number) {
    const printManifest = await StiDestController.getDetailStiDest({
        id: Number(id),
        version: "v2",
      });
  
      if (printManifest) {
        const detail: StiDestDetail = StiDestController.stiDestDetail;
        const data: Array<any> = [
          {
            name: "Kota Kedatangan",
            value: `${detail.originCityCode} - ${detail.originConsolidator}`
          },
          {
            name: "Nama Consolidator",
            value: detail.stiDestPartnerName
          },
          {
            name: "Tanggal Manifest",
            value: formatDateNormal(detail.stiDestDate, "DD MMMM YYYY HH:mm:ss")
          },
          {
            name: "Total STT/Koli",
            value: `${String(detail.totalStt)}/${String(detail.totalPiece)}`
          },
          {
            name: "Transit",
            value:detail.stiDestTotalTransit === 0 ? "Tidak" :detail.stiDestTotalTransit
          },
          {
            name: "Misroute",
            value:detail.stiDestTotalMisroute === 0 ? `Tidak` :detail.stiDestTotalMisroute
          },
          {
            name: "Segera POD",
            value:detail.stiDestTotalStatusReturnPOD === 0 ? `Tidak` :detail.stiDestTotalStatusReturnPOD
          },
          {
            name: "Segera RTS",
            value:detail.stiDestTotalStatusReturnRTS === 0 ? `Tidak` :detail.stiDestTotalStatusReturnRTS
          },
          {
            name: "Segera HAL",
            value:detail.stiDestTotalStatusReturnHal === 0 ? `Tidak` :detail.stiDestTotalStatusReturnHal
          }
        ];
  
        const print: any = await import(
          "@/app/ui/views/incoming-process/sti-dest/modules/print-reverse-scan.vue"
        );
        const logo = await import(
          `@/app/ui/assets/images/logo-${this.roleAccount}.png`
        );
        print.default.methods.printSummary(data, id, logo.default);
      }
    }

  async printManifest(id: number) {
      const printManifest = await StiDestController.getDetailStiDest({
        id: Number(id),
        version: "v2",
      });
  
      if (printManifest) {
        const detailManifest = StiDestController.stiDestDetail;
        const print: any = await import(
          "@/app/ui/views/incoming-process/sti-dest/modules/print-reverse-scan.vue"
        );
        const logo = await import(
          `@/app/ui/assets/images/logo-${this.roleAccount}.png`
        );
        print.default.methods.printManifest(detailManifest, logo.default);
      }
    }

  get roleAccount() {
    return (
      (this.dataProfile.account_type === "partner"
        ? this.dataProfile.account_type_detail.type
        : this.dataProfile.account_type) || "internal"
    );
  }

  get dataProfile() {
    return AccountController.accountData;
  }

  get isSidebarAndBreadcrumbV2() {
    return MainAppController.isSidebarAndBreadcrumbV2;
  }
}
</script>
