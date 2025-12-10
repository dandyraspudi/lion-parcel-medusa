<template>
  <div
    class="relative bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen w-full"
  >
    <Header class="items-center">
      <div class="flex z-20">
        <div
          class="font-semibold self-center mr-10 text-20px whitespace-no-wrap text-black-lp-200 capitalize"
        >
          {{ getTitle }}
        </div>
      </div>
      <lp-button
        v-if="ableToCreate"
        @click="goToUpdate"
        title="Update STI SC"
        textColor="white"
      />
    </Header>
    <div class="overflow-auto h-screen">
      <div class="flex flex-col w-full mt-4 pb-1">
        <div class="flex justify-end items-center ">
          <div class="text-14px font-montserrat font-normal text-gray-500">
            Data diupdate setiap 10 menit
          </div>
          <img class="ml-2" src="@/app/ui/assets/svg/refresh.svg" />
          <div class="text-14px font-montserrat font-normal text-red-500 ml-1 cursor-pointer underline" @click="onRefreshSTISCSummary">
            Refresh
          </div>
        </div>
      <div class="background-gradient-red text-white px-6 pt-4 pb-6 rounded-lg shadow-lg w-full flex justify-between items-center cursor-pointer relative" @click="gotoNeedToStiSCPage">
        <img class="absolute top-0 right-0 bottom-0 object-cover h-full" src="@/app/ui/assets/svg/bg-sti-summary-stt.svg" />
        <div class="flex flex-col w-4/5">
          <div class="flex">
            <div class="font-montserrat font-bold line-height-075 text-20px">
              Total yang belum diproses STI SC
            </div>
            <img class="ml-2" src="@/app/ui/assets/svg/chevron-right-white.svg" />
          </div>
          <skeleton class="mt-3" width="340px" height="62px" v-show="isLoadingSTTSummary" />
          <div class="flex flex-row mt-4" v-show="!isLoadingSTTSummary">
            <div class="font-montserrat font-bold line-height-075 text-60px">
              {{ formatSTTNumber(STISCSTTDueSummaryData.totalBooked.toString()) }}
            </div>
            <div class="font-montserrat font-bold line-height-075 text-34px mt-5 ml-4">
              POS/klien
            </div>
          </div>
        </div>

        <!-- Kolom kanan: STI SC Satt Ini -->
        <div class="flex flex-col w-1/5 mt-6">
          <div class="font-montserrat font-bold line-height-075 text-20px">
            STI SC saat ini !
          </div>
          <skeleton class="mt-3" width="156px" height="41px" v-show="isLoadingSTTSummary" />
          <div class="font-montserrat font-bold line-height-075 text-34px mt-3" v-show="!isLoadingSTTSummary">
            {{ formatSTTNumber((STISCSTTDueSummaryData.totalNow + STISCSTTDueSummaryData.totalOverdue).toString()) }} STT
          </div>
        </div>
      </div>
      </div>
      <div class="flex flex-row mt-4 mb-4">
        <Search
          class="w-64 self-center"
          :onInput="onSearch"
          :onClear="clearSearch"
          :value="searchValue"
          :placeholder="$t('Cari ID Manifest')"
          :minChar="1"
          :timeout="1000"
        />
        <time-range-picker
          :startDate="periodeStart"
          :endDate="periodeEnd"
          @select="setPeriode"
          :default="$t('7 hari terakhir')"
        />
      </div>
      <EmptyState
        data="STI-SC"
        v-if="stiSCList.length === 0 && !periodeStart && !periodeEnd"
      />
      <TableV2
        v-else
        :columns="columns"
        :data="stiSCList"
        :loading="isLoading"
        v-model:pagination="pagination"
        @request="fetchStiSCList"
        :errorCause="errorCause"
        :totalColumnFreeze="1"
        paginationStyle="v3"
      />
    </div>
  </div>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { FlagsPermissionOutgoingShipmentSTISC } from "@/feature-flags/flags-out-going-shipment-sti-sc";
import EmptyState from "@/app/ui/components/empty-list/index.vue";
import PrintPDF from "../component/update/index.vue";
import { StiSCController } from "@/app/ui/controllers/StiSCController";
import debounce from "lodash/debounce";
import formatInputMoney from "@/app/infrastructures/misc/common-library/FormatInputMoney";
import convertDecimalWithComma from "@/app/infrastructures/misc/common-library/ConvertDecimalWithComma";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import router from "@/app/ui/router";

@Options({
  components: {
    EmptyState,
    PrintPDF
  },
  computed: {
    getTitle() {
      return this.$route.meta.title;
    },
    ableToCreate() {
      return FlagsPermissionOutgoingShipmentSTISC.permission_sti_sc_create.isEnabled();
    }
  }
})
export default class STISCListReverseScan extends Vue {
  refs: any = this.$refs;
  intervalId: any = "";

  beforeMount() {
    this.fetchNeedStiSCSummary();
  }

  mounted() {
    this.intervalId = setInterval(() => {
      this.fetchNeedStiSCSummary();
    }, 600000); // 600000 millisecond = 10 minute
  }

