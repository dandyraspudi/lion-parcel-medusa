<template>
  <DetailLayout
    :onBack="goBack"
    :title="`Detail ${noDetailDispatch}`"
    :vertical-separator="false"
    fullPage
    :usePaddingVertical="false"
    customClass="pr-0"
  >
    <template #data>
      <!-- skeleton summary total & date -->
      <Card v-if="isLoading" class="my-4 py-3 px-4 flex gap-2 rounded-2xl">
        <Skeleton height="2.5rem" width="50%" />
        <Skeleton height="2.5rem" width="50%" />
      </Card>

      <!-- summary total & date -->
      <Card v-else class="my-4 py-3 px-4 flex gap-2 rounded-2xl">
        <div
          class="rounded-xl w-1/2 relative overflow-hidden border text-blue-lp-500 border-blue-lp-500 bg-blue-lp-600"
        >
          <div class="flex flex-row py-3 px-4 gap-1">
            <div class="w-1/2">
              <div class="text-xs">
                Total STT (koli)
              </div>
              <div v-if="!isError" class="font-bold mt-1 text-base">
                {{ detailManifest.dispatchStts }} STT
                <span class="font-normal text-base"
                  >({{ detailManifest.dispatchSttPieces }} koli)</span
                >
              </div>
              <div v-else class="font-bold mt-1 text-base">
                -
              </div>
            </div>
            <div class="w-1/2">
              <div class="text-xs">
                Total berat
              </div>
              <div v-if="!isError" class="font-bold mt-1 text-base">
                {{ formatGrossWeight(detailManifest.dispatchSttGrossWeights) }}
              </div>
            </div>
          </div>
          <svg
            width="50"
            height="50"
            viewBox="0 0 38 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            class="absolute top-0 right-0"
          >
            <circle
              cx="29.8691"
              cy="8.86885"
              r="22.0673"
              fill="#1B48A0"
              fill-opacity="0.09"
            />
            <circle
              cx="30.0635"
              cy="9.0636"
              r="30"
              fill="#1B48A0"
              fill-opacity="0.08"
            />
          </svg>
        </div>
        <div class="border border-gray-lp-200 py-3 px-4 rounded-xl w-1/2">
          <div class="text-gray-lp-600">
            {{ detailManifest.dispatchCreatedByRole === 'konsol_shuttle' ? 'Kurir' : 'Kurir/shuttle' }}
          </div>
          <div v-if="!isError && (detailManifest.dispatchToDriverId || detailManifest.dispatchToShuttleId)" class="font-bold mt-1 text-xs">
            <span class="text-gray-lp-300">
              {{
                detailManifest.dispatchToDriverId ? 
                `${detailManifest.dispatchToDriverId} - ${detailManifest.dispatchToDriverName}` : 
                `${detailManifest.dispatchToCityCode} - ${detailManifest.dispatchToShuttleName}`
              }}
            </span>
            •
            <span class="text-gray-lp-600">{{
                detailManifest.dispatchToDriverId ? 
                detailManifest.dispatchToDriverPhone : 
                detailManifest.dispatchToHubName
            }}</span>
          </div>
          <div v-else class="font-bold mt-1 text-xs">
            -
          </div>
        </div>
        <div class="border border-gray-lp-200 py-3 px-4 rounded-xl w-1/2">
          <div class="text-gray-lp-600">
            Tanggal dispatch
          </div>
          <div v-if="!isError" class="font-bold mt-1 text-xs">
            <span class="text-gray-lp-300">
              {{
                formatDateFunc(
                  detailManifest.dispatchCreatedAt.replace("+07:00", ""),
                  "DD MMMM YYYY, HH:mm"
                ) + " WIB"
              }}
            </span>
            •
            <span class="text-gray-lp-600">
              {{ limitLengthName(`${detailManifest.dispatchCreatedByName}`) }}
            </span>
            •
            <span class="text-gray-lp-600">{{
              detailManifest.dispatchCreatedByRole
            }}</span>
          </div>
          <div v-else class="font-bold mt-1 text-xs">
            -
          </div>
        </div>
      </Card>

      <!-- list detail -->
      <div class="pb-4">
        <Card class="rounded-2xl pb-2">
          <div class="p-4 flex justify-between items-center">
            <Search
              :onInput="onSearch"
              :onClear="clearSearch"
              :value="searchValue"
              class="w-64"
              placeholder="Cari nomor STT/DEM"
              :minChar="1"
            />
            <div class="flex items-center gap-2">
              <LpButton
                title="Print manifest"
                textColor="white"
                id="button_print_manifest"
                :onClick="_onPrintDispatchManifest"
                iconLeft="printer-white"
                :disabled="isError"
                fontWeight="semibold"
              />
              <LpButton
                title="Download data"
                :textColor="isError ? 'gray-lp-100' : 'red-lp-100'"
                :customClass="
                  isError
                    ? 'bg-white border border-gray-lp-600'
                    : 'border border-red-lp-100'
                "
                id="button_download_data"
                :onClick="_onDownloadData"
                :iconLeft="isError ? 'download-new-gray' : 'download-new'"
                sizeIcon="13.5px"
                :disabled="isError"
                :flat="true"
                fontWeight="semibold"
              />
            </div>
          </div>

          <!-- error page -->
          <div v-if="isError" class="h-full justify-center py-10">
            <EmptyList
              :button-action="buttonActionError"
              @action="getDetail"
              :icon="errorData.image"
              :customHeaderMessage="errorData.title"
              :customMessage="errorData.message"
              customClassImage="w-44"
            />
          </div>

          <TableV2
            v-else
            :firstRowHeader="firstRowHeaderColumns"
            :loading="isLoading"
            :columns="columns"
            :data="reportListData"
            :isEmpty="isEmpty"
            :hidePagination="true"
            :isNoPaddingBottom="true"
            :borderTop="false"
            :borderBottom="false"
            :isDetailAble="false"
            compactDesign
            bgHeader="bg-white"
            isBorderOnHeadBgWhite
            firstRowHeaderAlignment="justify-start"
            customColumnPaddingVertical="pb-3"
            headerTextColor="text-sm"
          />
        </Card>
      </div>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import moment from "moment";
