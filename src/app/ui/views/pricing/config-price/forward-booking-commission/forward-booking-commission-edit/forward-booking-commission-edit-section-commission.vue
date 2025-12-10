<template>
  <div class="space-y-6">
    <div class="flex flex-row flex-wrap gap-y-4 px-4">
      <DataWrapper label="Tipe Komisi" class="w-5/12 pr-8">
        <LpInput
          v-model="configForwardCommission.commissionType"
          :disabled="true"
        />
      </DataWrapper>
      <DataWrapper label="Acuan Komisi" class="w-5/12">
        <LpInput v-model="commisionReference" :disabled="true" />
      </DataWrapper>
      <DataWrapper label="Parameter" class="w-5/12 pr-8">
        <Select
          class="w-full my-1.5"
          :dataSelect="parameterData"
          :onOpenSelect="onOpenParameterSelect"
          :onCloseSelect="onCloseParameterSelect"
          :isOpenMenu="parameterSelect"
          :onChooseSelect="onSelectParameter"
          :longTrim="30"
          :value="configForwardCommission.commissionParameter"
        />
      </DataWrapper>
      <DataWrapper label="Komisi" class="w-5/12">
        <LpInput
          v-model="
            detailData.configurablePriceForwardBookingCommission.commission
          "
          :format="formatCommissionAmount"
          suffix="%"
        />
      </DataWrapper>
    </div>
    <div class="pr-6">
      <hr />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Chips from "@/app/ui/components/chips/index.vue";
import { ForwardBookingCommissionController } from "@/app/ui/controllers/ForwardBookingCommissionController";
import startCase from "lodash/startCase";
import {
  formatInputFloat,
  parseInputFloatToFloat
} from "@/app/infrastructures/misc/Utils";

@Options({
  components: {
    Chips
  }
})
export default class ForwardBookingCommissionEditSectionCommission extends Vue {
  get detailData() {
    return ForwardBookingCommissionController.forwardBookingCommissionDetail;
  }
  get configForwardCommission() {
    return this.detailData.configurablePriceForwardBookingCommission;
  }

  // format commission
  formatCommissionAmount(value: string) {
    const maxValue = 50;
    if (parseInputFloatToFloat(value) > maxValue) {
      return value.substring(0, value.length - 1);
    }
    return formatInputFloat(value, 1);
  }

  get commisionReference() {
    return startCase(
      this.configForwardCommission.commissionReference.split("_").join(" ")
    );
  }
  parameterData = [
    { name: "Origin Forward Rate", value: "origin_forward_rate" },
    { name: "Destination forward rate", value: "destination_forward_rate" },
    {
      name: "Origin forward rate + Destination forward rate",
      value: "origin_forward_rate,destination_forward_rate"
    }
  ];
  parameterSelect = false;
  onOpenParameterSelect() {
    this.parameterSelect = true;
  }

  onCloseParameterSelect() {
    this.parameterSelect = false;
  }

  onSelectParameter(_: string, value: string) {
    this.onCloseParameterSelect();
    this.configForwardCommission.commissionParameter = value;
  }
}
</script>
