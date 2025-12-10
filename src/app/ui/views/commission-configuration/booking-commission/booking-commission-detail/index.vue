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
    </template>
    <template #sub-data>
      <DataWrapper label="Status">
        <Chips
          class="mt-1.5"
          :label="detailData.commissionStatus"
          :textColor="
            detailData.commissionStatus.toLowerCase() === 'active'
              ? 'green-lp-200'
              : 'red-lp-200'
          "
          :color="
            detailData.commissionStatus.toLowerCase() === 'active'
              ? 'green-lp-300'
              : 'red-300'
          "
          rounded
        />
      </DataWrapper>
      <CreateUpdate
        :createdAt="detailData.commissionCreatedAt"
        :createdBy="detailData.commissionCreatedBy"
        :updatedAt="detailData.commissionUpdatedAt"
        :updatedBy="detailData.commissionUpdatedBy"
      />
      <lp-button
        class="w-3/12"
        text-color="white"
        customClass="w-full py-2.5"
        @click="goToEdit"
        title="Ubah"
        v-if="isAbleToEdit"
      />
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import CreateUpdate from "@/app/ui/components/data-wrapper/create-update.vue";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import { BOOKING_COMMISSION } from "@/app/infrastructures/misc/RolePermission";
import { BookingCommissionController } from "@/app/ui/controllers/BookingCommissionControllers";
import BookingCommissionDetailCriteriaBooking from "@/app/ui/views/commission-configuration/booking-commission/booking-commission-detail/booking-commission-detail-criteria-booking.vue";
import BookingCommissionDetailCommissionRules from "@/app/ui/views/commission-configuration/booking-commission/booking-commission-detail/booking-commission-detail-commission-rules.vue";
import BookingCommissionDetailTierCalculation from "@/app/ui/views/commission-configuration/booking-commission/booking-commission-detail/booking-commission-detail-tier-calculation.vue";
import { checkRolePermission } from "@/app/infrastructures/misc/Utils";

@Options({
  components: {
    BookingCommissionDetailTierCalculation,
    BookingCommissionDetailCommissionRules,
    BookingCommissionDetailCriteriaBooking,
    CreateUpdate,
    DetailLayout
  }
})
export default class BookingCommissionDetail extends Vue {
  mounted() {
    this.getDetail();
  }

  get isAbleToEdit() {
    return checkRolePermission(BOOKING_COMMISSION.EDIT);
  }

  get isLoading() {
    return BookingCommissionController.isLoading;
  }
  get errorCause() {
    return BookingCommissionController.errorCause;
  }
  get isError() {
    return BookingCommissionController.isError;
  }

  getDetail() {
    BookingCommissionController.fetchBookingCommissionDetail({
      id: this.$route.params.id,
      type: "detail"
    });
  }
  get detailData() {
    return BookingCommissionController.bookingCommissionDetail;
  }
  get title() {
    return `ID: ${this.detailData.commissionId}`;
  }

  goBack() {
    this.$router.push("/tarif/commission-configuration/booking");
  }
  goToEdit() {
    this.$router.push(
      `/tarif/commission-configuration/booking/${this.$route.params.id}/edit`
    );
  }
}
</script>