import { downloadFile } from "@/app/infrastructures/misc/Utils";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { DispatchController } from "@/app/ui/controllers/DispatchController";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import { Dispatch } from "@/domain/entities/Dispatch";
import ellipsisString from "@/app/infrastructures/misc/common-library/EllipsisString";
import formatDateBasedTimezoneValue from "@/app/infrastructures/misc/common-library/FormatDateBasedTimezoneValue";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { ErrorMessageEntities } from "@/domain/entities/MainApp";
import { limitLengthName } from "@/app/ui/modules/receipt-v2/module";
import EmptyList from "@/app/ui/components/empty-list/index.vue";
import {
  INTERNAL_SERVER_ERROR,
  CLIENT_ERROR,
  INTERNET_ERROR,
} from "@/app/infrastructures/misc/Utils";
import { onPrintDispatchManifest } from "./modules/manifest";
import { Endpoints } from "@/app/infrastructures/misc/Endpoints";

@Options({
  components: {
    Skeleton,
    EmptyList,
  },
})
export default class DispatchList extends Vue {
  isLoading = false;
  searchValue = "";
  detailManifest: Dispatch = new Dispatch();
  errorData = new ErrorMessageEntities();
  isError = false;

  buttonActionError = {
    textColor: "white",
    title: "Muat ulang",
    iconLeft: "ics_o_reload",
  };

  // table
  columns = [
    {
      name: "No",
      hide: true,
      styleHead: "w-12 text-gray-lp-300 text-sm height-header-table",
      render: (item: any, index: any) => {
        return `<div class="font-medium text-center text-gray-lp-300 text-sm">${index +
          1}</div>`;
      },
    },
    {
      name: "Jenis pengiriman",
      styleHead: "w-24 text-gray-lp-800 text-sm font-normal",
      render: (item: any) => {
        return `<div class="flex flex-row gap-2">
          <div class="flex justify-start flex-col items-start text-sm">
            <div>
              ${item.ddSttNo}
            </div>
            <div class="font-medium rounded-xl bg-gray-lp-200 flex justify-center items-center text-gray-lp-300 px-2 mt-1">
              ${item.ddProductType || "-"}
            </div>
          </div>
          <div class="content-center">
            ${
              item.ddIsCod
                ? item.ddIsDfod
                  ? `<img src="${require("@/app/ui/assets/svg/new-dfod.svg")}" class="h-2.5" />`
                  : `<img src="${require("@/app/ui/assets/svg/new-cod.svg")}" class="h-2.5" />`
                : ""
            }
          </div>
        </div>`;
      },
    },
    {
      name: "No. referensi",
      hide: true,
      styleHead: "w-32 text-gray-lp-300 text-sm",
      render: (item: any) => {
        return `<div class="text-gray-lp-300 whitespace-no-wrap break-all break-words text-sm">${item.ddRefNo ||
          "-"}</div>`;
      },
    },
    {
      name: "koli",
      styleHead: "w-16 text-gray-lp-800 text-sm font-normal",
      render: (item: any) => {
        return `<div class="flex flex-col gap-0.5">
            <div class="text-gray-lp-300 text-sm">
            ${this.formatGrossWeight(item.ddGrossWeight)}
            </div>
            <div class="text-gray-lp-800 text-xs">
            ${item.ddPieces ? item.ddPieces + ' koli' :  "-"}
            </div>
          </div>`;
      },
    },
    {
      name: "Ursa code",
      hide: true,
      styleHead: "w-16 text-gray-lp-300 text-sm",
      render: (item: any) => {
        return `<div class="text-gray-lp-300 text-sm">${item.ddDestinationUrsaCode ||
          "-"}</div>`;
      },
    },
    {
      name: "No. DEM",
      hide: true,
      styleHead: "w-24 text-gray-lp-300 text-sm",
      render: (item: any) => {
        return `<div class="text-gray-lp-300 text-sm break-words">${item.ddDemNo ||
          "-"}</div>`;
      },
    },
  ];

