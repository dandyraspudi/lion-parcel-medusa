<template>
  <div class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative">
    <div class="px-8 py-4 flex flex-col lg:flex-row justify-between lg:items-center gap-2 lg:gap-0"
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
      <div class="flex flex-row lg:items-center w-full md:gap-0 lg:w-auto justify-end">
        <Search
          :onInput="onSearch"
          :onClear="clearSearch"
          :value="searchValue"
          placeholder="Cari upload ID atau nama"
          class="w-60 mr-4"
        />
        <TimeRangePicker
          class="mr-4 bulk-booking-calendar"
          @select="setPeriode"
          isCloseDateAfterSelect
          :default="$t('custom')"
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
        <AdvanceFilter
          class="mr-3"
          @changeFilter="onChangeAdvancedFilter"
          @resetFilter="onResetAdvancedFilter"
        />
        <div class="inline-flex">
          <LpButton
            title="Upload Bulk Booking"
            color="red-lp-100"
            textColor="white"
            fontWeight="semibold"
            @click="goToUploadBulkBooking"
            textSize="14"
            isWidthFull
          />
        </div>
      </div>
    </div>
    <div class="bg-gray-lp-1000 pt-5 pb-10 px-8 h-full">
      <div class="flex flex-col h-full bg-white rounded-xl overflow-hidden">
        <TableV2
          v-model:pagination="pagination"
          :loading="listBookingUtils().isLoading"
          :columns="columns"
          :data="listBookingUtils().dataTable"
          class="my-2 rounded-xl"
          :errorCause="errorCause"
          @request="onRequestFetchBulkBookingList"
          :borderTop="false"
          :totalColumnFreeze="1"
          pinnedSubstractHeight="220px"
          paginationStyle="v3"
          bgHeader="bg-white"
          isBorderOnHeadBgWhite
          isNoPaddingBottom
          customClassPagination="w-full h-full flex items-end px-3"
          :isSpaceTop="false"
          paginationV3PaddingVertical="pb-4 pt-5"
          compactDesign
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, Vue } from "vue-class-component";
import { dateToDateString, formatDate, formatDateWithoutTime } from "@/app/infrastructures/misc/Utils";
import { BulkBookingController } from "@/app/ui/controllers/BulkBookingController";
import { PosClientController } from "@/app/ui/controllers/PosClientController";
import { debounce } from "lodash";
import { AccountController } from "@/app/ui/controllers/AccountController";
import AdvanceFilter from "./components/advance-filter.vue";
import { downloadFailedBulkBooking, downloadSuccessBulkBooking, getValueOrString, listBulkBooking, setBulkBookingListFirstPage } from "./list-bulk-booking-utils";
import JsBarcode from "jsbarcode";
import moment from "moment";
import generateThermalPDF from "@/app/ui/modules/receipt-v2/bulk-resi-thermal";
import router from '@/app/ui/router';
import LpButton from "@/app/ui/components/lp-button/index.vue";
import { fontWeight } from "html2canvas/dist/types/css/property-descriptors/font-weight";

@Options({
  components: {
    AdvanceFilter
  }
})
export default class BulkBookingV2 extends Vue {

  startDate: any = null;
  endDate: any = null;

  get listBookingUtils() {
    return listBulkBooking;
  }

  mounted() {
    if (this.isClient) {
      this.filterData.createdFor = {
        id: this.dataProfile.account_type_detail.id,
        type: this.dataProfile.account_type
      }
      this.filterData.formType = { name: "Klien", value: "client" }
    }
    this.startDate = this.startDate
      ? moment()
          .add(-1, "month")
          .toString()
      : "";
    this.endDate = this.endDate ? new Date().toString() : "";
    this.fetchPosClient("");
    setBulkBookingListFirstPage();
  }


  fetchPosClient = debounce(search => {
    if (search.length > 2 || !search) {
      PosClientController.getPosClientList(search);
    }
  });
  
