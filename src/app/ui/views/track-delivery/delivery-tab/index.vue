<template>
  <div
    class="
      bg-white
      flex flex-col
      text-12px
      xxl:text-14px
      overflow-hidden
      h-screen
      relative
      tab-content
    "
  >
    <div class="flex mt-4 tab-container">
      <div class="tab-item-container">
        <div
          v-for="tab in tabs"
          :key="tab.key"
          :class="
            `
            rounded-full
            text-10px
            xxl:text-14px
            py-2
            px-3
            mr-2
            
            ${isTabActive(tab.key) ? 'tab-active' : ''}
            cursor-pointer
            tab-item
          `
          "
          @click="changeTab(tab.key)"
        >
          {{ tab.title }}
        </div>
      </div>

      <div class="filter-container">
        <Search
          :onInput="onSearch"
          :onClear="clearSearch"
          :value="searchValue"
          placeholder="Cari No. Resi"
          class="search-filter"
        />
        <TimeRangePicker
          class="mr-2 datepicker"
          @select="setPeriode"
          ref="dateRangeFilter"
          :advanceStyle="{
            fontSize: 'text-sm'
          }"
          :maxDate="maxDateRange"
          :startDate="startDate"
          :endDate="endDate"
          isCloseDateAfterSelect
          showOptions="custom, hari ini, 7 hari terakhir, bulan ini"
          :isConvertName="true"
        />
        <advance-filter
          :routerName="routerName"
          @change="onChangeAdvancedFilter"
        />
      </div>
      <div class="filter-mobile-datepicker">
        <DatePickerBottomSheet
          type="range-1"
          placeholder="Pilih Tanggal"
          :maxDate="maxDateRange"
          :modelValue="{
            start: startDate,
            end: endDate
          }"
          @change="(e) => setPeriode([e.start, e.end])"
        />
      </div>
    </div>
    <OutPackages
      v-if="tabKeyActive === 'paket-kiriman-anda'"
      :routerName="routerName"
      @fetchDataPackages="fetchDataPackages"
    />
    <InPackages v-else @fetchDataPackages="fetchDataPackages" />
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import OutPackages from "./out-packages.vue";
import InPackages from "./in-packages.vue";
import AdvanceFilter from "./components/advance-filter.vue";
import debounce from "lodash/debounce";
import { TrackDeliveryController } from "@/app/ui/controllers/TrackDeliveryController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Constants";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";
import DatePickerBottomSheet from "@/app/ui/components/date-picker-bottomsheet/index.vue";

@Options({
  components: {
    OutPackages,
    InPackages,
    AdvanceFilter,
    DatePickerBottomSheet
  },
  computed: {}
})
export default class ActiveDelivery extends Vue {
  created() {
    this.setDefaultFilter();
  }

  setDefaultFilter() {
    let defaultQueryObject: any = "";
    if (this.$route.query?.q) {
      const urlParams = new URLSearchParams(atob(String(this.$route.query.q)));
      defaultQueryObject = Object.fromEntries(urlParams.entries());
    }
    const dashboardType =
      process.env.VUE_APP_IS_SENDER === "true"
        ? "sender-dashboard"
        : "corporate-dashboard";
    TrackDeliveryController.setPath(
      this.$route.name === "performa-pengiriman"
        ? `${dashboardType}/performance/list`
        : "stt/tracking/list"
    );
    TrackDeliveryController.setDefaultFilter(defaultQueryObject);
  }

  tabKeyActive = "paket-kiriman-anda";
  tabs = [
    {
      key: "paket-kiriman-anda",
      title: "Paket Kiriman Anda"
    },
    {
      key: "paket-untuk-anda",
      title: "Paket Untuk Anda"
    }
  ];

  get routerName() {
    return this.$route.name;
  }

