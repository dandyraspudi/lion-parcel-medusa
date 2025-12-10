<template>
  <custom-dropdown
    :placeholder="placeholder"
    :value="selectedValueName"
    :isDisabled="false"
    v-model:isExpand="selectShipmentIdOpen"
  >
    {{ watchRadioValueChanges }}
    <div class="w-full flex py-3 flex-col gap-y-4 shipment-id-radio">
      <div class="p-field-radiobutton gap-x-3 flex flex-row" @click="onChange">
        <RadioButton
          id="shipmentId1"
          name="shipment-id"
          value="All"
          v-model="radioValue"
        />
        <label for="shipmentId1" class="cursor-pointer">All</label>
      </div>
      <div class="p-field-radiobutton gap-x-3 flex flex-row" @click="onChange">
        <RadioButton
          id="shipmentId2"
          name="shipment-id"
          value="Custom"
          v-model="radioValue"
        />
        <label for="shipmentId2" class="cursor-pointer">Custom</label>
      </div>
      <div
        v-if="radioValue === 'Custom'"
        class="w-full flex flex-col gap-y-4 pl-8"
      >
        <MultipleSelectSearch
          :server-side="false"
          :options="optionShipmentId"
          v-model="selectedShipmentId"
          :isLoading="shipmentIdLoading"
          :showSelected="false"
          placeholder="Pilih"
          @focus="fetchShipmentId"
          @change="onSelectCustom"
        />
      </div>
    </div>
  </custom-dropdown>
  <MultipleSelectSearch
    :options="optionShipmentId"
    v-model="selectedShipmentId"
    placeholder="Pilih shipment ID"
    :isLoading="false"
    :hideInput="true"
    allEnabled
    @change="removeChoice"
  />
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import CustomDropdown from "@/app/ui/components/custom-dropdown/index.vue";
import RadioButton from "primevue/radiobutton";
import { ShipmentPrefix } from "@/domain/entities/ShipmentBooking";
import { BookingCommissionController } from "@/app/ui/controllers/BookingCommissionControllers";

@Options({
  emits: ["change", "update:modelValue"],
  components: {
    CustomDropdown,
    RadioButton
  },
  props: {
    placeholder: {
      default: "Pilih shipment ID",
      type: String
    },
    modelValue: {
      default: [],
      required: true
    }
  }
})
export default class ShipmentIdSelect extends Vue {
  props: any = this.$props;

  selectShipmentIdOpen = true;
  selectedValueName = "";

  // shipment id
  get optionShipmentId() {
    return this.shipmentIdOptions.map((item: ShipmentPrefix) => {
      return {
        name: item.name,
        value: item.prefix
      };
    });
  }
  shipmentIdLoading = false;
  shipmentIdOptions: ShipmentPrefix[] = [];
  async fetchShipmentId() {
    this.shipmentIdLoading = true;
    this.shipmentIdOptions = await BookingCommissionController.fetchListShipmentPrefix();
    this.shipmentIdLoading = false;
  }

  //radio
  radioValue = "";
  selectedShipmentId: Array<{ name: string; value: string }> = [];

  get watchRadioValueChanges() {
    const radioValue = this.radioValue;
    if (radioValue === "All") {
      this.selectedShipmentId = [...this.optionShipmentId];
      const allValue = [{ name: "All", value: "all" }];
      this.$emit("update:modelValue", allValue);
    } else {
      this.selectedShipmentId = [];
      this.$emit("update:modelValue", this.selectedShipmentId);
    }
    return "";
  }

  removeChoice(item: Array<{ name: string; value: string }>) {
    if (item.length === 0) {
      this.radioValue = "";
    }
  }

  onSelectCustom(item: Array<{ name: string; value: string }>) {
    this.$emit("update:modelValue", item);
  }
}
</script>
<style scoped>
.shipment-id-radio ::v-deep(.p-radiobutton .p-radiobutton-box.p-highlight) {
  border-color: #B82025;
  background: #fff;
}
.shipment-id-radio
  ::v-deep(.p-radiobutton
    .p-radiobutton-box:not(.p-disabled):not(.p-highlight):hover) {
  border-color: #B82025;
}
.shipment-id-radio
  ::v-deep(.p-radiobutton-box.p-highlight .p-radiobutton-icon) {
  background: #B82025;
}
.shipment-id-radio
  ::v-deep(.p-radiobutton .p-radiobutton-box:not(.p-disabled).p-focus) {
  box-shadow: 0 0 0 0.2rem rgba(0, 0, 0, 0);
}
</style>
