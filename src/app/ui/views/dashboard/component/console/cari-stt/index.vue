<template>
  <div id="cari-stt" class="w-full h-full bg-gray-100">
    <div
      class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden relative w-full h-full"
    >
      <div class="flex flex-col justify-between items-start z-20 relative">
        <div class="w-full border-t border-gray-lp-400" :class="isSidebarAndBreadcrumbV2 ? '' : 'mt-3'" />
        <div
          class="flex flex-row py-4 align-middle items-center justify-between w-full px-8"
        >
          <div
            class="font-semibold text-20px mr-4 text-black-lp-200 title-layout flex flex-row align-middle justify-center"
          >
            <span class="mr-8" style="align-self: center;"
              >Manifest cari STT</span
            >
          </div>
          <lp-button
            @click="$router.push('/cari-stt/scan')"
            id="btn-search-stt-list-stt"
            title="Cari STT"
            textColor="white"
          />
        </div>
      </div>
      <div class="p-3 bg-gray-100 h-full">
        <div v-if="!cariSTTList.length && !params.search && !params.startDate && !params.endDate" class="bg-white p-4 rounded-xl min-h-full h-full">
          <EmptyState
            icon="noData_empty"
            customHeaderMessage="Data belum tersedia"
            customMessage="Jika sudah ada data, maka akan muncul di sini secara otomatis."
          />
        </div>
        <div v-else class="bg-white p-4 rounded-xl min-h-full h-full">
          <div class="flex flex-row mb-4">
            <Search
              class="w-64 self-center"
              :onInput="onSearch"
              :onClear="clearSearch"
              :value="searchValue"
              :placeholder="$t('Cari ID manifest')"
              :minChar="1"
              :timeout="1000"
            />
            <time-range-picker
              :startDate="periodeStart"
              :endDate="periodeEnd"
              :maxDate="new Date()"
              isSetMaxDate
              @select="setPeriode"
            />
          </div>
          <TableV2
            v-if="cariSTTList.length"
            :columns="columns"
            :data="cariSTTList"
            :border-bottom="false"
            :border-top="false"
            :isSpaceTop="false"
            :isSpaceBottom="true"
            bg-header="bg-white border-b border-t !rounded-none custom-header"
            custom-class-pagination="absolute bottom-2 left-3 right-3 flex items-center px-4"
            :loading="isLoadingFetch"
            v-model:pagination="pagination"
            @request="getListCariSTT"
            @click="goToDetail"
            :errorCause="errorCause"
            :onTryAgain="getListCariSTT"
            pagination-style="v3"
          />
          <EmptyState
            v-else
            icon="ill_spot_search"
            customHeaderMessage="Hasil pencarian tidak ditemukan"
            customMessage="Coba periksa kembali kata kunci atau filter."
          />
        </div>
      </div>
    </div>

    <!-- print pdf -->
    <div class="hidden">
      <Print ref="print" />
    </div>
  </div>
</template>
<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { ListCariSTTController } from "@/app/ui/controllers/ListCariSTTController";
import {
  CLIENT_ERROR,
  INTERNET_ERROR,
  INTERNAL_SERVER_ERROR,
  formatDate,
} from "@/app/infrastructures/misc/Utils";
import {
  CariSttEntities,
  CariSttRequest,
  ListCariSTT,
} from "@/domain/entities/ListCariSTT";
import { Pagination } from "@/domain/entities/Pagination";
import debounce from "lodash/debounce";
import Print from "./modules/print.vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";

@Options({
  components: {
    Print,
  },
})
export default class CariSTTList extends Vue {
  isLoadingFetch = false;
  errorState = "";
  cariSTTList: ListCariSTT[] = [];
  pagination = new Pagination(1, 10);
  search = "";
  startDate = "";
  endDate = "";
  params = new CariSttRequest();
  res = new CariSttEntities(this.pagination, this.cariSTTList);

  async getListCariSTT() {
    try {
      this.isLoadingFetch = true;
      this.errorState = "";
       this.res = await ListCariSTTController.getListCariSTT(
        new CariSttRequest({
          page: this.res.pagination.page,
          limit: this.res.pagination.limit,
          search: this.params.search,
          startDate: this.params.startDate,
          endDate: this.params.endDate
        })
       );
      this.cariSTTList = this.res.data;
      this.pagination = this.res.pagination;
    } catch (error) {
      this._handlerError(error);
    } finally {
      this.isLoadingFetch = false;
    }
  }

