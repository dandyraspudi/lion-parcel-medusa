<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative"
  >
    <div
      class="px-8 py-4 flex flex-col lg:flex-row justify-between lg:items-center gap-2 lg:gap-0"
    >
      <div
        class="flex flex-col md:flex-row flex-wrap lg:flex-nowrap text-12px xxl:text-14px items-start lg:items-center w-full md:w-auto"
      >
        <div
          class="font-semibold text-20px mb-2 mr-4 lg:mb-0 whitespace-nowrap text-black-lp-200 capitalize w-full lg:w-auto"
        >
          {{ getCurrentRoute }}
        </div>
      </div>
    </div>
    <div class="bg-gray-lp-1000 pt-5 pb-10 px-8 h-full">
      <div class="flex flex-col h-full bg-white rounded-xl overflow-hidden">
        <div
          class="flex flex-row lg:items-center w-full md:gap-0 lg:w-auto justify-between p-4"
        >
          <div class="flex flex-row">
            <Search
              :onInput="onSearch"
              :onClear="clearSearch"
              :value="searchValue"
              placeholder="Cari nomor dispacth"
              class="w-60 mr-4"
            />
            <TimeRangePicker
              class="mr-4 dispatch-calendar"
              @select="setPeriode"
              isCloseDateAfterSelect
              :default="$t('7 hari terakhir')"
              :highlightOnSelected="true"
              :customCalendar="true"
              :advanceStyle="{
                width: '550px',
                fontSize: 'text-sm',
                fontWeight: 'font-medium'
              }"
              :customTotalMaxDate="30"
              resetLimitOnSetOption
              isDateAlignCenter
              :maxDate="new Date()"
              isSetMaxDate
            />
            <Select
              :dataSelect="createdTypeList"
              :onChooseSelect="onSelectCreatedType"
              :onOpenSelect="onOpenSelectCreatedType"
              :onCloseSelect="onCloseSelectCreatedType"
              :isOpenMenu="isOpenSelectCreatedType"
              :value="createdType"
              class="mr-4"
              :isShowDefault="false"
              isDefaultBlack
            />
          </div>
          <div class="inline-flex">
            <LpButton
              title="Buat dispatch"
              color="red-lp-100"
              textColor="white"
              fontWeight="semibold"
              @click="goToDispatch"
              textSize="14"
              isWidthFull
            />
          </div>
        </div>
        <!-- error page -->
        <div v-if="isError" class="h-full justify-center py-10">
          <EmptyList
            :button-action="buttonActionError"
            @action="onRequestFetchDispatchList"
            :icon="errorData.image"
            :customHeaderMessage="errorData.title"
            :customMessage="errorData.message"
            customClassImage="w-44"
          />
        </div>
        <TableV2
          v-else
          v-model:pagination="pagination"
          :loading="isLoading"
          :columns="columns"
          :data="dataTable"
          class="my-2 rounded-xl"
          :errorCause="errorCause"
          @request="onRequestFetchDispatchList"
          :borderTop="false"
          :totalColumnFreeze="0"
          pinnedSubstractHeight="280px"
          paginationStyle="v3"
          bgHeader="bg-white"
          isBorderOnHeadBgWhite
          isNoPaddingBottom
          customClassPagination="w-full h-full flex items-end px-3"
          :isSpaceTop="false"
          paginationV3PaddingVertical="pb-4 pt-5"
          compactDesign
          :isDetailAble="isDetailAble"
          @click="goToDetail"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import {
  CLIENT_ERROR,
  downloadFile,
  ellipsisString,
  formatDate,
  INTERNAL_SERVER_ERROR,
  INTERNET_ERROR,
  parsingErrorResponse
} from "@/app/infrastructures/misc/Utils";
import formatDateBasedTimezoneValue from "@/app/infrastructures/misc/common-library/FormatDateBasedTimezoneValue";
import { DispatchController } from "@/app/ui/controllers/DispatchController";
import {
  Dispatch,
  DispatchEntities,
  DispatchListRequest
} from "@/domain/entities/Dispatch";
import { Pagination } from "@/domain/entities/Pagination";
import moment from "moment";
import { Vue, Options } from "vue-class-component";
import { FlagsPermissionDispatch } from "../../../../../feature-flags/flags-dispatch";
import { Endpoints } from "@/app/infrastructures/misc/Endpoints";
import { onPrintDispatchManifest } from "./modules/manifest";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ErrorMessageEntities } from "@/domain/entities/MainApp";
import EmptyList from "@/app/ui/components/empty-list/index.vue";

@Options({
  components: {
    // Add your components here
    EmptyList
  }
})
export default class DispatchList extends Vue {
  startDate: any = null;
  endDate: any = null;
  dispatchList = new DispatchEntities({
    pagination: new Pagination(1, 20),
    data: []
  });
  errorData = new ErrorMessageEntities();
  isError = false;
  errorCause = "";
  isLoading = false;

