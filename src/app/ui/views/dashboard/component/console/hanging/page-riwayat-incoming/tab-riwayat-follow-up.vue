<template>
  <div id="history-follow-up-incoming" class="w-full h-full bg-gray-100 p-3 overflow-auto">
    <div
      class="bg-white p-4 rounded-xl w-full"
      :class="historyFollowUpIncoming.length ? '' : 'h-full'"
    >
      <div class="flex items-center gap-x-2">
        <div class="w-68">
          <TimeRangePicker
            id="filter-date-range-follow-up-history-hanging-incoming"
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
        v-if="historyFollowUpIncoming.length || isLoading"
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
            v-for="(data, index) in historyFollowUpIncoming" 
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
      v-if="historyFollowUpIncoming.length" 
      class="mb-6 mt-4 bg-white px-4 rounded-xl w-full"
    >
      <PaginationV3
        id="pagination-history-follow-up-incoming"  
        v-model:pagination="pagination"
        @set-page="toPage"
        :renderedData="historyFollowUpIncoming.length"
        paginationWidth="w-full"
      />
    </div>
  </div>
</template>
<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { SttHangingController } from "@/app/ui/controllers/SttHangingController";
import { ActivitiesDetail, HistoryFollowUpIncoming, HistoryFollowUpIncomingEntities, HistoryFollowUpIncomingRequest } from "@/domain/entities/HangingIncoming";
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

export default class TabRiwayatFollowUpIncoming extends Vue {
  isLoading = false;
  errorState = "";
  filterDate = new Date();
  filter = new HistoryFollowUpIncomingRequest();
  historyFollowUpIncoming: HistoryFollowUpIncoming[] = [];
  pagination = new Pagination(1, 10)

  setDateRange([startDate, endDate]: string[]) {
    this.filter = new HistoryFollowUpIncomingRequest({
      ...this.filter,
      startDate: startDate ? moment(startDate).format('YYYY-MM-DD') : "",
      endDate: endDate ? moment(endDate).format('YYYY-MM-DD') : ""
    });
    startDate && endDate && this.getFilter(this.filter);
  }

  activityType = [
    { name: "Semua aktivitas", value: "" },
    { name: "Follow Up ke Agen Bandara", value: "follow_up_airport" },
    { name: "Follow Up ke Kurir Truk", value: "follow_up_courier_truck" },
    { name: "Follow Up ke Checker", value: "follow_up_checker" },
    { name: "Cari Barang di Gudang", value: "follow_up_warehouse" },
    { name: "Follow Up ke Konsol", value: "follow_up_konsol" },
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
    await this.getHistoryFollowUpIncoming(new HistoryFollowUpIncomingRequest());
  }

  getFilter = debounce((filter: Partial<HistoryFollowUpIncomingRequest>) => {
    this.filter = new HistoryFollowUpIncomingRequest(filter);
    this.getHistoryFollowUpIncoming(this.filter);
  }, 250);

  async getHistoryFollowUpIncoming(params: HistoryFollowUpIncomingRequest) {
    try {
      this.isLoading = true;
      const res = await SttHangingController.getHistoryFollowUpIncoming(params);
      this.historyFollowUpIncoming = res.data;
      this.pagination = res.pagination
      this.errorState = "";
    } catch (err) {
      this.errorState = "Failed to load data.";
      this.historyFollowUpIncoming = [];
    } finally {
      this.isLoading = false;
    }
  }

  async toPage(page: number) {
    if (page === this.pagination.page) {
      return;
    }
    this.pagination.page = page;
    this.filter = new HistoryFollowUpIncomingRequest({
      ...this.filter,
      page: page
    });
    await this.getHistoryFollowUpIncoming(this.filter);
  }

  mapActivityType(activitie: ActivitiesDetail) {
    const label: any = {
      "follow_up_airport": "Follow Up ke Agen Bandara",
      "follow_up_courier_truck": `Follow Up ke Kurir Truk ${activitie.followUp?.courierName}`,
      "follow_up_checker": `Follow Up ke Checker ${activitie.followUp?.username}`,
      "follow_up_warehouse": "Cari Barang di Gudang",
      "follow_up_konsol": `Follow Up ke Konsol ${activitie.followUp?.origin3lc} - ${activitie.followUp?.originName}`
    }

    const icon: any = {
      "follow_up_airport": "ic_plane_hanging",
      "follow_up_courier_truck": "ic_truck_hanging",
      "follow_up_checker": "ic_checker_hanging",
      "follow_up_warehouse": "ic_search_hanging",
      "follow_up_konsol": "ic_console_hanging"
    }

    return {
      label: label[activitie.activityType] ?? "Follow Up ke Agen Bandara",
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