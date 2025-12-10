<template>
  <div id="instant-booking-detail" class="h-full overflow-auto">
    <DetailLayout
      scrollSidebar
      customClass="px-0"
      :onBack="goBack"
      title="Instant Booking Shipment"
      :loading="isLoading"
      :error="isError"
      :errorType="errorCause"
      :onTryAgain="getDetail"
    >
      <template #data>
        <DataWrapper label="Kota Asal">
          {{ detailData.ibOriginCityId }} - {{ detailData.ibOriginCityName }}
        </DataWrapper>
        <DataWrapper label="Nama POS">
          {{ detailData.ibPosName }}
        </DataWrapper>
        <DataWrapper label="Tanggal Booking">
          {{ bookingDate }}
        </DataWrapper>
      </template>
      <template #sub-data>
        <DataWrapper label="Tanggal Dibuat">
          <p>{{ createdDate }}</p>
          <p class="text-gray-lp-500">{{ detailData.ibCreatedName }}</p>
        </DataWrapper>
        <LpButton
          id="instant_booking_button_submit_finish_session"
          customClass="px-12 py-2.5 text-red-lp-100"
          title="Selesai"
          outline
          @click="onFinalize"
        />
        <div
          class="relative px-4 py-3 overflow-hidden text-12px xxl:text-14px text-black-lp-300 font-medium"
          style="background-color: #F0F0F0"
        >
          <img
            :src="
              require('@/app/ui/assets/svg/exclamation-circle-solid-gray.svg')
            "
            class="absolute"
            style="left: -5px; top: -5px; width: 50px; z-index: 1"
            alt="info"
          />
          <p class="relative" style="z-index: 2">
            Selesaikan aktivitas instan booking ini jika ingin membuat instant
            booking baru
          </p>
        </div>
      </template>
    </DetailLayout>
    <hr />
    <div class="flex items-end justify-between mt-6">
      <div class="flex gap-x-12">
        <div class="space-y-2">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Total Shipment ID
          </div>
          <div class="font-semibold text-20px text-red-lp-300">
            {{ detailData.totalShipmentId }}
          </div>
        </div>
        <div class="space-y-2">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Total Booking Berhasil
          </div>
          <div class="font-semibold text-20px text-red-lp-300">
            {{ detailData.totalBookingSuccess }}
          </div>
        </div>
        <div class="space-y-2">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Total Booking Gagal
          </div>
          <div class="font-semibold text-20px text-red-lp-300">
            {{ detailData.totalBookingFailed }}
          </div>
        </div>
      </div>
      <div class="flex gap-x-4">
        <LpButton
          id="instant_booking_button_toggle_print_receipt"
          @click="togglePanel"
          :icon="refs?.op?.visible ? 'chevron-up-white' : 'chevron-down-white'"
          title="Print Resi"
          textColor="white"
        />
        <OverlayPanel ref="op" appendTo="body" style="width: auto;">
          <LpButton
            id="instant_booking_button_print_thermal_receipt"
            @click="onPrint('thermal')"
            flat
            dense
            iconLeft="printer"
            title="Print Thermal Resi"
          />
          <hr />
          <LpButton
            id="instant_booking_button_print_thermal_receipt_pdf"
            @click="onPrint('thermal-pdf')"
            flat
            dense
            iconLeft="document-download-border"
            title="Print Thermal Resi PDF"
          />
          <hr />
          <LpButton
            id="instant_booking_button_print_basic_pdf"
            @click="onPrint('basic')"
            flat
            dense
            iconLeft="document-download-border"
            title="Print Basic/Save to PDF"
          />
          <hr />
          <LpButton
            id="instant_booking_button_print_invoice"
            @click="onPrintReceipt"
            flat
            dense
            iconLeft="file"
            title="Print Tagihan"
          />
        </OverlayPanel>
      </div>
    </div>
    <Title class="mt-6" label="Booking Berhasil" />
    <div style="height: max-content">
      <div
        v-if="!successData.length"
        class="empty-table"
        style="height: max-content"
      >
        <TableV2
          :data="emptyTableData"
          :columns="columns"
          :pagination="pagination"
          :borderTop="false"
          :borderBottom="false"
          isNoPaddingBottom
          hidePagination
        />
      </div>
      <ErrorMessage
        v-if="!successData.length"
        error-image="data-not-found"
        error-title="Data tidak ditemukan"
        error-message="Maaf, data yang Anda butuhkan tidak ditemukan."
      />
      <TableV2
        v-else
        :data="successData"
        :columns="columns"
        :pagination="pagination"
        :borderTop="false"
        :borderBottom="false"
        isNoPaddingBottom
        hidePagination
      />
    </div>
    <Title class="mt-6" label="Booking Gagal" />
    <div style="height: max-content">
      <div
        v-if="!failedData.length"
        class="empty-table"
        style="height: max-content"
      >
        <TableV2
          :data="emptyTableData"
          :columns="columnsFailed"
          :pagination="pagination"
          :borderTop="false"
          :borderBottom="false"
          isNoPaddingBottom
          hidePagination
        />
      </div>
      <ErrorMessage
        v-if="!failedData.length"
        error-image="data-not-found"
        error-title="Data tidak ditemukan"
        error-message="Maaf, data yang Anda butuhkan tidak ditemukan."
      />
      <TableV2
        v-else
        :data="failedData"
        :columns="columnsFailed"
        :pagination="pagination"
        :borderTop="false"
        :borderBottom="false"
        isNoPaddingBottom
        hidePagination
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import OverlayPanel from "primevue/overlaypanel";
import {
  convertDecimalWithComma,
  formatDate,
  formatPriceIDR
} from "@/app/infrastructures/misc/Utils";
import { InstantBookingController } from "@/app/ui/controllers/InstantBookingController";
import { DetailInstantBookingListData } from "@/domain/entities/InstantBooking";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ListSttController } from "@/app/ui/controllers/ListSttController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";