  get getCurrentRoute() {
    return this.$route.meta.customName;
  }

  // search filter
  searchValue = "";
  onSearch(value: any) {
    this.searchValue = value;
    setBulkBookingListFirstPage();
    this.onRequestFetchBulkBookingList();
  }
  clearSearch() {
    this.searchValue = "";
    this.onRequestFetchBulkBookingList();
  }

  // date

  setPeriode(value: Array<any>) {
    this.startDate = value[0];
    this.endDate = value[1];
    setBulkBookingListFirstPage();
    this.onRequestFetchBulkBookingList();
  }

  filterData: any = {
    createdFor: "",
    uploadStatus: "",
    formType: ""
  }

  onChangeAdvancedFilter(event: any) {
    this.filterData = event;
    setBulkBookingListFirstPage();
    this.onRequestFetchBulkBookingList();
  }
  onResetAdvancedFilter() {
    if (this.isClient) {
      this.filterData.uploadStatus = "";
    } else {
      this.filterData = {
        createdFor: "",
        uploadStatus: "",
        formType: ""
      };
    }
    setBulkBookingListFirstPage();
    this.onRequestFetchBulkBookingList();
  }

  onRequestFetchBulkBookingList() {
    BulkBookingController.fetchBulkBookingList({
      search: this.searchValue,
      createdId: getValueOrString(this.filterData.createdFor?.id),
      createdType: getValueOrString(this.filterData.createdFor?.type),
      status: getValueOrString(this.filterData.uploadStatus?.value),
      startDate: this.startDate ? new Date(this.startDate).toISOString() : "",
      endDate: this.endDate ? new Date(this.endDate).toISOString() : "",
      bookedType: getValueOrString(this.filterData.formType?.value),
      archiveType: "stt-v2"
    });
  }

  get errorCause() {
    return BulkBookingController.errorCause;
  }

