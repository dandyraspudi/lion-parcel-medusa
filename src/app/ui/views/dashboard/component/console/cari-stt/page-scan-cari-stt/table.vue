<template>
  <div class="flex gap-2">
    <div
      id="hanging-table"
      class="flex-1 rounded-xl overflow-hidden border border-red-200 "
    >
      <div
        class="hanging-table-header p-2 flex items-center text-sm gap-2 border-b border-red-200"
      >
        <span
          class="bg-red-500 text-white px-3 py-1.5 line-height-1 rounded-full font-bold"
          >Hanging</span
        >
        <span class="separator"></span>
        <span>Total STT</span>
        <span class="font-bold">{{ summary.hanging.totalStt }}</span>
        <span class="separator"></span>
        <span>Total Koli</span>
        <span class="font-bold">{{ summary.hanging.totalPieces }}</span>
      </div>
      <!-- table  -->
      <div
        class="px-3 py-4 flex items-center text-xs gap-2 font-semibold border-b border-red-200"
      >
        <div class="w-10 shrink-0 text-center">No.</div>
        <div class="w-60">No. STT</div>
        <div class="flex-1">Lokasi Terakhir</div>
        <div class="flex-1">Status Terakhir</div>
        <div class="flex-1">Keterangan</div>
      </div>
      <!-- table body -->
      <template v-if="hangingData.length > 0">
        <div
          class="px-3 py-2 flex items-center text-xs gap-2"
          v-for="(hanging, index) in hangingData"
          :key="index"
        >
          <div class="w-10 shrink-0 text-center">{{ 1 + index }}</div>
          <div class="w-60 flex flex-col gap-0.5">
            <div class="flex gap-2 items-center">
              <strong>{{ hanging.sttNo }}</strong>
              <span class="day-pill px-2 py-0.5 rounded-sm"
                >{{ hanging.daysHanging }} hari</span
              >
            </div>
            <div class="text-gray-500 font-light" style="font-size: 10px;">
              {{ formatDateToString(hanging.lastScanAt) }}
            </div>
          </div>
          <div class="flex-1 font-bold">{{ hanging.scanLocation }}</div>
          <div class="flex-1">
            <span
              class="px-1 py-0.5 rounded-full bg-gray-100 text-gray-500 font-semibold"
              style="font-size: 10px;"
              >{{ hanging.lastStatus }}</span
            >
          </div>
          <div class="flex-1">
            <div>
              {{ hanging.remark }}
            </div>
          </div>
        </div>
      </template>
      <div
        v-if="hangingData.length === 0"
        class="px-3 py-2 flex items-center text-xs gap-2"
      >
        <div
          class="w-full flex items-center justify-center flex-col gap-4 py-6"
        >
          <img
            src="@/app/ui/assets/svg/noData_empty.svg"
            alt="empty"
            class="h-28"
          />
          <p class="text-sm text-gray-700 font-semibold">Data belum tersedia</p>
        </div>
      </div>
    </div>
    <div
      id="non-hanging-table"
      class="flex-1 rounded-xl overflow-hidden border border-green-200 "
    >
      <div
        class="non-hanging-table-header p-2 flex items-center text-sm gap-2 border-b border-green-200"
      >
        <span
          class="bg-green-500 text-white px-3 py-1.5 line-height-1 rounded-full font-bold"
          >Non-Hanging</span
        >
        <span class="separator"></span>
        <span>Total STT</span>
        <span class="font-bold">{{ summary.nonHanging.totalStt }}</span>
        <span class="separator"></span>
        <span>Total Koli</span>
        <span class="font-bold">{{ summary.nonHanging.totalPieces }}</span>
      </div>
      <!-- table  -->
      <div
        class="px-3 py-4 flex items-center text-xs gap-2 font-semibold border-b border-green-200"
      >
        <div class="w-10 shrink-0 text-center">No.</div>
        <div class="w-60">No. STT</div>
        <div class="flex-1">Status Terakhir</div>
      </div>
      <!-- table body -->
      <template v-if="nonHangingData.length > 0">
        <div
          class="px-3 py-2 flex items-center text-xs gap-2"
          v-for="(nonHangingItem, index) in nonHangingData"
          :key="index"
        >
          <div class="w-10 shrink-0 text-center">{{ 1 + index }}</div>
          <div class="w-60 flex flex-col gap-0.5">
            <div class="flex gap-2 items-center">
              <strong>{{ nonHangingItem.sttNo }}</strong>
            </div>
            <div class="text-gray-500 font-light" style="font-size: 10px;">
              {{ formatDateToString(nonHangingItem.lastScanAt) }}
            </div>
          </div>
          <div class="flex-1">
            <span
              class="px-1 py-0.5 rounded-full bg-gray-100 text-gray-500 font-semibold"
              style="font-size: 10px;"
              >{{ nonHangingItem.lastStatus }}</span
            >
          </div>
        </div>
      </template>

      <!-- table body when empty -->
      <div
        v-if="nonHangingData.length === 0"
        class="px-3 py-2 flex items-center text-xs gap-2"
      >
        <div
          class="w-full flex items-center justify-center flex-col gap-4 py-6"
        >
          <img
            src="@/app/ui/assets/svg/noData_empty.svg"
            alt="empty"
            class="h-28"
          />
          <p class="text-sm text-gray-700 font-semibold">Data belum tersedia</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";

class Props {
  summary = prop<any>({
    default: () => ({}),
    type: Object
  });

  data = prop<any>({
    default: () => [],
    type: Array
  });
}

@Options({
  components: {}
})
export default class Table extends Vue.with(Props) {
  // computed
  get hangingData() {
    return this.data.filter(
      (item: any) => item.status?.toLowerCase() === "hanging"
    );
  }

  get nonHangingData() {
    return this.data.filter(
      (item: any) => item.status?.toLowerCase() === "non_hanging"
    );
  }
  formatDateToString(date: string) {
    return formatDate(date);
  }
}
</script>

<style scoped>
.hanging-table-header {
  background: linear-gradient(
    108.38deg,
    rgba(255, 44, 85, 0.1) -15.3%,
    rgba(255, 255, 255, 0.1) 137.29%,
    rgba(255, 164, 146, 0.1) 138.03%
  );
}
.non-hanging-table-header {
  background: linear-gradient(
    108.38deg,
    rgba(19, 197, 43, 0.1) -15.3%,
    rgba(255, 255, 255, 0.1) 137.29%,
    rgba(255, 164, 146, 0.1) 138.03%
  );
}
.separator {
  width: 1px;
  height: 20px;
  background-color: #d4d5d8;
}

.number-header {
  width: 50px;
}

.day-pill {
  color: #47a1bc;
  background-color: #eafcff;
}
</style>
