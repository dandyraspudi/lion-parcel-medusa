<template>
  <div class="bg-white p-3 flex flex-col gap-3 rounded-2xl">
    <!-- header -->
    <div class="flex gap-6 justify-between items-center">
      <div class="text-black-lp-200">
        <div class="text-xl font-bold">Dashboard Hanging Incoming</div>
        <div class="flex gap-1">
          <img src="@/app/ui/assets/svg/announce-hanging.svg" alt="announce-hanging">
          <div class="text-xs">
            AWB dengan STT hanging 
            <span class="text-black-lp-200 font-bold text-sm">≥ 3hari</span> 
            pada status 
            <span class="text-black-lp-200 font-bold text-sm">ARR/DROPOFF_TRUCKING/STI-DEST/SHORTLAND</span> 
            untuk segera di 
            <span class="text-black-lp-200 font-bold text-sm">DEL</span>
          </div>
        </div>
      </div>

      <!-- right actions -->
      <div>
        <div class="mb-2 flex text-green-lp-100 gap-1 text-sm">
          <img src="@/app/ui/assets/svg/sync-hanging.svg" alt="sync-hanging">
          <span class="font-semibold mr-0.5">Sync terakhir</span>
          <span class="italic">{{ formatDate(dataSummary.lastSync, 'DD MMMM YYYY, HH:mm') }}</span>
        </div>
        <div class="flex gap-2 justify-end">
          <button
            id="btn-search-stt-hanging"
            class="flex items-center text-sm bg-red-lp-100 text-white px-4 py-2 rounded-md font-semibold"
            @click="$router.push('/cari-stt/scan')"
          >
            <img src="@/app/ui/assets/svg/scan-hanging.svg" class="mr-2">
            Cari STT
          </button>
          <button
            id="btn-history-hanging"
            class="flex items-center text-sm bg-white text-red-lp-100 px-4 py-2 rounded-md font-semibold border border-red-lp-100"
            @click="$router.push('/dashboard/history-hanging-incoming')"
          >
            <img src="@/app/ui/assets/svg/history-hanging.svg" class="mr-2">
            Riwayat
          </button>
        </div>
      </div>
    </div>

    <!-- grid -->
    <div class="grid-custom">
      <!-- loop cards -->
      <div v-for="(c, i) in allCards" :key="i" class="flex flex-col gap-2">
        <!-- summary -->
        <div
          v-if="c.type === 'summary'"
          class="flex flex-col pt-3 gap-2 rounded-2xl justify-between bg-white border border-b-0 border-gray-lp-1400"
          :class="i === 0 ? 'class-activity' : ''"
        >
          <div class="flex flex-col gap-2 px-3">
            <div class="flex text-sm text-gray-lp-300 items-center justify-center">
              <img :src="c.icon" :alt="c.alt" class="mr-2">
              Total <span class="font-bold text-black-lp-200 px-1">{{ c.label }}</span> {{ i === 0 ? 'yang harus dilakukan' : 'hanging' }}
            </div>
            <div
              class="flex justify-center font-bold   h-16 items-center"
              :class="i === 0 ? 'text-red-lp-2000 text-5xl' : 'text-black-lp-200 text-34px'"
            >
              {{ c.pending || 0 }}
            </div>
          </div>
          <div class="class-bottom-card text-black-lp-200 px-3 py-1 rounded-2xl flex justify-center items-center text-xs">
            <span class="text-sm font-bold">{{ c.done || 0 }}</span>/{{ c.total || 0 }} {{ i === 0 ? 'Aktivitas sudah dilakukan' : 'sudah proses hari ini' }}
          </div>
        </div>

        <!-- status -->
        <div v-else class="flex rounded-2xl border border-gray-lp-1400 p-2 justify-between gap-1">
          <div class="flex p-2 rounded-xl bg-gray-lp-1000 w-3/4">
            <div class="flex justify-start items-center">
              <img :src="c.icon" :alt="c.alt" class="mr-2">
              <div class="text-black-lp-200">
                <div class="font-semibold text-10px">{{ c.status }}</div>
                <div class="font-bold text-base">{{ c.awb || 0 }} AWB</div>
              </div>
            </div>
          </div>
          <div class="w-1/4 text-black-lp-200 px-2 flex flex-col gap-1">
            <div class="border-b border-gray-lp-1600">
              <div class="text-10px">Total BAG</div>
              <div class="text-sm font-bold pb-1">{{ c.totalBag || 0 }}</div>
            </div>
            <div>
              <div class="text-10px">Total STT</div>
              <div class="text-sm font-bold">{{ c.totalStt || 0 }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, prop } from "vue-class-component";
