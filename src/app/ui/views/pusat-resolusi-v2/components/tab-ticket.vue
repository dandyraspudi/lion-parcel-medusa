<template>
  <div class="bg-white w-full rounded-xl p-4 mx-4 my-4">
    <div v-if="!isInternal">
      <div
        v-if="loading"
        class="flex gap-x-6 text-16px border-b border-gray-lp-400 pb-1"
      >
        <Skeleton height="1.5rem" width="128px" />
        <Skeleton height="1.5rem" width="128px" />
        <Skeleton height="1.5rem" width="128px" />
      </div>
      <div
        v-else
        class="flex gap-x-6 text-16px border-b border-gray-lp-400 justify-between"
      >
        <div class="flex items-center gap-x-6 ">
          <button
            v-for="tab in tabs"
          :key="tab.name"
          @click="changeTabs(tab.name)"
          :class="
            `pb-2 font-medium flex gap-1 items-center hover:text-red-lp-100 focus:outline-none ${
              isTabActive(tab.name)
                ? 'text-red-lp-100 font-semibold border-b-2 border-red-lp-100'
                : 'text-gray-lp-600'
            }`
          "
          :id="tab.id"
          style="height: 30px;"
        >
          {{ tab.title }}
          <img
            v-if="tab.isNotif"
            src="@/app/ui/assets/svg/ics_f_chat_warning.svg"
            class="w-3.5"
            :id="tab.idNotif"
          />
          </button>
        </div>
        <div
          class="text-14px text-red-lp-100 font-semibold cursor-pointer mx-4 flex gap-x-2 items-center"
          @click="getListTicket"
        >
          <img src="@/app/ui/assets/svg/reload-red.svg" class="w-3 h-3" />
          Refresh
        </div>
      </div>
    </div>

    <!-- filter ticket -->
    <section class="flex justify-between items-center">
      <div class="py-2.5 flex items-center gap-2">
        <div v-if="!isInternal">
        <template v-for="(item, key) in filterButtons" :key="key">
          <Skeleton
            v-if="loading && item.showButton"
            height="1.5rem"
            width="128px"
          />
          <button
            v-else-if="item.showButton"
            :class="[
              'rounded-md leading-tight px-4 mx-2 align-middle font-semibold text-xs border h-8',
              filter[item.flag]
                ? 'text-red-lp-100 bg-red-lp-50 border-pink-lp-300'
                : 'text-gray-lp-300 bg-white',
            ]"
            style="cursor:pointer;"
            @click="filterTicket(item.type)"
          >
            <span>{{ `${item.label} (${filter[item.countKey]})` }}</span>
          </button>
        </template>
        </div>

        <!-- filter -->
        <advanced-filter
          ref="advancedFilter"
          id="pusat-resolusi-v2-filter"
          isButtonApply
          showChevron
          showCountFilter
          isSeparateContent
          widthSeparateContent="330px"
          customMaxHeightSeparateContent="60vh"
          customWidthSeparateContent="w-110px"
          :addSumFilter="filterLength"
          :customTitleFilter="
            filterLength ? 'text-red-lp-100 font-semibold' : ''
          "
          :customFilterButton="
            filterLength
              ? 'bg-red-lp-50 border border-pink-lp-300'
              : 'bg-white border border-gray-lp-400'
          "
        >
          <template #custom-filter>
            <div class="relative">
              <div
                class="flex flex-row justify-between border-b py-3 px-4 font-medium text-14px"
              >
                <p class="font-montserrat text-gray-lp-300">
                  Filter
                </p>
                <p
                  :class="
                    `${
                      disableFilterButton
                        ? 'text-gray-lp-800'
                        : 'text-red-lp-100 cursor-pointer'
                    }`
                  "
                  @click="disableFilterButton ? null : resetFilter()"
                >
                  Reset
                </p>
              </div>
              <div class="flex flex-col gap-y-4 p-4 border-b text-gray-lp-300">
                <p class="text-sm font-medium">
                  Kategori
                </p>
                <custom-dropdown placeholder="Pilih kategori">
                  <div class="pl-2.5 py-2">
                    <div
                      v-for="(category, index) in listCategory"
                      :key="index"
                      class="p-field-checkbox mt-1 flex items-center gap-2.5"
                    >
                      <Checkbox
                        :name="`category-${category.value}`"
                        :id="category.value"
                        :value="category.value"
                        v-model="filter.category"
                      />
                      <div class="break-words">
                        <label :for="index" class="text-sm">{{
                          category.name
                        }}</label>
                      </div>
                    </div>
                  </div>
                </custom-dropdown>
              </div>
              <div class="flex flex-col gap-y-4 p-4 border-b text-gray-lp-300">
                <p class="text-sm font-medium">
                  Status
                </p>
                <div
                  v-for="(status, index) in statusOptions"
                  :key="index"
                  class="p-field-checkbox flex items-center"
                >
                  <Checkbox
                    v-model="filter.status"
                    :name="`status-${status.value}`"
                    :id="status.value"
                    :value="status.value"
                  />
                  <label :for="index" class="ml-2.5 text-sm">{{
                    status.name
                  }}</label>
                </div>
              </div>
              <div class="flex flex-col gap-y-4 p-4 border-b text-gray-lp-300">
                <p class="text-sm font-medium">
                  Jenis tiket
                </p>
                <div
                  class="p-field-checkbox flex items-center"
                >
                  <Checkbox
                    v-model="filter.isClaim"
                    name="ticket-type-klaim"
                    id="checkbox_filter_jenis_tiket_pusat_resolusi"
                    :binary="true"
                  />
                  <label class="ml-2.5 text-sm">Klaim</label>
                </div>
              </div>
              <div class="flex flex-col gap-y-4 p-4 text-gray-lp-300">
                <p class="text-sm font-medium">
                  Prioritas
                </p>
                <div
                  v-for="(prioritas, index) in priorityOptions"
                  :key="index"
                  class="p-field-checkbox flex items-center"
                >
                  <Checkbox
                    v-model="filter.prioritas"
                    :name="`prioritas-${prioritas.value}`"
                    :id="prioritas.value"
                    :value="prioritas.value"
                  />
                  <label :for="index" class="ml-2.5 text-sm">{{
                    prioritas.name
                  }}</label>
                </div>
              </div>
              <div
                class="flex z-50 sticky bottom-0 pb-2 border-t border-gray-lp-400 bg-white"
              >
                <div class="w-6/12 pl-2 pr-1 mt-2">
                  <LpButton
                    color="white"
                    textColor="red-lp-100"
                    title="Reset"
                    outline
                    isWidthFull
                    @click="resetFilter()"
                    :disabled="disableFilterButton"
                  />
                </div>
                <div class="w-6/12 pr-2 pl-1 mt-2">
                  <LpButton
                    color="red-lp-100"
                    textColor="white"
                    title="Terapkan"
                    isWidthFull
                    @click="filterSelect()"
                    :disabled="disableFilterButton"
                  />
                </div>
              </div>
            </div>
          </template>
        </advanced-filter>

        <!-- filter terlama/terbaru -->
        <div
          v-click-outside="
            () => {
              openFilterSort = false;
            }
          "
        >
          <button
            class="rounded-md leading-tight px-3 text-red-lp-100 font-semibold bg-red-lp-50 border border-pink-lp-300 h-8"
            style="cursor:pointer"
            @click="
              () => {
                openFilterSort = !openFilterSort;
              }
            "
          >
            <div class="flex flex-row gap-x-1 items-center">
              <span class="text-xs">
                {{ filterSortSelected }}
              </span>
              <img
                v-if="filter.sort === 'asc'"
                src="@/app/ui/assets/svg/ics_o_arrow_down.svg"
                width="18"
                height="18"
              />
              <img
                v-else-if="filter.sort === 'desc'"
                src="@/app/ui/assets/svg/ics_o_arrow_up.svg"
                width="18"
                height="18"
              />
            </div>
          </button>
          <div
            class="absolute z-50 mt-4"
            style="border-bottom: 85px solid transparent;"
            v-show="openFilterSort"
          >
            <div class="bg-white border border-gray-lp-2100 rounded-md px-4">
              <div
                class="flex items-center gap-1 pb-2 text-sm text-gray-lp-300 pt-4 px-4 cursor-pointer"
                @click="filterSort('asc')"
              >
                <span>
                  Terlama
                </span>
                <img
                  src="@/app/ui/assets/svg/ics_o_arrow_down.svg"
                  width="18"
                  height="18"
                />
              </div>
              <div
                class="flex items-center gap-1 pt-2 text-sm text-gray-lp-300 pb-4 px-4 cursor-pointer"
                @click="filterSort('desc')"
              >
                <span>
                  Terbaru
                </span>
                <img
                  src="@/app/ui/assets/svg/ics_o_arrow_up.svg"
                  width="18"
                  height="18"
                />
              </div>
            </div>
          </div>
        </div>
         <div>
        <time-range-picker
          v-if="isInternal"
          :default="$t('hari ini')"
          :startDate="startDate"
          :endDate="endDate"
          @select="setDateRange"
        />
      </div>
      </div>
     
      <Search
        id="pusat-resolusi-v2-filter-search"
        :onInput="onSearch"
        :onClear="clearSearch"
        :value="filter.search"
        class="w-300px mb-1 rounded-md"
        placeholder="Cari no. kendala/STT/shipment"
        isIconLeft
        isIconClearRight
      />
    </section>

    <TableV2
      :columns="columns"
      :isHeaderEmptyActive="firstRowHeaderColumns"
      :loading="loading"
      :data="dataListTicket.data"
      customClassPagination="absolute bottom-0 left-0 right-0 flex items-center px-4 h-8 bg-white mb-4"
      paginationStyle="v3"
      :borderBottom="false"
      :borderTop="false"
      bgHeader="bg-white border-b border-t"
      :iconEmpty="iconEmpty"
      :emptyHeaderMessage="emptyHeaderMessage"
      :emptyMessage="emptyMessage"
      :isEmpty="!dataListTicket.data.length"
      rowColor="bg-gray-lp-1000"
      :isSpaceTop="false"
      isSpaceBottom
      v-model:pagination="dataListTicket.pagination"
      @request="getListTicket()"
      paginationV3PaddingVertical=""
      pinnedSubstractHeight="260px"
      :paginationWidth="showWidgetDownload ? 'w-3/4': undefined"
    />

    <ModalTicketReview
      v-model="isOpenModalReview"
      :reviewType="selectedTicket.reviewType"
      :ticketId="selectedTicket.ticketId"
      :ticketNo="selectedTicket.ticketNo"
      @close="isOpenModalReview=false"
      @success="() => {
        isOpenModalReview=false
        getListTicket()
      }"
    />
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import {
  INTERNET_ERROR,
  INTERNAL_SERVER_ERROR,
} from "@/app/infrastructures/misc/Utils";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import { PusatResolusiV2Controller } from "@/app/ui/controllers/PusatResolusiV2Controller";
import {
  ListTicketPusatResolusiRequest,
  CheckTicketPusatResolusiRequest,
  TicketCounterPusatResolusiRequest,
} from "@/data/payload/api/PusatResolusiV2ApiRequest";
import { ListTicketPusatResolusi, PusatResolusiFilter, PusatResolusiFilterTemp } from "@/domain/entities/PusatResolusiV2";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import CustomDropdown from "@/app/ui/components/custom-dropdown/index.vue";
import Checkbox from "primevue/checkbox";
import { OptionsClass } from "@/domain/entities/MainApp";
import { PaginationV2 } from "@/domain/entities/Pagination";
import { getHubData } from "@/app/infrastructures/misc/Cookies";
import { mappingListPriority } from "../utils/status-mapping";
import ModalTicketReview from "@/app/ui/views/pusat-resolusi-v2/detail/components/modal-ticket-review.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { FlagsPermissionPusatResolusiV2 } from "@/feature-flags/flags-pusat-resolusi-v2";

