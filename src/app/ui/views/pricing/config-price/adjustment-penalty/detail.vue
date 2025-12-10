<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full"
  >
    <DetailLayout
      scrollSidebar
      customClass="px-0"
      :onBack="goBack"
      :title="getTitle"
      :loading="isLoading"
      :error="isError"
      :errorType="errorCause"
      :onTryAgain="getDetailAdjustment"
    >
      <template #data>
        <div class="flex gap-y-6 flex-row flex-wrap ml-6 mt-4">
          <DataWrapper
            class="w-full"
            label="ID Configurable"
            :value="configurableId"
          />
          <DataWrapper
            class="w-full"
            label="Nama Harga"
            :value="detailData.configurablePriceName"
          />
          <DataWrapper
            class="w-full"
            label="Adjusted By"
            :value="detailData.configurableSttAdjustment.penaltyAdjustedBy"
          />
        </div>
      </template>
      <template #sub-data>
        <DataWrapper label="Status Harga" class="mt-4">
          <div class="flex my-1">
            <div
              :class="
                `rounded-full px-2 py-0 text-center ${
                  detailData.configurablePriceStatus === 'Active'
                    ? 'bg-green-lp-300 text-green-lp-200'
                    : 'bg-red-300 text-red-lp-200'
                }`
              "
            >
              <span class="capitalize">
                {{ detailData.configurablePriceStatus }}
              </span>
            </div>
          </div>
        </DataWrapper>
        <DataWrapper
          label="Tanggal Dibuat"
          :value="convertCreatedAt"
          :caption="detailData.configurablePriceCreatedBy"
        />
        <DataWrapper
          label="Tanggal Diubah"
          :value="convertUpdatedAt"
          :caption="detailData.configurablePriceUpdatedBy"
        />
        <LpButton
          customClass="px-12 py-2.5 text-white"
          title="Ubah"
          @click="goToEdit($route.params.id)"
        />
      </template>
    </DetailLayout>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import CreateUpdate from "@/app/ui/components/data-wrapper/create-update.vue";
import Book from "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue";
import { formatDate } from "@/app/infrastructures/misc/Utils";
import { AdjustmentPenaltyController } from "@/app/ui/controllers/AdjustmentPenaltyController";

@Options({
  components: {
    DetailLayout,
    CreateUpdate,
    Book
  },
  computed: {
    getTitle() {
      return `${this.detailData.configurablePriceName}`;
    }
  }
})
export default class Detail extends Vue {
  // Get Data
  mounted() {
    this.getDetailAdjustment();
  }

  getDetailAdjustment() {
    AdjustmentPenaltyController.getDetailAdjustmentPenalty({
      id: Number(this.$route.params.id)
    });
  }

  get detailData() {
    return AdjustmentPenaltyController.adjustmentPenaltyDetail;
  }

  get id(): number {
    return Number(this.$route.params.id);
  }

  get configurableId() {
    return String(
      this.detailData.configurableSttAdjustment.sttAdjustmentConfigurableId
    );
  }

  // route navigation
  goBack() {
    this.$router.push(`/tarif/configurable-price`);
  }

  get convertCreatedAt() {
    return formatDate(this.detailData.configurablePriceCreatedAt);
  }

  get convertUpdatedAt() {
    return formatDate(this.detailData.configurablePriceUpdatedAt);
  }

  get isLoading() {
    return AdjustmentPenaltyController.isLoading;
  }
  get isError() {
    return AdjustmentPenaltyController.isError;
  }
  get errorCause() {
    return AdjustmentPenaltyController.isErrorCause;
  }

  goToEdit() {
    this.$router.push(
      `/tarif/configurable-price/adjustment-penalty/${this.$route.params.id}/edit`
    );
  }
}
</script>