  get isEmpty() {
    return (
      !BulkBookingController.status &&
      !this.listBookingUtils().dataTable.length &&
      this.listBookingUtils().isFirstRequest &&
      !this.listBookingUtils().isLoading
    );
  }
  // Pagination Table
  get pagination() {
    return BulkBookingController.bulkBookingList.pagination;
  }
  // Table
  columns = [
    {
      name: "Upload ID",
      styleHead: "w-24 text-left whitespace-no-wrap text-sm",
      render: (item: any) => {
        return `<div class='text-left text-sm text-black-lp-300 flex justify-center break-words line-clamp-2'>${item.uploadId}</div>`;
      }
    },
    {
      name: "Nama aktivitas",
      styleHead: "w-36 text-left whitespace-no-wrap text-sm",
      render: (item: any) => {
        return `<div class="overflow-ellipsis text-sm text-black-lp-300 break-words line-clamp-2">${item.activityName}</div>`;
      }
    },
    {
      name: "Tipe berkas",
      styleHead: "w-32 text-left whitespace-no-wrap text-sm",
      render: (item: any) => {
        return `<div class="overflow-ellipsis text-sm capitalize text-black-lp-300 break-words line-clamp-2">${item.createdType}</div>`;
      }
    },
    {
      name: "Nama berkas",
      styleHead: "w-36 text-left whitespace-no-wrap text-sm",
      render: (item: any) => {
        return `<div title="${item.fileName}" class="overflow-ellipsis text-sm text-left break-words line-clamp-2 underline text-red-lp-100">${item.fileName}</div>`;
      }
    },
    {
      name: "Status",
      styleHead: "w-48 text-left whitespace-no-wrap text-sm",
      render: (item: any) => {
        if (item.status.toLowerCase() === "success") {
          return `<div class="flex flex-col text-center font-medium text-sm capitalize">
                    <div class="rounded-full px-2 py-0 bg-green-lp-300 text-green-lp-400 w-max">${this.mapUpdateStatusLabel(item)}</div>
                    ${item.totalSttRepaired ? `<div class="mt-1 text-gray-lp-800 text-12px">${item.totalSttRepaired} berhasil diperbaiki</div>` : ''}
                  </div>`;
        } else if (item.status.toLowerCase() === "failed") {
          return `<div class="flex flex-col font-medium text-sm text-center capitalize">
                    <div class="rounded-full px-2 py-0 bg-red-lp-600 text-red-lp-1500 w-max">${this.mapUpdateStatusLabel(item)}</div>
                    ${item.totalSttRepaired ? `<div class="mt-1 text-gray-lp-800 text-12px">${item.totalSttRepaired} berhasil diperbaiki</div>` : ''}
                  </div>`;
        } else if (item.status.toLowerCase() === "uploading") {
          return `<div class="flex font-medium text-sm text-center capitalize">
                    <div class="rounded-full px-2 py-0 bg-gray-lp-200 text-gray-lp-300">${this.mapUpdateStatusLabel(item)}</div>
                  </div>`;
        }
        return `<div class="flex flex-col font-medium text-sm text-center capitalize">
                    <div class="rounded-full px-2 py-0 bg-yellow-lp-200 text-yellow-lp-100 w-max">${this.mapUpdateStatusLabel(item)}</div>
                    ${item.totalSttRepaired ? `<div class="mt-1 text-gray-lp-800 text-12px">${item.totalSttRepaired} berhasil diperbaiki</div>` : ''}
                </div>`;
      }
    },
    {
      name: "Dibuat untuk",
      styleHead: "w-56 text-left whitespace-no-wrap text-sm",
      render: (item: any) => {
        return `<div class='overflow-ellipsis line-clamp-1 text-sm text-black-lp-300'>${item.createdFor}</div>
        <div class='flex text-sm text-gray-lp-500 text-12px'>${item.createdForCode}</div>`;
      }
    },
    {
      name: "Tanggal dibuat",
      styleHead: "w-56 text-left whitespace-no-wrap text-sm",
      render: (item: any) => {
        return `<span class="text-black-lp-300 text-sm">${formatDate(
          item.createdAt
        )}</span>
        <div class='flex text-sm text-gray-lp-500 text-12px'>${item.createdBy}</div>`;
      }
    },
    {
      name: "Atur",
      key: "button_column",
      styleHead: "w-20 text-left",
      styleButton: (item: any, _: any) => {
        if (this.disableSetting(item)) {
          return {
            outline: true,
            icon: "option-gray",
            title: "",
            textColor: "black",
            color: "gray-lp-400",
            small: false,
            groupOptionsClass: "pickup-manifest-group-options",
            customClass: `w-full bg-gray-lp-1400`
          }
        } else if (item.status.toLowerCase() === "success") {
          return {
            outline: true,
            icon: "option-gray",
            title: "",
            textColor: "black",
            color: "gray-lp-400",
            small: false,
            groupOptionsClass: "pickup-manifest-group-options",
            customClass: `w-full`,
            clickFunction: () => {
              true
            },
            groupOptions: [
              {
                icon: "download-new-gray",
                label: "Download berkas berhasil",
                sizeIcon: "18px",
                clickFunction: () => {
                  downloadSuccessBulkBooking(item.uploadId);
                }
              },
              {
                icon: "download-new-gray",
                label: "Download berkas original",
                sizeIcon: "18px",
                clickFunction: () => {
                  this.downloadOriginalBulkBooking(item.archiveFile);
                }
              },
              {
                icon: "printer",
                label: "Print STT",
                sizeIcon: "18px",
                clickFunction: () => {
                  this.printResiA4(item.uploadId);
                }
              }
            ]
          };
        } else if (item.status.toLowerCase() === "partially") {
          const partiallyGroupOptions = [
            {
              icon: "ics_o_package_failed",
              label: "Perbaiki booking gagal",
              sizeIcon: "18px",
              clickFunction: () => {
                this.goToRepair(item.uploadId);
              }
            },
            {
              icon: "download-new-gray",
              label: "Download berkas berhasil",
              sizeIcon: "18px",
              clickFunction: () => {
                downloadSuccessBulkBooking(item.uploadId)
              }
            },
            {
              icon: "download-new-gray",
              label: "Download berkas gagal",
              sizeIcon: "18px",
              clickFunction: () => {
                downloadFailedBulkBooking(item.uploadId);
              }
            },
            {
              icon: "download-new-gray",
              label: "Download berkas original",
              sizeIcon: "18px",
              clickFunction: () => {
                this.downloadOriginalBulkBooking(item.archiveFile);
              }
            },
            {
              icon: "printer",
              label: "Print STT",
              sizeIcon: "18px",
              clickFunction: () => {
                this.printResiA4(item.uploadId);
              }
            }
          ]

          if (item.createdId !== 0 && this.isInternal) {
            // remove repair button
            partiallyGroupOptions.splice(0, 1);
          }

          return {
            outline: true,
            icon: "option-gray",
            title: "",
            textColor: "black",
            color: "gray-lp-400",
            small: false,
            groupOptionsClass: "pickup-manifest-group-options",
            customClass: `w-full`,
            clickFunction: () => {
              true
            },
            groupOptions: partiallyGroupOptions
          };
        }

        const failedGroupOptions = [
          {
            icon: "ics_o_package_failed",
            label: "Perbaiki booking gagal",
            sizeIcon: "18px",
            clickFunction: () => {
              this.goToRepair(item.uploadId);
            }
          },
          {
            icon: "download-new-gray",
            label: "Download berkas gagal",
            sizeIcon: "18px",
            clickFunction: () => {
              downloadFailedBulkBooking(item.uploadId);
            }
          },
          {
            icon: "download-new-gray",
            label: "Download berkas original",
            sizeIcon: "18px",
            clickFunction: () => {
              this.downloadOriginalBulkBooking(item.archiveFile);
            }
          }
        ];

        if (item.createdId !== 0 && this.isInternal) {
          failedGroupOptions.splice(0, 1);
        }

        return {
          outline: true,
          icon: "option-gray",
          title: "",
          textColor: "black",
          color: "gray-lp-400",
          small: false,
          groupOptionsClass: "pickup-manifest-group-options",
          customClass: `w-full`,
          clickFunction: () => {
            true
          },
          groupOptions: failedGroupOptions
        };
      }
    }
  ];

