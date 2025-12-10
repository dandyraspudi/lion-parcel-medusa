<template>
  <div class="space-y-6">
    <div class="px-4 space-y-6">
      <DataWrapper label="Digunakan untuk" class="w-10/12">
        <div class="my-2">
          <div class="flex flex-row gap-x-2 lp-checkbox p-field-checkbox">
            <Checkbox
              id="checkbox-forward-commission-detail-shipment-label"
              :disabled="true"
              name="commission-applied-to-label"
              value="shipment"
              v-model="commissionAppliedTo"
            />
            <label for="checkbox-forward-commission-detail-shipment-label"
              >Shipment</label
            >
          </div>
          <div class="grid grid-cols-4 gap-4 py-3 pl-8">
            <div
              v-for="(option, index) in availableShipmentPrefix"
              :key="option"
              class="gap-x-2 flex flex-row lp-checkbox p-field-checkbox"
              :class="`${index > 13 && index % 3 === 2 && 'col-span-2'}`"
            >
              <Checkbox
                :id="`checkbox-forward-commission-detail-${option}`"
                :disabled="true"
                name="commission-applied-to"
                :value="option"
                v-model="commissionAppliedTo"
              />
              <label :for="`checkbox-forward-commission-detail-${option}`">{{
                option
              }}</label>
            </div>
          </div>
          <div class="flex flex-row gap-x-2 lp-checkbox p-field-checkbox py-3">
            <Checkbox
              id="checkbox-forward-commission-detail-retail-label"
              :disabled="true"
              name="commission-applied-to-label"
              value="retail"
              v-model="commissionAppliedTo"
            />
            <label for="checkbox-forward-commission-detail-shipment-label"
              >Retail</label
            >
          </div>
          <div class="flex flex-row gap-x-2 lp-checkbox p-field-checkbox py-3">
            <Checkbox
              id="checkbox-forward-commission-detail-client-label"
              :disabled="true"
              name="commission-applied-to-label"
              value="client"
              v-model="commissionAppliedTo"
            />
            <label for="checkbox-forward-commission-detail-shipment-label"
              >Client</label
            >
          </div>
        </div>
      </DataWrapper>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { ForwardBookingCommissionController } from "@/app/ui/controllers/ForwardBookingCommissionController";
import Checkbox from "primevue/checkbox";

@Options({
  components: {
    Checkbox
  }
})
export default class ForwardBookingCommissionDetailSectionAppliedTo extends Vue {
  mounted() {
    ForwardBookingCommissionController.getDetailForwardBookingCommission(
      this.$route.params.id
    );
  }

  get detailData() {
    return ForwardBookingCommissionController.forwardBookingCommissionDetail;
  }
  get commissionAppliedTo() {
    const appliedTo = this.detailData.configurablePriceForwardBookingCommission.commissionAppliedTo.split(
      ","
    );
    const prefixs = this.detailData.configurablePriceForwardBookingCommission.commissionPrefix.split(
      ","
    );

    return [...appliedTo, ...prefixs];
  }
  get availableShipmentPrefix() {
    return ForwardBookingCommissionController.availableShipmentPrefix;
  }
}
</script>
<style scoped>
.lp-checkbox ::v-deep(.p-checkbox .p-checkbox-box) {
  border-color: #e0e0e0 !important;
}
.lp-checkbox ::v-deep(.p-checkbox .p-checkbox-box.p-highlight) {
  background-color: #a7a8aa !important;
  border-color: #a7a8aa !important;
}
.lp-checkbox ::v-deep(.p-checkbox .p-checkbox-box.p-disabled) {
  background-color: #a7a8aa !important;
  /*border-color: #e0e0e0 !important;*/
}
</style>
