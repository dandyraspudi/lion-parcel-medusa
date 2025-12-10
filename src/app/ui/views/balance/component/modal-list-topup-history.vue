<template>
  <Dialog
    :modelValue="isShowTransactionHistory"
    :persistent="true"
    :title="`Riwayat Transaksi Top Up`"
    class="topup-manual-detail"
    @update:modelValue="
      () => {
        showModalRequestTopupManualList(false);
        resetFilterStatus('');
      }
    "
  >
    <div style="width: 1164px; max-width: 80vw; height: 80vh" class="relative">
      <div class="sm:mx-4 sm:my-4 flex flex-col sm:flex-row gap-y-2">
        <Select
          :dataSelect="statusData"
          :onOpenSelect="onOpenStatusSelect"
          :onCloseSelect="onCloseStatusSelect"
          :onChooseSelect="onSelectStatus"
          :value="statusName"
          :isOpenMenu="statusSelect"
          isDefaultBlack
          class="text-12px xxl:text-14px z-20"
          style="width: 14rem"
          :longTrim="30"
        />
        <time-range-picker @select="setPeriode" default="30 hari terakhir" />
      </div>
      <EmptyState
        v-if="transactionHistoryList.length === 0 && firstRequest && !isLoading"
        customMessage="Oops.. Belum ada data yang dapat ditampilkan"
      />
      <div v-else class="pb-2 overflow-auto md:px-4" style="height : 60vh">
        <TableV2
          :columns="columns"
          :data="transactionHistoryList"
          :loading="isLoading"
          @request="fetchTransactionHistoryList"
          :errorCause="errorCause"
          isDetailAble
          @click="onClickRow"
          v-model:pagination="pagination"
          paginationWidth="w-7/8"
          pinnedSubstractHeight="270px"
          :isRightFreeze="true"
          :totalColumnFreeze="isMobile ? 0 : 2"
          :totalPercentFreeze="20"
        />
      </div>
    </div>
  </Dialog>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import ellipsisString from "@/app/infrastructures/misc/common-library/EllipsisString";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";
import formatPriceRP from "@/app/infrastructures/misc/common-library/FormatPriceRP";
import { TransactionHistoryData } from "@/domain/entities/Balance";
import { ALLOWED } from "@/app/infrastructures/misc/RolePermission";

@Options({
  computed: {
    ableToViewDetail() {
      return checkRolePermission(ALLOWED);
    }
  }
})
export default class ModalListTopupHistory extends Vue {
  created() {
    this.initDataTable();
  }

  initDataTable() {
    BalanceController.initDataTableTransactionHistoryList();
  }

  fetchTransactionHistoryList() {
    BalanceController.fetchTransactionHistoryList();
  }

  get isMobile() {
    return window.screen.width < 768;
  }

  get firstRequest() {
    return BalanceController.firstRequest;
  }

  get transactionHistoryList() {
    return BalanceController.transactionHistoryList.data;
  }

  get isLoading() {
    return BalanceController.isLoading;
  }

  get errorCause() {
    return BalanceController.errorCause;
  }

  get pagination() {
    return BalanceController.transactionHistoryList.pagination;
  }

  onClose() {
    BalanceController.setShowTopupTransactionHistory(false);
  }

  // Filter Status
  statusName = "";
  statusData = [
    { name: "Semua Status", value: "" },
    { name: "Pending", value: "pending" },
    { name: "Verified", value: "verified" },
    { name: "Approved", value: "approved" },
    { name: "Rejected", value: "rejected" },
    { name: "Verification Rejected", value: "verification_rejected" }
  ];

  statusSelect = false;

  onOpenStatusSelect() {
    this.statusSelect = true;
  }

  onCloseStatusSelect() {
    this.statusSelect = false;
  }
  onSelectStatus(name: string, value: string) {
    this.statusName = name;
    this.onCloseStatusSelect();
    BalanceController.setStatus(value);
    this.fetchTransactionHistoryList();
  }

  resetFilterStatus(value: string) {
    BalanceController.setStatus(value);
  }

  // filter date
  get periodeStart() {
    return BalanceController.periodeStart;
  }

  get periodeEnd() {
    return BalanceController.periodeEnd;
  }

  setPeriode(value: Array<any>) {
    BalanceController.setPeriodeStart(value[0]);
    BalanceController.setPeriodeEnd(value[1]);
    value[0] && value[1] && this.fetchTransactionHistoryList();
  }