  changeTab(key: string) {
    TrackDeliveryController.setStatusCategory(this.$route.name);
    TrackDeliveryController.setIsFromMe(key === "paket-kiriman-anda" ?? false);
    TrackDeliveryController.setConsignePhone(
      key === "paket-untuk-anda"
        ? AccountController.accountData.phone_number
        : ""
    );
    this.tabKeyActive = key;
    this.setDefaultFilter();
    this.onResetDateRange();

    if (IS_SENDER_ACCOUNT) {
      const eventFirstName =
        this.routerName === "pengiriman-aktif"
          ? "pengiriman_aktif"
          : "riwayat_pengiriman";
      const eventLastName =
        key === "paket-kiriman-anda"
          ? "paket_kiriman_anda"
          : "paket_untuk_anda";

      GTMCommonEvent(`sender_${eventFirstName}_${eventLastName}`);
    }
  }

  isTabActive(key: string) {
    return key === this.tabKeyActive;
  }

  // search resi
  get searchValue() {
    return TrackDeliveryController.search;
  }

  onSearch(value: string) {
    if (value.length > 3 || value.length === 0) {
      TrackDeliveryController.onSearchValue(value);
    }
  }

  clearSearch() {
    TrackDeliveryController.onSearchValue("");
  }

  // date range
  get startDate() {
    return TrackDeliveryController.dateRange.startDate;
  }
  get endDate() {
    return TrackDeliveryController.dateRange.endDate;
  }

  setPeriode(value: Array<any>) {
    if (value[0] && value[1]) {
      TrackDeliveryController.setStartDate(value[0]);
      TrackDeliveryController.setEndDate(value[1]);
      setTimeout(() => {
        TrackDeliveryController.setStatusCategory(this.$route.name);
        TrackDeliveryController.setIsFromMe(
          this.tabKeyActive === "paket-kiriman-anda" ?? false
        );
        TrackDeliveryController.setFirstPage();
        value[0] && value[1] && this.onRequest();
      }, 100);
    }
  }

  onResetDateRange() {
    const refs: any = this.$refs?.dateRangeFilter;
    refs.dates = {
      start: this.startDate,
      end: this.endDate
    };
    refs.onDateSelected();
  }

  get maxDateRange() {
    return new Date();
  }

  async onRequest() {
    await TrackDeliveryController.initDataTrackingList();
  }

  async fetchDataPackages() {
    await TrackDeliveryController.fetchTryDataPackages();
  }

  // advance filter
  onChangeAdvancedFilter = debounce(event => {
    TrackDeliveryController.setAdvanceFilterData(event);
    this.onRequest();
  }, 500);
}
</script>
<style scoped>
.tab-container {
  @media (max-width: 599px) {
    @apply flex-col;
  }

  @media (max-width: 1270px) {
    @apply flex-col;
  }
}

.tab-item-container {
  @apply flex flex-row items-baseline;

  @media (max-width: 599px) {
    @apply flex flex-row w-full justify-center items-baseline;
  }
}

.tab-item {
  @apply bg-white border border-red-lp-100 text-red-lp-100;

  @media (max-width: 599px) {
    @apply text-sm border border-gray-lp-400 text-gray-lp-600 w-full text-center;
  }

  @media (max-width: 375px) {
    @apply text-xs;
  }

  @media (max-width: 336px) {
    font-size: 10px;
  }
}

.tab-item.tab-active {
  @apply bg-red-lp-100 text-white;

  @media (max-width: 599px) {
    @apply border border-red-lp-100 bg-red-lp-50 text-red-lp-100;
  }
}

.filter-container {
  @apply flex flex-row justify-center;

  @media (max-width: 1270px) {
    @apply mt-3;

    justify-content: normal;
  }
}

.filter-container .datepicker {
  @media (max-width: 1270px) {
    @apply hidden; 
  }
}

.filter-container .search-filter {
  @apply pl-10;

  @media (max-width: 599px) {
    @apply p-0 w-full;
  }

  @media (max-width: 1270px) {
    @apply pl-0;
  }
}

.filter-container .advance-filter {
  @media (max-width: 1270px) {
    @apply hidden;
  }
}

.filter-mobile-datepicker {
  @apply hidden;

  @media (max-width: 1270px) {
    @apply block mt-3;
  }
}

.tab-content {
  @media (max-height: 600px) {
    display: block; 
    overflow: auto;
  }
}
</style>
