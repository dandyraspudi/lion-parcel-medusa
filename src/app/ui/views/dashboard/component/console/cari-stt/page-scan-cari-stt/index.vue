<template>
  <div
    id="cari-stt-scan"
    class="w-full h-full bg-gray-lp-200 flex flex-col overflow-auto"
  >
    <div
      class="bg-white w-full text-xl font-semibold border-b border-gray-lp-1400 px-3"
      :class="isSidebarAndBreadcrumbV2 ? '' : 'pt-3'"
    >
      <div
        class="flex items-center gap-x-5 text-black-lp-200 py-5 border-t border-gray-lp-1400"
      >
        <button class="outline-none" @click="goBack">
          <img
            src="@/app/ui/assets/svg/arrow-left.svg"
            class="w-5 cursor-pointer"
            alt="back"
          />
        </button>

        <span>Cari STT</span>
      </div>
    </div>

    <div class="p-4">
      <div class="w-full flex flex-col gap-y-2 p-4 bg-white rounded-lg">
        <SearchSttScanComponent
          :latestSttData="latestSttData"
          @success="onSuccessScan"
        />

        <ScanFilterComponent
          :disabled="!dataTable.data.length"
          @filter="getSearchSttScanList"
          @submit="onProcessManifest"
        />

        <div
          v-if="!dataTable.data.length"
          class="flex flex-col gap-y-2 items-center justify-center w-full"
          style="height: 316px;"
        >
          <img
            src="../assets/table-empty.svg"
            style="width: 160px;"
            alt="table-empty"
          />

          <span class="text-gray-lp-800 text-sm text-center">
            Belum ada paket yang discan.
          </span>
        </div>
        <Table v-else :summary="dataTable.summary" :data="dataTable.data" />
      </div>
    </div>
  </div>

  <Print ref="search-stt-scan-print" />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import SearchSttScanComponent from "./Scan.vue";
import ScanFilterComponent from "./ScanFilter.vue";
import Table from "./table.vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import {
  SearchSttList,
  SearchSttListSummary,
  SearchSttListSummaryDetail,
  SearchSttScan
} from "@/domain/entities/ListCariSTT";
import Print from "../modules/print.vue";
import { ListCariSTTController } from "@/app/ui/controllers/ListCariSTTController";
import { SearchSttFilter } from "@/data/payload/api/CariSttApiRequest";

@Options({
  components: {
    SearchSttScanComponent,
    ScanFilterComponent,
    Table,
    Print
  }
})
export default class CariSttScan extends Vue {
  goBack() {
    this.$router.back();
  }

  mounted() {
    this.getSearchSttScanList();
  }

  async onProcessManifest() {
    try {
      MainAppController.closeErrorMessage();
      MainAppController.showLoading();
      const res = await ListCariSTTController.searchSttManifest();

      (this.$refs as any)["search-stt-scan-print"]?.printManifest(res);

      this.getSearchSttScanList();
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          error,
          "Proses Manifest Gagal",
          this.onProcessManifest
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  get latestSttData(): SearchSttScan {
    if (this.dataTable.data.length) {
      return this.dataTable.data[0];
    }

    return new SearchSttScan();
  }

  dataTable = new SearchSttList();
  async getSearchSttScanList(params = new SearchSttFilter()) {
    try {
      MainAppController.closeErrorMessage();
      MainAppController.showLoading();
      this.dataTable = await ListCariSTTController.getSearchSttScanList(params);
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          error,
          "Gagal mengambil data STT",
          this.getSearchSttScanList
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }
  onSuccessScan(item: SearchSttScan) {
    this.dataTable.data.unshift(item);

    this.onCalculateSummary();
  }
  onCalculateSummary() {
    const hangingData = this.dataTable.data.filter(
      (item: SearchSttScan) => item.status?.toLowerCase() === "hanging"
    );

    const nonHangingData = this.dataTable.data.filter(
      (item: SearchSttScan) => item.status?.toLowerCase() === "non_hanging"
    );

    this.dataTable.summary = new SearchSttListSummary({
      hanging: new SearchSttListSummaryDetail({
        totalStt: hangingData.length,
        totalPieces: hangingData.reduce((a, b) => a + b.pieces, 0)
      }),
      nonHanging: new SearchSttListSummaryDetail({
        totalStt: nonHangingData.length,
        totalPieces: nonHangingData.reduce((a, b) => a + b.pieces, 0)
      })
    });
  }

  get isSidebarAndBreadcrumbV2() {
    return MainAppController.isSidebarAndBreadcrumbV2;
  }
}
</script>