const filter = {
  needToBeSolved: false,
  newMessage: false,
  mention: false,
  needToReview: false,
  category: [] as string[],
  status: [] as string[],
  prioritas: [] as string[],
  sort: "asc",
  countNeedToBeSolved: 0,
  countNewMessage: 0,
  countMention: 0,
  countNeedToReview: 0,
  search: "",
  startDate: "",
  endDate: "",
  isClaim: false,
};

interface FilterItem {
  label: string;
  type: string;
  flag: keyof typeof PusatResolusiV2Controller.filter;
  countKey: keyof typeof PusatResolusiV2Controller.filter;
  disable: boolean;
  showButton: boolean;
}

interface SelectedTicketItem {
  reviewType: string;
  ticketId: number;
  ticketNo: string;
}

@Options({
  components: {
    Skeleton,
    CustomDropdown,
    Checkbox,
    ModalTicketReview,
  },
})
export default class PusatResolusiV2TabTicket extends Vue {
  INTERNAL_SERVER_ERROR = INTERNAL_SERVER_ERROR;
  INTERNET_ERROR = INTERNET_ERROR;
  errorState = "";
  tabLoading = false;
  loading = false;
  openFilterSort = false;
  isOpenModalReview = false;
  selectedTicket: SelectedTicketItem = {
    reviewType: "",
    ticketId: 0,
    ticketNo: "",
  };
  tabs = [
    {
      name: "ticket_escalate",
      title: "Tiket eskalasi",
      isNotif: false,
      id: "tab_list_table_tiket_eskalasi",
      idNotif: "new_escalate_ticket",
    },
    {
      name: "my_ticket",
      title: "Tiket saya",
      isNotif: false,
      id: "tab_list_table_tiket_saya",
      idNotif: "new_notification_and_mention_ticket_saya",
    },
    {
      name: "ticket_followed",
      title: "Tiket diikuti",
      isNotif: false,
      id: "tab_list_table_tiket_diikuti",
      idNotif: "new_notification_and_mention_followed_ticket",
    },
  ];