  buttonActionError = {
    textColor: "white",
    title: "Muat ulang",
    iconLeft: "ics_o_reload"
  };

  get isDetailAble() {
    return FlagsPermissionDispatch.permission_dispatch_detail_view.isEnabled();
  }
  // Add your class properties and methods here
  get getCurrentRoute() {
    return this.$route.meta.customName;
  }

  // search filter
  searchValue = "";
  onSearch(value: any) {
    this.searchValue = value;
    this.dispatchList.pagination.page = 1;
    this.onRequestFetchDispatchList();
  }
  clearSearch() {
    this.searchValue = "";
    this.dispatchList.pagination.page = 1;
    this.onRequestFetchDispatchList();
  }

  // date
  setPeriode(value: Array<any>) {
    this.startDate = value[0];
    this.endDate = value[1];
    this.dispatchList.pagination.page = 1;
    value[0] && value[1] && this.onRequestFetchDispatchList();
  }

  goToDispatch() {
    this.$router.push("/dispatch/update");
  }

  goToDetail(item: Dispatch) {
    if (item.dispatchStts !== 0) {
      this.$router.push(
        `/dispatch/${item.dispatchId}?params=${item.dispatchNo}&dispatchNo=${item.dispatchNo}`
      );
    }
  }

  async onRequestFetchDispatchList() {
    // get list
    try {
      this.isLoading = true;
      this.isError = false;
      const res = await DispatchController.getList(
        new DispatchListRequest({
          page: this.pagination.page,
          limit: this.pagination.limit,
          startDate: moment(this.startDate).format("YYYY-MM-DD"),
          endDate: moment(this.endDate).format("YYYY-MM-DD"),
          dispatchNo: this.searchValue,
          createdType: this.createdType === "all" ? "" : this.createdType
        })
      );
      this.onMappingDispatchList(res);
    } catch (error) {
      this.isLoading = false;
      this.isError = true;
      this.errorCause = parsingErrorResponse(error).type;
      this.errorData = parsingErrorResponse(error);
      if (
        this.errorData.type === INTERNAL_SERVER_ERROR ||
        this.errorData.type === CLIENT_ERROR
      ) {
        this.errorData.image = "error-token-ngen";
        this.errorData.title = "Terjadi gangguan sistem";
        this.errorData.message =
          'Klik "Muat ulang" atau coba beberapa saat lagi.';
      } else if (this.errorData.type === INTERNET_ERROR) {
        this.errorData.title = "Jaringan internet terputus";
        this.errorData.message =
          'Periksa jaringan internal Anda lalu klik "Muat ulang".';
      }
    } finally {
      this.isLoading = false;
    }
  }

  onMappingDispatchList(res: DispatchEntities) {
    this.dispatchList = res;
  }

