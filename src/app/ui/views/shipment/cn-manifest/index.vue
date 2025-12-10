<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px overflow-y-auto h-screen relative w-full"
    :class="isSidebarAndBreadcrumbV2 ? 'pt-4' : 'pt-8'"
  >
    <Breadcrumb />
    <Header
      :ableToFilter="true"
      :currentRoutes="getCurrentRoute"
      @onToggleShowFilter="setIsShowFilter"
    >
      <template #filter>
        <div class="grid gap-6 grid-cols-3">
          <DataWrapper :label="$t('cnManifest.filterTypeSttListing')">
            <Select
              :dataSelect="sttTypeOptions"
              :onOpenSelect="onOpenSttType"
              :onCloseSelect="onCloseSttType"
              :onChooseSelect="onSelectSttType"
              :value="sttListingType"
              :isOpenMenu="sttType"
              class="w-full z-20 mt-2"
            />
          </DataWrapper>
          <filter-by-date v-if="sttListingType === 'booking_date'" />
        </div>
        <filter-by-stt class="mt-6" v-if="sttListingType === 'stt_list'" />
        <div class="flex gap-x-6 flex-row mt-6">
          <LpButton
            :disabled="isDisabledSearch"
            @click="onRequest"
            customClass="w-40"
            :iconLeft="isRefreshIcon ? 'refresh-white' : ''"
            title="Search"
            textColor="white"
          />
          <LpButton
            @click="() => (isDisabledSearch ? null : exportToCsv())"
            :disabled="isDisabledSearch"
            outline
            customClass="px-8"
            :iconLeft="
              isDisabledSearch
                ? 'document-download-outline-grey'
                : 'document-download-outline'
            "
            title="Export to CSV"
            textColor="red-lp-300"
          />
        </div>
      </template>
    </Header>
    <ErrorMessage v-if="isError && !isLoading" :errorType="errorCause" />
    <EmptyState :customMessage="$t('cnManifest.emptyListMessage')" v-else-if="isEmpty" />
    <TableV2
      :customClassPagination="'relative'"
      class="my-2"
      v-else
      :borderTop="false"
      :hidePagination="filter.sttListingType === 'stt_list'"
      :columns="columns"
      @request="onRequest"
      :data="cnManifests.data"
      v-model:pagination="cnManifests.pagination"
      :loading="isLoading"
      :isRightFreeze="true"
      :totalColumnFreeze="0"
      :pinnedSubstractHeight="
        isShowFilter
          ? filter.sttListingType === 'stt_list'
            ? '680px'
            : '530px'
          : '250px'
      "
      isNoPaddingBottom
    />
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import EmptyState from "@/app/ui/components/empty-list/index.vue";
import {
  convertDecimalWithComma,
  formatDate,
  formatPrice,
} from "@/app/infrastructures/misc/Utils";
import FilterByDate from "@/app/ui/views/shipment/cn-manifest/component/filter-by-date.vue";
import FilterByStt from "@/app/ui/views/shipment/cn-manifest/component/filter-by-stt.vue";
import { CnManifestController } from "@/app/ui/controllers/CnManifestController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";

@Options({
  components: {
    EmptyState,
    FilterByDate,
    FilterByStt,
  },
})
export default class CnManifest extends Vue {
  created() {
    CnManifestController.initCnManifestFilter();
    CnManifestController.initCnManifests();
  }
  get getCurrentRoute() {
    return this.$route.meta.name;
  }
  get filter() {
    return CnManifestController.cnManifestFilter;
  }
  get cacheFilter() {
    return CnManifestController.cacheCnManifestFilter;
  }
  get isDisabledSearch() {
    if (this.filter.sttListingType === "stt_list") {
      return this.filter.sttNumbers.length === 0;
    }
    if (this.filter.sttListingType === "booking_date") {
      return (
        this.filter.clientPartner === "" ||
        this.filter.destinationCity === "" ||
        this.filter.startDate === "" ||
        this.filter.endDate === ""
      );
    }
    return true;
  }

  // handle toggle filter
  isShowFilter = true;
  setIsShowFilter(val: boolean) {
    this.isShowFilter = val;
  }

