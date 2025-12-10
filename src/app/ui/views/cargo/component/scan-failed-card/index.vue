<template>
  <section
    v-if="data.length"
    class="border border-gray-lp-1300 bg-white py-1 w-full rounded-lg"
    style="height: fit-content; margin-top: 22px;"
  >
    <div class="flex flex-row items-center justify-between px-3">
      <h3 class="font-semibold">
        {{ title }} {{ isDispatch ? "" : `(${data.length})` }}
      </h3>
      <button @click="downloadExcel" @enter="downloadExcel">
        <img src="@/app/ui/assets/svg/ics_o_download.svg" alt="download-icon" />
      </button>
    </div>

    <div
      class="overflow-y-auto flex flex-col divide-y divide-gray-lp-1400 pl-3 pr-1.5 cargo-scan-failed-card"
      :style="{ maxHeight: isDispatch ? '150px' : '63px' }"
    >
      <div
        v-for="(item, index) of data"
        :key="index"
        class="flex flex-col py-2"
      >
        <div :class="`flex gap-x-4 ${dataDirection} overflow-hidden`">
          <div class="text-red-lp-100 font-bold whitespace-nowrap break-all">
            {{ item.sttNumber }}
          </div>

          <div
            class="text-gray-lp-300 text-xs whitespace-nowrap overflow-ellipsis overflow-hidden"
            :title="item.failureReason"
          >
            {{ item.failureReason }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { CargoScanFailed } from "@/domain/entities/Cargo";
import { prop, Vue } from "vue-class-component";
import XLSX from "xlsx";

export class Props {
  data = prop<CargoScanFailed[]>({
    default: () => [],
    required: true,
    type: Array
  });
  title = prop<string>({
    default: "Daftar STT/Bag gagal scan",
    type: String
  });
  dataDirection = prop<string>({
    default: "justify-between items-center",
    type: String
  });
  isDispatch = prop<boolean>({
    default: false,
    type: Boolean
  });
}

export default class ScanFailedCard extends Vue.with(Props) {
  XLSX = XLSX;
  downloadExcel() {
    let data: any[];

    if (this.isDispatch) {
      // Header dispatch
      data = this.data.map((d) => ({
        "Nomor DEM": d.demNo ?? "",
        "Nomor STT": d.sttNumber,
        "Status Terakhir STT": d.lastStatus,
        "Alasan Gagal": d.failureReason
      }));
    } else {
      // Header lama
      data = this.data.map((d) => ({
        "Nomor STT/Bag": d.sttNumber,
        "Status Terakhir STT/Bag": d.lastStatus,
        "Alasan Gagal": d.failureReason
      }));
    }

    const sheet = this.XLSX.utils.json_to_sheet(data);
    const wb = this.XLSX.utils.book_new();
    this.XLSX.utils.book_append_sheet(wb, sheet, "STT gagal scan");
    this.XLSX.writeFile(wb, "STT gagal scan.xlsx");
  }
}
</script>

<style scoped>
.cargo-scan-failed-card::-webkit-scrollbar {
  background: transparent;
  width: 8px;
}
.cargo-scan-failed-card::-webkit-scrollbar-track {
  background: transparent;
}
.cargo-scan-failed-card::-webkit-scrollbar-thumb {
  width: 8px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.cargo-scan-failed-card::-webkit-scrollbar-corner {
  background-color: transparent;
}
</style>
