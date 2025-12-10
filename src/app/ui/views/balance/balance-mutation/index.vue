<template>
  <div
    class="balance-list bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full font-montserrat"
  >
    <div
      v-if="isBalancePenaltyNotification"
      :class="
        `${balanceNotification.npStyles} border rounded-lg px-6 py-4 flex flex-row space-x-2 mt-8`
      "
    >
      <Icons name="balance-notification" class="h-20" />
      <div class="space-y-1">
        <div class="text-20px" v-sanitize-html="balanceNotification.npTitle" />
        <div
          class="text-16px"
          v-sanitize-html="balanceNotification.npMessageSecond"
        />
      </div>
    </div>
    <div
      class="flex flex-col lg:flex-row py-6 align-middle lg:items-center justify-between w-full gap-y-2"
    >
      <div
        class="font-semibold text-20px text-black-lp-200 title-layout flex flex-row flex-wrap align-middle gap-y-2"
      >
        <Search
          :onInput="onSearch"
          :onClear="clearSearch"
          :value="search"
          placeholder="Cari No. STT atau ID Transaksi Genesis"
          class="flex flex-row items-center w-auto md:w-3/12"
        />
        <CustomDropdown
          v-model:isExpand="isOpenSelect"
          :options="options"
          @select="onSelect"
          placeholder="Filter"
          :class="`select-status ${isOpenSelect ? 'w-56' : ''}`"
          isCustomWidth
          isCustomMaxHeight
          :selectedItem="valueSelect"
        />
        <time-range-picker
          default="7 hari terakhir"
          class="mr-4"
          :startDate="startDate"
          :endDate="endDate"
          @select="setDateRange"
          :minDate="minDate"
          :maxDate="maxDate"
          @dayClick="setDay"
          @cancelRangePick="cancelRangePick"
          showOptions="custom, hari ini, kemarin, 7 hari terakhir, 30 hari terakhir"
          :isOptionDisabled="!isStartDate"
        />
      </div>
      <div class="flex flex-row flex-no-wrap whitespace-nowrap relative">
        <lp-button
          title="Download Mutasi"
          textColor="black-lp-300"
          @click="onModalDownload"
          :disabled="false"
          color="gray-lp-600"
          icon="download-gray"
          outline
        />
      </div>
    </div>
    <div class="w-full px-1 pt-8 flex flex-col gap-y-8 mb-8 border-t border-gray-lp-200">
      <div class="flex gap-y-2 px-4 py-3 shadow-balance border border-gray-lp-900 rounded-lg">
        <div
          class="w-full grid grid-cols-1 lg:grid-cols-3 divide-x text-14px xxl:text-20px font-semibold font-montserrat"
          :class="
            balanceData.walletBalance > dataProfile.limit_rule_min_balance
              ? 'text-black-lp-300'
              : 'text-red-lp-500'
        ">
          <div class="flex flex-col gap-x-3 px-1">
            <p class="font-montserrat font-normal text-12px xxl:text-14px text-gray-lp-600 mb-2">{{ $t("balance.balanceAvailable") }}</p>
            <div class="flex flex-row items-center">
              <img
                src="@/app/ui/assets/svg/coin-red.svg"
                class="w-11 max-w-none"
                alt="coin-red"
              />
              <p class="ml-1">{{ balance }}</p>
              <div class="relative flex flex-row items-center rounded-full text-12px xxl:text-14px ml-1">
                <img
                  :src="isopenTooltipBalanceAvailable 
                    ? require('@/app/ui/assets/svg/information-circle-red.svg') 
                    : require('@/app/ui/assets/svg/information-circle.svg')"
                  class="w-5 cursor-pointer"
                  @mouseenter="() => openTooltipBalanceAvailable(true)"
                  @mouseleave="() => openTooltipBalanceAvailable(false)"
                  alt="warning"
                />
                <Tooltip
                  v-if="isopenTooltipBalanceAvailable"
                  title="Saldo Tersedia "
                  message="Saldo Tersedia merupakan saldo yang digunakan untuk transaksi STT"
                  style="width: 300px; left: 110%; top: -75%"
                  @mouseenter="() => openTooltipBalanceAvailable(true)"
                  @mouseleave="() => openTooltipBalanceAvailable(false)"
                />
              </div>
              <div
                v-show="showBalanceWarning"
                v-if="dataProfile.account_type_detail !== null"
                class="relative flex flex-row rounded-full px-2 text-12px xxl:text-14px ml-3"
                :class="`${
                  balanceWarning
                    ? 'bg-yellow-lp-200 text-yellow-lp-100'
                    : 'bg-red-lp-600 text-red-lp-500'
                }`"
              >
                <p>{{ $t(balanceWarningMessage.replace("Anda ", "")) }}</p>
                <img
                  :src="
                    balanceWarning
                      ? require('@/app/ui/assets/svg/exclamation-circle-solid-yellow.svg')
                      : require('@/app/ui/assets/svg/exclamation-circle-solid.svg')
                  "
                  class="w-4 ml-2 cursor-pointer"
                  @mouseenter="() => openTooltip(true)"
                  @mouseleave="() => openTooltip(false)"
                  alt="warning"
                />
                <Tooltip
                  v-if="isOpenTooltip && dataProfile.account_type_detail !== null"
                  :title="$t(balanceWarningMessage)"
                  :message="$t('Lakukan pengisian saldo sekarang juga. Pastikan saldo Anda tersedia sebelum melakukan aktivitas pengiriman.')"
                  style="width: 300px; left: 110%; top: -75%"
                  @mouseenter="() => openTooltip(true)"
                  @mouseleave="() => openTooltip(false)"
                />
              </div>
            </div>
          </div>

          <div class="flex flex-col gap-x-3 px-2" v-if="!accountIsForeign">
            <p class="font-montserrat font-normal text-12px xxl:text-14px text-gray-lp-600">Saldo Deposit</p>
            <div class="flex flex-row items-center">
              <img
                src="@/app/ui/assets/svg/cash.svg"
                class="w-12 max-w-none"
                alt="coin-red"
              />
              <p class="text-red-lp-500 ml-1">{{ balanceDeposit }}</p>
              <div class="relative flex flex-row rounded-full text-12px xxl:text-14px ml-1">
                <img
                  :src="isopenTooltipBalanceDeposit 
                    ? require('@/app/ui/assets/svg/information-circle-red.svg')
                    : require('@/app/ui/assets/svg/information-circle.svg')"
                  class="w-5 cursor-pointer"
                  @mouseenter="() => openTooltipBalanceDeposit(true)"
                  @mouseleave="() => openTooltipBalanceDeposit(false)"
                  alt="warning"
                />
                <Tooltip
                  v-if="isopenTooltipBalanceDeposit"
                  title="Saldo Deposit "
                  message="Saldo Deposit merupakan uang jaminan saat pembuatan akun Mitra POS baru dan tidak dapat diuangkan sampai penutupan Mitra POS"
                  style="width: 300px; left: 110%; top: -75%"
                  @mouseenter="() => openTooltipBalanceDeposit(true)"
                  @mouseleave="() => openTooltipBalanceDeposit(false)"
                />
              </div>
            </div>
          </div>

          <div class="flex flex-col gap-x-3 px-2" v-if="!accountIsForeign">
            <p class="font-montserrat font-normal text-12px xxl:text-14px text-gray-lp-600 mb-2">Tier Level</p>
            <div class="flex flex-row items-center">
              <div class="flex flex-row items-center" v-if="level?.title">
                <img :src="require(`@/app/ui/assets/svg/level/${level?.icon}.svg`)" alt="level" />
                <div :class="`pl-2 text-24px font-bold text-${level?.color}`">
                  {{ level?.title }}
                </div>
                <div class="relative flex flex-row rounded-full text-12px xxl:text-14px ml-1">
                  <img
                    :src="isopenTooltipLevel 
                      ? require('@/app/ui/assets/svg/information-circle-red.svg')
                      : require('@/app/ui/assets/svg/information-circle.svg')"
                    class="w-5 cursor-pointer"
                    @mouseenter="() => openTooltipLevel(true)"
                    @mouseleave="() => openTooltipLevel(false)"
                    alt="warning"
                  />
                  <Tooltip
                    v-if="isopenTooltipLevel"
                    title="Tiering POS"
                    :message="levelTooltip"
                    style="width: 300px; left: 110%; top: -75%"
                    @mouseenter="() => openTooltipLevel(true)"
                    @mouseleave="() => openTooltipLevel(false)"
                  />
                </div>
              </div>
              <div class="flex flex-row" v-else>-</div>
            </div>
          </div>
        </div>
        <div class="flex flex-row gap-x-3 justify-end mt-4">
          <div v-if="accountIsForeign" class="bg-blue-lp-100 border p-4 rounded flex flex-row">
            <img
              src="@/app/ui/assets/svg/topup-white-admin.svg"
              class="w-6 max-w-none"
              alt="coin-red"
            />
            <div class="text-12px text-white mt-1 ml-2 font-normal">
              You can top up your balance via Admin
            </div>
          </div>
          <lp-button
            v-if="isEnableTopUp"
            :disabled="false"
            title="Topup"
            textColor="white"
            iconLeft="topup-white"
            @click="openModalTopup"
          />
          <lp-button
            v-if="isWithdrawDetail"
            title=""
            textColor="white"
            :color="isDisableWithdraw ? 'gray-lp-600' : 'red-lp-100'"
            :iconLeft="isDisableWithdraw ? 'withdraw-gray' : 'withdraw-red'"
            :disabled="isDisableWithdraw"
            @click="openModalWithdraw"
            outline
          />
        </div>
      </div>
    </div>
    <EmptyState
      v-if="
        !startDate &&
          !endDate &&
          !isLoading &&
          !valueSelect.value &&
          !search &&
          !transactionList.length
      "
      customMessage="Oops.. Belum ada data yang dapat ditampilkan"
    />
    <div v-else class="overflow-auto">
      <TableV2
        :columns="columns"
        :data="transactionList"
        :loading="isLoading"
        v-model:pagination="pagination"
        :totalColumnFreeze="0"
        :isRightFreeze="true"
        pinnedSubstractHeight="382px"
        @request="fetchTransactionList"
        :errorCause="errorCause"
        :onTryAgain="fetchTransactionList"
        shadowYStart="370"
        showRightShadow
        autoHeight
        paginationWidth="w-full"
        :isThereIsBottonWidget="isReportDownload"
      />
    </div>
  </div>
  <modal-topup :onClose="closeModalTopup" v-if="isOpenModalTopup">
  </modal-topup>
  <modal-form-topup-manual />
  <modal-list-topup-history v-if="isShowTransactionHistory" />
  <modal-detail-topup-manual v-if="isShowTopupManualDetail" />
  <modal-withdraw :onClose="closeModalWithdraw" v-if="isOpenModalWithdraw" />
  <ModalDownloadMutation
    v-model="isModalDownloadMutation"
    v-if="isModalDownloadMutation"
    apiVersion="v2"
  />
  <Modal
    v-show="isModalSuccessDownloadMutation"
    :onSubmit="() => setModalSuccess(false)"
    title="Download Saldo Mutasi Berhasil"
    message=""
    image="image-modal-success"
    textSuccess="Ok"
    class="px-8"
  />
  <DownloadRequest />
</template>
<script lang="ts">
import { defineAsyncComponent } from "vue";
import { Options, Vue } from "vue-class-component";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import debounce from "lodash/debounce";
import dateToDateString from "@/app/infrastructures/misc/common-library/DateToDateString";
import dateToTime from "@/app/infrastructures/misc/common-library/DateToTime";
import ellipsisString from "@/app/infrastructures/misc/common-library/EllipsisString";
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { TransactionListData } from "@/domain/entities/Balance";
import { BalanceTransactionControllers } from "@/app/ui/controllers/BalanceTransactionControllers";
import {
  BalanceTransactionType,
  TransactionTypeGober
} from "@/domain/entities/BalanceTransaction";
import DownloadRequest from "@/app/ui/components/widget-download-request/index.vue";
import { BalanceMinusPenaltyController } from "@/app/ui/controllers/BalanceMinusPenaltyController";
const ModalWithdraw = defineAsyncComponent({
  loader: () => import("@/app/ui/views/balance/component/modal-withdraw.vue")
});
const ModalTopup = defineAsyncComponent({
  loader: () => import("@/app/ui/views/balance/component/modal-topup.vue")
});
const ModalFormTopupManual = defineAsyncComponent({
  loader: () =>
    import("@/app/ui/views/balance/component/modal-form-topup-manual.vue")
});
const ModalDetailTopupManual = defineAsyncComponent({
  loader: () =>
    import("@/app/ui/views/balance/component/modal-detail-topup-manual.vue")
});
const ModalListTopupHistory = defineAsyncComponent({
  loader: () =>
    import("@/app/ui/views/balance/component/modal-list-topup-history.vue")
});
const ModalDownloadMutation = defineAsyncComponent({
  loader: () =>
    import("@/app/ui/views/balance/component/modal-download-mutation.vue")
});
import { BalancePenaltyNotification } from "@/domain/entities/BalanceMinusPenalty";
import replaceDoubleBraces from "@/app/infrastructures/misc/common-library/ReplaceDoubleBraches";
import {
  ConvertObjectCamelToSnakeCase,
  formatDate
} from "@/app/infrastructures/misc/Utils";
import { FlagsPermissionSaldo } from "@/feature-flags/flags-permission-saldo";
import { FlagsPermissionTopUpManual } from '@/feature-flags/flags-permission-topup-manual';
import levelingPartner from "@/app/infrastructures/misc/common-library/LevelingPartner"
import levelTooltip from "@/app/infrastructures/misc/common-library/LevelTooltip";

@Options({
  components: {
    Tooltip,
    ModalTopup,
    ModalFormTopupManual,
    ModalListTopupHistory,
    ModalDetailTopupManual,
    ModalWithdraw,
    ModalDownloadMutation,
    DownloadRequest
  },
  computed: {
    isWithdrawDetail() {
      return (
        FlagsPermissionSaldo.permission_saldo_withdraw_view_detail.isEnabled() &&
        FlagsPermissionSaldo.permission_saldo_withdraw_request_detail.isEnabled()
      );
    },
    isEnableTopUp() {
      return FlagsPermissionTopUpManual.permission_topup_manual_enable.isEnabled();
    }
  }
})
export default class TransactionList extends Vue {
  async created() {
    BalanceController.initTransactionList();
    this.fullOptions = await BalanceTransactionControllers.getBalanceTransactionType(
      "v1"
    );
  }
  async mounted() {
    this.getBalancePenaltyNotification();
  }

  balanceNotification = new BalancePenaltyNotification();
  get isBalancePenaltyNotification(): boolean {
    const minus = BalanceController.balanceData.walletBalance < 0;
    const partnerIsCod =
      AccountController.accountData.account_type_detail?.partnerIsCodDelivery;
    return minus && partnerIsCod;
  }
  async getBalancePenaltyNotification() {
    if (this.isBalancePenaltyNotification) {
      const response = await BalanceMinusPenaltyController.getBalancePenaltyNotification();
      if (response.data) {
        const dateTime = (response.data as BalancePenaltyNotification)
          .npDueDate;
        const date = formatDate(dateTime, "DD MMMM YYYY");
        const time = formatDate(dateTime, "HH:mm");
        const styles: { [x: string]: string } = {
          info: "border-yellow-lp-300 bg-yellow-lp-400 text-chocolate-lp-300",
          alert: "border-yellow-lp-1100 bg-red-lp-50 text-red-lp-100"
        };
        this.balanceNotification = new BalancePenaltyNotification({
          ...response.data,
          npMessageSecond: replaceDoubleBraces(
            response.data.npMessageSecond,
            ConvertObjectCamelToSnakeCase({
              npBalance: this.balance,
              npDueDate: `${date}, Jam ${time}`
            })
          ),
          npStyles: styles[(response.data as BalancePenaltyNotification).npType]
        });
      }
    }
  }

  get balanceData() {
    return BalanceController.balanceData;
  }

  get dataProfile() {
    return AccountController.accountData;
  }

  get isOpenModalTopup() {
    return BalanceController.isOpenModalTopup;
  }

  openModalTopup() {
    return BalanceController.setOpenModalTopup(true);
  }

  closeModalTopup() {
    return BalanceController.setOpenModalTopup(false);
  }

  get balance() {
    return formatPrice(BalanceController.balanceData.walletBalance);
  }

  get showBalanceWarning() {
    return (
      BalanceController.balanceData.walletBalance <=
      this.dataProfile.limit_rule_min_balance +
        this.dataProfile.limit_rule_limit_border
    );
  }

  get balanceWarning() {
    return (
      BalanceController.balanceData.walletBalance <=
        this.dataProfile.limit_rule_min_balance +
          this.dataProfile.limit_rule_limit_border &&
      BalanceController.balanceData.walletBalance >=
        this.dataProfile.limit_rule_min_balance
    );
  }

  get balanceWarningMessage() {
    if (this.balanceWarning) {
      return "Saldo Anda mendekati limit";
    }
    return BalanceController.balanceData.walletBalance <
      this.dataProfile.limit_rule_min_balance
      ? "Saldo Anda dibawah limit"
      : "Saldo Anda mencapai limit";
  }

  get isDisableWithdraw() {
    return (
      BalanceController.balanceData.walletBalance <
        this.dataProfile.limit_rule_min_balance ||
      this.dataProfile.account_type === "client"
    );
  }

  //tooltip
  isOpenTooltip = false;
  openTooltip = debounce((val: boolean) => {
    this.isOpenTooltip = val;
  }, 50);

  // search
  get search() {
    return BalanceController.search;
  }
  onSearch(value: string) {
    BalanceController.setSearch(value);
    BalanceController.setFirstPage();
    this.fetchTransactionList();
  }

  clearSearch() {
    BalanceController.setSearch("");
    BalanceController.setFirstPage();
    this.fetchTransactionList();
  }

  // select
  fullOptions = new TransactionTypeGober();
  isOpenSelect = false;
  get options() {
    if (this.dataProfile.account_type === "client") {
      return [
        new BalanceTransactionType({
          name: "Semua",
          value: ""
        }),
        ...this.fullOptions.balanceClient
      ];
    }
    return [
      new BalanceTransactionType({
        name: "Semua",
        value: ""
      }),
      ...this.fullOptions.balancePos
    ];
  }
  get valueSelect() {
    return BalanceController.filter;
  }
  onSelect(value: any) {
    if (value.name === this.valueSelect.name) {
      BalanceController.setFilter({ name: "", value: "" });
    } else {
      BalanceController.setFilter(value);
    }
    BalanceController.setFirstPage();
    this.fetchTransactionList();
  }

  // time range picker
  minDate: any = null;
  maxDate: any = null;
  tempStartDate: any = null;
  tempEndDate: any = null;
  isStartDate = true;
  setDay(day: any) {
    if (this.isStartDate) {
      this.tempStartDate = this.startDate;
      this.tempEndDate = this.endDate;
      BalanceController.setStartDate(null);
      BalanceController.setEndDate(null);
      this.minDate = new Date(
        new Date(day.id).setDate(new Date(day.id).getDate() - 89)
      );
      this.maxDate = new Date(
        new Date(day.id).setDate(new Date(day.id).getDate() + 89)
      );
      this.isStartDate = false;
    } else {
      this.endDate && (this.isStartDate = true);
    }
  }

  cancelRangePick() {
    if (!this.isStartDate) {
      this.minDate = null;
      this.maxDate = null;
      this.isStartDate = true;
      BalanceController.setStartDate(this.tempStartDate);
      BalanceController.setEndDate(this.tempEndDate);
      this.tempStartDate = null;
      this.tempEndDate = null;
    }
  }

  get startDate() {
    return BalanceController.startDate;
  }

  get endDate() {
    return BalanceController.endDate;
  }

  setDateRange(value: Array<any>) {
    this.minDate = null;
    this.maxDate = null;
    BalanceController.setStartDate(value[0]);
    BalanceController.setEndDate(value[1]);
    value[0] && value[1] && BalanceController.setFirstPage();
    value[0] && value[1] && this.fetchTransactionList();
  }

  // table
  get transactionList() {
    return BalanceController.transactionList.data;
  }

  get pagination() {
    return BalanceController.transactionList.pagination;
  }

  fetchTransactionList() {
    BalanceController.fetchTransactionList("v1");
  }

  get isError() {
    return BalanceController.isError;
  }

  get errorCause() {
    return BalanceController.errorCause;
  }

  get isLoading() {
    return BalanceController.isLoading;
  }

  get isShowTransactionHistory() {
    return BalanceController.showTopupTransactionHistory;
  }

  get isShowTopupManualDetail() {
    return BalanceController.isShowRequestTopupManualDetail;
  }

  columns = [
    {
      name: "ID Transaksi Genesis",
      styleHead: "text-black-lp-300 w-56 text-left whitespace-no-wrap",
      render: (item: TransactionListData) => {
        return `<div class="text-black-lp-300 capitalize text-left break-all">${item.pgTrxNo}</div>`;
      }
    },
    {
      name: "No. STT",
      styleHead: "text-black-lp-300 w-40 text-left whitespace-no-wrap",
      render: (item: TransactionListData) => {
        return `<div class="text-black-lp-300 capitalize text-left">${
          item.pgTrxSttNo ? item.pgTrxSttNo : "-"
        }</div>`;
      }
    },
    {
      name: "Tipe",
      styleHead: "text-black-lp-300 w-40 text-left whitespace-no-wrap",
      render: (item: TransactionListData) => {
        return `<div class="text-black-lp-300 capitalize text-left break-words">${item.pgTrxType.replace(
          /_/g,
          " "
        )}</div>`;
      }
    },
    {
      name: "Aktivitas",
      styleHead: "text-black-lp-300 w-20 text-left whitespace-no-wrap",
      render: (item: TransactionListData) => {
        return `<div class="text-black-lp-300 capitalize overflow-ellipsis text-left">${item.pgTrxActivity}</div>`;
      }
    },
    {
      name: "Jumlah",
      styleHead: "text-black-lp-300 w-40 text-left whitespace-no-wrap",
      render: (item: TransactionListData) => {
        return `<div class=" capitalize flex flex-col"><div class="font-medium text-left ${
          item.pgTrxActivity === "credit"
            ? "text-green-lp-100"
            : "text-red-lp-500"
        }">${item.pgTrxActivity === "credit" ? "+" : "-"}${formatPrice(
          item.pgTrxAmount
        )}</div></div>`;
      }
    },
    {
      name: "Saldo Terakhir",
      styleHead: "text-black-lp-300 w-60 text-left whitespace-no-wrap",
      render: (item: TransactionListData) => {
        return `<div class="font-medium text-left">${formatPrice(
          item.pgTrxLastBalance
        )}</div>`;
      }
    },
    {
      name: "Tanggal Transaksi",
      styleHead: "text-black-lp-300 w-40 text-left whitespace-no-wrap",
      render: (item: TransactionListData) => {
        return `<div class="text-black-lp-300 capitalize overflow-ellipsis text-left">${this.formatDate(
          item.pgTrxCreatedAt
        )}</div>`;
      }
    },
    {
      name: "Catatan",
      styleHead: "text-black-lp-300 w-56 text-left whitespace-no-wrap",
      render: (item: TransactionListData) => {
        return `<div class="text-black-lp-300 capitalize text-left break-all">${
          item.pgTrxNote ? ellipsisString(item.pgTrxNote, 20) : "-"
        }</div>`;
      },
      vtooltip: (item: TransactionListData) =>
        item.pgTrxNote?.length > 20 ? item.pgTrxNote : ""
    },
    {
      name: "Nama Bank",
      styleHead: "text-black-lp-300 w-32 text-left whitespace-no-wrap",
      render: (item: TransactionListData) => {
        return `<div class="text-black-lp-300 capitalize text-left break-words">${
          item.pgTrxBeneficiaryBank ? item.pgTrxBeneficiaryBank : "-"
        }</div>`;
      }
    },
    {
      name: "Nama Rekening",
      styleHead: "text-black-lp-300 w-40 text-left whitespace-no-wrap",
      render: (item: TransactionListData) => {
        return `<div class="text-black-lp-300 capitalize break-words text-left">${
          item.pgTrxBeneficiaryName ? item.pgTrxBeneficiaryName : "-"
        }</div>`;
      }
    },
    {
      name: "No. Rekening",
      styleHead: "text-black-lp-300 w-40 text-left whitespace-no-wrap",
      render: (item: TransactionListData) => {
        return `<div class="text-black-lp-300 capitalize overflow-ellipsis text-left">${
          item.pgTrxBeneficiaryAccount ? item.pgTrxBeneficiaryAccount : "-"
        }</div>`;
      }
    },
    {
      name: "Genesis Referensi ID",
      styleHead: "text-black-lp-300 w-52 text-left whitespace-no-wrap",
      render: (item: TransactionListData) => {
        return `<div class="text-black-lp-300 capitalize break-all text-left">${
          item.pgTrxRefNo ? item.pgTrxRefNo : "-"
        }</div>`;
      }
    },
    {
      name: "Status",
      styleHead: "text-black-lp-300 w-24 text-left whitespace-no-wrap",
      render: (item: TransactionListData) => {
        const trxStatusHandled = this.handleTrxStatus(item.pgTrxStatus);
        return `<div class="capitalize overflow-ellipsis text-left flex flex-row gap-x-1 font-medium
         ${this.handleClassTextColorTrxStatus(trxStatusHandled)}">
            ${this.handleImgTrx(trxStatusHandled)}
            ${trxStatusHandled}
          </div>`;
      }
    }
  ];
  handleImgTrx(status: string) {
    if (status === "success") {
      return `<img class="w-3 max-w-none" src="${require("@/app/ui/assets/svg/status-success.svg")}" />`;
    }
    if (status === "failed") {
      return `<img class="w-3 max-w-none" src="${require("@/app/ui/assets/svg/status-failed.svg")}" />`;
    }
    return `<img class="w-3 max-w-none" src="${require("@/app/ui/assets/svg/status-request.svg")}" />`;
  }
  handleClassTextColorTrxStatus(status: string) {
    if (status === "success") {
      return "text-green-lp-100";
    }
    return status === "failed" ? "text-red-lp-750" : "text-yellow-lp-100";
  }
  handleTrxStatus(status: string) {
    status = status.toLowerCase();
    if (status === "approved") {
      return "success";
    }
    if (status === "rejected") {
      return "failed";
    }
    return status;
  }

  formatDate(date: string) {
    return `${dateToDateString(date)}, ${dateToTime(date)}`;
  }

  // modal withdraw
  isOpenModalWithdraw = false;
  openModalWithdraw() {
    if (this.isDisableWithdraw) {
      return;
    }
    this.isOpenModalWithdraw = true;
  }
  closeModalWithdraw() {
    this.isOpenModalWithdraw = false;
  }

  onModalDownload() {
    this.setModalDownloadMutation(true);
  }

  setModalDownloadMutation(boolean: boolean) {
    BalanceController.setModalDownloadMutation(boolean);
  }

  setModalSuccess(boolean: boolean) {
    BalanceController.setModalSuccess(boolean);
  }

  get isModalSuccessDownloadMutation() {
    return BalanceController.modalSuccess;
  }

  get isModalDownloadMutation() {
    return BalanceController.modalDownloadMutation;
  }

  get showTopupUploadForm() {
    return BalanceController.showTopupUploadForm;
  }

  get isReportDownload() {
    return true;
  }

  get accountIsForeign() {
    return AccountController.accountData.accountIsForeign;
  }

  get balanceDeposit() {
    return formatPrice(AccountController.accountData.account_type_detail.partnerPosSaldoDeposit)
  }

  get level() {
    return levelingPartner(AccountController.accountData.account_type_detail.partnerPosTieringLevel);
  }

  get levelTooltip() {
    return levelTooltip(AccountController.accountData.account_type_detail.partnerPosTieringLevel)?.message;
  }

  isopenTooltipBalanceDeposit = false;
  openTooltipBalanceDeposit = debounce((val: boolean) => {
    this.isopenTooltipBalanceDeposit = val;
  }, 50);

  isopenTooltipBalanceAvailable = false;
  openTooltipBalanceAvailable = debounce((val: boolean) => {
    this.isopenTooltipBalanceAvailable = val;
  }, 50);

  isopenTooltipLevel = false;
  openTooltipLevel = debounce((val: boolean) => {
    this.isopenTooltipLevel = val;
  }, 50);
}
</script>
<style scoped>
.shadow-balance {
  box-shadow: 0px 1px 4px rgba(26, 20, 33, 0.15);
}

.balance-list ::v-deep(.select-status) {
  max-width: 14rem;
  margin-right: 16px;
}

.balance-list ::v-deep(.time-range-picker-content) {
  transform: scale(0.8);
  top: 20px;
  left: -63px;
}

.balance-list ::v-deep(#time-range-picker) {
  width: 269px;
}

.balance-list ::v-deep(.select) {
  max-height: calc(calc(100vh / var(--viewport-scale)) - 355px);
  overflow-y: auto;
}

.balance-list ::v-deep(.select::-webkit-scrollbar) {
  background: transparent;
  width: 4px;
  left: -10px;
}
.balance-list ::v-deep(.select::-webkit-scrollbar-track) {
  background: transparent;
}
.balance-list ::v-deep(.select::-webkit-scrollbar-thumb) {
  width: 3px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.balance-list ::v-deep(.select::-webkit-scrollbar-corner) {
  background-color: transparent;
}

.download-mutasi ::v-deep(button) {
  background-color: white;
}

.balance-list ::v-deep(#table-key) {
  margin-top: 0;
}
@media only screen and (max-width: 1366px) {
  .balance-list ::v-deep(.time-range-picker-content) {
    top: calc(0.866 * calc(100vh / var(--viewport-scale)) - 560px);
  }
}
</style>