import { formatDate } from '@/app/infrastructures/misc/Utils';
import { HangingIncomingSummary, ByStatusDetail } from "@/domain/entities/HangingIncoming";

class Props {
  dataSummary = prop<HangingIncomingSummary>({
    default: () => ({}),
    type: Object,
  });
}

export default class HeaderSummaryHangingIncoming extends Vue.with(Props) {
  formatDate = formatDate

  get allCards() {
    // summary cards
    const summary = [
      {
        type: "summary",
        icon: require("@/app/ui/assets/svg/total-active-awb-hanging.svg"),
        alt: "total-active-awb-hanging",
        label: "Aktivitas",
        pending: this.dataSummary.activitiesPending,
        done: this.dataSummary.activitiesDone,
        total: this.dataSummary.totalActivities,
      },
      {
        type: "summary",
        icon: require("@/app/ui/assets/svg/total-active-awb-hanging.svg"),
        alt: "total-awb-hanging",
        label: "AWB",
        pending: this.dataSummary.awbHangingPending,
        done: this.dataSummary.awbHangingDone,
        total: this.dataSummary.totalAwbHanging,
      },
      {
        type: "summary",
        icon: require("@/app/ui/assets/svg/total-bag-hanging.svg"),
        alt: "total-bag-hanging",
        label: "BAG",
        pending: this.dataSummary.bagHangingPending,
        done: this.dataSummary.bagHangingDone,
        total: this.dataSummary.totalBagHanging,
      },
      {
        type: "summary",
        icon: require("@/app/ui/assets/svg/total-stt-hanging.svg"),
        alt: "total-stt-hanging",
        label: "STT",
        pending: this.dataSummary.sttHangingPending,
        done: this.dataSummary.sttHangingDone,
        total: this.dataSummary.totalSttHanging,
      },
    ];

    // status cards
    const statusTemplates = [
      { icon: require("@/app/ui/assets/svg/plane-hanging.svg"), alt: "plane", status: "CARGO PLANE ARR" },
      { icon: require("@/app/ui/assets/svg/truck-hanging.svg"), alt: "truck", status: "DROPOFF TRUCKING" },
      { icon: require("@/app/ui/assets/svg/shortland-hanging.svg"), alt: "shortland", status: "SHORTLAND" },
      { icon: require("@/app/ui/assets/svg/sti-dest-hanging.svg"), alt: "sti-dest", status: "STI-DEST" },
    ];

    const status = statusTemplates.map((tpl, i) => {
      const s = (this.dataSummary.byStatus && this.dataSummary.byStatus.find(item => item.status === tpl.status)) || new ByStatusDetail();
      return {
        type: "status",
        icon: tpl.icon,
        alt: tpl.alt,
        status: tpl.status,
        awb: s.awb || 0,
        totalBag: s.totalBag || 0,
        totalStt: s.totalStt || 0,
      };
    });

    return [...summary, ...status];
  }
}
</script>

<style scoped>
.grid-custom {
  display: grid;
  grid-template-columns: 28% 23% 23% 23%;
  justify-content: space-between;
  gap: 8px;
}
.class-activity {
  background: linear-gradient(119.5deg, rgba(160, 233, 229, 0.5) 0%, rgba(200, 240, 238, 0.5) 52.64%, rgba(92, 205, 199, 0.5) 107.34%);
}
.class-bottom-card {
  background: linear-gradient(90deg, #D2FFEF 0%, #FFFFFF 100%);
  border: 1px solid rgba(192, 235, 207, 1);
}
</style>
