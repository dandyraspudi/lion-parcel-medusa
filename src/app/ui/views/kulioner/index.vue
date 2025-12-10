<template>
  <section
    class="flex flex-row items-center justify-between mt-4 px-7 pb-2"
    style="border-bottom: 1px solid rgba(224, 224, 224, 1)"
  >
    <h1 class="text-xl text-black-lp-300 font-semibold">Daftar pesanan customer</h1>
    <section class="flex flex-row items-center gap-4">
      <DropdownSearch
        id="dropdown_search_list_kulioner"
        class="self-end"
        :searchByOptions="searchByOptions"
        defaultSearchBy="Order ID"
        placeholderSearch="Cari"
        v-model="filter.searchValue"
        v-model:searchBy="filter.searchBy"
        @search="onSearch"
        @searchBy="onSearchBy"
      />
      <DownloadReports />
      <TimeRangePicker
        class="mr-4 kulioner-calendar"
        isCloseDateAfterSelect
        :default="$t('30 hari terakhir')"
        :highlightOnSelected="true"
        :customCalendar="true"
        :advanceStyle="{
          width: '550px',
          fontSize: 'text-sm',
          fontWeight: 'font-medium'
        }"
        :customTotalMaxDate="30"
        resetLimitOnSetOption
        isDateAlignCenter
        :maxDate="new Date()"
        isSetMaxDate
        :startDate="filter.dateRange.start"
        :endDate="filter.dateRange.end"
        customDefaultValue
        labelCustom="Rentang tanggal"
        :showOptions="
          `${$t('custom')}, ${$t('7 hari terakhir')}, ${$t(
            '14 hari terakhir'
          )}, ${$t('30 hari terakhir')}`
        "
        isConvertName
        :isMounted="false"
        @select="setPeriod"
      />
    </section>
  </section>
  <div class="px-6 py-4 bg-gray-lp-1000 overflow-auto flex flex-col" :class="[{'h-full': !!listKulioner.data.orders.length || errorState}]">
    <section class="flex flex-col gap-2.5" style="padding-bottom: 10px;">
      <TabFilter :summary="listSummaryStatus" v-model="currentTab" @change="changeTab" />
      <div
        class="flex flex-row items-center w-full"
        :class="[
          {'justify-between': isShowCheckAll},
          {'justify-end': !isShowCheckAll},
        ]"
      >
        <div v-if="isShowCheckAll" class="p-field-checkbox relative mt-2">
          <div class="flex flex-row items-center gap-5">
            <Checkbox
              id="checkbox_select_all_list_kulioner"
              :binary="true"
              :modelValue="isCheckedAll"
              @change="onCheckAll"
            />
            <div
              class="text-base font-semibold text_checkbox_all_list_kulioner "
            >
              Pilih semua
            </div>
          </div>
        </div>
      </div>
    </section>
    <div
      v-if="!errorState"
      id="kulioner-list-content-parent"
      class="overflow-auto pb-16 flex-grow"
      :class="[
        {
          'h-screen' : isLoadingFetchList,
          'overflow-hidden':  isLoadingFetchList
        }
      ]"
      @scroll.passive="onScrollListParent"
    >
      <VirtualScroll
        v-show="!isLoadingFetchList"
        ref="virtualScroll"
        parentId="kulioner-list-content-parent"
        :dataList="listKulioner.data.orders"
        enableVirtualScroll
        :itemHeight="311"
      >
        <template v-slot:default="{item}">
          <CardListKulioner
            :data="item"
            :isCheckable="isShowCheckAll"
            :isChecked="!!checkedData.find(ckData => ckData.id === item.id)"
            @check="handleCheck"
            @uncheck="handleUnCheck"
            @successProcessOrder="getListKulioner"
          />
        </template>
      </VirtualScroll>
      <PaginationV3
        v-if="listKulioner.data.orders.length"
        class="px-4 rounded-xl"
        v-model:pagination="listKulioner.pagination"
        @set-page="toPage"
        :renderedData="listKulioner.data.orders.length"
        paginationWidth="w-full"
        paginationV3PaddingVertical="pb-4 pt-5"
      />
    </div>

    <!-- error message -->
    <div
      v-if="errorState"
      class="w-full translate-y-2/3"
      style="transform: translateY(30%);"
    >
      <EmptyState
        v-if="errorState === 'empty'"
        customClass="error-class"
        customHeaderMessage="Belum ada pesanan"
        customMessage="Cek status pesanan customer Kulioner dari awal hingga selesai di sini."
      />
      <EmptyState
        v-if="errorState === CLIENT_ERROR || errorState === INTERNAL_SERVER_ERROR"
        customClass="error-class"
        customHeaderMessage="Terjadi gangguan sistem"
        customMessage='Klik "Muat ulang" atau coba beberapa saat lagi.'
        icon="error-token-ngen"
        :buttonAction="{
          title: 'Muat ulang',
          textColor: 'white',
          fontWeight: 'semibold',
          iconLeft: 'reload-white',
          sizeIcon: '12px'
        }"
        @action="getListKulioner"
      />
      <EmptyState
        v-if="errorState === SPECIAL_ERROR"
        icon="ill_spot_search"
        customClass="error-class"
        customHeaderMessage="Pencarian tidak ditemukan"
        customMessage="Pastikan kata kunci sudah sesuai, cek & ubah lagi."
      />
      <EmptyState
        v-if="errorState === INTERNET_ERROR"
        icon="error-internet"
        customClass="error-class"
        customHeaderMessage="Jaringan internet terputus"
        customMessage='Periksa jaringan internal Anda lalu klik "Muat ulang".'
        :buttonAction="{
          title: 'Muat ulang',
          textColor: 'white',
          fontWeight: 'semibold',
          iconLeft: 'reload-white',
          sizeIcon: '12px'
        }"
        @action="getListKulioner"
      />
    </div>
  </div>
  <Transition name="kulioner-footer">
    <FooterListKulioner
      v-if="checkedData.length"
      :selected="checkedData"
      :status="currentTab"
      @refetch="getListKulioner"
      @onSuccesOrder="onSuccessBulkOrder"
    />
  </Transition>
  <WidgetDownload :style="`${checkedData.length ? 'bottom: 56px;' : ''}`" customTitle="Download data" />
  <Loading :modelValue="isShowLoadingFetchListModal" />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import DownloadReports from "./components/download-reports.vue";
