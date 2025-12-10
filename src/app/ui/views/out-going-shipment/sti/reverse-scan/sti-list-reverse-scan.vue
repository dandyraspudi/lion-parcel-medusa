<template>
  <div
    id="STI"
    class="pt-8 bg-white flex flex-col  text-12px xxl:text-14px overflow-hidden h-screen relative w-full"
  >
    <div
      class="flex flex-col justify-between items-start border-b border-gray-lp-400 z-20 relative pt-8"
    >
      <Breadcrumb />
      <div class="w-full border-t border-gray-lp-400 mt-3" />
      <div
        class="flex flex-row py-4 align-middle items-center justify-between w-full"
      >
        <div
          class="font-semibold text-20px mr-4 text-black-lp-200 title-layout flex flex-row align-middle justify-center"
        >
          <span class="mr-8" style="align-self: center;"
            >Station Transit In</span
          >
        </div>
        <lp-button
          v-if="ableToCreate"
          @click="goToUpdate"
          title="Update STI"
          textColor="white"
        />
      </div>
    </div>
    <div class="overflow-auto h-screen mb-3">
    <div class="flex flex-col w-full mt-4 pb-1">
      <div class="flex justify-end items-center ">
        <div class="text-14px font-montserrat font-normal text-gray-500">
          Data diupdate setiap 10 menit
        </div>
        <img class="ml-2" src="@/app/ui/assets/svg/refresh.svg" />
        <div class="text-14px font-montserrat font-normal text-red-500 ml-1 cursor-pointer underline" @click="onRefreshSTISummary">
          Refresh
        </div>
      </div>
      <div class="background-gradient-red text-white px-6 pt-4 pb-6 rounded-lg shadow-lg w-full flex justify-between items-center cursor-pointer relative" @click="gotoNeedToStiPage">
        <img class="absolute top-0 right-0 bottom-0 object-cover h-full" src="@/app/ui/assets/svg/bg-sti-summary-stt.svg" />
        <div class="flex flex-col w-1/2">
          <div class="flex">
            <div class="font-montserrat font-bold line-height-075 text-20px">
              Total yang belum diproses STI
            </div>
            <img class="ml-2" src="@/app/ui/assets/svg/chevron-right-white.svg" />
          </div>
          <skeleton class="mt-3" width="340px" height="62px" v-show="isLoadingSTTSummary" />
          <div class="flex flex-row mt-3" v-show="!isLoadingSTTSummary">
            <div class="font-montserrat font-bold line-height-075 text-60px">
              {{ STISTTDueSummaryData.totalBooked }}
            </div>
            <div class="font-montserrat font-bold line-height-075 text-34px mt-5 ml-4">
              Partner
            </div>
          </div>
        </div>

        <!-- Kolom tengah: STI saat ini -->
        <div class="flex flex-col w-1/4 mt-6">
          <div class="font-montserrat font-bold line-height-075 text-20px">
            STI saat ini
          </div>
          <skeleton class="mt-2" width="156px" height="41px" v-show="isLoadingSTTSummary" />
          <div class="font-montserrat font-bold line-height-075 text-34px mt-2" v-show="!isLoadingSTTSummary">
            {{ formatSTTNumber(STISTTDueSummaryData.totalNow.toString()) }} STT
          </div>
        </div>

        <!-- Kolom kanan: Telat STI -->
        <div class="flex flex-col w-1/4 mt-6">
          <div class="font-montserrat font-bold line-height-075 text-20px">
            Telat STI
          </div>
          <skeleton class="mt-2" width="156px" height="41px" v-show="isLoadingSTTSummary" />
          <div class="font-montserrat font-bold line-height-075 text-34px mt-2" v-show="!isLoadingSTTSummary">
            {{ formatSTTNumber(STISTTDueSummaryData.totalOverdue.toString()) }} STT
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
    <TableV2
      :columns="columns"
      :data="STIList"
      :loading="isLoading"
      v-model:pagination="pagination"
      @request="fetchSTIList"
      @click="goToDetail"
      :isDetailAble="ableToDetail"
      :errorCause="errorCause"
      :onTryAgain="fetchSTIList"
    />
    </div>
  </div>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";
