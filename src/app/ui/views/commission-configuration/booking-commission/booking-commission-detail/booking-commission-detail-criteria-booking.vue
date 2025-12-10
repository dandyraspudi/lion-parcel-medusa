<template>
  <div class="space-y-6">
    <Title class="px-4" label="Kriteria Booking" />
    <div class="flex flex-wrap items-start gap-y-4 px-4">
      <DataWrapper
        label="ID Config."
        class="w-6/12"
        :value="detailData.commissionId"
      />
      <DataWrapper
        label="Kode"
        class="w-6/12"
        :value="detailData.commissionCode"
      />
      <DataWrapper
        label="Sumber Booking"
        class="w-6/12"
        :value="commissionBookingSource"
      />
      <DataWrapper label="Komisi Untuk" class="w-6/12" :value="commissionFor" />
      <DataWrapper label="Shipment ID" class="w-full">
        <div class="mt-1.5" v-sanitize-html="commissionShipmentId" />
      </DataWrapper>
      <DataWrapper
        label="Kota Asal"
        class="w-6/12"
        :value="detailData.commissionOriginCity?.name"
      />
      <DataWrapper
        label="Kota Tujuan"
        class="w-6/12"
        :value="detailData.commissionDestinationCity?.name"
      />
      <DataWrapper
        label="Produk"
        class="w-6/12"
        :value="detailData.commissionProduct?.name"
      />
      <DataWrapper
        label="Komoditas"
        class="w-6/12"
        :value="detailData.commissionCommodity?.name"
      />
    </div>
    <div class="pr-6">
      <hr />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { BookingCommissionController } from "@/app/ui/controllers/BookingCommissionControllers";
import {
  COMMISSION_BOOKING_SOURCE,
  COMMISSION_FOR_CLIENT_OPTIONS,
  COMMISSION_FOR_OPTIONS
} from "@/app/ui/views/commission-configuration/booking-commission/BookingCommissionUtils";

@Options({
  components: {
    Title
  }
})
export default class BookingCommissionDetailCriteriaBooking extends Vue {
  get detailData() {
    return BookingCommissionController.bookingCommissionDetail;
  }
  get commissionShipmentId() {
    if (this.detailData.commissionShipmentId.length === 0) {
      return "-";
    }
    return this.detailData.commissionShipmentId
      .map((item: any) => {
        if (item.name && item.prefix) {
          return `${item.name} (${item.prefix})`;
        }
        return "-";
      })
      .join("<br>");
  }
  get commissionBookingSource() {
    if (!this.detailData.commissionBookingSource) {
      return "";
    }
    return COMMISSION_BOOKING_SOURCE.find((item: any) => {
      return item.value == this.detailData.commissionBookingSource;
    })?.name;
  }
  get commissionFor() {
    if (!this.detailData.commissionFor) {
      return "";
    }
    const options =
      this.detailData.commissionBookingSource === "pos"
        ? COMMISSION_FOR_OPTIONS
        : COMMISSION_FOR_CLIENT_OPTIONS;
    return options.find((item: any) => {
      return item.value == this.detailData.commissionFor;
    })?.name;
  }
}
</script>