  get firstRowHeaderColumns() {
    return [
      {
        name: "No",
        styleHead: "w-12 text-gray-lp-300 text-sm height-header-table"
      },
      {
        name: "No. STT",
        styleHead: "w-24 text-gray-lp-300 text-sm text-left",
      },
      {
        name: "No. referensi",
        styleHead: "w-32 text-gray-lp-300 text-sm text-left",
      },
      {
        name: "Total berat",
        styleHead: "w-16 text-gray-lp-300 text-sm text-left",
      },
      {
        name: "Ursa code",
        styleHead: "w-16 text-gray-lp-300 text-sm text-left",
      },
      {
        name: "No. DEM",
        styleHead: "w-24 text-gray-lp-300 text-sm text-left",
      },
    ];
  }

  // get detail
  async created() {
    await this.getDetail();
  }

  get noDetailDispatch() {
    return this.$route.query?.dispatchNo || "";
  }

  get reportListData() {
    const sttListSuccess = this.detailManifest.stts.filter(e =>
      new RegExp("success", "i").test(e.ddScanStatus)
    );

    if (this.searchValue) {
      const filterData = sttListSuccess.filter(
        (manifest) =>
          manifest.ddSttNo
            .toLowerCase()
            .includes(this.searchValue.toLowerCase()) ||
          manifest.ddDemNo
            .toLowerCase()
            .includes(this.searchValue.toLowerCase())
      );

      return filterData;
    }

    return sttListSuccess;
  }

  limitLengthName(name: string) {
    return limitLengthName(name, 30);
  }

  formatDateFunc(date: string, format?: string) {
    return formatDateBasedTimezoneValue(date, format);
  }

  goBack() {
    this.$router.push("/dispatch");
  }

  _onGetSearch(value: string) {
    if (!value || value.length > 0) {
      this.searchValue = value;
    }
  }

  onSearch(value: string) {
    this._onGetSearch(value);
  }

  clearSearch() {
    this.searchValue = "";
    this._onGetSearch("");
  }

  async _onPrintDispatchManifest() {
    MainAppController.showLoading();
    await onPrintDispatchManifest(this.detailManifest);
    MainAppController.closeLoading();
  }

  async _onDownloadData() {
    const id = this.$route.params?.id;
    const fileName = `dispatch_${id}_${moment().format("YYYY-MM-DD")}`;

    MainAppController.showLoading();
    await downloadFile(
      `${Endpoints.baseUrl}/hydra/v1/dispatch/${id}/xlsx`,
      fileName,
      ".xlsx",
      true
    );
    MainAppController.closeLoading();
  }

  async getDetail() {
    try {
      this.errorData = new ErrorMessageEntities();
      this.isLoading = true;
      this.isError = false;
      const id = Number(this.$route.params.id);
      this.detailManifest = await DispatchController.getDetail(id);
    } catch (error) {
      this.isError = true;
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

  get isEmpty() {
    return !this.reportListData.length && !this.isLoading && !this.searchValue;
  }

  formatGrossWeight(grossWeight: number) {
    return grossWeight ? `${Number(grossWeight)
      .toString()
      .replace(".", ",")} kg` : '-';
  }
}
</script>
