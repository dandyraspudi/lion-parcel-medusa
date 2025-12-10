<template>
  <div class="space-y-6">
    <Title class="px-4" label="Kriteria Berkas" />
    <div class="flex flex-wrap gap-y-4 px-4">
      <DataWrapper
        label="Tipe Berkas"
        class="w-full capitalize"
        :value="detailData.commissionArchiveType"
      />
      <DataWrapper
        label="Nama Aktivitas"
        class="w-6/12 capitalize"
        :value="detailData.commissionActivityName"
      />
      <DataWrapper
        label="Deskripsi"
        class="capitalize w-6/12"
        :value="detailData.commissionDescription"
      />
      <DataWrapper
        label="Sumber Booking"
        class="capitalize w-6/12"
        :value="commissionBookingSource"
      />
      <DataWrapper
        label="Komisi Untuk"
        class="capitalize w-6/12"
        :value="detailData.commissionFor"
      />
      <DataWrapper label="Shipment ID" class="w-full">
        <div
          v-for="(item, index) in detailData.commissionShipmentId"
          :key="index"
        >
          <div v-if="item.name === ''">-</div>
          <div v-else>{{ item.name }} ({{ item.prefix }})</div>
        </div>
      </DataWrapper>
    </div>
    <div class="pr-6">
      <hr />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { BulkBookingCommissionController } from "@/app/ui/controllers/BulkBookingCommissionController";
import { COMMISSION_BOOKING_SOURCE } from "@/app/ui/views/commission-configuration/booking-commission/BookingCommissionUtils";

@Options({
  components: {
    Title
  }
})
export default class DetailCriteriaBooking extends Vue {
  get detailData() {
    return BulkBookingCommissionController.bulkBookingCommissionDetail;
  }

  get commissionBookingSource() {
    if (!this.detailData.commissionBookingSource) {
      return "";
    }
    return COMMISSION_BOOKING_SOURCE.find((item: any) => {
      return item.value == this.detailData.commissionBookingSource;
    })?.name;
  }
}
</script>