  // Table
  get columns() {
    return [...this.columns1, ...this.columns2, ...this.columns3];
  }

  get columns1() {
    return [
      {
        name: "No.",
        styleHead: "w-12 text-left",
        render: (_item: ListCariSTT, index: any) => {
          return `<div class="overflow-ellipsis text-left">${index +
            1 +
            this.pagination.limit * (this.pagination.page - 1)}</div>`;
        },
      },
      {
        name: this.$t("No. Manifest"),
        styleHead: "w-32 whitespace-nowrap text-left",
        render: (item: ListCariSTT) => {
          return `<div class="overflow-ellipsis text-left">${item.manifestNo ||
            "-"}</div>`;
        },
      },
      {
        name: this.$t("Total STT"),
        styleHead: "w-24 text-left",
        render: (item: ListCariSTT) => {
          return `<div class="overflow-ellipsis text-left">${item.totalStt ||
            "-"}</div>`;
        },
      },
    ];
  }

  get columns2() {
    return [
      {
        name: this.$t("Total Koli"),
        styleHead: "w-24 text-left",
        render: (item: ListCariSTT) => {
          return `<div class="overflow-ellipsis text-left">${item.totalPieces ||
            "-"}</div>`;
        },
      },
      {
        name: this.$t("Total STT Hanging"),
        styleHead: "w-32 text-left",
        render: (item: ListCariSTT) => {
          if (item.totalSttHanging) return `<div class="overflow-ellipsis text-left">${item.totalSttHanging} STT</div>`;
          else return `<div class="overflow-ellipsis text-left">-</div>`;
        },
      },
      {
        name: this.$t("Tanggal Manifest"),
        styleHead: "w-44 text-left",
        render: (item: ListCariSTT) => {
          return `<div class="flex flex-col"><div class="overflow-ellipsis text-left">${formatDate(
            item.createdAt || "-"
          )}<div class="overflow-ellipsis text-gray-lp-600 break-all">${item.createdByUsername ||
            "-"}</div></div>`;
        },
      },
    ];
  }

  get columns3() {
    return [
      {
        name: "Atur",
        key: "button_column",
        styleHead: "w-16 text-left",
        styleCustom: "padding-action-sti",
        styleButton: (item: ListCariSTT) => {
          let groupOptions = [] as any[];

          const printManifest = {
            icon: "printer",
            label: this.$t("Print Manifest"),
            clickFunction: () => this.printManifest(item.manifestId),
          };

          const downloadCSV = {
            icon: "download-gray",
            label: this.$t("Download CSV"),
            clickFunction: () => this.downloadManifest(item.manifestId),
          };

          groupOptions = [printManifest, downloadCSV];

          return {
            outline: true,
            icon: "option-gray",
            title: "",
            textColor: "black",
            color: "gray-lp-400",
            clickFunction: () => null,
            groupOptions: groupOptions,
          };
        },
      },
    ];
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

  setPeriode(value: Array<any>) {
    this.params.startDate = value[0]?.toISOString().slice(0, 10);
    this.params.endDate = value[1]?.toISOString().slice(0, 10);
    this.pagination.page = 1;
    this.getListCariSTT();
  }

  onSearch = debounce((value: string) => {
    if (value.length < 3 && value.length) return;
    this.params.search = value;
    this.pagination.page = 1;
    this.getListCariSTT();
  }, 250);

  async downloadManifest(id: any) {
    ListCariSTTController.getDownloadListCariSTT(id);
  }

  async mounted() {
    this.refs = this.$refs;
    await this.getListCariSTT();
  }

  refs = this.$refs as any;
  async printManifest(id: any) {
    // print pdf
    const data = await ListCariSTTController.getDetailSttScan(id);
    this.refs.print.printManifest(data);
  }

  get isSidebarAndBreadcrumbV2() {
    return MainAppController.isSidebarAndBreadcrumbV2;
  }
}
</script>
<style scoped>
::v-deep .custom-header {
  border-radius: 0 !important;
  padding: 12px;
}

::v-deep .pb-18 {
  padding-bottom: 0;
}

::v-deep .mb-24 {
  margin-bottom: 60px;
}
</style>