import { KulionerController } from "../../controllers/KulionerController";
import { KulionerListRequest } from "@/data/payload/api/KulionerApiRequest";
import { KulionerEntites, KulionerOrder } from "@/domain/entities/Kulioner";
import { MainAppController } from "../../controllers/MainAppController";
import generateKulionerReceipt from "./components/receipt";
import TabFilter from "./components/tab-filter.vue";
import FooterListKulioner from "./components/FooterListKulioner.vue";
import { Pagination } from '@/domain/entities/Pagination';
import PaginationV3 from "@/app/ui/components/pagination-v3/index.vue";
import { CLIENT_ERROR, INTERNET_ERROR, INTERNAL_SERVER_ERROR, SPECIAL_ERROR, formatDateNormal } from '@/app/infrastructures/misc/Utils';
import Checkbox from "primevue/checkbox";
import Loading from "@/app/ui/components/loading/index.vue";
import { defineAsyncComponent } from "vue";

const CardListKulioner = defineAsyncComponent({
  loader: () =>
    import("@/app/ui/views/kulioner/components/card-list-kulioner.vue")
});

@Options({
  components: {
    CardListKulioner,
    DownloadReports,
    TabFilter,
    FooterListKulioner,
    PaginationV3,
    Checkbox,
    Loading
  }
})
export default class KulionerList extends Vue {
  CLIENT_ERROR = CLIENT_ERROR;
  INTERNAL_SERVER_ERROR = INTERNAL_SERVER_ERROR;
  INTERNET_ERROR = INTERNET_ERROR;
  SPECIAL_ERROR = SPECIAL_ERROR;

  errorState = "";
  searchByOptions = [
    {
      label: "Nama merchant",
      value: "MERCHANT_NAME"
    },
    {
      label: "Nama customer",
      value: "RECIPIENT_NAME"
    },
    {
      label: "No telp merchant",
      value: "MERCHANT_PHONE_NUMBER"
    },
    {
      label: "Order ID",
      value: "ORDER_ID"
    },
    {
      label: "Nomor STT",
      value: "STT_NO"
    },
  ]

