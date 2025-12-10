<template>
  <div class="bg-white p-3 flex flex-col gap-3 rounded-2xl">
    <!-- header -->
    <div class="flex gap-6 justify-between items-center">
      <div class="text-black-lp-200">
        <div class="text-xl font-bold">Dashboard Hanging Last Mile</div>
        <div class="flex gap-1">
          <img src="@/app/ui/assets/svg/announce-hanging.svg" alt="announce-hanging">
          <div class="text-xs">
            STT hanging 
            <span class="text-black-lp-200 font-bold text-sm">≥ 3hari</span> 
            pada 
            <span class="text-black-lp-200 font-bold text-sm">DEL/DEX/CODREJ</span> 
            untuk segera 
            <span class="text-black-lp-200 font-bold text-sm">DEL ulang atau RTS.</span>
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
            id="btn-search-stt-hanging-last-mile"
            class="flex items-center text-sm bg-red-lp-100 text-white px-4 py-2 rounded-md font-semibold"
            @click="$router.push('/cari-stt/scan')"
          >
            <img src="@/app/ui/assets/svg/scan-hanging.svg" class="mr-2">
            Cari STT
          </button>
          <button
            id="btn-history-hanging-last-mile"
            class="flex items-center text-sm bg-white text-red-lp-100 px-4 py-2 rounded-md font-semibold border border-red-lp-100"
            @click="$router.push('/dashboard/history-hanging-lastmile')"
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
        <div
          class="flex flex-col pt-3 gap-2 rounded-2xl justify-between bg-white border border-b-0 border-gray-lp-1400"
          :class="i === 0 ? 'class-activity' : ''"
        >
          <div class="flex flex-col gap-2 px-3">
            <div class="flex text-sm text-gray-lp-300 items-center justify-center">
              <img :src="c.icon" :alt="c.alt" class="mr-2">
              Total <span class="text-black-lp-200 px-1" :class="i === 0 ? '' : 'font-bold'">{{ c.label }}</span> {{ i === 0 ? 'yang harus dilakukan' : '' }}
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
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, prop } from "vue-class-component";
import { formatDate } from '@/app/infrastructures/misc/Utils';
import { HangingLastMileSummary } from "@/domain/entities/HangingLastMile";

class Props {
  dataSummary = prop<HangingLastMileSummary>({
    default: () => ({}),
    type: Object,
  });
}

export default class HeaderSummaryHangingLastMile extends Vue.with(Props) {
  formatDate = formatDate

  get allCards() {
    // summary cards
    const summary = [
      {
        icon: require("@/app/ui/assets/svg/total-active-awb-hanging.svg"),
        alt: "total-active-hanging-last-mile",
        label: "Aktivitas",
        pending: this.dataSummary.activitiesPending,
        done: this.dataSummary.activitiesDone,
        total: this.dataSummary.totalActivities,
      },
      {
        icon: require("@/app/ui/assets/svg/kurir-hanging.svg"),
        alt: "total-kurir-hanging-last-mile",
        label: "Kurir",
        pending: this.dataSummary.courierHangingPending,
        done: this.dataSummary.courierHangingDone,
        total: this.dataSummary.totalCourierHanging,
      },
      {
        icon: require("@/app/ui/assets/svg/del-hanging.svg"),
        alt: "total-del-hanging-last-mile",
        label: "DEL",
        pending: this.dataSummary.delHangingPending,
        done: this.dataSummary.delHangingDone,
        total: this.dataSummary.totalDelHanging,
      },
      {
        icon: require("@/app/ui/assets/svg/dex-hanging.svg"),
        alt: "total-dex-hanging-last-mile",
        label: "DEX",
        pending: this.dataSummary.dexHangingPending,
        done: this.dataSummary.dexHangingDone,
        total: this.dataSummary.totalDexHanging,
      },
      {
        icon: require("@/app/ui/assets/svg/codrej-hanging.svg"),
        alt: "total-codrej-hanging-last-mile",
        label: "CODREJ",
        pending: this.dataSummary.codrejHangingPending,
        done: this.dataSummary.codrejHangingDone,
        total: this.dataSummary.totalCodrejHanging,
      },
    ];

    return [...summary];
  }
}
</script>

<style scoped>
.grid-custom {
  display: grid;
  grid-template-columns: 28% 17% 17% 17% 17%;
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