  // Table
  get isEmpty() {
    return (
      this.cnManifests.data.length === 0 && this.firstRequest && !this.isLoading
    );
  }
  get isRefreshIcon() {
    return (
      !this.firstRequest &&
      !this.isLoading &&
      JSON.stringify(this.filter.sttNumbers) !==
        JSON.stringify(this.cacheFilter.sttNumbers)
    );
  }
  get firstRequest() {
    return CnManifestController.firstRequest;
  }
  get isError() {
    return CnManifestController.isError;
  }
  get isLoading() {
    return CnManifestController.loadingCnManifests;
  }
  get errorCause() {
    return CnManifestController.errorCause;
  }
  get cnManifests() {
    return CnManifestController.cnManifests;
  }
  isAccountCountryOutsideId(bookedBy: string) {
    if (AccountController.accountData.isInternalAccount) {
      return bookedBy === "MY"
    }
    return (
      AccountController.accountData.account_type_detail.countryCode?.toLocaleLowerCase() !==
      "id"
    );
  }
  get columns() { 
    return [
    {
      name: "No.",
      styleHead: "w-24 text-left whitespace-no-wrap",
      render: (item: any, index: number) => {
        return `<div class="text-black-lp-300">${index + 1}</div>`;
      },
    },
    {
      name: this.$t("Tanggal Booking"),
      styleHead: "w-60 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class="text-black-lp-300">${formatDate(
          item.sttCreatedAt
        )}</div>`;
      },
    },
    {
      name: "No. STT",
      styleHead: "w-50 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class="text-black-lp-300">${item.sttNo}</div>`;
      },
    },
    {
      name: this.$t("Kota Tujuan"),
      styleHead: "w-40 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${item.sttDestinationCity}</div>`;
      },
    },
    {
      name: this.$t("Total Koli"),
      styleHead: "w-32 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${item.sttTotalPiece}</div>`;
      },
    },
    {
      name: this.$t("Total Berat"),
      styleHead: "w-40 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${convertDecimalWithComma(
          item.sttChargeAbleWeight,
          2
        )} Kg</div>`;
      },
    },
    {
      name: "Total Volume",
      styleHead: "w-40 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${convertDecimalWithComma(
          item.sttVolumeWeight,
          2
        )}</div>`;
      },
    },
    {
      name: this.$t("Produk"),
      styleHead: "w-40 text-left",
      render: (item: any) => {
        return `<div class="text-black-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                      ${item.sttProductType}
                  </div>
                </div>`;
      },
    },
    {
      name: this.$t("Penerima"),
      styleHead: "w-40 text-left",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${item.sttRecipientName}</div>`;
      },
    },
    {
      name: this.$t("Alamat Penerima"),
      styleHead: "w-64 text-left",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${item.sttRecipientAddress}</div>`;
      },
    },
    {
      name: this.$t("No. Telp Penerima"),
      styleHead: "w-60 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${item.sttRecipientPhone}</div>`;
      },
    },
    {
      name: this.$t("Tipe Komoditas"),
      styleHead: "w-40 text-left",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${item.sttCommodityName}</div>`;
      },
    },
    {
      name: "HS Code",
      styleHead: "w-40 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${item.sttHsCode}</div>`;
      },
    },
    {
      name: this.$t("NPWP"),
      styleHead: "w-56 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${item.sttTaxNumber}</div>`;
      },
    },
    {
      name: this.$t("Harga Barang"),
      styleHead: "w-40 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${formatPrice(item.sttGoodsEstimatePrice, "", this.isAccountCountryOutsideId(item.sttBookedByCountry) ? "MYR" : "IDR")}</div>`;
      },
    },
    {
      name: "BM",
      styleHead: "w-24 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${item.sttTaxStamp.toLocaleString(
          "id"
        )}</div>`;
      },
    },
    {
      name: "PPN",
      styleHead: "w-24 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${item.sttValueAddedTax.toLocaleString(
          "id"
        )}</div>`;
      },
    },
    {
      name: "PPH",
      styleHead: "w-24 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${item.sttIncomeTax.toLocaleString(
          "id"
        )}</div>`;
      },
    },
    {
      name: "Total Good Tax",
      styleHead: "w-40 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${item.sttTotalGoodTax.toLocaleString(
          "id"
        )}</div>`;
      },
    },
    {
      name: this.$t("Pengenaan Pajak"),
      styleHead: "w-40 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${item.sttTaxImposition}</div>`;
      },
    },
    {
      name: "Status",
      styleHead: "w-40 text-left",
      render: (item: any) => {
        return `<div class="text-black-lp-300 flex">
                  <div class="rounded-full capitalize px-2 py-0 bg-gray-lp-400">
                      ${item.sttLastStatus}
                  </div>
                </div>`;
      },
      toolTip: (item: any) => {
        return `<div class='flex text-black-lp-300'>${item.sttLastStatusDescription}</div>`;
      },
    },
    {
      name: "Booked By",
      styleHead: "w-40 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${item.sttBookedBy}</div>`;
      },
    },
    {
      name: "Total Amount",
      styleHead: "w-40 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='text-black-lp-300'>${formatPrice(
          item.sttTotalAmount, "",this.isAccountCountryOutsideId(item.sttBookedByCountry) ? "MYR" : "IDR"
        )}</div>`;
      },
    },
  ]}
  onRequest() {
    if (this.isDisabledSearch) {
      return;
    }
    CnManifestController.fetchCnManifests();
  }
  exportToCsv() {
    CnManifestController.exportManifestsToCsv();
  }

  // STT Listing
  sttType = false;
  get sttTypeOptions() { 
    return [
    {
      name: this.$t("Tanggal Booking"),
      value: "booking_date",
    },
    {
      name: "No. STT / No. Ref",
      value: "stt_list",
    },
  ]}
  get sttListingType() {
    return CnManifestController.cnManifestFilter.sttListingType;
  }
  onSelectSttType(name: string, value: string) {
    if (this.sttListingType !== value) {
      CnManifestController.initCnManifestFilter();
      CnManifestController.initCnManifests();
      CnManifestController.setCnManifestFilter({
        key: "sttListingType",
        value: value,
      });
    }
    this.onCloseSttType();
  }
  onOpenSttType() {
    this.sttType = true;
  }
  onCloseSttType() {
    this.sttType = false;
  }
  get isSidebarAndBreadcrumbV2() {
    return MainAppController.isSidebarAndBreadcrumbV2;
  }
}
</script>