@Options({
  components: {
    DetailLayout,
    Title,
    OverlayPanel
  }
})
export default class Detail extends Vue {
  refs: any = {};

  mounted() {
    this.refs = this.$refs;
  }

  getDetail() {
    InstantBookingController.getDetail();
  }

  get detailData() {
    return InstantBookingController.instantBookingDetail;
  }

  get bookingDate() {
    return this.detailData.ibCreatedAt
      ? this.$moment(this.detailData.ibCreatedAt).format("DD MMM YYYY")
      : "";
  }

  get createdDate() {
    return this.detailData.ibCreatedAt
      ? formatDate(this.detailData.ibCreatedAt)
      : "";
  }

  get isLoading() {
    return InstantBookingController.isLoading;
  }

  get isError() {
    return InstantBookingController.isError;
  }

  get errorCause() {
    return InstantBookingController.errorCause;
  }

  async onFinalize() {
    dataLayer("instant_selesai_button_clicked", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
    const resp = await InstantBookingController.finishSessionInstantBooking();
    if (resp) {
      this.goBack();
    }
  }

  togglePanel(event: any) {
    const refs: any = this.$refs;
    refs?.op?.toggle(event);
  }

  async onPrint(type: string) {
    MainAppController.showLoading();
    const getDetailStt = [];
    for (const stt of this.detailData.bookingSuccess) {
      getDetailStt.push(
        BookingController.generatePrintThermal({
          stt: stt.ibdSttId,
          accountType:
            AccountController.accountData.account_type === "partner"
              ? AccountController.accountData.account_type_detail.type
              : AccountController.accountData.account_type
        })
      );
    }
    Promise.all(getDetailStt).then(async PrintDatas => {
      const list: Array<any> = [];
      for (const printData of PrintDatas) {
        if (printData) {
          list.push(printData);
        }
      }
      const bulkPrintResi: any = await import(
        "@/app/ui/views/shipment/bulk-print-resi/index.vue"
      );
      ListSttController.setResiListData(list);
      if (type === "thermal") {
        dataLayer("instant_print_thermal_button_clicked", {}, [
          "timestamp",
          "userType",
          "userId"
        ]);
        bulkPrintResi.default.methods.printThermal();
      }
      if (type === "thermal-pdf") {
        dataLayer("instant_print_thermal_pdf_button_clicked", {}, [
          "timestamp",
          "userType",
          "userId"
        ]);
        bulkPrintResi.default.methods.printDoc("thermal-pdf");
      }
      if (type === "basic") {
        dataLayer("instant_print_basic_button_clicked", {}, [
          "timestamp",
          "userType",
          "userId"
        ]);
        bulkPrintResi.default.methods.printDoc("basic");
      }
      MainAppController.closeLoading();
    });
  }

  onPrintReceipt() {
    dataLayer("instant_print_tagihan_button_clicked", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
    const refs: any = this.$refs;
    refs?.op?.hide();
    const sttList = this.detailData.bookingSuccess.map(
      (stt: DetailInstantBookingListData) => {
        return stt.ibdSttNo;
      }
    );
    window.open(`/shipment/print-receipt?q=${sttList}`);
  }

  // table
  get successData() {
    return this.detailData.bookingSuccess;
  }
  get failedData() {
    return this.detailData.bookingFailed;
  }
  pagination = {
    page: 1,
    limit: 100
  };
  columns = [
    {
      name: "No",
      styleHead: "text-black-lp-300 text-left whitespace-nowrap",
      styleCustom: "align-top",
      styleBody: "text-black-lp-300 text-center",
      render: (item: DetailInstantBookingListData, index: number) => {
        return `<div class='text-left text-black-lp-300'>${index + 1}</div>`;
      }
    },
    {
      name: "No. STT",
      styleHead: "text-black-lp-300 text-left whitespace-nowrap",
      styleCustom: "align-top",
      styleBody: "text-black-lp-300 text-center",
      render: (item: DetailInstantBookingListData) => {
        return `<div class='text-left text-black-lp-300 whitespace-nowrap'>${item.ibdSttNo}</div>`;
      }
    },
    {
      name: "Shipment ID",
      styleHead: "text-black-lp-300 text-left whitespace-nowrap",
      styleCustom: "align-top",
      styleBody: "text-black-lp-300 text-center",
      render: (item: DetailInstantBookingListData) => {
        return `<div class='text-left text-black-lp-300 whitespace-nowrap'>${item.ibdShipmentId}</div>`;
      }
    },
    {
      name: "Pengirim",
      styleHead: "text-black-lp-300 text-left whitespace-nowrap",
      styleCustom: "align-top",
      styleBody: "text-black-lp-300 text-center",
      render: (item: DetailInstantBookingListData) => {
        return `<div class='text-left text-black-lp-300'>
                  <p class="font-semibold truncate" style="max-width: 105px">${item.senderName}</p>
                  <p>${item.senderPhone}</p>
                </div>`;
      }
    },
    {
      name: "Penerima",
      styleHead: "text-black-lp-300 text-left whitespace-nowrap",
      styleCustom: "align-top",
      styleBody: "text-black-lp-300 text-center",
      render: (item: DetailInstantBookingListData) => {
        return `<div class='text-left text-black-lp-300'>
                  <p class="font-semibold truncate" style="max-width: 105px">${item.recipientName}</p>
                  <p>${item.recipientPhone}</p>
                </div>`;
      }
    },
    {
      name: "Alamat Penerima",
      styleHead: "text-black-lp-300 text-left whitespace-nowrap",
      styleCustom: "align-top",
      styleBody: "text-black-lp-300 text-center",
      render: (item: DetailInstantBookingListData) => {
        return `<div class='text-left text-black-lp-300'>${item.recipientAddress}</div>`;
      }
    },
    {
      name: "Koli",
      styleHead: "w-10 text-black-lp-300 text-left whitespace-nowrap",
      styleBody: "text-black-lp-300 text-center",
      styleCustom: "justify-center align-top",
      render: (item: DetailInstantBookingListData) => {
        return `<div class='text-left text-black-lp-300'>${item.piece}</div>`;
      }
    },
    {
      name: "Total Tarif",
      styleHead: "text-black-lp-300 text-left whitespace-nowrap",
      styleCustom: "align-top",
      styleBody: "text-black-lp-300 text-center",
      render: (item: DetailInstantBookingListData) => {
        return `<div class='text-red-lp-100 font-semibold'>${formatPriceIDR(
          item.totalTariff
        )}</div>`;
      }
    }
  ];

  get columnsFailed() {
    const tempCol = [
      ...this.columns,
      {
        name: "Total Berat<br />Dikenakan Biaya",
        styleHead: "text-black-lp-300 text-left whitespace-nowrap",
        styleCustom: "align-top",
        styleBody: "text-black-lp-300 text-center",
        render: (item: DetailInstantBookingListData) => {
          return `<div class='text-left text-black-lp-300'>${convertDecimalWithComma(
            item.chargeableWeight,
            2
          )} Kg</div>`;
        }
      },
      {
        name: "Alasan Gagal",
        styleHead: "w-32 text-black-lp-300 text-left whitespace-nowrap",
        styleCustom: "align-top",
        styleBody: "text-black-lp-300 text-center",
        render: (item: DetailInstantBookingListData) => {
          return `<div class='text-left text-black-lp-300'>${item.ibdErrorReason}</div>`;
        }
      }
    ];
    tempCol.splice(7, 1);
    tempCol.splice(1, 1);
    return tempCol;
  }

  emptyTableData = [new DetailInstantBookingListData()];

  // route navigation
  goBack() {
    this.$router.push(`/booking`);
  }
}
</script>

<style scoped>
::v-deep(.detail-parent) {
  height: auto !important;
}
.empty-table ::v-deep(tbody) {
  display: none;
}
</style>