  unmounted() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    StiSCController.setPeriodeStart("" as any);
    StiSCController.setPeriodeEnd("" as any);
    StiSCController.setSearch("");
    StiSCController.setFirstPage();
  }

  // STI SC summary

  fetchNeedStiSCSummary() {
    StiSCController.getSTISCSTTDueSummary();
  }

  onRefreshSTISCSummary = debounce(() => {
    this.fetchNeedStiSCSummary();
  }, 250);

  get STISCSTTDueSummaryData() {
    return StiSCController.STISCSTTDueSummaryData;
  }

  get isLoadingSTTSummary() {
    return StiSCController.isLoadingSTTSummary;
  }

  gotoNeedToStiSCPage() {
    // to do
    router.push({
      name: "need-to-sti-sc-booking",
    });
  }

  // STI SC list

  fetchStiSCList() {
    StiSCController.fetchStiSCList({isStoSc: false});
  }

  get pagination() {
    return StiSCController.stiSCList.pagination;
  }

  get stiSCList() {
    return StiSCController.stiSCList.data;
  }

  get firstColumns() {
    return [
      {
        name: "No.",
        styleHead: "w-12 text-left",
        render: (item: any, index: any) => {
          return `<div class="text-left">${index +
            1 +
            this.pagination.limit * (this.pagination.page - 1)}</div>`;
        }
      },
      {
        name: "ID manifest",
        styleHead: "w-48 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="text-left">${item.stiSCId}</div>`;
        }
      },
      {
        name: "Total STT",
        styleHead: "w-32 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="overflow-ellipsis text-left">${item.stiSCTotalStt}</div>`;
        }
      }
    ];
  }

  get secondColumns() {
    return [
      {
        name: "Total berat",
        styleHead: "w-48 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="overflow-ellipsis text-left">${convertDecimalWithComma(
            item.stiSCTotalGrossWeight,
            2
          )} kg</div>`;
        }
      },
      {
        name: "Total koli",
        styleHead: "w-32 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="overflow-ellipsis text-left">${item.stiSCTotalPieces}</div>`;
        }
      },
      {
        name: "Tanggal manifest",
        styleHead: "w-64 text-left whitespace-no-wrap",
        render: (item: any) => {
          return `<div class="flex flex-col overflow-ellipsis text-left"><span>${this.formatDateCreated(
            item.stiSCCreatedAt
          )}</span> <span class="text-xs ${
            item.stiSCCreatedName ? "text-gray-lp-500" : "text-white"
          }">${item.stiSCCreatedName || "User"}</span></div>`;
        }
      }
    ];
  }

  get columnsAction() {
    return [
      {
        name: "Atur",
        key: "button_column",
        styleHead: "w-36 text-left",
        styleButton: (item: any) => {
          let groupOptions = [] as any[];
          const printPdf = {
            icon: "printer",
            label: this.$t("Print PDF sudah STI SC"),
            clickFunction: () => this.printManifest(item.stiSCId)
          };

          const downloadStt = {
            icon: "download-gray",
            label: this.$t("Download STT belum STI SC"),
            clickFunction: () => {
              StiSCController.downloadSTISCExcel(item.stiSCId)
            }
          };
          if (item.hasSttNeedStiSC) {
            groupOptions = [
              printPdf,
              downloadStt
            ];
          } else {
            groupOptions = [printPdf];
          }
          return {
            outline: true,
            icon: "option-gray",
            title: "",
            textColor: "black",
            color: "gray-lp-400",
            clickFunction: () => null,
            groupOptions: groupOptions
          };
        }
      }
    ];
  }

  get columns() {
    return [...this.firstColumns, ...this.secondColumns, ...this.columnsAction];
  }

  // loading
  get isLoading() {
    return StiSCController.isLoading;
  }

  get errorCause() {
    return StiSCController.errorCause;
  }

  // filter search
  get searchValue() {
    return StiSCController.search;
  }

  onSearch(value: string) {
    StiSCController.setSearch(value);
    StiSCController.setFirstPage();
    this.fetchStiSCList();
  }

  clearSearch() {
    StiSCController.setSearch("");
    this.fetchStiSCList();
  }

  // filter date
  get periodeStart() {
    return StiSCController.periodeStart;
  }

  get periodeEnd() {
    return StiSCController.periodeEnd;
  }

  setPeriode(value: Array<any>) {
    StiSCController.setPeriodeStart(value[0]);
    StiSCController.setPeriodeEnd(value[1]);
    if (value[0] && value[1]) {
      StiSCController.setFirstPage();
      this.fetchStiSCList();
    }
  }

  formatSTTNumber(value: string) {
    return formatInputMoney(value.replace(/\D+/g, ""));
  }

  formatDateCreated(date: string) {
    return formatDate(date);
  }

  // goToCreate
  goToUpdate() {
    this.$router.push("/sti-sc/update");
  }

  async printManifest(id: number) {
    // to do
    const print: any = await import(
      "@/app/ui/views/out-going-shipment/sti-sc/component/modules/generate-reverse-scan.vue"
    );
    print.default.methods.printManifest(id);
  }
}
</script>
<style scoped>

.background-gradient-red {
  background: linear-gradient(90deg, #E13E49 0%, #B82025 98.5%);
}

.line-height-075 {
  line-height: 0.75;
}
</style>
  