  // Pagination Table
  get pagination() {
    return this.dispatchList.pagination;
  }
  get dataTable() {
    return this.dispatchList.data;
  }
  // Table
  columns = [
    {
      name: "No",
      styleHead: "w-10 text-left whitespace-no-wrap text-sm",
      render: (item: any, index: number) => {
        return `<div class='text-left text-sm text-black-lp-300 flex justify-center break-words line-clamp-2'>${index +
          1 +
          this.pagination.limit * (this.pagination.page - 1)}</div>`;
      }
    },
    {
      name: "No. dispatch",
      styleHead: "w-32 text-left whitespace-no-wrap text-sm",
      render: (item: any) => {
        return `<div class="overflow-ellipsis text-sm capitalize text-black-lp-300 break-words line-clamp-2">${item.dispatchNo}</div>`;
      }
    },
    {
      name: "Jumlah STT (koli)",
      styleHead: "w-20 text-left whitespace-no-wrap text-sm",
      render: (item: any) => {
        return `<div class="overflow-ellipsis text-sm text-left break-words line-clamp-2 text-black-lp-300">${item.dispatchStts} (${item.dispatchSttPieces} koli)</div>`;
      }
    },
    {
      name: "Total berat",
      styleHead: "w-20 text-left whitespace-no-wrap text-sm",
      render: (item: any) => {
        const formattedWeight = Number(item.dispatchSttGrossWeights)
          .toFixed(2)
          .toString()
          .replace(".", ",");
        return `<div class='overflow-ellipsis line-clamp-1 text-sm text-black-lp-300'>${formattedWeight} kg</div>`;
      }
    },
    {
      name: "Tanggal dibuat",
      styleHead: "w-32 text-left whitespace-no-wrap text-sm",
      render: (item: any) => {
        return `<span class="text-black-lp-300 text-sm">${formatDateBasedTimezoneValue(
          item.dispatchCreatedAt.replace("+07:00", ""),
          "DD MMMM YYYY, HH:mm"
        ) + " WIB"}
        
        </span>
        <div class='flex text-sm text-gray-lp-500 text-12px'>${ellipsisString(
          item.dispatchCreatedByName,
          20)
        }, ${item.dispatchCreatedByRole}</div>`;
      }
    },
    {
      name: "Kurir/Shuttle",
      styleHead: "w-32 text-left whitespace-no-wrap text-sm",
      render: (item: any) => {
        return !item.dispatchToDriverId && !item.dispatchToShuttleId ? 
        "<div class='flex text-sm text-black-lp-300 text-sm'>-</div>" :  
        `<span class="text-black-lp-300 text-sm">${
          item.dispatchToDriverId ? 
          `${item.dispatchToDriverId} - ${item.dispatchToDriverName}` : 
          `${item.dispatchToCityCode} - ${item.dispatchToShuttleName}`
        }
        </span>
        <div class='flex text-gray-lp-500 text-12px'>${
          item.dispatchToDriverId ? 
          item.dispatchToDriverPhone : 
          item.dispatchToHubName
        }</div>`;
      }
    },
    {
      name: "Atur",
      key: "button_column",
      styleHead: "w-10 text-left",
      styleButton: (item: any, _: any) => {
        return {
          outline: true,
          icon: "option-gray",
          title: "",
          textColor: "black",
          color: "gray-lp-400",
          small: false,
          groupOptionsClass: "pickup-manifest-group-options",
          clickFunction: () => {
            true;
          },
          groupOptions: [
            {
              icon: "download-new-gray",
              label: "Download data",
              sizeIcon: "18px",
              clickFunction: () => {
                // downloadData(item.uploadId);
                downloadFile(
                  `${Endpoints.baseUrl}/hydra/v1/dispatch/${item.dispatchId}/xlsx`,
                  `dispatch_${item.dispatchId}_${moment().format(
                    "YYYY-MM-DD"
                  )}`,
                  `.xlsx`,
                  true
                );
              }
            },
            {
              icon: "printer",
              label: "Print PDF",
              sizeIcon: "18px",
              clickFunction: () => {
                this.generateManifestDist(item.dispatchId);
              }
            }
          ]
        };
      }
    },
    {
      name: "",
      styleHead: "w-16 text-left whitespace-no-wrap text-sm",
      render: (item: any) => {
        return ``;
      }
    }
  ];

  createdType = "";
  get createdTypeList() {
    const res = [
      { name: "Filter dibuat oleh", value: "" },
      {
        name: "Semua",
        value: "all"
      },
      {
        name: "Checker",
        value: "konsol_checker "
      },
      {
        name: "Shuttle",
        value: "konsol_shuttle"
      }
    ];
    return res;
  }

  isOpenSelectCreatedType = false;
  onOpenSelectCreatedType() {
    this.isOpenSelectCreatedType = true;
  }

  onCloseSelectCreatedType() {
    this.isOpenSelectCreatedType = false;
  }

  onSelectCreatedType(name: string, value: string) {
    this.dispatchList.pagination.page = 1;
    this.createdType = value;
    this.onRequestFetchDispatchList();
  }

  async generateManifestDist(id: number) {
    try {
      MainAppController.showLoading();
      const detailData: Dispatch = await DispatchController.getDetail(id);
      onPrintDispatchManifest(detailData);
    } catch (e) {
      MainAppController.showErrorMessage(parsingErrorResponse(e));
    } finally {
      MainAppController.closeLoading();
    }
  }
}
</script>

<style scoped>
::v-deep(#time-range-picker) {
  width: 260px;
}
.dispatch-calendar ::v-deep(.vc-container) {
  border-color: #e0e0e0;
  border-radius: 0;
}
.dispatch-calendar ::v-deep(.vc-title) {
  font-weight: medium;
  font-size: small;
}
.dispatch-calendar ::v-deep(.vc-day-content) {
  width: 40px;
  height: 40px;
  font-weight: regular;
  font-size: small;
}
.dispatch-calendar ::v-deep(.vc-day-content:focus) {
  background-color: #b82025;
}
.dispatch-calendar ::v-deep(.vc-highlight) {
  width: 40px;
  height: 40px;
  background-color: #b82025 !important;
}
.dispatch-calendar ::v-deep(.vc-highlight.vc-highlight-base-middle) {
  width: 100%;
  background-color: #f8e9e9 !important;
}
.dispatch-calendar ::v-deep(.vc-highlight.vc-highlight-base-start) {
  width: 100%;
  background-color: #f8e9e9 !important;
}
.dispatch-calendar ::v-deep(.vc-highlight.vc-highlight-base-end) {
  width: 100%;
  background-color: #f8e9e9 !important;
}
.dispatch-calendar ::v-deep(.vc-dot) {
  margin-top: -25px;
  background-color: #00875a !important;
}
::v-deep .line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  text-overflow: ellipsis;
}
::v-deep .line-clamp-1 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  text-overflow: ellipsis;
}
</style>