  get filter() {
    return PusatResolusiV2Controller.filter;
  }

  get tempFilterTicket() {
    return PusatResolusiV2Controller.tempFilterTicket;
  }

  get tabActive() {
    return PusatResolusiV2Controller.tabActive;
  }

  set tabActive(val: string) {
    PusatResolusiV2Controller.setActiveTab(val);
  }

  onSearch(value: string) {
    this.dataListTicket.pagination.page = 1;
    this.filter.search = value;
    this.tempFilterTicketSearch();
    this.getListTicket();
  }

  clearSearch() {
    this.filter.search = "";
    this.tempFilterTicketSearch();
    this.getListTicket();
  }

  created() {
    const tab = this.$route.name?.toString() ?? "";
    if (!this.tabActive) {
      this.changeTabs(tab);
    }
  }

  mounted() {
    if (!this.isInternal) {
      this.getTicketCounter("ticket_escalate");
      this.getTicketCounter("my_ticket");
      this.getTicketCounter("ticket_followed");
    }
    this.getListCategory();
    this.getListTicket();
  }

  get disableFilterButton() {
    return (
      !this.filter.category.length &&
      !this.filter.status.length &&
      !this.filter.prioritas.length &&
      !this.filter.isClaim
    );
  }

  get filterButtons(): FilterItem[] {
    return [
      {
        label: "Perlu diselesaikan",
        type: "need_to_be_solved",
        flag: "needToBeSolved",
        countKey: "countNeedToBeSolved",
        disable: this.tabActive === "ticket_escalate",
        showButton: this.tabActive === "ticket_escalate",
      },
      {
        label: "Pesan baru",
        type: "new_message",
        flag: "newMessage",
        countKey: "countNewMessage",
        disable: false,
        showButton: true,
      },
      {
        label: "Mention",
        type: "mention",
        flag: "mention",
        countKey: "countMention",
        disable: false,
        showButton: true,
      },
      {
        label: "Perlu ulasan",
        type: "need_to_review",
        flag: "needToReview",
        countKey: "countNeedToReview",
        disable: false,
        showButton: this.tabActive === "my_ticket",
      },
    ];
  }

  get emptyHeaderMessage() {
    return this.errorState === INTERNET_ERROR
      ? "Jaringan internet terputus"
      : this.errorState === INTERNAL_SERVER_ERROR
      ? "Terjadi gangguan sistem"
      : this.errorState === "no_data"
      ? "Belum ada kendala"
      : "Kendala tidak ditemukan";
  }

  get emptyMessage() {
    return this.errorState === INTERNET_ERROR
      ? "Periksa jaringan internal Anda."
      : this.errorState === INTERNAL_SERVER_ERROR
      ? 'Klik "Muat ulang" atau coba beberapa saat lagi.'
      : this.errorState === "no_data"
      ? "Yuk! Mulai laporkan kendala Anda."
      : "Cek kembali atau cari nomor kendala/STT/shipment id lain.";
  }

  get iconEmpty() {
    return this.errorState === INTERNET_ERROR
      ? "error-internet"
      : this.errorState === INTERNAL_SERVER_ERROR
      ? "error-token-ngen"
      : this.errorState === "no_data"
      ? "box_no_data"
      : "ill_spot_search";
  }

