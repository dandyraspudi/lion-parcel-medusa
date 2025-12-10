<template>
  <div class="bg-white p-3 flex flex-col gap-3 rounded-2xl">
    <!-- header -->
    <div class="flex gap-6 justify-between items-center">
      <div class="text-black-lp-200">
        <div class="text-xl font-bold">Dashboard Hanging STI</div>
        <div class="flex gap-1">
          <img src="@/app/ui/assets/svg/announce-hanging.svg" alt="announce-hanging">
          <div class="text-xs">
            STT hanging 
            <span class="text-black-lp-200 font-bold text-sm">≥ 3hari</span> 
            pada status
            <span class="text-black-lp-200 font-bold text-sm">BKD, ADJUSTED, PUP, STI-SC, STO-SC</span> 
            harus segera di
            <span class="text-black-lp-200 font-bold text-sm">CARGO</span>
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
            @click="$router.push('/dashboard/history-hanging-outgoing')"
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
      <div v-for="(c, i) in allCards" :key="i" class="flex flex-col gap-2" style="height: 155px;">
        <div
          class="flex flex-col pt-3 gap-2 rounded-2xl justify-between bg-white border border-gray-lp-1400 h-full"
          :class="[
            {'class-activity border-b-0': i === 0},
          ]"
        >
          <div v-if="i === 0" class="flex flex-col gap-2 px-3">
            <div class="flex text-sm text-gray-lp-300 items-start justify-center">
              <img :src="c.icon" :alt="c.alt">
              <span class="text-center">Total Aktivitas yang harus di lakukan</span>
            </div>
            <div
              class="flex justify-center font-bold   h-16 items-center"
              :class="i === 0 ? 'text-red-lp-2000 text-5xl' : 'text-black-lp-200 text-34px'"
            >
              {{ c.pending || 0 }}
            </div>
          </div>
          <div v-else class="flex flex-col h-full">
            <div class="px-2 flex flex-row gap-3 items-center">
              <div
                class="p-1 rounded-md text-white font-bold"
                style=""
                :class="`badge-${c.label.toLowerCase()}`"
              >
                {{ c.label }}
              </div>
              <div class="text-3xl font-bold text-black-lp-200">{{c.pending}} STT</div>
            </div>
            <div class="px-2 pb-3 pt-4">
              <div class="class-bottom-card text-black-lp-200 px-3 py-1 rounded-2xl flex justify-center items-center text-xs">
                <span class="text-sm font-bold">{{ c.done || 0 }}</span>/{{ c.total || 0 }} {{ i === 0 ? 'Aktivitas sudah dilakukan' : 'sudah proses hari ini' }}
              </div>
            </div>
            <div class="border-t border-gray-lp-1400 flex flex-row p-2 h-full">
              <div
                v-for="(status, statusIndex) of c.byStatus"
                class="w-1/2  flex flex-col gap-1"
                :class="[
                  {'border-r border-gray-lp-1400': statusIndex === 0},
                  {'pl-2': statusIndex !== 0}
                ]"
                :key="`by-status-${status.label}-${statusIndex}`"
              >
                <div class="flex flex-row gap-1 text-sm text-black-lp-200 items-center">
                  <div class="font-medium">{{ status.label }}</div>
                  <div class="font-bold p-1 bg-gray-lp-1500 rounded">{{ status.pending }} STT</div>
                </div>
                <div class="text-xs font-medium text-black-lp-200">
                  <span class="font-bold text-green-lp-700">{{ status.done }}/</span>{{ status.total }} sudah diproses
                </div>
              </div>
            </div>
          </div>
          <div v-if="i === 0" class="class-bottom-card text-black-lp-200 px-3 py-1 rounded-2xl flex justify-center items-center text-xs">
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
import { HangingBkdSummaryConsole } from '@/domain/entities/HangingBkd';

class Props {
  dataSummary = prop<HangingBkdSummaryConsole>({
    default: () => new HangingBkdSummaryConsole(),
    type: Object,
  });
}

export default class HeaderSummaryHangingBKDConsole extends Vue.with(Props) {
  formatDate = formatDate

  get allCards() {
    // summary cards
   return [
      {
        icon: require("@/app/ui/assets/svg/total-active-awb-hanging.svg"),
        alt: "total-active-hanging-outgoing",
        label: "Aktivitas",
        pending: this.dataSummary.pendingActivities,
        done: this.dataSummary.doneActivities,
        total: this.dataSummary.totalActivities,
        byStatus: []
      },
      {
        icon: require("@/app/ui/assets/svg/ic_pic_hanging.svg"),
        alt: "total-user-ops-hanging-outgoing",
        label: "POS",
        pending: this.dataSummary.pendingSttPos,
        done: this.dataSummary.doneSttPos,
        total: this.dataSummary.totalSttPos,
        byStatus: this.dataSummary.byStatusPos
      },
      {
        icon: require("@/app/ui/assets/svg/del-hanging.svg"),
        alt: "total-sti-hanging-outgoing",
        label: "SUB-KON",
        pending: this.dataSummary.pendingSttSubKon,
        done: this.dataSummary.doneSttSubKon,
        total: this.dataSummary.totalSttSubKon,
        byStatus: this.dataSummary.byStatusSubKon
      },
      {
        icon: require("@/app/ui/assets/svg/total-bag-hanging.svg"),
        alt: "total-bagging-hanging-outgoing",
        label: "KORPORATE",
        pending: this.dataSummary.pendingSttKorporat,
        done: this.dataSummary.doneSttKorporat,
        total: this.dataSummary.totalSttKorporat,
        byStatus: this.dataSummary.byStatusKorporat
      },
    ];
  }
}

</script>

<style scoped>
.grid-custom {
  display: grid;
  grid-template-columns: 25% 25% 25% 25%;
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

.badge-pos {
  background: linear-gradient(161.15deg, #FFA492 12.73%, #FF2C55 72.95%);
}

.badge-sub-kon {
  background: linear-gradient(161.15deg, #6974DC 12.73%, #9679DD 72.95%);
}

.badge-korporate {
  background: linear-gradient(161.15deg, #30B486 12.73%, #5EEAB9 72.95%);
}
</style>