import { STIController } from "@/app/ui/controllers/STIController";
import { STIData } from "@/domain/entities/STI";
import { FlagsPermissionOutgoingShipmentSTI } from "@/feature-flags/flags-out-going-shipment-sti";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { STISTTDueSummaryListRequest } from "@/data/payload/api/StiApiRequest";
import debounce from "lodash/debounce";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import formatInputMoney from "@/app/infrastructures/misc/common-library/FormatInputMoney";
import router from "@/app/ui/router";

@Options({
  components: {
    Skeleton
  }
})
export default class STIListReverseScan extends Vue {
  print: any = "";
  intervalId: any = "";

  beforeMount() {
    STIController.setFilter({
      startDate: "",
      endDate: "",
      search: ""
    });
    this.fetchNeedStiSummary();
  }

  mounted() {
    this.print = this.$refs.print;
    STIController.initPagination();
    this.intervalId = setInterval(() => {
      this.fetchNeedStiSummary();
    }, 600000); // 600000 millisecond = 10 minute
  }

  unmounted() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  gotoNeedToStiPage() {
    router.push({
      name: "need-to-sti-booking",
      query: { isSti: String(true) }
    });
  }

  get getTitle() {
    return this.$route.meta.name;
  }
  get ableToCreate() {
    return FlagsPermissionOutgoingShipmentSTI.permission_sti_create.isEnabled();
  }
  get ableToDetail() {
    return FlagsPermissionOutgoingShipmentSTI.permission_sti_detail_view.isEnabled();
  }

  // filter search
  get searchValue() {
    return STIController.search;
  }

  onSearch(value: string) {
    STIController.setSearch(value);
    STIController.setFirstPage();
    this.fetchSTIList();
  }

  clearSearch() {
    STIController.setSearch("");
    this.fetchSTIList();
  }

  // filter date
  get periodeStart() {
    return STIController.periodeStart;
  }

  get periodeEnd() {
    return STIController.periodeEnd;
  }

  setPeriode(value: Array<any>) {
    STIController.setPeriodeStart(value[0]);
    STIController.setPeriodeEnd(value[1]);
    value[0] && value[1] && this.fetchSTIList();
  }

  fetchSTIList() {
    STIController.fetchSTIList("v2");
  }

  // goToUpdate
  goToUpdate() {
    this.$router.push("/station-transit-in/update");
  }

  get isLoading() {
    return STIController.isLoading;
  }

  get isLoadingSTTSummary() {
    return STIController.isLoadingSTTSummary;
  }

  get errorCause() {
    return STIController.errorCause;
  }

  fetchNeedStiSummary() {
    const payload = new STISTTDueSummaryListRequest({
      bookedId: 0,
    });

    STIController.getSTISTTDueSummary(payload);
  }

  onRefreshSTISummary = debounce(() => {
    this.fetchNeedStiSummary();
  }, 250);

  get STISTTDueSummaryData() {
    return STIController.STISTTDueSummaryData;
  }

  formatSTTNumber(value: string) {
    return formatInputMoney(value.replace(/\D+/g, ""));
  }

  // Table