  get columns() {
    return [
      {
        name: "ID",
        styleHead: "w-100px text-left pt-4 text-xs md:text-base",
        render: (item: TransactionHistoryData) => {
          return `<div class="overflow-ellipsis text-left">${item.id}</div>`;
        }
      },
      {
        name: "Genesis Transaksi ID",
        styleHead: "w-400px text-left pt-4 text-xs md:text-base",
        render: (item: TransactionHistoryData) => {
          return `<div class="overflow-ellipsis text-left">${
            item.genesisTransactionId === "" ? "-" : item.genesisTransactionId
          }</div>`;
        }
      },
      {
        name: "Jumlah Top Up",
        styleHead: "w-52 text-left whitespace-nowrap pt-4 text-xs md:text-base",
        render: (item: TransactionHistoryData) => {
          return `<div class="overflow-ellipsis text-left text-green-lp-100">${formatPriceRP(
            item.totalAmount
          )}</div>`;
        }
      },
      {
        name: "Nama Bank",
        styleHead: "w-64 text-left whitespace-nowrap pt-4 text-xs md:text-base",
        render: (item: TransactionHistoryData) => {
          return `<div class="overflow-ellipsis text-left">${item.bankName}</div>`;
        }
      },
      {
        name: "Nama Rekening",
        styleHead: "w-52 text-left whitespace-nowrap pt-4 text-xs md:text-base",
        render: (item: TransactionHistoryData) => {
          return `<div class="overflow-ellipsis text-left">${item.accountName}</div>`;
        }
      },
      {
        name: "No. Rekening",
        styleHead: "w-64 text-left whitespace-nowrap pt-4 text-xs md:text-base",
        render: (item: TransactionHistoryData) => {
          return `<div class="overflow-ellipsis text-left">${item.accountNumber}</div>`;
        }
      },
      {
        name: "Tanggal Transaksi",
        styleHead: "w-52 text-left whitespace-nowrap pt-4 text-xs md:text-base",
        render: (item: TransactionHistoryData) => {
          return `<div class="flex flex-col"><div class="overflow-ellipsis text-left">${formatDateWithoutTime(
            item.createdAt
          )}</div>
          <div class="truncate text-gray-lp-600 w-32">${
            item.createdBy
          }</div></div>`;
        }
      },
      {
        name: "Status",
        styleHead: "w-36 text-left whitespace-nowrap text-xs md:text-base",
        render: (item: TransactionHistoryData) => {
          let style = "";
          switch (item.status.toLowerCase()) {
            case "approved":
              style = "text-green-lp-100 bg-green-lp-300";
              break;
            case "rejected":
            case "verification_rejected":
              style = "text-red-lp-500 bg-red-lp-600";
              break;
            case "pending":
              style = "text-gray-lp-500 bg-gray-lp-400";
              break;

            default:
              style = "text-yellow-lp-100 bg-yellow-lp-200";
              break;
          }
          return `<div class="capitalize overflow-ellipsis rounded-xl px-2 py-0 text-left font-medium ${style}">
              ${item.status.split("_").join(" ")}
            </div>`;
        }
      },
      {
        name: "Alasan Penolakan",
        styleHead:
          "w-44 lg:w-400px text-left whitespace-nowrap text-xs md:text-base",
        render: (item: TransactionHistoryData) => {
          return `<div class="overflow-ellipsis text-left">${
            item.rejectedReason === ""
              ? "-"
              : ellipsisString(item.rejectedReason, 66)
          }</div>`;
        }
      }
    ];
  }

  onClickRow(item: any) {
    BalanceController.setTopupManualIdToDetail(item.id);
    BalanceController.setShowTopupTransactionHistory(false);
    BalanceController.setShowRequestTopupManualDetail(true);
  }

  get isShowTransactionHistory() {
    return BalanceController.showTopupTransactionHistory;
  }
  showModalRequestTopupManualList(val: boolean) {
    BalanceController.setShowTopupTransactionHistory(val);
  }
}
</script>

<style>
ol {
  list-style-type: decimal;
}
#snackbar {
  visibility: hidden;
  font-family: "Poppins", sans-serif;
  width: 7%;
  color: #ffffff;
  text-align: center;
  border-radius: 5px;
  padding: 10px;
  position: fixed;
  z-index: 1;
  background-color: #4d4d4d;
  bottom: 60px;
  left: 75%;
  font-weight: 600;
  font-size: 14px;
}

#snackbar.show {
  visibility: visible;
  -webkit-animation: fadein 1s alternate;
  animation: fadein 1s alternate;
}

@-webkit-keyframes fadein {
  from {
    bottom: 0;
    opacity: 0;
  }
  to {
    bottom: 60px;
    opacity: 1;
  }
}
.body-height {
  max-height: 80vh;
}

@keyframes fadein {
  from {
    bottom: 0;
    opacity: 0;
  }
  to {
    bottom: 60px;
    opacity: 1;
  }
}
</style>
