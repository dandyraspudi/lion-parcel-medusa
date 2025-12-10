<template>
  <div
    id="history-hanging-last-mile"
    class="w-full h-full bg-gray-100 px-3 py-4"
  >
    <div class="p-3 bg-white flex flex-col gap-y-2 rounded-2xl">
      <FilterHistory
        v-if="!isLoading && riwayatHangingList?.length"
        @filter="filterHistoryHangingLastMile"
      />

      <TableV2
        :columns="columns"
        :data="riwayatHangingList"
        :loading="isLoading"
        v-model:pagination="pagination"
        @request="fetchRiwayatHangingList"
        :errorCause="errorCause"
        :onTryAgain="fetchRiwayatHangingList"
        pagination-style="v3"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { Pagination } from "@/domain/entities/Pagination";
import { CLIENT_ERROR, INTERNET_ERROR, INTERNAL_SERVER_ERROR, formatDate } from "@/app/infrastructures/misc/Utils";
import { SttHangingController } from "@/app/ui/controllers/SttHangingController";
import {
  RiwayatHangingLasmileRequest,
  ListRiwayatHangingLasmile,
  HistoryHangingIncomingFilterRequest
} from "@/domain/entities/HangingIncoming";
import FilterHistory from "../components/filter-history.vue";
import { debounce } from "lodash";

@Options({
  components: {
    FilterHistory
  }
})
export default class TabRiwayatHangingLastmile extends Vue {
  isLoading = false;
  errorState = "";
  pagination = new Pagination(1, 10);
  params = new RiwayatHangingLasmileRequest();
  dataListRiwayatHangingLasmile: ListRiwayatHangingLasmile[] = [];
  async mounted() {
    await this.fetchRiwayatHangingList();
  }

  filterHistoryHangingLastMile = debounce(
    (params: HistoryHangingIncomingFilterRequest) => {
      this.params = new RiwayatHangingLasmileRequest(params);
      this.fetchRiwayatHangingList();
    },
    250
  );

  async fetchRiwayatHangingList() {
    try {
      this.isLoading = true;
      this.errorState = "";
      const res = await SttHangingController.getRiwayatHangingLastmile(this.params);
      console.log(res);
      this.dataListRiwayatHangingLasmile = res.data;
      this.pagination = res.pagination;
    } catch (error) {
      this._handlerError(error);
    } finally {
      this.isLoading = false;
    }
  }

  _handlerError(error: any) {
    if (!error.response) {
      this.errorState = INTERNET_ERROR;
      return;
    }
    if (error.response.status > 500) {
      this.errorState = CLIENT_ERROR;
      return;
    }
    this.errorState = INTERNAL_SERVER_ERROR;
  }

  get columns() {
    return [
      {
        name: "No.",
        styleHead: "w-12 text-left whitespace-no-wrap",
        render: (_item: ListRiwayatHangingLasmile, index: any) => {
          return `<div class="overflow-ellipsis text-left">${index + 1 + this.pagination.limit * (this.pagination.page - 1)}</div>`;
        },
      },
      {
        name: "No. Manifest",
        styleHead: "w-28 text-left whitespace-no-wrap",
        render: (item: ListRiwayatHangingLasmile) => {
          return `<div class="overflow-ellipsis text-left">${item.manifestNo || "-"}</div>`;
        },
      },
      {
        name: "No. STT",
        styleHead: "w-24 text-left whitespace-no-wrap",
        render: (item: ListRiwayatHangingLasmile) => {
          return `<div class="overflow-ellipsis text-left">${item.sttNo || "-"}</div> 
          <div class="inline-block px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-[#4D4D4D]">${
            item.aggregator ? "Aggregator" : "Non Aggregator"
          }</div>`;
        },
      },
      {
        name: "Hanging",
        styleHead: "w-24 text-left whitespace-no-wrap",
        render: (item: ListRiwayatHangingLasmile) => {
          let bgColor = "#F5F5F5";
          let textColor = "#4D4D4D";

          if (item.hangingDays <= 4) {
            bgColor = "#EAFCFF";
            textColor = "#47A1BC";
          } else if (item.hangingDays == 5) {
            bgColor = "#FFEB9F";
            textColor = "#F09035";
          } else if (item.hangingDays == 6) {
            bgColor = "#FCECE7";
            textColor = "#CD4425";
          } else if (item.hangingDays >= 7) {
            bgColor = "#FF0000";
            textColor = "#FFFFFF";
          }

          return `<div class="inline-block px-2 py-1 rounded-md text-md font-medium" style="background-color: ${bgColor}; color: ${textColor};">${item.hangingDays ||
            "-"} Hari</div>`;
        },
      },
      {
        name: "Status Keberadaan Paket",
        styleHead: "w-40 text-left",
        render: (item: ListRiwayatHangingLasmile) => {
          let bgColor = "#F5F5F5";
          let textColor = "#4D4D4D";
          let existenceStatus = "";

          if (item.existenceStatus == "belum_ditemukan") {
            bgColor = "#FEE8E8";
            textColor = "#B82025";
            existenceStatus = "Belum Ditemukan";
          } else if (item.existenceStatus == "ditemukan_konsol") {
            bgColor = "#D8EEFB";
            textColor = "#2468F6";
            existenceStatus = "Aktual Paket di Konsol";
          } else if (item.existenceStatus == "ditemukan_pos") {
            bgColor = "#E9E7FD";
            textColor = "#4F46A4";
            existenceStatus = "Aktual Paket di POS";
          }
          return `<div class="inline-block px-2 py-1 rounded-full text-md font-medium" style="background-color: ${bgColor}; color: ${textColor};">${existenceStatus ||
            "-"}</div>`;
        },
      },
      {
        name: "Lokasi keberadaan paket",
        styleHead: "w-24 text-left whitespace-no-wrap",
        render: (item: ListRiwayatHangingLasmile) => {
          return `<div class="overflow-ellipsis text-left">${item.existenceLocation || "-"}</div>`;
        },
      },
      {
        name: "Keterangan",
        styleHead: "w-24 text-left whitespace-no-wrap",
        render: (item: ListRiwayatHangingLasmile) => {
          return `<div class="inline-block px-2 py-2 rounded-full text-xs font-medium bg-gray-100 text-[#4D4D4D]"">${item.status || "-"}</div>
          <div class="overflow-ellipsis text-left font-bold">${item.username || "-"}</div>
          <div class="overflow-ellipsis text-left">${formatDate(item.createdAt) || "-"}</div>`;
        },
      },
    ];
  }
}
</script>

<style scoped></style>
