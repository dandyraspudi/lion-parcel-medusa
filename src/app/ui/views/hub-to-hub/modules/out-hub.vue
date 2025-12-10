<template>
  <div class="bg-gray-lp-1000 px-3 py-2.5 h-full flex flex-col gap-y-3">
    <div
      class="bg-white flex flex-col text-xs overflow-hidden h-screen relative w-full px-3 py-2 rounded-lg"
    >
      <!-- filter hub -->
      <section class="flex flex-row align-middle items-center justify-between w-full mb-4">
        <div class="mr-4 flex flex-row align-middle justify-center">
          <Search
            id="pusat-resolusi-v2-filter-search"
            :value="search"
            class="w-300px mb-1 rounded-md"
            placeholder="Cari No manifest"
            :onInput="onSearch"
            :onClear="clearSearch"
          />
          <time-range-picker
            :default="$t('30 hari terakhir')"
            :startDate="startDate"
            :endDate="endDate"
            :maxDate="new Date()"
            @select="setDateRange"
          />
        </div>
        <lp-button
          title="Update Out Hub"
          textColor="white"
          :onClick="() => $router.push('/hub-to-hub/update-out-hub')"
        />
      </section>

      <!-- table list -->
      <TableV2
        :columns="columns"
        :data="outHubManifestList"
        v-model:pagination="pagination"
        :loading="isLoading"
        paginationStyle="v3"
        bgHeader="bg-white border-b border-t"
        :isSpaceTop="false"
        :borderBottom="false"
        :borderTop="false"
        pinnedSubstractHeight="250px"
        @request="getListOutHub"
        paginationV3PaddingVertical="py-10"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";
import { HubInOutManifest, HubInOutManifestRequest, HubManifestDetail, HubInOutManifestExcelRequest } from "@/domain/entities/HubToHub";
import { HubToHubController } from "@/app/ui/controllers/HubToHubController";
import { getHubData } from "@/app/infrastructures/misc/Cookies";
import { AccountController } from "@/app/ui/controllers/AccountController";
import convertDecimalWithComma from "@/app/infrastructures/misc/common-library/ConvertDecimalWithComma";
import { formatDateNormal } from "@/app/infrastructures/misc/Utils";
import debounce from "lodash/debounce";
import { MainAppController } from "@/app/ui/controllers/MainAppController";

@Options({})
export default class OutHub extends Vue {
  detailHubManifest = new HubManifestDetail();

  beforeMount() {
    this.clearFilter();
  }

  clearFilter() {
    HubToHubController.setSearch("");
    HubToHubController.setFirstPage();
    HubToHubController.setStartDate("");
    HubToHubController.setEndDate("");
  }

  onSearch = debounce((value: string) => {
    HubToHubController.setSearch(value);
    HubToHubController.setFirstPage();
    this.getListOutHub();
  }, 500)

  clearSearch() {
    HubToHubController.setSearch("");
    HubToHubController.setFirstPage();
    this.getListOutHub();
  }

  get isLoading() {
    return HubToHubController.isLoadingOutHubList;
  }

  get startDate() {
    return HubToHubController.startDate;
  }

  get endDate() {
    return HubToHubController.endDate;
  }

  get search() {
    return HubToHubController.search;
  }

  setDateRange(value: Array<any>) {
    HubToHubController.setStartDate(value[0]);
    HubToHubController.setEndDate(value[1]);
    value[0] && value[1] && HubToHubController.setFirstPage();
    value[0] && value[1] && this.getListOutHub();
  }

  getListOutHub() {
    const params = new HubInOutManifestRequest({
      hmNo: this.search,
      startDate: new Date(this.startDate).toLocaleDateString("fr-CA"),
      endDate: new Date(this.endDate).toLocaleDateString("fr-CA"),
      createdType: "",
      accountId: 0,
      page: this.pagination.page,
      limit: this.pagination.limit,
      hmHubId: getHubData()?.hubId || 0
    })
    HubToHubController.getHubOutManifestList(params)
  }

