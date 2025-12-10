<template>
  <ReUploadBulkBooking
    v-if="isOpenReUploadBulkBooking"
    :onClose="onCloseUploadBulkBooking"
  />

  <div
    @keydown.esc="onCloseUploadBulkBooking"
    class="pt-4 bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full"
  >
    <EmptyState
      data="Failed Booking"
      v-if="dataTable.length === 0 && !isLoading"
    />
    <TableV2
      v-else
      v-model:pagination="pagination"
      :loading="isLoading"
      :columns="columns"
      :data="dataTable"
      class="my-2"
      @request="onRequest"
    />
  </div>
</template>

<script lang="ts">
import ReUploadBulkBooking from "../component/modal/reupload.vue";
import { Vue, Options } from "vue-class-component";
import EmptyState from "@/app/ui/components/empty-list/index.vue";
import { formatDateWithoutTime } from "@/app/infrastructures/misc/Utils";
import { BulkBookingController } from "@/app/ui/controllers/BulkBookingController";

@Options({
  components: {
    EmptyState,
    ReUploadBulkBooking
  }
})
export default class FailedBookingTabs extends Vue {
  onOpenUploadBulkBooking() {
    BulkBookingController.setIsOpenReUploadBulkBooking(true);
  }

  onCloseUploadBulkBooking() {
    BulkBookingController.setIsOpenReUploadBulkBooking(false);
  }

  get isOpenReUploadBulkBooking() {
    return BulkBookingController.IsOpenReUploadBulkBooking;
  }

  get dataTable() {
    return BulkBookingController.bulkBookingList.data;
  }
  // Pagination Table
  get pagination() {
    return BulkBookingController.bulkBookingList.pagination;
  }
  // Table
  columns = [
    {
      name: "Upload ID",
      styleHead: "w-40 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='text-left text-black-lp-300 flex justify-center'>${item.uploadId}</div>`;
      }
    },
    {
      name: "Nama Aktivitas",
      styleHead: "w-56 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class="overflow-ellipsis text-black-lp-300">${item.activityName}</div>`;
      }
    },
    {
      name: "Tipe Berkas",
      styleHead: "w-40 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class="overflow-ellipsis text-black-lp-300">${item.documentType}</div>`;
      }
    },
    {
      name: "Dibuat Untuk",
      styleHead: "w-56 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class='flex text-black-lp-300'>${item.createdFor}</div>
        <div class='flex text-gray-lp-500 text-12px'>${item.createdForCode}</div>`;
      }
    },
    {
      name: "Tanggal Dibuat",
      styleHead: "w-40 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<span class="text-black-lp-300">${formatDateWithoutTime(
          item.createdAt
        )}</span>
        <div class='flex text-gray-lp-500 text-12px'>${item.createdBy}</div>`;
      }
    },
    {
      name: "Total STT",
      styleHead: "w-40 text-left whitespace-no-wrap",
      render: (item: any) => {
        return `<div class="overflow-ellipsis text-left capitalize">${item.totalStt}</div>`;
      }
    },
    {
      name: "Status",
      styleHead: "w-40 text-left whitespace-no-wrap",
      render: (item: any) => {
        if (item.status === "Failed") {
          return `<div class="flex font-medium text-red-lp-100 capitalize">
                    <img class="mr-1" src="${require("@/app/ui/assets/svg/status-failed.svg")}" /> ${
            item.status
          }</div>`;
        }
        return `<div class="flex font-medium text-yellow-lp-100 capitalize">
                    <img class="mr-1" src="${require("@/app/ui/assets/svg/partially.svg")}" /> ${
          item.status
        }</div>`;
      }
    },
    {
      name: "Action",
      key: "button_column",
      styleHead: "w-50 text-left",
      styleButton: (item: any, index: any) => {
        return {
          outline: true,
          icon: "chevron-up",
          title: "More",
          textColor: "black",
          color: "gray-lp-400",
          small: false,
          groupOptionsClass: "pickup-manifest-group-options",
          class: `w-full icon-chevron-up ${
            this.chevronUp[index] ? "" : "icon-chevron-down"
          }`,
          clickFunction: () => {
            this.chevronUp[index] = !this.chevronUp[index];
          },
          groupOptions: [
            {
              icon: "upload-gray",
              label: "Resubmit Booking",
              clickFunction: () => {
                this.onOpenUploadBulkBooking();
                BulkBookingController.setClientName(item.createdFor);
              }
            },
            {
              icon: "download-gray",
              label: "Download Failed File",
              clickFunction: () => {
                // to do print failed file
              }
            },
            {
              icon: "download-gray",
              label: "Download Original File",
              clickFunction: () => {
                // to do print original file
              }
            }
          ]
        };
      }
    }
  ];
  chevronUp: boolean[] = [];
  public status = "Failed";
}
</script>