  get statusOptions() {
    return [
      { name: "Baru", value: "NEW" },
      { name: "Dalam proses", value: "WORKING" },
      { name: "Dalam eskalasi", value: "ESCALATED" },
      { name: "Ditunda sementara", value: "ON HOLD" },
      { name: "Direspon", value: "SOLVED" },
      { name: "Selesai", value: "RESOLVED" },
      { name: "Ditutup", value: "CLOSED" },
      { name: "Menunggu dokumen", value: "DOCUMENT REQUIRED" },
      { name: "Dokumen diterima", value: "DOCUMENT RECEIVED" },
      { name: "Dalam investigasi", value: "INVESTIGATION" },
      { name: "Diproses asuransi", value: "INSURANCE" },
      { name: "Konfirmasi customer", value: "CUSTOMER CONFIRMATION" },
      { name: "Dibayar", value: "PAID" },
      { name: "Ditolak", value: "REJECT" },
      { name: "Rekonsiliasi", value: "RECONCILE" },
    ];
  }

  get priorityOptions() {
    return [
      { name: "Hard complaint", value: "HARD COMPLAINT" },
      { name: "Agregator", value: "AGREGATOR" },
      { name: "Diamond", value: "DIAMOND" },
      { name: "Marketplace", value: "MARKETPLACE" },
      { name: "Corporate", value: "CORPORATE" },
      { name: "CUST Platinum", value: "CUST PLATINUM" },
      { name: "CUST Gold", value: "CUST GOLD" },
      { name: "CUST Silver", value: "CUST SILVER" },
      { name: "CUST Bronze", value: "CUST BRONZE" },
      { name: "POS Diamond", value: "POS DIAMOND" },
      { name: "POS Platinum", value: "POS PLATINUM" },
      { name: "POS Gold", value: "POS GOLD" },
      { name: "POS Silver", value: "POS SILVER" },
      { name: "POS Bronze", value: "POS BRONZE" },
    ];
  }

  get ticketTypeOptions() {
    return [
      {
        name: "Klaim", value: true
      }
    ]
  }

  get filterLength() {
    const claimCounter = this.filter.isClaim ? 1 : 0;
    return (
      this.filter.category?.length +
      this.filter.status?.length +
      this.filter.prioritas?.length +
      claimCounter
    );
  }

  get filterSortSelected() {
    return this.filter.sort === "asc" ? "Terlama" : "Terbaru";
  }

  currentPriority(priority: string) {
    return mappingListPriority(priority.toUpperCase());
  }

  get columns() {
    return [...this.columnFirst, ...this.columnSecond];
  }

  handleTiketRead(isRead: boolean) {
    if (!isRead) {
      return "bg-gray-lp-1200";
    }
  }

