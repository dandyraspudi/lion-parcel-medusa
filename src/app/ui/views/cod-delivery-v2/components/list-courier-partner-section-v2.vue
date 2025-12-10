<template>
  <div
    class="pt-0 bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full"
  >
    <div class="flex flex-row">
      <Search
        :onInput="onSearch"
        :onClear="onClear"
        :value="searchValue"
        placeholder="ID, nama atau nomor telepon kurir"
        class="w-2/5"
      />
      <DatePicker
        @selected="onSelectDatePicker"
        v-model="filterDate"
        :max-date="new Date()"
        class="w-1/3 mr-2"
      />
      <div class="w-1/4" />
      <LpButton
        textColor="white"
        title="Download Rekonsiliasi"
        iconLeft="download-new"
        iconV2
        small
        customClass="w-full px-4 py-2"
        @click="downloadSummary"
      />
    </div>
    <div v-if="!isLoadingSummary" class="mt-4 mb-2">
      <SummaryCodCourier :data="summary" />
    </div>
    <div class="relative flex justify-center overflow-auto h-screen">
      <div class="overflow-auto">
        <TableV2
          v-if="!isErrorCourierPartner"
          ref="tableCourierPartner"
          :columns="columns"
          :firstRowHeader="firstRowHeaderColumns"
          :data="dataCourierPartner"
          :loading="isLoadingCourierPartner"
          v-model:pagination="paginationCourierPartner"
          @request="fetchListCourierPartner"
          :groupOptions="buttonActions"
          emptyHeaderMessage="Tidak Ada Konfigurasi Automasi Indikasi DEX Palsu"
          emptyMessage="Mulai buat Konfigurasi Automasi Indikasi DEX Palsu dan cek daftarnya disini"
          groupAction
          isNoPaddingBottom
          paginationStyle="v3"
          pinnedSubstractHeight="535px"
          paginationWidth="w-3/4"
          :borderTop="false"
          :borderBottom="false"
          iconColor="green-lp-100"
          keyRowColor="isHavePendingReconcile"
          rowColor="bg-red-lp-1300"
          isRightFreeze
          :totalColumnFreeze="1"
          bgHeader="bg-white"
          bgHeaderCell="bg-white"
          isBorderOnHeadBgWhite
          infiniteScroll
          :isShowPagination="false"
        />
        <div v-else style="margin-top:-20px;">
          <EmptyState
            v-if="
              !isLoadingCourierPartner &&
                isErrorCourierPartner === 'notfound' &&
                isFilter
            "
            icon="noData_empty"
            customHeaderMessage="Belum ada data rekonsiliasi kurir"
            customMessage="Semua data rekonsiliasi kurir (Gagal, berhasil & dalam pengiriman) akan tercatat disini!"
          />
          <ErrorMessage
            v-else
            :errorType="isErrorCourierPartner"
            customClass="mt-10"
          />
        </div>
      </div>
    </div>

    <PopupSetorHarian
      v-if="openPopupDailyDeposit"
      :isPicShuttle="isPicShuttle"
      v-model="openPopupDailyDeposit"
      :detailDataCourier="detailDataCourier"
      :filterDate="filterDateString"
      @close="closeDailyDeposit"
      :type="listType"
    />

    <PopupHarusDisetor
      v-if="openPopupAmountDue"
      v-model="openPopupAmountDue"
      :detailDataCourier="detailDataCourier"
      :filterDate="filterDateString"
      @deposit="openDailyDepositFromAmountDue"
      @close="closeAmountDue"
    />
  </div>

  <WidgetDownload />
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { AccountController } from "@/app/ui/controllers/AccountController";
import {
  formatDateNumber,
  formatPrice,
  parsingErrorResponse,
  whatsapp
} from "@/app/infrastructures/misc/Utils";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import {
  CourierPartnerCodDashboard,
  ListCourierPartnerCodDashboard,
  STTInDelivery,
  SummaryCourierPartnerCodDashboard
} from "@/domain/entities/Dashboard";
import PopupSetorHarian from "@/app/ui/views/cod-delivery-v2/components/popup-setor-harian-kurir-v2.vue";
import PopupHarusDisetor from "@/app/ui/views/cod-delivery-v2/components/popup-harus-disetor.vue";
import moment from "moment";
import { FlagsPermissionCodReconcile } from "@/feature-flags/cod-reconcile";
import { QueryParamsEntities2 } from "@/domain/entities/MainApp";
import {
  CodDashboardRequest,
  DownloadSummaryCodRequest
} from "@/data/payload/api/DashboardRequests";
import debounce from "lodash/debounce";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { CourierDetailPendingReconcile } from "@/domain/entities/CodReconcile";
import SummaryCodCourier from "./summary-cod-courier.vue";
import { getHubData } from "@/app/infrastructures/misc/Cookies";