  listKulioner: KulionerEntites = new KulionerEntites();
  checkedData: KulionerOrder[] = [];
  currentTab = "";
  filter = {
    pagination: new Pagination(1, 50, 0, 0),
    dateRange: {
      start: new Date(new Date().setDate(new Date().getDate() - 30)),
      end: new Date()
    },
    searchBy: this.searchByOptions.find(option => option.value === "ORDER_ID"),
    searchValue: ""
  }
  listSummaryStatus = {};
  isLoadingFetchList = false;

  mounted() {
    this.autoMoveTab();
    this.getCycleList();
  }

  autoMoveTab() {
    const tab = this.$route.query?.tab;
    if (tab) {
      this.currentTab = tab as string;
      MainAppController.showLoading();
    }
  }

  get isShowCheckAll() {
    const status = {
      ORDWTC: true,
      ORDPRC: true,
      ORDBKD: true,
      ORDDLV: true,
      ORDRCV: true,
      CNCWRF: true,
    } as any

    const isShow = status[this.currentTab as any] ?? false;

    return isShow && !!this.listKulioner.data.orders.length;
  }

  get isCheckedAll() {
    const orderIds = this.listKulioner.data.orders.map(order => order.id);
    const checkedOrderIds = this.checkedData.map(order => order.id);

    if (!checkedOrderIds.length) return false;

    return (
      orderIds.findIndex(id => {
        return checkedOrderIds.findIndex(checked => checked === id) === -1;
      }) < 0
    );
  }

  get isLoadingModal() {
    return MainAppController.loadingModal;
  }

  get isShowLoadingFetchListModal() {
    return this.isLoadingFetchList && !this.isLoadingModal
  }

  handleCheck(val: KulionerOrder) {
    this.checkedData.push(val);
  }

  handleUnCheck(val: KulionerOrder) {
    this.checkedData = this.checkedData.filter(
      (item) => item.id !== val.id
    );
  }

  async getListKulioner() {
    try {
      this.isLoadingFetchList = true;
      this.errorState = "";
      this.listKulioner.data.orders = [];
      const res = await KulionerController.getKulionerList(
        new KulionerListRequest({
          endDate: formatDateNormal(this.filter.dateRange.end, "YYYY-MM-DDTHH:mm:ssZ"),
          startDate: formatDateNormal(this.filter.dateRange.start, "YYYY-MM-DDTHH:mm:ssZ"),
          status: this.currentTab,
          q: this.filter.searchValue,
          qType: this.filter.searchBy?.value || "",
          page: this.filter.pagination.page,
        })
      );
      await this.getListSummaryStatus();

      this.listKulioner.pagination = res.pagination;
      this.listKulioner.data.orders = res.data.orders;

      if (!this.listKulioner.data.orders.length) {
        this.errorState = "empty"

        if (this.filter.searchValue) {
          this.errorState = SPECIAL_ERROR;
        }
      }

      if (this.checkedData.length) {
        const remainingOrderIds = res.data.orders.flatMap((item: KulionerOrder) => {
          return item.id
        })
        this.checkedData = this.checkedData.filter(
          (item) => remainingOrderIds.includes(item.id)
        );
      }
    } catch (error) {
      this._handlerErrorGetList(error);
    } finally {
      this.isLoadingFetchList = false;
    }
  }

  async onPrint() {
    await generateKulionerReceipt(this.listKulioner.data.orders);
  }

  _handlerErrorGetList(error: any) {
    if (!error.response) {
      this.errorState = INTERNET_ERROR;
      return;
    }
    if (error.response.status > 500) {
      this.errorState = CLIENT_ERROR;
      return;
    }

    this.errorState = INTERNAL_SERVER_ERROR;
  }

  changeTab() {
    // Remove tab from URL without page reload
    this.$router.replace({ query: {} });

    this.filter.pagination.page = 1;
    this.resetList();
    this.checkedData = [];
    this.getListKulioner();
  }

  onSearch(search: any) {
    this.filter.searchValue = search;
    this.filter.pagination.page = 1;
  }

  onSearchBy(searchBy: any) {
    this.filter.pagination.page = 1;
    this.filter.searchBy = searchBy;
    if (this.isLoadingFetchList) return;
    this.getListKulioner();
  }

