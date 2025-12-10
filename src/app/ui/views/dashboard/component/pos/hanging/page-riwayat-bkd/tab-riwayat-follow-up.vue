<template>
  <div id="history-follow-up-incoming" class="w-full h-full bg-gray-100 overflow-auto">
    <div
      class="bg-white p-4 rounded-xl w-full"
      :class="historyFollowUpBooking.length ? '' : 'h-full'"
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
        v-if="historyFollowUpBooking.length || isLoading"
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
            v-for="(data, index) in historyFollowUpBooking" 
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
                  <div class="text-black-lp-200">({{ detail.username }}, <span class="text-gray-lp-800">{{ formatDateToString(detail.createdAt) }}</span>)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ErrorMessage
        v-else-if="errorState"
        class="h-full"
        :errorType="errorState"
      />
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
      v-if="historyFollowUpBooking.length" 
      class="mb-6 mt-4 bg-white px-4 rounded-xl w-full"
    >
      <PaginationV3
        id="pagination-history-follow-up-incoming"  
        v-model:pagination="pagination"
        @set-page="toPage"
        :renderedData="historyFollowUpBooking.length"
        paginationWidth="w-full"
      />
    </div>
  </div>
</template>
<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { SttHangingController } from "@/app/ui/controllers/SttHangingController";
import { HistoryFollowUpBooking, ActivitiesFollowUpBooking, HistoryFollowUpBookingFilterRequest  } from '@/domain/entities/HangingBooking';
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

export default class TabRiwayatFollowUpBooking extends Vue {
  isLoading = false;
  errorState = "";
  filterDate = new Date();
  filter = new HistoryFollowUpBookingFilterRequest();
  historyFollowUpBooking: HistoryFollowUpBooking[] = [];
  pagination = new Pagination(1, 10)

  setDateRange([startDate, endDate]: string[]) {
    this.filter = new HistoryFollowUpBookingFilterRequest({
      ...this.filter,
      startDate: startDate ? moment(startDate).format('YYYY-MM-DD') : "",
      endDate: endDate ? moment(endDate).format('YYYY-MM-DD') : ""
    });
    startDate && endDate && this.getFilter(this.filter);
  }

  activityType = [
    { name: "Semua aktivitas", value: "" },
    { name: "Follow Up ke Partner/Client", value: "follow_up_partner_client" },
    { name: "Follow Up ke User", value: "follow_up_username" },
    { name: "Cari Barang di Gudang", value: "follow_up_warehouse" }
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
    await this.getHistoryFollowUpBooking(new HistoryFollowUpBookingFilterRequest());
  }

  getFilter = debounce((filter: Partial<HistoryFollowUpBookingFilterRequest>) => {
    this.filter = new HistoryFollowUpBookingFilterRequest(filter);
    this.getHistoryFollowUpBooking(this.filter);
  }, 250);

  async getHistoryFollowUpBooking(params: HistoryFollowUpBookingFilterRequest) {
    try {
      this.errorState = "";
      this.isLoading = true;
      const res = await SttHangingController.getHistoryFollowUpBooking(params);
      this.historyFollowUpBooking = res.data;
      this.pagination = res.pagination
    } catch (err) {
      this.errorState = err.response ? "server" : "internet";
    } finally {
      this.isLoading = false;
    }
  }

  async toPage(page: number) {
    if (page === this.pagination.page) {
      return;
    }
    this.pagination.page = page;
    this.filter = new HistoryFollowUpBookingFilterRequest({
      ...this.filter,
      page: page
    });
    await this.getHistoryFollowUpBooking(this.filter);
  }

  mapActivityType(activitie: ActivitiesFollowUpBooking) {
    const label: any = {
      "follow_up_partner_client": `Follow Up ke ${activitie.followUp?.partnerName}`,
      "follow_up_username": `Follow Up ke ${activitie.followUp?.username}`,
      "follow_up_warehouse": "Cari STT di Gudang",
    }

    const icon: any = {
      "follow_up_partner_client": activitie.followUp?.partnerType === "client" ? "ic_followup_client" : "ic_followup_console",
      "follow_up_username": "ic_pic",
      "follow_up_warehouse": "ic_search_hanging"
    }

    return {
      label: label[activitie.activityType] ?? "-",
      icon: icon[activitie.activityType] ?? "ic_pic"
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
