<template>
  <div id="history-follow-up-last-mile" class="w-full h-full bg-gray-100 p-3 overflow-auto pb-16">
    <div
      class="bg-white p-4 rounded-xl w-full"
      :class="historyFollowUpLastMile.length ? '' : 'h-full'"
    >
      <div class="flex items-center gap-x-2">
        <div class="w-68">
          <TimeRangePicker
            id="filter-date-range-follow-up-history-hanging-last-mile"
            :placeholder="$t('placeholderDatePicker')"
            :default="$t('custom')"
            :startDate="filter.startDate"
            :endDate="filter.endDate"
            @select="setDateRange"
            class="w-full"
          />
        </div>

        <div id="filter-activity-type">
          <Select
            class="w-68"
            :dataSelect="activityType"
            :onOpenSelect="() => onOpenActivityType(true)"
            :onCloseSelect="() => onOpenActivityType(false)"
            :onChooseSelect="onSelectActivityType"
            :value="filter.activityType"
            :isOpenMenu="activityTypeSelect"
            placeholder="Status aktivitas"
          />
        </div>
      </div>
      <div
        v-if="historyFollowUpLastMile.length || isLoading"
        class="mt-4"
      >
        <div v-if="isLoading" class="flex flex-col gap-4">
          <div 
            v-for="index in 2" 
            :key="index"
            class="w-full border border-gray-lp-1400 rounded-2xl"
          >
            <div class="bg-gray-lp-1200 p-4 rounded-t-2xl text-gray-lp-300 font-semibold text-sm"><Skeleton /></div>
            <div
              v-for="index2 in 2"
              :key="index2"
              class="px-4" 
            >
              <div class="py-4">
                <div class="flex gap-1 items-center">
                  <Skeleton />
                </div>
                <div class="flex gap-1 items-center">
                  <Skeleton />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="flex flex-col gap-4">
          <div 
            v-for="(data, index) in historyFollowUpLastMile" 
            :key="index"
            class="w-full border border-gray-lp-1400 rounded-2xl"
          >
            <div class="bg-gray-lp-1200 p-4 rounded-t-2xl text-gray-lp-300 font-semibold text-sm">{{ $moment(data.date).format('DD MMM YYYY') }}</div>
            <div
              v-for="(detail, index2) in data.activities"
              :key="index2"
              class="px-4" 
            >
              <div
                class="py-4"
                :class="index2 === data.activities.length - 1 ? '' : 'border-b border-gray-lp-1400'"
              >
                <div class="flex gap-1 items-center">
                  <div class="font-bold text-base text-black-lp-200">{{ mapActivityType(detail).label }}</div>
                  <img :src="require(`@/app/ui/assets/svg/${mapActivityType(detail).icon}.svg`)" alt="icon-hanging" />
                </div>
                <div class="flex gap-1 items-center">
                  <img src="@/app/ui/assets/svg/ics_f_check_circle.svg" alt="check">
                  <div class="text-base font-bold text-green-lp-100">Selesai di follow up</div>
                  <div>({{ detail.username }}, {{ formatDateToString(detail.createdAt) }})</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        v-else
        class="flex justify-center items-center h-full"
      >
        <EmptyState
          icon="noData_empty"
          customHeaderMessage="Belum ada riwayat"
          customMessage="Anda belum memiliki riwayat apa pun saat ini."
        />
      </div>
    </div>
    <div 
      v-if="historyFollowUpLastMile.length" 
      class="bottom-5 mb-6 mt-4 bg-white px-4 rounded-xl w-full"
    >
      <PaginationV3
        id="pagination-history-follow-up-last-mile"  
        v-model:pagination="pagination"
        @set-page="toPage"
        :renderedData="historyFollowUpLastMile.length"
        paginationWidth="w-full"
      />
    </div>
  </div>