  get columnFirst() {
    return [
      {
        name: "No. Kendala",
        styleHead: "w-40 text-left whitespace-no-wrap break-all mx-3",
        render: (item: any) => {
          return `
              <div class="text-sm text-gray-lp-300 mx-3 break-all">
                ${
                  item.needToBeSolved
                    ? '<div class="bg-red-lp-100 text-white font-bold px-1 absolute left-0 top-0 flex items-center justify-center" style="font-size: 10px; border-radius: 0 0 10px 0; height: 16px;">Perlu diselesaikan</div>'
                    : item.isClaim
                    ? '<div class="bg-aqua-lp-300 text-white font-bold px-1 absolute left-0 top-0 flex items-center justify-center" style="font-size: 10px; border-radius: 0 0 10px 0; height: 16px;">Claim</div>'
                    : ''
                }
                <div class="flex items-center gap-2">
                  <span>
                    ${item?.issueNo || "-"}
                  </span>
                  <div class="flex items-center gap-1">
                    ${
                      item.unreadMessage
                        ? this.handleIconTicket("chat-warning")
                        : ""
                    }
                    ${item.mentioned ? this.handleIconTicket("mention") : ""}
                  </div>
                </div>
              </div>`;
        },
        advancedStyle: (item: any) => this.handleTiketRead(item.unreadMessage),
      },
      {
        name: "No. STT/shipment id",
        styleHead: "w-50 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="text-sm text-gray-lp-300 break-words">
            ${item?.sttOrShipmentNumber || "-"}
          </div>`;
        },
        advancedStyle: (item: any) => this.handleTiketRead(item.unreadMessage),
      },
      {
        name: "Kategori kendala",
        styleHead: "w-48 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="text-sm text-gray-lp-300" style="line-height: 112%">${item?.categoryIssue ||
            "-"}</div>`;
        },
        advancedStyle: (item: any) => this.handleTiketRead(item.unreadMessage),
      },
      {
        name: "Prioritas",
        styleHead: "w-40 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="text-sm font-medium px-2 py-0.5 rounded-md ${
            this.currentPriority(item.ticketPriority).bgColor
          } ${this.currentPriority(item.ticketPriority).color}">${
            this.currentPriority(item.ticketPriority)?.label
          }</div>`;
        },
        advancedStyle: (item: any) => this.handleTiketRead(item.unreadMessage),
      },
    ];
  }

  get columnSecond() {
    return [
      {
        name: "Status",
        styleHead: "w-48 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="text-sm font-medium ${item?.statusData.text} ${
            item?.statusData.background
          } border ${item?.statusData.border} rounded-2xl px-2 py-0.5">${item?.statusData.label || "-"}</div>`;
        },
        advancedStyle: (item: any) => this.handleTiketRead(item.unreadMessage),
      },
      {
        name: "Waktu dibuat",
        styleHead: "w-48 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="text-sm text-gray-lp-300">
                    <div style="height: 34px; line-height: 112%; vertical-align: middle;">
                        ${formatDate(item.createdAt)}
                    </br><span class="text-gray-lp-600">
                        ${item?.createdBy || "-"}
                    </span>
                    </div>
                </div>`;
        },
        advancedStyle: (item: any) => this.handleTiketRead(item.unreadMessage),
      },
      {
        name: "Atur",
        styleHead: "w-16 text-left whitespace-no-wrap",
        key: "double_button_column",
        styleButton: (item: any) => {
          if (this.tabActive === "ticket_escalate") {
            if (item.eligibleAction === "view") {
              return {
                flat: true,
                compact: true,
                class: "w-full",
                icon: "ics_o_eye_red",
                clickFunction: () => {
                  this.$router.push(`/pusat-resolusi-v2/detail/${item.id}`);
                },
              };
            } else if (item.eligibleAction === "assign_to_me") {
              return {
                flat: true,
                compact: true,
                class: "w-full",
                icon: "ics_o_document_red",
                clickFunction: () => {
                  this.$router.push(`/pusat-resolusi-v2/detail/${item.id}`);
                },
              };
            } else if (
              item.eligibleAction === "ineligible_to_assign" ||
              item.eligibleAction === "assigned"
            ) {
              const messageTooltip = `Sedang dieskalasi oleh ${item.assignToUsername}`;
              return {
                flat: true,
                compact: true,
                class: "w-full",
                icon: "ics_o_document_gray",
                toolTip: messageTooltip,
              };
            }
          } else if (
            this.tabActive === "my_ticket" ||
            this.tabActive === "ticket_followed" ||
            this.tabActive === "pusat-resolusi-v2-list-ticket"
          ) {
            return {
              flat: true,
              compact: true,
              class: "w-full",
              icon: "ics_o_eye_red",
              clickFunction: () => {
                this.$router.push(`/pusat-resolusi-v2/detail/${item.id}`);
              },
            };
          }
        },
        styleButtonTwo: (item: any) => {
          return {
            flat: true,
            compact: true,
            class: "w-full",
            customClass: "pr-2",
            icon: item.eligibleReview ? this.handleIconReview(item.reviewType, item.isExpiredReview) : "",
            sizeIcon: !item.reviewType ? "32px" : "24px",
            toolTip: item.eligibleReview && item.isExpiredReview && !item.reviewType ? "Batas waktu penilaian telah berakhir" : "",
            toolTipBackground: "#4D4D4D",
            toolTipTextColor: "#ffffff",
            clickFunction: () => {
              if (!item.reviewType && item.eligibleReview && !item.isExpiredReview) {
                this.isOpenModalReview = true;
                this.selectedTicket = {
                  reviewType: "",
                  ticketId: item.id,
                  ticketNo: item.issueNo
                };
              }
            },
          };
        },
        advancedStyle: (item: any) => this.handleTiketRead(item.unreadMessage),
      },
    ];
  }

  handleIconReview(reviewType: string, isExpiredReview: boolean) {
    if (!reviewType) {
      if (isExpiredReview) {
        return "thumb_up_&_thumb_down_disable"
      } else {
        return "thumb_up_&_thumb_down"
      }
    } else if (reviewType === "good") {
      return "ics_f_thumb-good"
    } else if (reviewType === "neutral") {
      return "ics_f_thumb-neutral"
    } else if (reviewType === "bad") {
      return "ics_f_thumb-bad"
    }
  }

  get firstRowHeaderColumns() {
    const temp: Array<any> = [
      {
        name: "No. Kendala",
        styleHead: "w-40 text-left whitespace-no-wrap break-all",
      },
      {
        name: "No. STT/shipment id",
        styleHead: "w-50 text-left whitespace-no-wrap",
      },
      {
        name: "Kategori kendala",
        styleHead: "w-48 text-left whitespace-no-wrap",
      },
      {
        name: "Prioritas",
        styleHead: "w-40 text-left whitespace-no-wrap",
      },
      {
        name: "Status",
        styleHead: "w-48 text-left whitespace-no-wrap",
      },
      {
        name: "Waktu dibuat",
        styleHead: "w-48 text-left whitespace-no-wrap",
      },
      {
        name: "Atur",
        styleHead: "w-16 text-left whitespace-no-wrap",
      },
    ];
    return temp;
  }

  handleIconTicket(iconType: string) {
    if (iconType === "mention") {
      return '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M1.16699 7.00008C1.16699 10.2142 3.78616 12.8334 7.00033 12.8334C8.27199 12.8334 9.48533 12.4309 10.5003 11.6667C10.757 11.4742 10.8095 11.1067 10.617 10.8501C10.4245 10.5934 10.057 10.5409 9.80033 10.7334C8.98949 11.3459 8.02116 11.6667 7.00033 11.6667C4.42783 11.6667 2.33366 9.57258 2.33366 7.00008C2.33366 4.42758 4.42783 2.33341 7.00033 2.33341C9.57283 2.33341 11.667 4.42758 11.667 7.00008C11.667 7.48425 11.2762 7.87508 10.792 7.87508C10.3078 7.87508 9.91699 7.48425 9.91699 7.00008C9.91699 5.39008 8.61033 4.08342 7.00033 4.08342C5.39033 4.08342 4.08366 5.39008 4.08366 7.00008C4.08366 8.61008 5.39033 9.91675 7.00033 9.91675C8.03937 9.91675 8.95208 9.37252 9.46875 8.55375C9.82537 8.85793 10.2876 9.04175 10.792 9.04175C11.9178 9.04175 12.8337 8.12592 12.8337 7.00008C12.8337 3.78591 10.2145 1.16675 7.00033 1.16675C3.78616 1.16675 1.16699 3.78591 1.16699 7.00008ZM8.75033 7.00008C8.75033 6.03758 7.96283 5.25008 7.00033 5.25008C6.03783 5.25008 5.25033 6.03758 5.25033 7.00008C5.25033 7.96258 6.03783 8.75008 7.00033 8.75008C7.96283 8.75008 8.75033 7.96258 8.75033 7.00008Z" fill="#B82025"/></svg>';
    } else if (iconType === "chat-warning") {
      return '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M2.91699 1.16675C1.95049 1.16675 1.16699 1.95025 1.16699 2.91675V8.76953C1.16699 9.73602 1.95049 10.5195 2.91699 10.5195H3.79199V12.2501C3.79199 12.4691 3.91464 12.6696 4.10959 12.7694C4.30454 12.8691 4.53893 12.8513 4.71655 12.7232L7.77207 10.5195H11.0837C12.0502 10.5195 12.8337 9.73602 12.8337 8.76953V2.91675C12.8337 1.95025 12.0502 1.16675 11.0837 1.16675H2.91699ZM7.57785 4.08342C7.57785 3.76125 7.31799 3.50008 6.99742 3.50008C6.67686 3.50008 6.41699 3.76125 6.41699 4.08342V5.83342C6.41699 6.15558 6.67686 6.41675 6.99742 6.41675C7.31799 6.41675 7.57785 6.15558 7.57785 5.83342V4.08342ZM6.99742 7.00008C6.67686 7.00008 6.41699 7.26125 6.41699 7.58342C6.41699 7.90558 6.67686 8.16675 6.99742 8.16675H7.00323C7.32379 8.16675 7.58366 7.90558 7.58366 7.58342C7.58366 7.26125 7.32379 7.00008 7.00323 7.00008H6.99742Z" fill="#B82025"/></svg>';
    }
  }

  // category
  listCategory: OptionsClass[] = [];
  async getListCategory() {
    try {
      this.listCategory = [];
      const res = await PusatResolusiV2Controller.getListCategory(
        new CheckTicketPusatResolusiRequest()
      );

      // sort by disabled
      const data = res.map(
        (item) =>
          new OptionsClass({
            name: item.label,
            value: item.code,
            label: item.template, // label as template data
            disabled: !item.isEligible,
          })
      );
      this.listCategory = data.sort((a, b) => {
        if (!!a.disabled === !!b.disabled) return 0;
        if (a.disabled && !b.disabled) return 1;
        return -1;
      });
    } catch (error) {
      return error;
    }
  }

  hubIdValue(tab: string) {
    // return tab === "ticket_escalate" ? getHubData()?.hubId || "0" : "0";
     return getHubData()?.hubId || "0";
  }

  async getTicketCounter(tab: string) {
    try {
      const notificationTicket = await PusatResolusiV2Controller.getTicketCounter(
        new TicketCounterPusatResolusiRequest({
          ticketType: tab,
          hubId: this.hubIdValue(tab),
        })
      );

      if (this.tabActive === tab) {
        this.filter.countNeedToBeSolved =
          notificationTicket?.countTicketNeedToBeSolved || 0;
        this.filter.countNewMessage = notificationTicket?.countNewMessage || 0;
        this.filter.countMention = notificationTicket?.countMention || 0;
        this.filter.countNeedToReview = notificationTicket?.countTicketNeedToReview || 0;
      }

      // notif ticket tabs
      this.mapTicketNotif(notificationTicket, tab);
    } catch (error) {
      return error;
    }
  }

  mapTicketNotif(notificationTicket: any, tab: string) {
    this.tabs.map((item) => {
      item.name === tab
        ? (item.isNotif =
            notificationTicket.countNewMessage +
              notificationTicket.countMention >
            0
              ? true
              : false)
        : item;
    });
  }

  get isInternalSearch() {
    return AccountController.accountData.isInternalAccount && this.filter.search;
  }

  dataListTicket: ListTicketPusatResolusi = new ListTicketPusatResolusi();
  async getListTicket() {
    this.errorState = "";
    try {
      this.tabLoading = true;
      this.loading = true;
      const response = await PusatResolusiV2Controller.getListTicket(
        new ListTicketPusatResolusiRequest({
          page: this.dataListTicket.pagination.page
            ? this.dataListTicket.pagination.page
            : 1,
          limit: this.dataListTicket.pagination.limit
            ? this.dataListTicket.pagination.limit
            : 20,
          ticketType: this.tabActive,
          needToBeSolved: this.filter.needToBeSolved,
          newMessage: this.filter.newMessage,
          mentioned: this.filter.mention,
          needToReview: this.filter.needToReview,
          sortByDate: this.filter.sort,
          search: this.filter.search,
          categoryIssueCode: this.filter.category.join(","),
          statusTicket: this.filter.status.join(","),
          ticketPriority: this.filter.prioritas.join(","),
          hubId: this.hubIdValue(this.tabActive),
          startDate: this.isInternalSearch ? "" : this.filter.startDate,
          endDate: this.isInternalSearch ? "" : this.filter.endDate,
          isClaim: this.filter.isClaim
        })
      );

      this.dataListTicket = new ListTicketPusatResolusi({
        pagination: new PaginationV2({
          page: response.pagination.page,
          limit: response.pagination.limit,
          totalData: response.pagination.totalData,
        }),
        data: response.data,
      });

      this.errorState = this.isNoDataKendala();
    } catch (error) {
      this.handleError(error);
    } finally {
      this.tabLoading = false;
      this.loading = false;
    }
  }

  isNoDataKendala() {
    const {
      category,
      status,
      prioritas,
      search,
      newMessage,
      needToBeSolved,
      mention,
    } = this.filter;

    const isCommonEmpty =
      !category.length &&
      !status.length &&
      !prioritas.length &&
      !search &&
      !this.dataListTicket.data.length;

    if (this.tabActive === "ticket_escalate") {
      return this.validateNoKendala(
        isCommonEmpty,
        newMessage,
        needToBeSolved,
        mention
      );
    } else {
      return this.validateNoKendala(
        isCommonEmpty,
        newMessage,
        needToBeSolved,
        mention
      );
    }
  }

  validateNoKendala(
    isCommonEmpty: boolean,
    newMessage: boolean,
    needToBeSolved: boolean,
    mention: boolean
  ) {
    return isCommonEmpty && !newMessage ? "no_data" : "";
  }

  handleError(error: any) {
    if (!error?.response) {
      this.errorState = INTERNET_ERROR;
    } else {
      this.errorState = INTERNAL_SERVER_ERROR;
    }
  }

  changeTabs(value: string) {
    this.$router.push({
      name: value,
    });
    this.dataListTicket = new ListTicketPusatResolusi();
    this.tabActive = value;
    this.tempFilterTicketFunc(value);
    this.tempFilterTicketSelect();
    this.tempFilterTicketSort();
    this.getTicketCounter(value);
    this.getListTicket();
  }

  tempFilterTicketFunc(tab: string) {
    if (tab === "ticket_escalate") {
      this.filter.needToBeSolved = this.tempFilterTicket.ticketEscalate.needToBeSolved;
      this.filter.newMessage = this.tempFilterTicket.ticketEscalate.newMessage;
      this.filter.mention = this.tempFilterTicket.ticketEscalate.mention;
      this.filter.needToReview = false;
      this.filter.category = this.tempFilterTicket.ticketEscalate.category;
      this.filter.status = this.tempFilterTicket.ticketEscalate.status;
      this.filter.prioritas = this.tempFilterTicket.ticketEscalate.prioritas;
      this.filter.sort = this.tempFilterTicket.ticketEscalate.sort;
      this.filter.search = this.tempFilterTicket.ticketEscalate.search;
      this.filter.isClaim = this.tempFilterTicket.ticketEscalate.isClaim;
    } else if (tab === "my_ticket") {
      this.filter.needToBeSolved = this.tempFilterTicket.myTicket.needToBeSolved;
      this.filter.newMessage = this.tempFilterTicket.myTicket.newMessage;
      this.filter.mention = this.tempFilterTicket.myTicket.mention;
      this.filter.needToReview = this.tempFilterTicket.myTicket.needToReview;
      this.filter.category = this.tempFilterTicket.myTicket.category;
      this.filter.status = this.tempFilterTicket.myTicket.status;
      this.filter.prioritas = this.tempFilterTicket.myTicket.prioritas;
      this.filter.sort = this.tempFilterTicket.myTicket.sort;
      this.filter.search = this.tempFilterTicket.myTicket.search;
      this.filter.isClaim = this.tempFilterTicket.myTicket.isClaim;
    } else if (tab === "ticket_followed") {
      this.filter.needToBeSolved = this.tempFilterTicket.ticketFollowed.needToBeSolved;
      this.filter.newMessage = this.tempFilterTicket.ticketFollowed.newMessage;
      this.filter.mention = this.tempFilterTicket.ticketFollowed.mention;
      this.filter.needToReview = false;
      this.filter.category = this.tempFilterTicket.ticketFollowed.category;
      this.filter.status = this.tempFilterTicket.ticketFollowed.status;
      this.filter.prioritas = this.tempFilterTicket.ticketFollowed.prioritas;
      this.filter.sort = this.tempFilterTicket.ticketFollowed.sort;
      this.filter.search = this.tempFilterTicket.ticketFollowed.search;
      this.filter.isClaim = this.tempFilterTicket.ticketFollowed.isClaim;
    }
  }

  isTabActive(name: string) {
    return name === this.tabActive;
  }

  resetFilter() {
    this.filter.category = [];
    this.filter.status = [];
    this.filter.prioritas = [];
    this.filter.isClaim = false;
    this.dataListTicket.pagination.page = 1;
    this.tempFilterTicketSelect();
    this.getListTicket();
    const filterRef: any = this.$refs.advancedFilter;
    filterRef.closeFilter();
  }

  filterTicket(value: string) {
    if (value === "need_to_be_solved") {
      this.filter.needToBeSolved = !this.filter.needToBeSolved;
    } else if (value === "new_message") {
      this.filter.newMessage = !this.filter.newMessage;
    } else if (value === "mention") {
      this.filter.mention = !this.filter.mention;
    } else if (value === "need_to_review") {
      this.filter.needToReview = !this.filter.needToReview;
    }

    this.dataListTicket.pagination.page = 1;
    this.filterTicketTemp();
    this.getListTicket();
  }

  filterTicketTemp() {
    if (this.tabActive === "ticket_escalate") {
      PusatResolusiV2Controller.setFilterTemp(
        new PusatResolusiFilterTemp({
          ...this.tempFilterTicket,
          ticketEscalate: {
            ...this.tempFilterTicket.ticketEscalate,
            needToBeSolved: this.filter.needToBeSolved,
            newMessage: this.filter.newMessage,
            mention: this.filter.mention
          }
        })
      );
    } else if (this.tabActive === "my_ticket") {
      PusatResolusiV2Controller.setFilterTemp(
        new PusatResolusiFilterTemp({
          ...this.tempFilterTicket,
          myTicket: {
            ...this.tempFilterTicket.myTicket,
            needToBeSolved: this.filter.needToBeSolved,
            newMessage: this.filter.newMessage,
            mention: this.filter.mention,
            needToReview: this.filter.needToReview
          }
        })
      );
    } else if (this.tabActive === "ticket_followed") {
      PusatResolusiV2Controller.setFilterTemp(
        new PusatResolusiFilterTemp({
          ...this.tempFilterTicket,
          ticketFollowed: {
            ...this.tempFilterTicket.ticketFollowed,
            needToBeSolved: this.filter.needToBeSolved,
            newMessage: this.filter.newMessage,
            mention: this.filter.mention
          }
        })
      );
    }
  }

  tempFilterTicketSelect() {
    if (this.tabActive === "ticket_escalate") {
      PusatResolusiV2Controller.setFilterTemp(
        new PusatResolusiFilterTemp({
          ...this.tempFilterTicket,
          ticketEscalate: {
            ...this.tempFilterTicket.ticketEscalate,
            category: this.filter.category,
            status: this.filter.status,
            prioritas: this.filter.prioritas,
            isClaim: this.filter.isClaim
          }
        })
      );
    } else if (this.tabActive === "my_ticket") {
      PusatResolusiV2Controller.setFilterTemp(
        new PusatResolusiFilterTemp({
          ...this.tempFilterTicket,
          myTicket: {
            ...this.tempFilterTicket.myTicket,
            category: this.filter.category,
            status: this.filter.status,
            prioritas: this.filter.prioritas,
            isClaim: this.filter.isClaim
          }
        })
      );
    } else if (this.tabActive === "ticket_followed") {
      PusatResolusiV2Controller.setFilterTemp(
        new PusatResolusiFilterTemp({
          ...this.tempFilterTicket,
          ticketFollowed: {
            ...this.tempFilterTicket.ticketFollowed,
            category: this.filter.category,
            status: this.filter.status,
            prioritas: this.filter.prioritas,
            isClaim: this.filter.isClaim
          }
        })
      );
    }
  }

  tempFilterTicketSort() {
    if (this.tabActive === "ticket_escalate") {
      PusatResolusiV2Controller.setFilterTemp(
        new PusatResolusiFilterTemp({
          ...this.tempFilterTicket,
          ticketEscalate: {
            ...this.tempFilterTicket.ticketEscalate,
            sort: this.filter.sort
          }
        })
      );
    } else if (this.tabActive === "my_ticket") {
      PusatResolusiV2Controller.setFilterTemp(
        new PusatResolusiFilterTemp({
          ...this.tempFilterTicket,
          myTicket: {
            ...this.tempFilterTicket.myTicket,
            sort: this.filter.sort
          }
        })
      );
    } else if (this.tabActive === "ticket_followed") {
      PusatResolusiV2Controller.setFilterTemp(
        new PusatResolusiFilterTemp({
          ...this.tempFilterTicket,
          ticketFollowed: {
            ...this.tempFilterTicket.ticketFollowed,
            sort: this.filter.sort
          }
        })
      );
    }
  }

  tempFilterTicketSearch() {
    if (this.tabActive === "ticket_escalate") {
      PusatResolusiV2Controller.setFilterTemp(
        new PusatResolusiFilterTemp({
          ...this.tempFilterTicket,
          ticketEscalate: {
            ...this.tempFilterTicket.ticketEscalate,
            search: this.filter.search
          }
        })
      );
    } else if (this.tabActive === "my_ticket") {
      PusatResolusiV2Controller.setFilterTemp(
        new PusatResolusiFilterTemp({
          ...this.tempFilterTicket,
          myTicket: {
            ...this.tempFilterTicket.myTicket,
            search: this.filter.search
          }
        })
      );
    } else if (this.tabActive === "ticket_followed") {
      PusatResolusiV2Controller.setFilterTemp(
        new PusatResolusiFilterTemp({
          ...this.tempFilterTicket,
          ticketFollowed: {
            ...this.tempFilterTicket.ticketFollowed,
            search: this.filter.search
          }
        })
      );
    }
  }

  filterSort(sort: string) {
    this.filter.sort = sort;
    this.dataListTicket.pagination.page = 1;
    this.tempFilterTicketSort();
    this.getListTicket();
    this.openFilterSort = false;
  }

  filterSelect() {
    this.dataListTicket.pagination.page = 1;
    this.tempFilterTicketSelect();
    this.getListTicket();
    const filterRef: any = this.$refs.advancedFilter;
    filterRef.closeFilter();
  }

  get isInternal() {
    return AccountController.accountData.isInternalAccount;
  }

  setDateRange(value: Array<any>) {
    this.filter.startDate = value[0].toLocaleDateString("fr-CA");
    this.filter.endDate = value[1].toLocaleDateString("fr-CA");
    this.getListTicket();
  }

  get showWidgetDownload(): boolean {
    return FlagsPermissionPusatResolusiV2.permission_pusat_resolusi_widget_laporan.isEnabled();
  }
}
</script>

<style scoped>
::v-deep th {
  border-radius: unset;
  padding: 12px 0;
}

::v-deep td {
  padding: 16px 0;
}

::v-deep tbody tr:hover {
  box-shadow: 2px 2px 8px 0px #1a142126;
  background-color: white;
}
::v-deep #table-parent {
  -ms-overflow-style: none;  /* Internet Explorer 10+ */
  scrollbar-width: none;  /* Firefox, Safari 18.2+, Chromium 121+ */
}

::v-deep #table-parent::-webkit-scrollbar {
  display: none;
}
::v-deep #pusat-resolusi-v2-filter > div.advanced-filter.inline-block.relative.bottom-0.left-0.text-12px.xxl\:text-14px.mr-2.w-110px > div.bg-white.border.border-gray-lp-400.rounded.text-gray-lp-300.leading-tight.px-3.py-2\.5.xxl\:py-2\.5.pr-8.font-normal {
  @apply py-0 h-8 flex flex-col justify-center items-center;
}
::v-deep #pusat-resolusi-v2-filter-search {
  @apply m-0;
}
::v-deep #pusat-resolusi-v2-filter-search > input {
  @apply h-8 rounded-md pl-8;
}
::v-deep #pusat-resolusi-v2-filter-search > div {
  @apply p-0;

  inset: unset;
  top: 5px;
}
::v-deep #pusat-resolusi-v2-filter-search > div.absolute.inset-y-0.right-0.mr-2.items-center.px-2.py-2 {
  right: 0;
}
::v-deep th {
  @apply text-sm;
}
::v-deep #breadcrumb > div > div:nth-child(2) > div > div {
  @apply text-sm font-bold;
}
</style>