  disableSetting(item: any) {
    return item.status.toLowerCase() === "uploading";
  }

  mapUpdateStatusLabel(item: any): any {
    const statusLabel: any = (status: string) => {
      const obj = {
        success: "Berhasil",
        failed: "Gagal",
        partially: "Sebagian",
        uploading: "Mengupload"
      } as any
      return obj[status] ?? status
    }
    return `${statusLabel(item.status.toLowerCase())} ${item.totalSttSuccess}/${item.totalStt}`
  }

  get dataProfile() {
    return AccountController.accountData;
  }

  get isInternal() {
    return this.dataProfile.account_type === "internal";
  }

  get isClient() {
    return this.dataProfile.account_type === "client";
  }

  goToUploadBulkBooking() {
    this.$router.push("/shipment/bulk/bulk-v2/create");
  }

  downloadOriginalBulkBooking(archiveFile: any) {
    if (archiveFile) {
      window.open(archiveFile, "_blank");
    }
  }

  // print pdf resi a4
  async printResiA4(sttId: number) {
    const print = await this.generatePrintData(sttId);
    if (print) {
      this.printDoc();
    }
  }
  async generatePrintData(sttId: number) {
    return BulkBookingController.getBulkBookingResi({ id: sttId });
  }

  async printDoc() {
    const listSttPieces: any[] = [];
    const barcodeList: any[] = [];
    const vendorRefCodeList: any[] = [];

    BulkBookingController.resiListData.forEach(async (item, index) => {
      const barcode = document.createElement("img");
      const vendorBarcode = document.createElement("img");
      // barcode
      this.printBarcode(barcodeList, item, barcode)

      // vendor ref code
      this.printVendorRefCode(vendorRefCodeList, vendorBarcode, item)

      item.sttPieces.forEach(e => {
        listSttPieces.push({
          ...e,
          ...item,
          barcode: barcodeList[index].barcode,
          vendorRefCode: vendorRefCodeList[index].vendorRefCode
        });
      });

      if (index === BulkBookingController.resiListData.length - 1) {
        await generateThermalPDF(this.listBookingUtils().accountType, listSttPieces);
      }
    });
  }

