<template>
  <div id="history-hanging-incoming" class="w-full h-full bg-gray-100 p-2">
    <div
      class="flex flex-col gap-y-2 mt-2 mb-2 h-full"
    >
      <div 
        class="p-3 bg-white flex flex-col gap-y-2 rounded-2xl"
        :class="`${ !historyData.length && !loading ? 'h-full' : '' }`"
      >         
        <FilterHistory @filter="filterHistoryHangingIncoming"/>
        <div 
          v-if="historyData.length || loading"
          class="overflow-auto border border-gray-lp-1400 rounded-2xl"
          style="max-height: calc(calc(100vh / var(--viewport-scale)) - 330px);"
        >
          <table 
            class="w-full"
          >
            <thead
              class="bg-gray-lp-700 text-sm text-gray-lp-300 font-semibold"
            >
              <th class="py-2.5 w-1/20">
                <span class="px-3 flex justify-start">
                  No.
                </span>
              </th>
              <th class="py-2.5 w-2/20">
                <span
                  class="px-3 flex justify-start"
                >
                  No AWB/BAG
                </span>
              </th>
              <th class="py-2.5 w-2/20">
                <span
                  class="px-3 flex justify-start"
                >
                  No. STT
                </span>
              </th>
              <th class="py-2.5 w-2/20">
                <span
                  class="px-3 flex justify-start"
                >
                  Hanging
                </span>
              </th>
              <th class="py-2.5 w-3/20">
                <span
                  class="px-3 flex justify-start"
                >
                  Status keberadaan paket
                </span>
              </th>
              <th class="py-2.5 w-3/20">
                <span
                  class="px-3 flex justify-start"
                >
                  Lokasi keberadaan paket
                </span>
              </th>
              <th class="py-2.5 w-3/20">
                <span
                  class="px-3 flex justify-center"
                >
                  Keterangan
                </span>
              </th>
            </thead>
            <tbody v-if="loading">
              <tr v-for="index in 10" :key="index" class="cursor-wait border-t border-gray-lp-1400">
                <td
                  v-for="indexColumn in 7"
                  :key="indexColumn"
                  class="px-3 py-3"
                >
                  <Skeleton height="1.3rem" />
                </td>
              </tr>
            </tbody>
            <tbody v-else>
              <tr
                v-for="(item, index) in historyData"
                :key="`history-incoming-${index}`"
                class="border-t border-gray-lp-1400 text-sm text-gray-lp-300"
              >
                <td class="text-left px-3 py-3 font-normal">
                  {{ index + 1 }}
                </td>
                <td class="text-left px-3 py-3">
                  <div class="flex flex-col items-start gap-1">
                    <span class="font-bold">{{ item.awbNo }}</span>
                    <span class="font-normal">{{ item.bagNo }}</span>
                  </div>
                </td>
                <td class="text-left px-3 py-3">
                  <div class="flex flex-col items-start gap-1">
                    <span class="font-bold">{{ item.sttNo }}</span>
                    <span 
                      v-if="item.aggregator"
                      class="font-normal text-xs px-2 rounded-lg bg-gray-lp-1000"
                    >Aggregator</span>
                  </div>
                </td>
                <td class="text-left px-3 py-3">
                  <span 
                    class="font-normal text-sm py-0.5 px-2 rounded-md"
                    :class="`${mapHangingDays(item).color}`"
                  >{{ mapHangingDays(item).label }}</span>
                </td>
                <td class="text-left px-3 py-3">
                  <div class="flex flex-col items-start gap-1">
                    <span 
                      class="font-normal text-sm py-0.5 px-2 rounded-2xl"
                      :class="`${mapTicketStatus(item).color}`"
                    >{{ mapTicketStatus(item).label }}</span>
                    <span 
                      v-if="item.existenceStatus !== 'belum_ditemukan' && item.existenceStatus"
                      class="text-gray-lp-300 font-normal text-10px"
                      >{{ item.existenceUsername + ' - ' + formatDateToString(item.existenceFindAt) }}</span>
                  </div>
                </td>
                <td class="text-left px-3 py-3 font-normal text-sm">
                  {{ item.existenceLocation ? item.existenceLocation : '-' }}
                </td>
                <td class="text-center px-3 py-3">
                  <div class="flex flex-col items-center">
                    <span class="font-normal text-xs px-2 rounded-lg bg-gray-lp-1000 mb-1"
                    >{{ item.status }}</span>
                    <span class="font-bold text-10px">{{ item.username }}</span>
                    <span class="font-normal text-10px">{{ item.createdAt ? $moment(item.createdAt).format('DD MMMM YYYY, HH:mm') : '-' }}</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <ErrorMessage
          v-else-if="errorCause"
          class="h-full"
          :errorType="errorCause"
        />
        <EmptyState
          v-else
          class="h-full"
          icon="noData_empty"
          customHeaderMessage="Data belum tersedia"
          customMessage="Jika sudah ada data, maka akan muncul di sini secara otomatis."
        />
      </div>
      <div 
        v-if="historyData.length && !loading"
        class="px-3 bg-white rounded-2xl"
      >
        <PaginationV3
          v-model:pagination="historyPagination"
          @set-page="toPageV3"
          :renderedData="historyData.length"
          paginationWidth="w-full"
          paginationPaddingVertical="py-1"
        />
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { SttHangingController } from "@/app/ui/controllers/SttHangingController";
import { HistoryHangingIncomingFilterRequest, HistoryHangingIncomingEntities, HistoryHangingIncoming } from '@/domain/entities/HangingIncoming';
import PaginationV3 from "@/app/ui/components/pagination-v3/index.vue";
import { Pagination } from '@/domain/entities/Pagination';
import formatDate from '@/app/infrastructures/misc/common-library/FormatDate';
import FilterHistory from '../components/filter-history.vue'
import { debounce } from 'lodash';

