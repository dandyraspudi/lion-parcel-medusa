<template>
  <section class="scan-failed-card">
    <div class="flex flex-row items-center justify-between">
      <h3 class="font-semibold">Daftar gagal scan</h3>
      <button @click="downloadExcel" @enter="downloadExcel">
        <img src="@/app/ui/assets/svg/ics_o_download.svg" alt="download-icon" />
      </button>
    </div>
    <div class="body-scroll">
      <div v-for="(item, index) of data" :key="index" class="item">
        <div class="text-red-lp-100 font-bold">{{ item.sttNo }}</div>
        <div
          class="text-gray-lp-300 text-xs whitespace-nowrap overflow-ellipsis overflow-hidden"
          :title="item.errorMessage"
        >
          {{ item.errorMessage }}
        </div>
      </div>
    </div>
  </section>
</template>
<script lang="ts">
import { STISCScanFailed } from "@/domain/entities/StiSc";
import { prop, Vue } from "vue-class-component";
import XLSX from "xlsx";

export class Props {
  data = prop<STISCScanFailed[]>({
    default: () => [],
    required: true,
    type: Array
  });
}

export default class ScanFailedCard extends Vue.with(Props) {
  XLSX = XLSX;
  downloadExcel() {
    const data = this.XLSX.utils.json_to_sheet(
      this.data.map(d => ({
        "Nomor STT": d.sttNo,
        "Alasan gagal scan": d.errorMessage
      }))
    );
    const wb = this.XLSX.utils.book_new();
    this.XLSX.utils.book_append_sheet(wb, data, "STT gagal scan");
    this.XLSX.writeFile(wb, "STT gagal scan.xlsx");
  }
}
</script>
<style scoped>
.scan-failed-card {
  @apply border border-gray-lp-1300 bg-white;

  padding: 9px 12px;
  border-radius: 10px;
  width: 214px;
}

.body-scroll {
  @apply overflow-y-auto;

  margin-top: 10px;
  max-height: 149px;
  height: fit-content;
}

.item {
  @apply flex flex-col mt-2;
}

.item:not(:last-child) {
  @apply border-b border-gray-lp-1400 pb-2;
}

.body-scroll::-webkit-scrollbar {
  background: transparent;
  width: 8px;
}
.body-scroll::-webkit-scrollbar-track {
  background: transparent;
}
.body-scroll::-webkit-scrollbar-thumb {
  width: 8px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.body-scroll::-webkit-scrollbar-corner {
  background-color: transparent;
}
</style>