  get firstColumn() {
    return [
      {
        name: this.$t("No"),
        styleHead: "w-10 text-left",
        render: (item: HubInOutManifest, index: any) => {
          return `<div class="overflow-ellipsis text-left">
            ${index + 1}</div>`;
        }
      },
      {
        name: this.$t("No. Manifest"),
        styleHead: "w-44 text-left",
        render: (item: HubInOutManifest) => {
          return `<div class="overflow-ellipsis text-left">
            ${item.hmNo}</div>`;
        }
      },
      {
        name: this.$t("Total STT"),
        styleHead: "w-32 text-left",
        render: (item: HubInOutManifest) => {
          return `<div class="overflow-ellipsis text-left">
            ${item.hmStts}</div>`;
        }
      }
    ]
  }
  get secondColumn() {
    return [
      {
        name: this.$t("Total koli"),
        styleHead: "w-32 text-left",
        render: (item: HubInOutManifest) => {
          return `<div class="overflow-ellipsis text-left">
            ${item.hmSttPieces}</div>`;
        }
      },
      {
        name: this.$t("Total gross weight"),
        styleHead: "w-44 text-left",
        render: (item: HubInOutManifest) => {
          return `<div class="overflow-ellipsis text-left">
            ${item.hmSttGrossWeights}</div>`;
        }
      },
      {
        name: this.$t("Tanggal manifest"),
        styleHead: "w-64 text-left",
        render: (item: HubInOutManifest) => {
          return `<div class="flex flex-col"><div class="overflow-ellipsis text-left">${formatDateWithoutTime(
            item.hmCreatedAt
          )}<div class="overflow-ellipsis text-gray-lp-600">${
            item.hmCreatedByName
          }</div></div>`;
        }
      },
      {
        name: this.$t("Plat Nomor"),
        styleHead: "w-44 text-left",
        render: (item: HubInOutManifest) => {
          return `<div class="overflow-ellipsis text-left">
            ${item.hmPlateNumber}</div>`;
        }
      },
    ]
  }
  get columns() {
    return [
      ...this.firstColumn,
      ...this.secondColumn,
      {
        name: this.$t("Hub tujuan"),
        styleHead: "w-44 text-left",
        render: (item: HubInOutManifest) => {
          return `<div class="overflow-ellipsis text-left">
            ${item.hmHubDestinationName}</div>`;
        }
      },
      {
        name: "Atur",
        key: "button_column",
        styleHead: "w-24 text-left",
        styleCustom: "padding-action-sti",
        styleButton: (item: HubInOutManifest) => {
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
                label: this.$t("Print Ringkasan"),
                clickFunction: () => this.print("summary", Number(item.hmId), item.hmNo)
              },
              {
                icon: "printer",
                label: this.$t("Print PDF"),
                clickFunction: () => this.print("manifest", Number(item.hmId), item.hmNo)
              },
              {
                icon: "document-download-outline-grey",
                label: this.$t("Download Excel"),
                clickFunction: () => this.getDataExcel(Number(item.hmId), "Manifest OUTHUB")
              }
            ]
          };
        }
      }
    ]
  }

  get outHubManifestList() {
    return HubToHubController.OutHubDataManifestList.data;
  }
  get pagination() {
    return HubToHubController.OutHubDataManifestList.pagination;
  }
  get dataProfile() {
    return AccountController.accountData;
  }
  get roleAccount() {
    return (
      (this.dataProfile.account_type === "partner"
        ? this.dataProfile.account_type_detail.type
        : this.dataProfile.account_type) || "internal"
    );
  }

  convertDecimalWithComma(value: any) {
    return convertDecimalWithComma(value, 2);
  }

  async print(type: string, hmId: number, hmNo: string) {
    MainAppController.showLoading();
    this.detailHubManifest = await HubToHubController.getHubManifestDetail(
      hmId
    );
    const data: any = this.detailHubManifest ? [
      {
        name: "Hub asal - Hub tujuan",
        value:
          `${this.detailHubManifest.hmHubName} - ${
            this.detailHubManifest.hmHubDestinationName
          }` || "-"
      },
      {
        name: "Lokasi konsol",
        value: `${this.dataProfile.account_location.city_code} - ${this.dataProfile.account_location.city_name}`
      },
      {
        name: "Total STT/koli",
        value:
          `${this.detailHubManifest.hmStts}/${this.detailHubManifest.hmSttPieces}` ||
          "-"
      },
      {
        name: "Total Berat",
        value: `${this.convertDecimalWithComma(
            this.detailHubManifest.hmSttGrossWeights
          )} kg` || "-"
      },
      {
        name: "Tanggal manifest",
        value:
          formatDateNormal(
            this.detailHubManifest.hmCreatedAt,
            "DD MMMM YYYY, HH:mm"
          )
      },
      {
        name: "Dibuat oleh",
        value: this.detailHubManifest.hmCreatedByName || "-"
      }
    ] : [];

    const print: any = await import(
      "@/app/ui/views/hub-to-hub/modules/print.vue"
    );
    const logo = await import(
      `@/app/ui/assets/images/logo-${this.roleAccount}.png`
    );

    

    const printType: any = {
      summary: () =>
        print.default.methods.printSummaryOutHub(data, hmNo, logo.default),

      manifest: () =>
        print.default.methods.printManifestOutHub(
          hmNo,
          this.detailHubManifest,
          logo.default,
          true
        )
    };
    MainAppController.closeLoading();

    printType[type]();
  }
  async getDataExcel(id: number, type: string) {
    const params = new HubInOutManifestExcelRequest({
      id: id,
      type: type,
    })
     await HubToHubController.getHubManifestExcel(params)
  }
}
</script>