@Options({
  components: {
    PaginationV3,
    FilterHistory
  }
})

export default class TabRiwayatHangingIncoming extends Vue {
  historyDataEntities = new HistoryHangingIncomingEntities();
  filter = new HistoryHangingIncomingFilterRequest();
  loading = false;
  errorCause = "";

  mounted() {
    this.getHistoryHangingIncoming(new HistoryHangingIncomingFilterRequest());
  }

  get historyPagination() {
    return this.historyDataEntities.pagination;
  }

  get historyData() {
    return this.historyDataEntities.data;
  }

  filterHistoryHangingIncoming = debounce(
    (filter: HistoryHangingIncomingFilterRequest) => {
      if (this.loading) return
      this.filter = filter;
      this.getHistoryHangingIncoming(this.filter);
    },
    250
  );

  async getHistoryHangingIncoming(filter: HistoryHangingIncomingFilterRequest) {
    this.errorCause = "";
    try {
      this.loading = true;
      const res = await SttHangingController.getHistoryHangingIncoming(filter);
      this.historyDataEntities = res;
    } catch(err) {
      this.errorCause = err.response ? "server" : "internet";
    } finally {
      this.loading = false;
    }
  }

  toPageV3(value: number) {
    if (value === this.historyPagination.page) {
      return;
    }
    this.historyDataEntities.pagination.page = value;
    this.filter.page = value;
    this.getHistoryHangingIncoming(this.filter);
  }

  mapHangingDays(item: HistoryHangingIncoming) {
    const colorMap: Record<number, string> = {
      1: "bg-aqua-lp-200 text-aqua-lp-500",
      2: "bg-aqua-lp-200 text-aqua-lp-500",
      3: "bg-aqua-lp-200 text-aqua-lp-500",
      4: "bg-aqua-lp-200 text-aqua-lp-500",
      5: "bg-yellow-lp-200 text-yellow-lp-100",
      6: "bg-orange-lp-100 text-orange-lp-200"
    };

    let color = "bg-white text-gray-lp-300";

    if (item.hangingDays != null) {
      if (colorMap[item.hangingDays]) {
        color = colorMap[item.hangingDays];
      } else if (item.hangingDays >= 7) {
        color = "bg-red-lp-2000 text-white";
      }
    }

    const label =
      item.hangingDays != null
        ? item.hangingDays < 7
          ? `${item.hangingDays} Hari`
          : "≥7 Hari"
        : "-";

    return { label, color };
  }

  mapTicketStatus(stt: HistoryHangingIncoming) {
    const label: any = {
      "belum_ditemukan": "Belum Ditemukan",
      "ditemukan_konsol": "Aktual Paket di Konsol",
      "ditemukan_pos": "Aktual Paket di POS"
    }

    const color: any = {
      "belum_ditemukan": "bg-pink-lp-200 text-red-lp-100",
      "ditemukan_konsol": "bg-blue-lp-600 text-blue-lp-700",
      "ditemukan_pos": "bg-purple-lp-100 text-purple-lp-800"
    }

    return {
      label: label[stt.existenceStatus] ?? "-",
      color: color[stt.existenceStatus] ?? ""
    }
  }

  // Format Date
  formatDateToString(date: string) {
    return formatDate(date);
  }
}
</script>