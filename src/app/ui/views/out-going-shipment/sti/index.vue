<template>
  <div
    id="STI"
    class="relative bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen w-full"
  >
    <div
      class="flex flex-col justify-between items-start border-b border-gray-lp-400 z-20 relative pt-8"
      :class="isSidebarAndBreadcrumbV2 ? 'pt-4' : 'pt-8'"
    >
      <Breadcrumb />
      <div
        class="flex flex-row py-6 align-middle items-center justify-between w-full"
      >
        <div
          class="font-semibold text-20px mr-4 text-black-lp-200 title-layout flex flex-row align-middle justify-center"
        >
          <span class="mr-8" style="align-self: center;"
            >Station Transit In</span
          >
          <Search
            class="w-64 self-center"
            :onInput="onSearch"
            :onClear="clearSearch"
            :value="searchValue"
            :placeholder="$t('Cari Manifest ID')"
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
        <lp-button
          v-if="ableToCreate"
          @click="goToUpdate"
          title="Update STI"
          textColor="white"
        />
      </div>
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
      :totalColumnFreeze="1"
    />
  </div>
  <div class="hidden">
    <Print ref="print" />
  </div>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import convertDecimalWithComma from "@/app/infrastructures/misc/common-library/ConvertDecimalWithComma";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";
import { STIController } from "@/app/ui/controllers/STIController";
import { OUTGOING_SHIPMENT_STI } from "@/app/infrastructures/misc/RolePermission";
import Print from "./component/modules/generate.vue";
import { STIData } from "@/domain/entities/STI";
import { MainAppController } from "@/app/ui/controllers/MainAppController";

@Options({
  components: {
    Print
  }
})
export default class STI extends Vue {
  print: any = "";
  beforeMount() {
    STIController.setFilter({
      startDate: "",
      endDate: "",
      search: ""
    });
  }
  mounted() {
    this.print = this.$refs.print;
    STIController.initPagination();
  }

  get getTitle() {
    return this.$route.meta.name;
  }
  get ableToCreate() {
    return checkRolePermission(OUTGOING_SHIPMENT_STI.CREATE);
  }
  get ableToDetail() {
    return checkRolePermission(OUTGOING_SHIPMENT_STI.DETAIL);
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
    STIController.fetchSTIList();
  }

  // goToUpdate
  goToUpdate() {
    this.$router.push("/station-transit-in/update");
  }

  get isLoading() {
    return STIController.isLoading;
  }

  get errorCause() {
    return STIController.errorCause;
  }
  // Table
  get firstColumns() {
    return [
      {
        name: "No.",
        styleHead: "w-12 text-left",
        render: (item: STIData, index: any) => {
          return `<div class="overflow-ellipsis text-left">${index +
            1 +
            this.pagination.limit * (this.pagination.page - 1)}</div>`;
        }
      },
      {
        name: "Manifest ID",
        styleHead: "w-24 whitespace-nowrap text-left",
        render: (item: STIData) => {
          return `<div class="overflow-ellipsis text-left">${item.stiId}</div>`;
        }
      },
      {
        name: this.$t("Nama Consolidator"),
        styleHead: "w-52 text-left",
        render: (item: STIData) => {
          return `<div class="overflow-ellipsis text-left">${item.stiPartnerName}</div>`;
        }
      }
    ];
  }
  get secondColumns() {
    return [
      {
        name: this.$t("Total STT"),
        styleHead: "w-32 text-left",
        render: (item: STIData) => {
          return `<div class="overflow-ellipsis text-left">${item.stiTotalStt}</div>`;
        }
      },
      {
        name: this.$t("Total Koli"),
        styleHead: "w-36 text-left",
        render: (item: STIData) => {
          return `<div class="overflow-ellipsis text-left">${item.stiTotalPieces}</div>`;
        }
      },
      {
        name: this.$t("Total Gross Weight"),
        styleHead: "w-56 text-left",
        render: (item: STIData) => {
          return `<div class="overflow-ellipsis text-left">${convertDecimalWithComma(
            item.stiTotalGrossWeight,
            2
          )} Kg</div>`;
        }
      },
      {
        name: this.$t("Total Volume Weight"),
        styleHead: "w-56 text-left",
        render: (item: STIData) => {
          return `<div class="overflow-ellipsis text-left">${convertDecimalWithComma(
            item.stiTotalVolumeWeight,
            2
          )} Kg</div>`;
        }
      }
    ];
  }
  get columns() {
    return [
      ...this.firstColumns,
      ...this.secondColumns,
      {
        name: this.$t("Tanggal Dibuat"),
        styleHead: "w-64 text-left",
        render: (item: STIData) => {
          return `<div class="flex flex-col"><div class="overflow-ellipsis text-left">${formatDateWithoutTime(
            item.stiCreatedAt
          )}<div class="overflow-ellipsis text-gray-lp-600">${
            item.stiCreatedName
          }</div></div>`;
        }
      },
      {
        name: "Action",
        key: "button_column",
        styleHead: "w-24 text-left",
        styleCustom: "padding-action-sti",
        styleButton: (item: STIData) => {
          return {
            outline: true,
            icon: "option-gray",
            title: "",
            textColor: "black",
            color: "gray-lp-400",
            clickFunction: () => null,
            groupOptions: [
              {
                icon: "print-summary",
                label: this.$t("Print Summary"),
                clickFunction: () => this.print.printSummary(item.stiId)
              },
              {
                icon: "printer",
                label: this.$t("Print PDF"),
                clickFunction: () => this.print.print(item.stiId)
              },
              {
                icon: "document-download-outline-grey",
                label: this.$t("Download Excel"),
                clickFunction: () => STIController.downloadSti({id: item.stiId, version: "v1"})
              }
            ]
          };
        }
      }
    ];
  }

  get pagination() {
    return STIController.STIList.pagination;
  }

  get STIList() {
    return STIController.STIList.data;
  }

  goToDetail(item: STIData) {
    this.$router.push(
      `/station-transit-in/detail/${item.stiId}?params=STI Manifest - ${item.stiId}`
    );
  }

  get isSidebarAndBreadcrumbV2() {
    return MainAppController.isSidebarAndBreadcrumbV2;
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
</style>
