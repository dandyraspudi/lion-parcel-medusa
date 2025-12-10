<template>
  <DetailLayout
    scrollSidebar
    customClass="py-4"
    :onBack="goBack"
    :title="title"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="getDetail"
  >
    <template #data>
      <booking-commission-detail-criteria-booking />
      <booking-commission-detail-commission-rules />
      <booking-commission-detail-tier-calculation />
      <booking-commission-detail-criteria-booking-file />
    </template>
    <template #sub-data>
      <DataWrapper label="Status">
        <div
          :class="
            `capitalize overflow-ellipsis text-left flex flex-row gap-x-1 font-medium ${
              detailData.commissionStatus.toLowerCase() === 'success'
                ? 'text-green-lp-100'
                : detailData.commissionStatus.toLowerCase() === 'failed'
                ? 'text-red-lp-750'
                : 'text-yellow-lp-100'
            }`
          "
        >
          <img
            v-if="detailData.commissionStatus.toLowerCase() === 'success'"
            class="mr-1"
            src="@/app/ui/assets/svg/success-status.svg"
            alt="success"
          />
          <img
            v-else-if="detailData.commissionStatus.toLowerCase() === 'failed'"
            class="mr-1"
            src="@/app/ui/assets/svg/failed-status.svg"
            alt="failed"
          />
          <img
            v-else
            class="mr-1"
            src="@/app/ui/assets/svg/partially-status.svg"
            alt="partial"
          />
          {{ detailData.commissionStatus }}
        </div>
      </DataWrapper>
      <hr />
      <CreateUpdate
        :createdAt="detailData.commissionCreatedAt"
        :createdBy="detailData.commissionCreatedBy"
        :updatedAt="detailData.commissionUpdatedAt"
        :updatedBy="detailData.commissionUpdatedBy"
      />
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import CreateUpdate from "@/app/ui/components/data-wrapper/create-update.vue";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import { BulkBookingCommissionController } from "@/app/ui/controllers/BulkBookingCommissionController";
import BookingCommissionDetailCriteriaBooking from "@/app/ui/views/commission-configuration/bulk-booking-commission/detail/detail-criteria-booking.vue";
import BookingCommissionDetailCommissionRules from "@/app/ui/views/commission-configuration/bulk-booking-commission/detail/detail-commission-rules.vue";
import BookingCommissionDetailTierCalculation from "@/app/ui/views/commission-configuration/bulk-booking-commission/detail/detail-tier-calculation.vue";
import BookingCommissionDetailCriteriaBookingFile from "@/app/ui/views/commission-configuration/bulk-booking-commission/detail/detail-booking-rules-downloaded-files.vue";

@Options({
  components: {
    BookingCommissionDetailTierCalculation,
    BookingCommissionDetailCommissionRules,
    BookingCommissionDetailCriteriaBooking,
    BookingCommissionDetailCriteriaBookingFile,
    CreateUpdate,
    DetailLayout
  }
})
export default class BookingCommissionDetail extends Vue {
  mounted() {
    this.getDetail();
  }

  get isLoading() {
    return BulkBookingCommissionController.isLoading;
  }
  get errorCause() {
    return BulkBookingCommissionController.errorCause;
  }
  get isError() {
    return BulkBookingCommissionController.isError;
  }

  getDetail() {
    BulkBookingCommissionController.fetchBulkBookingCommissionDetail({
      id: this.$route.params.id
    });
  }
  get detailData() {
    return BulkBookingCommissionController.bulkBookingCommissionDetail;
  }
  get title() {
    return `ID: ${this.detailData.commissionId}`;
  }

  goBack() {
    this.$router.push("/tarif/commission-configuration/bulk-booking");
  }
}
</script>