  get columns() {
    return [
      {
        name: "No.",
        styleHead: "w-12 text-left",
        render: (_item: STIData, index: any) => {
          return `<div class="overflow-ellipsis text-left">${index +
            1 +
            this.pagination.limit * (this.pagination.page - 1)}</div>`;
        }
      },
      {
        name: this.$t("ID Manifest"),
        styleHead: "w-32 whitespace-nowrap text-left",
        render: (item: STIData) => {
          return `<div class="overflow-ellipsis text-left">${item.stiId}</div>`;
        }
      },
      {
        name: this.$t("Total STT"),
        styleHead: "w-24 text-left",
        render: (item: STIData) => {
          return `<div class="overflow-ellipsis text-left">${item.stiTotalStt}</div>`;
        }
      },
      {
        name: this.$t("Total Koli"),
        styleHead: "w-24 text-left",
        render: (item: STIData) => {
          return `<div class="overflow-ellipsis text-left">${item.stiTotalPieces}</div>`;
        }
      },
      {
        name: this.$t("Tanggal Manifest"),
        styleHead: "w-44 text-left",
        render: (item: STIData) => {
          return `<div class="flex flex-col"><div class="overflow-ellipsis text-left">${formatDateWithoutTime(
            item.stiCreatedAt
          )}<div class="overflow-ellipsis text-gray-lp-600 break-all">${
            item.stiCreatedName
          }</div></div>`;
        }
      },
      {
        name: this.$t("STI - DEST"),
        styleHead: "w-36 text-left",
        render: (item: STIData) => {
          return `<div class="overflow-ellipsis text-left">${item.stiTotalSTIDest}</div>`;
        }
      },
      {
        name: this.$t("Segera POD"),
        styleHead: "w-36 text-left",
        render: (item: STIData) => {
          return `<div class="overflow-ellipsis text-left">${item.stiTotalStatusReturnPOD}</div>`;
        }
      },
      {
        name: this.$t("Segera HAL"),
        styleHead: "w-36 text-left",
        render: (item: STIData) => {
          return `<div class="overflow-ellipsis text-left">${item.stiTotalStatusReturnHAL}</div>`;
        }
      },
      {
        name: this.$t("Segera RTS"),
        styleHead: "w-36 text-left",
        render: (item: STIData) => {
          return `<div class="overflow-ellipsis text-left">${item.stiTotalStatusReturnRTS}</div>`;
        }
      },
      {
        name: "Atur",
        key: "button_column",
        styleHead: "w-24 text-left",
        styleCustom: "padding-action-sti",
        styleButton: (item: STIData) => {
          let groupOptions = [] as any[];
          const printSummary = {
            icon: "print-summary",
            label: this.$t("Print ringkasan"),
            clickFunction: () => this.printSummary(item.stiId)
          };

          const printPdf = {
            icon: "printer",
            label: this.$t("Print PDF"),
            clickFunction: () => this.printManifest(item.stiId)
          };

          const downloadExcel = {
            icon: "document-download-outline-grey",
            label: this.$t("Download excel"),
            clickFunction: () =>
              STIController.downloadSti({ id: item.stiId, version: "v2" })
          };

          const printSttNeedSti = {
            icon: "printer",
            label: "Print STT belum STI",
            clickFunction: () => this.printManifest(item.stiId, true)
          };

          const downloadExcelSttNeedSti = {
            icon: "document-download-outline-grey",
            label: "Download STT belum STI",
            clickFunction: () =>
              STIController.downloadSti({
                id: item.stiId,
                version: "v2",
                noSti: true
              })
          };

          if (item.hasSttNeedSti) {
            groupOptions = [
              printSummary,
              printPdf,
              printSttNeedSti,
              downloadExcel,
              downloadExcelSttNeedSti
            ]
          } else {
            groupOptions = [printSummary, printPdf, downloadExcel];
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

  get pagination() {
    return STIController.STIList.pagination;
  }

  async printSummary(id: any) {
    const print: any = await import(
      "@/app/ui/views/out-going-shipment/sti/component/modules/generate-reverse-scan.vue"
    );
    const logo = await import(
      `@/app/ui/assets/images/logo-${this.roleAccount}.png`
    );
    print.default.methods.printSummary(id, logo.default);
  }

  async printManifest(id: any, isNeedToSti = false) {
    const print: any = await import(
      "@/app/ui/views/out-going-shipment/sti/component/modules/generate-reverse-scan.vue"
    );
    const logo = await import(
      `@/app/ui/assets/images/logo-${this.roleAccount}.png`
    );

    if (isNeedToSti) {
      print.default.methods.printSttNeedSti(id, logo.default);
    } else {
      print.default.methods.print(id, logo.default);
    }
  }

  // get profile account
  get dataProfile() {
    return AccountController.accountData;
  }

  // role account user
  get roleAccount() {
    return (
      (this.dataProfile.account_type === "partner"
        ? this.dataProfile.account_type_detail.type
        : this.dataProfile.account_type) || "internal"
    );
  }

  get STIList() {
    return STIController.STIList.data;
  }

  goToDetail(item: STIData) {
    this.$router.push(
      `/station-transit-in/detail/${item.stiId}?params=STI Manifest - ${item.stiId}`
    );
  }
}
</script>
<style scoped>
#STI ::v-deep(button) {
  width: 100%;
}

::v-deep(.button-option-sti) {
  padding: 9px 16px 9px 16px;
}

::v-deep(.padding-action-sti) {
  padding-right: 115px;
}

.background-gradient-red {
  background: linear-gradient(90deg, #E13E49 0%, #B82025 98.5%);
}

.line-height-075 {
  line-height: 0.75;
}
</style>
