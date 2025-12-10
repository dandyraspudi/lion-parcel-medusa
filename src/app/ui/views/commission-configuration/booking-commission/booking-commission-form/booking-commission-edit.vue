<template>
  <DetailLayout
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="fetchDetail"
    :onBack="goBack"
    title="Ubah Komisi Booking"
    full-page
    custom-class="px-0"
    :vertical-separator="false"
    v-model:leave-page-confirmation="leavePageConfirmation"
    @leave-page="onLeavePage"
  >
    <template #top-right>
      <div class="inline-flex">
        <lp-button
          text-color="white"
          customClass="w-full py-2.5"
          title="Simpan"
          @click="onSaveForm"
          :disabled="!isFormValid"
        />
      </div>
    </template>
    <template #data>
      <div class="w-10/12 space-y-6">
        <booking-commission-form-criteria-booking form-type="edit" />
        <booking-commission-form-commission-rules />
        <booking-commission-form-tier-calculation
          v-model:isValid="validCalculationTier"
        />
        <data-wrapper class="text-16px space-y-4" label="Status Komisi">
          <div class="text-gray-lp-600 text-12px">
            Klik tombol dibawah untuk mengaktifkan komisi. Anda dapat
            mengubah<br />
            status kapan saja.
          </div>
          <div
            class="flex flex-row pt-1 text-12px xxl:text-14px items-center text-black-lp-300"
          >
            <div
              :class="
                `toggle-switch inline-block cursor-not-allowed ${
                  form.commissionStatus === 'active'
                    ? 'toggle-active bg-red-lp-100'
                    : 'bg-gray-lp-200'
                }`
              "
            >
              <div class="toggle-knob bg-white inline-block"></div>
            </div>
            <div class="ml-4">
              {{ form.commissionStatus === "active" ? "Aktif" : "Tidak Aktif" }}
            </div>
          </div>
        </data-wrapper>
      </div>
    </template>
  </DetailLayout>

  <!-- Save data -->
  <Modal
    v-if="saveConfirmation"
    :onSubmit="saveBookingCommission"
    :onClose="closeSaveConfirmation"
    title="Konfirmasi Perubahan"
    :message="
      `Anda yakin ingin menyimpan perubahan detail Komisi Booking untuk “${commissionForName}“ ?`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Success -->
  <Modal
    v-if="successSave"
    :onSubmit="closeSuccessSave"
    title="Perubahan Berhasil !"
    :message="
      `Detail Komisi Booking untuk “${commissionForName}“ berhasil diubah.`
    "
    image="image-modal-success"
    textSuccess="OK"
    class="px-8"
  />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import BookingCommissionFormCriteriaBooking from "@/app/ui/views/commission-configuration/booking-commission/booking-commission-form/booking-commission-form-criteria-booking.vue";
import BookingCommissionFormCommissionRules from "@/app/ui/views/commission-configuration/booking-commission/booking-commission-form/booking-commission-form-commission-rules.vue";
import BookingCommissionFormTierCalculation from "@/app/ui/views/commission-configuration/booking-commission/booking-commission-form/booking-commission-form-tier-calculation.vue";
import { BookingCommissionController } from "@/app/ui/controllers/BookingCommissionControllers";
import { COMMISSION_FOR_OPTIONS } from "@/app/ui/views/commission-configuration/booking-commission/BookingCommissionUtils";

@Options({
  components: {
    DetailLayout,
    BookingCommissionFormCriteriaBooking,
    BookingCommissionFormCommissionRules,
    BookingCommissionFormTierCalculation
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (this.answerLeavingPage) {
      next();
    } else {
      this.leavePageConfirmation = true;
      this.nextPath = to.path;
      next(false);
    }
  }
})
export default class BookingCommissionEdit extends Vue {
  mounted() {
    this.fetchDetail();
  }
  leavePageConfirmation = false;
  saveConfirmation = false;
  get successSave() {
    return BookingCommissionController.successSave;
  }
  set successSave(bool: boolean) {
    BookingCommissionController.setSuccessSave(bool);
  }
  nextPath = "";
  answerLeavingPage = false;
  goBack() {
    this.$router.push(
      `/tarif/commission-configuration/booking/${this.$route.params.id}`
    );
  }
  onLeavePage() {
    this.answerLeavingPage = true;
    this.$router.push(this.nextPath);
  }
  closeSaveConfirmation() {
    this.saveConfirmation = false;
  }
  closeSuccessSave() {
    this.successSave = false;
    this.answerLeavingPage = true;
    this.goBack();
  }

  onSaveForm() {
    if (!this.isFormValid) {
      return;
    }
    this.saveConfirmation = true;
  }
  validCalculationTier = false;
  get isShipmentIdValid() {
    if (
      this.form.commissionBookingSource === "pos" &&
      this.form.commissionFor === "shipment"
    ) {
      return this.form.commissionShipmentId.length > 0;
    }
    return true;
  }
  get isCommissionPriceTierReferenceValid() {
    if (this.form.commissionTierBase === "chargeable_weight") {
      return true;
    }
    return this.form.commissionPriceTierReference;
  }
  get isCommissionQuantifierAndPriceReferenceValid() {
    if (
      this.form.commissionType === "per_kg" ||
      this.form.commissionType === "flat"
    ) {
      return true;
    }
    return this.form.commissionQuantifier && this.form.commissionPriceReference;
  }
  get isFormValid() {
    return (
      this.form.commissionProduct &&
      this.form.commissionOriginCity &&
      this.form.commissionDestinationCity &&
      this.form.commissionTierBase &&
      this.form.commissionType &&
      this.form.commissionFor &&
      this.isCommissionQuantifierAndPriceReferenceValid &&
      this.isCommissionPriceTierReferenceValid &&
      this.isShipmentIdValid &&
      this.form.commissionBookingSource &&
      this.form.commissionCommodity &&
      this.validCalculationTier
    );
  }
  async saveBookingCommission() {
    this.closeSaveConfirmation();
    await BookingCommissionController.editBookingCommission();
  }
  get form() {
    return BookingCommissionController.bookingCommissionForm;
  }
  fetchDetail() {
    BookingCommissionController.fetchBookingCommissionDetail({
      id: this.$route.params.id,
      type: "edit"
    });
  }
  get commissionForName() {
    return COMMISSION_FOR_OPTIONS.find((item: any) => {
      return item.value == this.form.commissionFor;
    })?.name;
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
}
</script>
