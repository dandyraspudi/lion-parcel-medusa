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
            <span class="text-black-lp-200 font-bold text-sm">STI, BAGGING</span> 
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
      <div v-for="(c, i) in allCards" :key="i" class="flex flex-col gap-2">
        <div
          class="flex flex-col pt-3 gap-2 rounded-2xl justify-between bg-white border border-b-0 border-gray-lp-1400"
          :class="i === 0 ? 'class-activity' : ''"
        >
          <div class="flex flex-col gap-2 px-3">
            <div class="flex text-sm text-gray-lp-300 items-center justify-center">
              <img :src="c.icon" :alt="c.alt" class="mr-2">
              Total <span class="text-black-lp-200 px-1" :class="i === 0 ? '' : 'font-bold'">{{ c.label }}</span> {{ i === 0 ? 'yang harus dilakukan' : i !== 1 ? 'hanging' : '' }}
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
import { HangingOutgoingSummary } from '@/domain/entities/HangingOutgoing';

class Props {
  dataSummary = prop<HangingOutgoingSummary>({
    default: () => ({}),
    type: Object,
  });
}

export default class HeaderSummaryHangingOutgoing extends Vue.with(Props) {
  formatDate = formatDate

  get allCards() {
    // summary cards
   return [
      {
        icon: require("@/app/ui/assets/svg/total-active-awb-hanging.svg"),
        alt: "total-active-hanging-outgoing",
        label: "Aktivitas",
        pending: this.dataSummary.pendingActitivies,
        done: this.dataSummary.doneActivities,
        total: this.dataSummary.totalActivities,
      },
      {
        icon: require("@/app/ui/assets/svg/ic_pic_hanging.svg"),
        alt: "total-user-ops-hanging-outgoing",
        label: "User Ops",
        pending: this.dataSummary.pendingUserOps,
        done: this.dataSummary.doneUserOps,
        total: this.dataSummary.totalUserOps,
      },
      {
        icon: require("@/app/ui/assets/svg/del-hanging.svg"),
        alt: "total-sti-hanging-outgoing",
        label: "STI",
        pending: this.dataSummary.pendingSTI,
        done: this.dataSummary.doneSTI,
        total: this.dataSummary.totalSTI,
      },
      {
        icon: require("@/app/ui/assets/svg/total-bag-hanging.svg"),
        alt: "total-bagging-hanging-outgoing",
        label: "BAGGING",
        pending: this.dataSummary.pendingBAGGING,
        done: this.dataSummary.doneBAGGING,
        total: this.dataSummary.totalBAGGING,
      },
      {
        icon: require("@/app/ui/assets/svg/total-stt-hanging.svg"),
        alt: "total-stt-hanging-outgoing",
        label: "STT",
        pending: this.dataSummary.pendingSTT,
        done: this.dataSummary.doneSTT,
        total: this.dataSummary.totalSTT,
      },
    ];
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