  printBarcode(barcodeList: any[], item: any, barcode: any) {
    JsBarcode(barcode, item.sttElexysNo || item.sttNo, {
      textAlign: "left",
      displayValue: false,
      fontSize: 16
    });

    let barcodeValue = "";
    if (barcodeList.length > 0) {
      barcodeList.forEach(val => {
        if (val.sttNo === item.sttElexysNo || val.sttNo === item.sttNo)
          barcodeValue = val.barcode;
        else barcodeValue = barcode.src;
      });
    } else barcodeValue = barcode.src;

    barcodeList.push({
      sttNo: item.sttElexysNo || item.sttNo,
      barcode: barcodeValue
    });
  }

  printVendorRefCode(vendorRefCodeList: any[], vendorBarcode: any, item: any) {
    if (item.sttVendorRefferenceNo) {
      JsBarcode(vendorBarcode, item.sttVendorRefferenceNo, {
        textAlign: "left",
        displayValue: false,
        fontSize: 16
      });
    }

    let vendorRefCodeValue = "";
    if (vendorRefCodeList.length > 0) {
      vendorRefCodeList.forEach(val => {
        if (val.sttVendorRefferenceNo === item.sttVendorRefferenceNo)
          vendorRefCodeValue = val.vendorRefCode;
        else vendorRefCodeValue = vendorBarcode.src;
      });
    } else vendorRefCodeValue = vendorBarcode.src;

    vendorRefCodeList.push({
      sttVendorRefferenceNo: item.sttVendorRefferenceNo,
      vendorRefCode: vendorRefCodeValue
    });
  }

  goToRepair(id: number) {
    router.push(`/shipment/bulk/bulk-v2/repair-bulk?id=${id}`);
  }
}
</script>
<style scoped>
::v-deep(#time-range-picker) {
  width: 260px;
}
.bulk-booking-calendar ::v-deep(.vc-container) {
  border-color: #e0e0e0;
  border-radius: 0;
}
.bulk-booking-calendar ::v-deep(.vc-title) {
  font-weight: medium;
  font-size: small;
}
.bulk-booking-calendar ::v-deep(.vc-day-content) {
  width: 40px;
  height: 40px;
  font-weight: regular;
  font-size: small;
}
.bulk-booking-calendar ::v-deep(.vc-day-content:focus) {
  background-color: #b82025;
}
.bulk-booking-calendar ::v-deep(.vc-highlight) {
  width: 40px;
  height: 40px;
  background-color: #b82025 !important;
}
.bulk-booking-calendar ::v-deep(.vc-highlight.vc-highlight-base-middle) {
  width: 100%;
  background-color: #F8E9E9 !important;
}
.bulk-booking-calendar ::v-deep(.vc-highlight.vc-highlight-base-start) {
  width: 100%;
  background-color: #F8E9E9 !important;
}
.bulk-booking-calendar ::v-deep(.vc-highlight.vc-highlight-base-end) {
  width: 100%;
  background-color: #F8E9E9 !important;
}
.bulk-booking-calendar ::v-deep(.vc-dot) {
  margin-top: -25px;
  background-color: #00875A !important;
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
