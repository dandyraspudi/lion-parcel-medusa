<template>
  <div class="space-y-6">
    <div class="flex flex-wrap gap-y-4 px-4">
      <DataWrapper label="Tipe Komisi" class="w-6/12">
        <Chips class="my-1" :label="configForwardCommission.commissionType" />
      </DataWrapper>
      <DataWrapper
        label="Acuan Komisi"
        class="w-6/12"
        :value="titleCase(configForwardCommission.commissionReference)"
      />
      <DataWrapper
        label="Parameter"
        class="w-6/12"
        :value="
          convertCommissionParameter(
            configForwardCommission.commissionParameter
          )
        "
      />
      <DataWrapper label="Komisi" class="w-6/12" :value="commission" />
    </div>
    <div class="pr-6">
      <hr />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { ForwardBookingCommissionController } from "@/app/ui/controllers/ForwardBookingCommissionController";
import Chips from "@/app/ui/components/chips/index.vue";
import startCase from "lodash/startCase";

@Options({
  components: {
    Chips
  }
})
export default class ForwardBookingCommissionDetailSectionCommission extends Vue {
  get detailData() {
    return ForwardBookingCommissionController.forwardBookingCommissionDetail;
  }
  get configForwardCommission() {
    return this.detailData.configurablePriceForwardBookingCommission;
  }
  get commission() {
    return `${this.configForwardCommission.commission}%`;
  }
  titleCase(val: string) {
    return startCase(val);
  }
  convertCommissionParameter(val: string) {
    const parameters = val.split(",").map((item: string) => startCase(item));
    return parameters.join(", ");
  }
}
</script>