class Props {
  isPicShuttle = prop<boolean>({
    default: false,
    type: Boolean
  });
}
@Options({
  components: {
    PopupSetorHarian,
    PopupHarusDisetor,
    SummaryCodCourier
  },
  watch: {
    dataCourierPartner: {
      handler(val: CourierPartnerCodDashboard[]) {
        if (val.length && this.firstLanding) {
          setTimeout(() => {
            const refs: any = this.$refs;
            refs["tableCourierPartner"].initInfiniteScroll();
            this.firstLanding = false;
          }, 50);
        }
      },
      immediate: true
    }
  }
})
export default class ListCourierPartnerSection extends Vue.with(Props) {
  firstLanding = true;
  mounted() {
    DashboardController.setListCourierPartnerCodDashboard(
      new ListCourierPartnerCodDashboard()
    );
    this.searchValue = "";
    this.filterDate = new Date();
    this.fetchCourierPartner();
  }

  get listType() {
    if (this.isPicShuttle) {
      return "pic-shuttle";
    }
    return "courier";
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

  get isPos() {
    return AccountController.accountData.isPosAccount;
  }

  get isConsole() {
    return AccountController.accountData.isConsoleAccount;
  }

  get isSubConsole() {
    return AccountController.accountData.isSubConsoleAccount;
  }

  get isFilter() {
    return (
      !this.dataCourierPartner.length &&
      (!!this.filterDate || !!this.searchValue)
    );
  }

  // search
  get searchValue() {
    return DashboardController.searchListCourierPartnerCodDashboard;
  }
  set searchValue(newValue: string) {
    DashboardController.setSearchListCourierPartnerCodDashboard(newValue);
  }
  onSearch = debounce(async (value: string) => {
    this.searchValue = value;
    DashboardController.setListCourierPartnerCodDashboard(
      new ListCourierPartnerCodDashboard()
    );
    this.clickHeader("courierName");
  }, 250);
  onClear() {
    this.searchValue = "";
    DashboardController.setListCourierPartnerCodDashboard(
      new ListCourierPartnerCodDashboard()
    );
    this.fetchCourierPartner();
  }

  // date
  get filterDate() {
    return DashboardController.filterDateCodDashboard;
  }
  set filterDate(newValue: Date) {
    DashboardController.setFilterDateCodDashboard(newValue);
  }
  onSelectDatePicker() {
    DashboardController.setListCourierPartnerCodDashboard(
      new ListCourierPartnerCodDashboard()
    );
    this.clickHeader("courierName");
  }

  amountDueDate = "";
  get filterDateString() {
    return moment(this.amountDueDate || this.filterDate).format("YYYY-MM-DD");
  }

  // table
  get firstRowHeaderColumns() {
    const { sortBy, orderBy } = this.courierPartnerListRequest;
    return [
      {
        name: "No.",
        styleHead: "w-12 text-left whitespace-nowrap",
        bgHeaderCell: true,
        bgRowCell: (item: CourierPartnerCodDashboard) =>
          !item.isHavePendingReconcile
      },
      {
        name: "Nama Kurir",
        styleHead: "w-76 text-left font-bold whitespace-nowrap",
        icon:
          sortBy === "courierName"
            ? orderBy === "ASC"
              ? "chevron-up"
              : "chevron-down"
            : "chevron-up-down",
        onClickHeader: () => this.clickHeader("courierName")
      },
      {
        name: `<div class="pb-2">Pengiriman Berhasil</div>`,
        colSpan: 2,
        styleHead: "w-350px text-center whitespace-nowrap font-bold",
        bgHeaderCell: true,
        bgRowCell: (item: CourierPartnerCodDashboard) =>
          !item.isHavePendingReconcile
      },
      {
        name: `<div class="pb-2">DEX</div>`,
        colSpan: 2,
        styleHead: "w-350px text-center whitespace-nowrap font-bold"
      },
      {
        name: `<div class="pb-2">CODREJ</div>`,
        colSpan: 2,
        styleHead: "w-350px text-center whitespace-nowrap font-bold",
        bgHeaderCell: true,
        bgRowCell: (item: CourierPartnerCodDashboard) =>
          !item.isHavePendingReconcile
      },
      {
        name: `<div class="pb-2">Progress Pengiriman</div>`,
        colSpan: 2,
        styleHead: "w-500px text-center whitespace-nowrap font-bold"
      },
      {
        name: "Atur",
        key: "actionable_column",
        styleHead: "w-24 text-left font-bold",
        showButton: () => true
      }
    ];
  }

  get toolTipHeaderBelumSetor() {
    return (
      "<div class='text-black-lp-300 text-12px text-left'>" +
      "Total nilai COD dari STT COD yang telah berhasil dikirim (POD) tetapi belum disetor oleh kurir kepada admin POS." +
      "</div>"
    );
  }
  get toolTipHeaderSudahSetor() {
    return (
      "<div class='text-black-lp-300 text-12px text-left'>" +
      "Total nilai COD dari STT COD yang telah berhasil dikirim (POD) dan telah disetor oleh kurir kepada admin POS." +
      "</div>"
    );
  }
  get columnsData() {
    const { sortBy, orderBy } = this.courierPartnerListRequest;
    return [
      // cod amount deposit
      {
        name: "Harus disetor",
        styleHead: "w-40 text-center whitespace-nowrap justify-center",
        styleCustom: "w-full justify-center",
        render: (item: CourierPartnerCodDashboard) =>
          `<span class='font-normal'>${formatPrice(
            item.codAmountDepositPending
          )}</span>`,
        icon:
          sortBy === "codAmountDepositPending"
            ? orderBy === "ASC"
              ? "chevron-up"
              : "chevron-down"
            : "chevron-up-down",
        onClickHeader: () => this.clickHeader("codAmountDepositPending"),
        bgHeaderCell: true,
        bgRowCell: (item: CourierPartnerCodDashboard) =>
          !item.isHavePendingReconcile
      },
      {
        name: "Sudah disetor",
        styleHead: "w-40 text-center whitespace-nowrap justify-center",
        styleCustom: "w-full justify-center",
        render: (item: CourierPartnerCodDashboard) =>
          `<span class='font-normal'>${formatPrice(
            item.codAmountDepositCollected
          )}</span>`,
        icon:
          sortBy === "codAmountDepositCollected"
            ? orderBy === "ASC"
              ? "chevron-up"
              : "chevron-down"
            : "chevron-up-down",
        onClickHeader: () => this.clickHeader("codAmountDepositCollected"),
        bgHeaderCell: true,
        bgRowCell: (item: CourierPartnerCodDashboard) =>
          !item.isHavePendingReconcile
      },
      // dex
      {
        name: "Harus disetor",
        styleHead: "w-40 text-center whitespace-nowrap justify-center",
        styleCustom: "w-full justify-center",
        render: (item: CourierPartnerCodDashboard) =>
          `<div class='text-black-lp-300 text-center font-semibold'>${item.totalSttDexPending} STT <span class='font-normal'>(${item.totalSttDexPendingPieces} koli)</span></div>`,
        icon:
          sortBy === "totalSttDexPending"
            ? orderBy === "ASC"
              ? "chevron-up"
              : "chevron-down"
            : "chevron-up-down",
        onClickHeader: () => this.clickHeader("totalSttDexPending")
      },
      {
        name: "Sudah disetor",
        styleHead: "w-40 text-center whitespace-nowrap justify-center",
        styleCustom: "w-full justify-center",
        render: (item: CourierPartnerCodDashboard) =>
          `<div class='text-black-lp-300 text-center font-semibold'>${item.totalSttDexCollected} STT <span class='font-normal'>(${item.totalSttDexCollectedPieces} koli)</span></div>`,
        icon:
          sortBy === "totalSttDexCollected"
            ? orderBy === "ASC"
              ? "chevron-up"
              : "chevron-down"
            : "chevron-up-down",
        onClickHeader: () => this.clickHeader("totalSttDexCollected")
      },
      // codrej
      {
        name: "Harus disetor",
        styleHead: "w-40 text-center whitespace-nowrap justify-center",
        styleCustom: "w-full justify-center",
        render: (item: CourierPartnerCodDashboard) =>
          `<div class='text-black-lp-300 text-center font-semibold'>${item.totalSttCodrejPending} STT <span class='font-normal'>(${item.totalSttCodrejPendingPieces} koli)</span></div>`,
        icon:
          sortBy === "totalSttCodrejPending"
            ? orderBy === "ASC"
              ? "chevron-up"
              : "chevron-down"
            : "chevron-up-down",
        onClickHeader: () => this.clickHeader("totalSttCodrejPending"),
        bgHeaderCell: true,
        bgRowCell: (item: CourierPartnerCodDashboard) =>
          !item.isHavePendingReconcile
      },
      {
        name: "Sudah disetor",
        styleHead: "w-40 text-center whitespace-nowrap justify-center",
        styleCustom: "w-full justify-center",
        render: (item: CourierPartnerCodDashboard) =>
          `<div class='text-black-lp-300 text-center font-semibold'>${item.totalSttCodrejCollected} STT <span class='font-normal'>(${item.totalSttCodrejCollectedPieces} koli)</span></div>`,
        icon:
          sortBy === "totalSttCodrejCollected"
            ? orderBy === "ASC"
              ? "chevron-up"
              : "chevron-down"
            : "chevron-up-down",
        onClickHeader: () => this.clickHeader("totalSttCodrejCollected"),
        bgHeaderCell: true,
        bgRowCell: (item: CourierPartnerCodDashboard) =>
          !item.isHavePendingReconcile
      },
      // del
      {
        name: "DEL",
        styleHead: "w-40 text-center whitespace-nowrap justify-center",
        styleCustom: "w-full justify-center",
        render: (item: CourierPartnerCodDashboard) =>
          `<div class='text-black-lp-300 text-center font-semibold'>${item.totalSttDel} STT <span class='font-normal'>(${item.totalSttDelPieces} koli)</span></div>` +
          `<div class='text-base text-center text-gray-lp-800'>${
            item.totalSttDel
              ? Math.round(
                  (item.totalSttDel /
                    (item.totalSttDel + item.totalSttPodCodrejDex)) *
                    100
                )
              : 0
          }%</div>`,
        icon:
          sortBy === "totalSttDel"
            ? orderBy === "ASC"
              ? "chevron-up"
              : "chevron-down"
            : "chevron-up-down",
        onClickHeader: () => this.clickHeader("totalSttDel")
      },
      {
        name: "POD/CODREJ/DEX",
        styleHead: "w-40 text-center whitespace-nowrap px-2 justify-center",
        styleCustom: "w-full justify-center",
        render: (item: CourierPartnerCodDashboard) =>
          `<div class='text-black-lp-300 text-center font-semibold'>${item.totalSttPodCodrejDex} STT <span class='font-normal'>(${item.totalSttPodCodrejDexPieces} koli)</span></div>` +
          `<div class='text-base text-center text-gray-lp-800'>${
            item.totalSttPodCodrejDex
              ? Math.round(
                  (item.totalSttPodCodrejDex /
                    (item.totalSttDel + item.totalSttPodCodrejDex)) *
                    100
                )
              : 0
          }%</div>`,
        icon:
          sortBy === "totalSttPodCodrejDex"
            ? orderBy === "ASC"
              ? "chevron-up"
              : "chevron-down"
            : "chevron-up-down",
        onClickHeader: () => this.clickHeader("totalSttPodCodrejDex")
      },
      {
        name: "",
        key: "actionable_column",
        styleHead: "w-24 text-left",
        showButton: () => true
      }
    ];
  }
  get columns() {
    return [
      {
        name: "No.",
        hide: true,
        styleHead: "w-12 text-left whitespace-nowrap justify-center",
        styleCustom: "w-full justify-center",
        render: (_: any, index: number) => {
          return `<div class=''>${index + 1}</div>`;
        },
        bgHeaderCell: true,
        bgRowCell: (item: CourierPartnerCodDashboard) =>
          !item.isHavePendingReconcile
      },
      {
        name: "Nama Kurir",
        hide: true,
        key: "actionable_column",
        styleHead: "w-76 text-left whitespace-nowrap",
        render: (item: CourierPartnerCodDashboard) => {
          return (
            `<div class='text-black-lp-300 mr-4'>${`${item.courierId} - ${item.courierName}`}</div>` +
            `<div class='text-black-lp-300 mr-4'>${item.courierPhone}</div>`
          );
        },
        customValue: (item: CourierPartnerCodDashboard) =>
          item.isHavePendingReconcile
            ? `<div
                class="underline cursor-pointer text-red-lp-100"
              >
                Sisa harus disetor
              </div>`
            : "",
        clickCustomValue: this.openAmountDue,
        showButton: (item: CourierPartnerCodDashboard) => item.courierPhone,
        styleCustom: "items-end",
        icon: "whatsapp",
        iconStyle: "pt-4",
        disableButtonValue: () => false,
        onClickValue: this.onCLickWhatsapp
      },
      ...this.columnsData
    ];
  }
  buttonActions() {
    const temp = [
      {
        icon: "setor-harian-kurir",
        label: "Setor harian",
        clickFunction: this.openDailyDeposit
      },
      {
        icon: "pencil-alt-disable",
        label: "Detail kurir",
        clickFunction: (item: any) => {
          const path =
            "/cod-delivery/cod-reconcile/cod-courier/detail-courier?";
          this.$router.push(
            `${path}${
              new QueryParamsEntities2({
                type: "courier",
                "driver-phone": item.courierPhone,
                date: formatDateNumber(this.filterDate)
              }).queryString
            }`
          );
        }
      },
      {
        icon: "download-gray",
        label: "Download detail kurir",
        clickFunction: (item: any) => {
          DashboardController.getCourierDetailDownload({
            driverPhone: item.courierPhone,
            isPic: false,
            version: "v2"
          });
        }
      }
    ];
    const isAbleToDeposit = FlagsPermissionCodReconcile.permission_cod_reconcile_deposit.isEnabled();

    if (!isAbleToDeposit && !this.isConsole && !this.isSubConsole) {
      temp.shift();
    }

    return temp;
  }

  clickHeader(key: string) {
    const { sortBy, orderBy } = this.courierPartnerListRequest;

    if (sortBy === key) {
      this.courierPartnerListRequest.orderBy =
        orderBy === "ASC" ? "DESC" : "ASC";
      this.courierPartnerListRequest.sortBy = orderBy === "ASC" ? key : "";
    } else {
      this.courierPartnerListRequest.orderBy = "ASC";
      this.courierPartnerListRequest.sortBy = key;
    }

    DashboardController.setListCourierPartnerCodDashboard(
      new ListCourierPartnerCodDashboard()
    );
    this.fetchCourierPartner();
  }

  // data table
  get courierPartnerListRequest(): CodDashboardRequest {
    return DashboardController.courierPartnerListRequest;
  }
  get dataCourierPartner() {
    return DashboardController.listCourierPartnerCodDashboard.data;
  }
  get paginationCourierPartner() {
    return DashboardController.listCourierPartnerCodDashboard.pagination;
  }
  get isLoadingCourierPartner() {
    return (
      DashboardController.loadingListCourierPartnerCodDashboard ||
      this.isLoadingSummary
    );
  }
  get isErrorCourierPartner() {
    return DashboardController.errorListCourierPartnerCodDashboard;
  }
  fetchCourierPartner() {
    this.fetchSummary();
    this.fetchListCourierPartner();
  }

  fetchListCourierPartner() {
    DashboardController.getListCourierPartnerCodDashboardV3();
  }

  summary = new SummaryCourierPartnerCodDashboard();
  get sttInDeliveryProcessDel(): STTInDelivery {
    return new STTInDelivery(
      this.summary.sttInDelivery.find(
        (key: STTInDelivery) => key.status.toLowerCase() === "del"
      )
    );
  }
  get sttInDeliveryProcessPodCodrejDex() {
    return this.summary.sttInDelivery
      .filter(
        (key: STTInDelivery) =>
          key.status.toLowerCase() === "pod" ||
          key.status.toLowerCase() === "codrej" ||
          key.status.toLowerCase() === "dex"
      )
      .reduce(
        (a: any, b: any) =>
          new STTInDelivery({
            count: a.count + b.count,
            pieces: a.pieces + b.pieces
          }),
        new STTInDelivery()
      );
  }

  get isLoadingSummary() {
    return MainAppController.loadingModal;
  }
  async fetchSummary() {
    MainAppController.showLoading();
    this.summary = new SummaryCourierPartnerCodDashboard();
    try {
      MainAppController.closeErrorMessage();
      const resp = await DashboardController.getSummaryCourierPartnerCodDashboard(
        {
          type: "POS",
          date: moment(this.filterDate).format("YYYY-MM-DD"),
          version: "v3"
        }
      );

      this.summary = resp;
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Gagal Mendapatkan Summary!", () =>
          this.fetchSummary()
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  // whatsapp courier / partner
  onCLickWhatsapp(item: CourierPartnerCodDashboard) {
    whatsapp(item.courierPhone, "");
  }

  dailyDepositFromAmountDue = false;
  openPopupDailyDeposit = false;
  openPopupAmountDue = false;
  detailDataCourier = new CourierPartnerCodDashboard();
  openDailyDeposit(data: CourierPartnerCodDashboard) {
    this.detailDataCourier = data;

    this.openDailyDepositFromAmountDue(
      new CourierDetailPendingReconcile({
        dateGroup: this.filterDate.toISOString()
      })
    );
  }
  openDailyDepositFromAmountDue(data: CourierDetailPendingReconcile) {
    this.$router.push({
      name: "Detail shuttle",
      params: {
        phonenumber: this.detailDataCourier.courierPhone // path param
      },
      query: {
        date: moment(data.dateGroup).format("YYYY-MM-DD") // query param
      },
      state: {
        courier: JSON.stringify(this.detailDataCourier)
      }
    });
  }
  closeDailyDeposit(success: boolean) {
    this.amountDueDate = "";

    if (this.dailyDepositFromAmountDue && !success) {
      this.openAmountDue();
    }

    if (success) {
      DashboardController.setListCourierPartnerCodDashboard(
        new ListCourierPartnerCodDashboard()
      );
      this.fetchCourierPartner();
    }
  }

  openAmountDue(data?: CourierPartnerCodDashboard) {
    this.detailDataCourier = data || this.detailDataCourier;
    this.openPopupAmountDue = true;
  }

  closeAmountDue() {
    this.dailyDepositFromAmountDue = false;
  }

  get cityCodes() {
    const cities = this.dataProfile.account_location_list?.map(
      (item) => item.city_code
    );
    return cities?.join(",");
  }

  downloadSummary() {
    const downloadType = this.accountTypeDetail === "pos" ? "pos" : "consol";
    const filter = new DownloadSummaryCodRequest({
      filterDate: moment(this.filterDate).format("YYYY-MM-DD"),
      cityCode: this.accountTypeDetail === "pos" ? "" : this.cityCodes,
      hubId: getHubData()?.hubId || 0
    });

    DashboardController.getSummaryDownload({
      type: downloadType,
      filter: filter,
      version: "v2"
    });
  }
}
</script>