  setPeriod(value: any) {
    this.filter.pagination.page = 1;
    if (value[0] && value[1]) {
      this.filter.dateRange.start = value[0];
      this.filter.dateRange.end = value[1];
    }

    if (!value[0] && !value[1]) {
      this.filter.dateRange = {
        start: new Date(new Date().setDate(new Date().getDate() - 30)),
        end: new Date()
      }
    }

    this.getListKulioner();
  }

  async toPage(page: number) {
    if (page === this.filter.pagination.page) {
      return;
    }
    this.filter.pagination.page = page;
    this.checkedData = [];
    await this.getListKulioner();
    this.$nextTick(() => {
      const el = document.getElementById("kulioner-list-content-parent");

      if (el) {
        el.scroll({top: 0, behavior: "smooth"})
      }
    })
  }

  onCheckAll() {
    if (this.isCheckedAll) {
      this.checkedData = [];
    } else {
      this.checkedData = this.listKulioner.data.orders;
    }
  }

  resetList() {
    this.listKulioner = new KulionerEntites();
  }

  resetFilter() {
    this.filter.searchValue = ""
    this.filter.searchBy = this.searchByOptions.find(option => option.value === "ORDER_ID");
  }

  async getListSummaryStatus() {
    this.listSummaryStatus = await KulionerController.getListSummaryStatus(
      new KulionerListRequest({
        endDate: formatDateNormal(this.filter.dateRange.end, "YYYY-MM-DDTHH:mm:ssZ"),
        startDate: formatDateNormal(this.filter.dateRange.start, "YYYY-MM-DDTHH:mm:ssZ"),
        q: this.filter.searchValue,
        qType: this.filter.searchBy?.value || "",
        page: this.filter.pagination.page
      })
    )
  }

  onScrollListParent(e: any) {
    (this.$refs.virtualScroll as any).handleParentScroll(e);
  }

  async onSuccessBulkOrder() {
    await this.getListKulioner();
    this.checkedData = [];
  }

  async getCycleList() {
    try {
      MainAppController.showLoading();
      await KulionerController.getCycleList();
    } finally {
      MainAppController.closeLoading();
    }
  }
}
</script>
<style scoped>
::v-deep(#time-range-picker.kulioner-calendar) {
  width: 260px;
}
.text_checkbox_all_list_kulioner {
  color: #4D4D4D !important;
}

::v-deep(#time-range-picker .time-range-picker-content) {
  right: 0 !important;
  left: unset !important;
}

::v-deep(#time-range-picker .triangle-up) {
  right: 22px !important;
  left: unset !important;
}

.kulioner-calendar ::v-deep(.vc-container) {
  border-color: #e0e0e0;
  border-radius: 0;
}
.kulioner-calendar ::v-deep(.vc-title) {
  font-weight: medium;
  font-size: small;
}
.kulioner-calendar ::v-deep(.vc-day-content) {
  width: 40px;
  height: 40px;
  font-weight: regular;
  font-size: small;
}
.kulioner-calendar ::v-deep(.vc-day-content:focus) {
  background-color: #b82025;
}
.kulioner-calendar ::v-deep(.vc-highlight) {
  width: 40px;
  height: 40px;
  background-color: #b82025 !important;
}
.kulioner-calendar ::v-deep(.vc-highlight.vc-highlight-base-middle) {
  width: 100%;
  background-color: #F8E9E9 !important;
}
.kulioner-calendar ::v-deep(.vc-highlight.vc-highlight-base-start) {
  width: 100%;
  background-color: #F8E9E9 !important;
}
.kulioner-calendar ::v-deep(.vc-highlight.vc-highlight-base-end) {
  width: 100%;
  background-color: #F8E9E9 !important;
}
.kulioner-calendar ::v-deep(.vc-dot) {
  margin-top: -25px;
  background-color: #00875A !important;
}
::v-deep .line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  text-overflow: ellipsis;
}
::v-deep .line-clamp-1 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  text-overflow: ellipsis;
}

.kulioner-footer-enter-active,
.kulioner-footer-leave-active {
  transition: all 0.5s ease-out;
}
.kulioner-footer-enter-from,
.kulioner-footer-leave-to {
  transform: translateY(100%);
}

::v-deep(.error-class img) {
  width: 224px;
  height: 190px;
}
</style>