</template>
<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { SttHangingController } from "@/app/ui/controllers/SttHangingController";
import { ActivitiesDetail, HistoryFollowUpLastMile, HistoryFollowUpLastMileEntities, HistoryFollowUpLastMileRequest } from "@/domain/entities/HangingLastMile";
import { debounce } from "lodash";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import { Pagination } from "@/domain/entities/Pagination";
import PaginationV3 from "@/app/ui/components/pagination-v3/index.vue";
import moment from "moment";

@Options({
  components: {
    PaginationV3,
  }
})

export default class TabRiwayatFollowUpLastMile extends Vue {
  isLoading = false;
  errorState = "";
  filterDate = new Date();
  filter = new HistoryFollowUpLastMileRequest();
  historyFollowUpLastMile: HistoryFollowUpLastMile[] = [];
  pagination = new Pagination(1, 10)

  setDateRange([startDate, endDate]: string[]) {
    this.filter = new HistoryFollowUpLastMileRequest({
      ...this.filter,
      startDate: startDate ? moment(startDate).format('YYYY-MM-DD') : "",
      endDate: endDate ? moment(endDate).format('YYYY-MM-DD') : ""
    });
    startDate && endDate && this.getFilter(this.filter);
  }

  activityType = [
    { name: "Semua aktivitas", value: "" },
    { name: "Follow Up ke Kurir", value: "follow_up_courier" },
    { name: "Follow Up ke PIC Last Mile", value: "follow_up_pic_last_mile" },
    { name: "Cari Barang di Gudang", value: "follow_up_warehouse" },
  ];

  activityTypeSelect = false;
  onOpenActivityType(value: boolean) {
    this.activityTypeSelect = value;
  }

  onSelectActivityType(_: string, value: string) {
    this.filter.activityType = value;
    this.onOpenActivityType(false);
    this.getFilter(this.filter);
  }

  async mounted() {
    await this.getHistoryFollowUpLastMile(new HistoryFollowUpLastMileRequest());
  }

  getFilter = debounce((filter: Partial<HistoryFollowUpLastMileRequest>) => {
    this.filter = new HistoryFollowUpLastMileRequest(filter);
    this.getHistoryFollowUpLastMile(this.filter);
  }, 250);

  async getHistoryFollowUpLastMile(params: HistoryFollowUpLastMileRequest) {
    try {
      this.isLoading = true;
      const res = await SttHangingController.getHistoryFollowUpLastMile(params);
      this.historyFollowUpLastMile = res.data;
      this.pagination = res.pagination;
      this.errorState = "";
    } catch (err) {
      this.errorState = "Failed to load data.";
      this.historyFollowUpLastMile = [];
    } finally {
      this.isLoading = false;
    }
  }

  async toPage(page: number) {
    if (page === this.pagination.page) {
      return;
    }
    this.pagination.page = page;
    this.filter = new HistoryFollowUpLastMileRequest({
      ...this.filter,
      page: page
    });
    await this.getHistoryFollowUpLastMile(this.filter);
  }

  mapActivityType(activitie: ActivitiesDetail) {
    const label: any = {
      "follow_up_courier": `Follow Up ke Kurir ${activitie.followUp?.courierName}`,
      "follow_up_pic_last_mile": `Follow Up ke PIC Last Mile`,
      "follow_up_warehouse": "Cari Barang di Gudang",
    }

    const icon: any = {
      "follow_up_courier": "kurir-hanging",
      "follow_up_pic_last_mile": "ic_pic",
      "follow_up_warehouse": "ic_search_hanging",
    }

    return {
      label: label[activitie.activityType] ?? "Follow Up ke PIC Last Mile",
      icon: icon[activitie.activityType] ?? "ic_plane_hanging"
    }
  }

  formatDateToString(date: string) {
    return formatDate(date);
  }
}
</script>
<style scoped>
#filter-date > div {
  margin-bottom: unset;
}

::v-deep #filter-activity-type > div > div > div {
  padding-top: 8px;
  padding-bottom: 9px;
}
</style>