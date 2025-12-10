<template>
  <DetailLayout :onBack="goBack" title="Edit Forward Rate Booking Commission">
    <template #top-right>
      <div class="inline-flex">
        <lp-button
          text-color="white"
          customClass="w-full py-2.5"
          title="Simpan"
          @click="onOpenSave"
        />
      </div>
    </template>
    <template #data>
      <ForwardBookingCommissionDetailSectionGeneralConfig />
      <ForwardBookingCommissionDetailSectionCommission />
      <ForwardBookingCommissionDetailSectionAppliedTo />
    </template>
    <template #sub-data>
      <DataWrapper label="Status Configurable Price">
        <Chips
          class="mt-1.5"
          :label="detailData.configurablePriceStatus"
          :textColor="
            detailData.configurablePriceStatus.toLowerCase() === 'active'
              ? 'green-lp-200'
              : 'red-lp-200'
          "
          :color="
            detailData.configurablePriceStatus.toLowerCase() === 'active'
              ? 'green-lp-300'
              : 'red-300'
          "
          rounded
        />
      </DataWrapper>
      <CreateUpdate
        :createdAt="detailData.configurablePriceCreatedAt"
        :createdBy="detailData.configurablePriceCreatedBy"
        :updatedAt="detailData.configurablePriceUpdatedAt"
        :updatedBy="detailData.configurablePriceUpdatedBy"
      />
    </template>
  </DetailLayout>

  <!-- Save data -->
  <Modal
    v-show="openModal"
    :onSubmit="_onEdit"
    :onClose="onCloseSave"
    title="Konfirmasi Perubahan Configurable Price"
    :message="
      `Anda yakin akan menyimpan perubahan untuk Detail “${detailData.configurablePriceName}“`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import CreateUpdate from "@/app/ui/components/data-wrapper/create-update.vue";
import ForwardBookingCommissionDetailSectionGeneralConfig from "@/app/ui/views/pricing/config-price/forward-booking-commission/forward-booking-commission-edit/forward-booking-commission-edit-section-general-config.vue";
import ForwardBookingCommissionDetailSectionCommission from "@/app/ui/views/pricing/config-price/forward-booking-commission/forward-booking-commission-edit/forward-booking-commission-edit-section-commission.vue";
import ForwardBookingCommissionDetailSectionAppliedTo from "@/app/ui/views/pricing/config-price/forward-booking-commission/forward-booking-commission-edit/forward-booking-commission-edit-section-applied-to.vue";
import { ForwardBookingCommissionController } from "@/app/ui/controllers/ForwardBookingCommissionController";

@Options({
  components: {
    ForwardBookingCommissionDetailSectionAppliedTo,
    ForwardBookingCommissionDetailSectionCommission,
    ForwardBookingCommissionDetailSectionGeneralConfig,
    DetailLayout,
    CreateUpdate
  }
})
export default class EditForwardRateBookingCommission extends Vue {
  mounted() {
    return ForwardBookingCommissionController.getDetailForwardBookingCommission(
      this.$route.params.id
    );
  }

  get detailData() {
    return ForwardBookingCommissionController.forwardBookingCommissionDetail;
  }

  // route navigatiion
  leavePageConfirmation = false;
  saveConfirmation = false;
  nextPath = "";
  answerLeavingPage = false;
  goBack() {
    this.$router.push(
      `/tarif/configurable-price/forward-booking-commission/${this.$route.params.id}`
    );
  }

  // Save data
  openModal = false;
  onOpenSave() {
    this.openModal = true;
  }
  onCloseSave() {
    this.openModal = false;
  }

  _onEdit() {
    this.onCloseSave();
    ForwardBookingCommissionController.editForwardBookingCommission(
      this.detailData
    );
  }
}
</script>
