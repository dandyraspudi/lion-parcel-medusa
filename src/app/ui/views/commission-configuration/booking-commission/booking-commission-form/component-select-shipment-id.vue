<template>
  <div>
    <custom-dropdown
      placeholder="Pilih shipment ID"
      :isDisabled="disabled"
      v-model:isExpand="isExpand"
    >
      <div class="w-full flex py-3 flex-col gap-y-4 city-exclude-radio">
        <div class="p-field-radiobutton gap-x-3 flex flex-row">
          <RadioButton
            @change="onChangeRadioValue"
            id="radio-all"
            name="All"
            value="ALL"
            v-model="radioValue"
          />
          <label for="radio-all" class="cursor-pointer">All</label>
        </div>
        <div class="p-field-radiobutton gap-x-3 flex flex-row">
          <RadioButton
            @change="onChangeRadioValue"
            id="radio-custom"
            name="Custom"
            value="CUSTOM"
            v-model="radioValue"
          />
          <label for="radio-custom" class="cursor-pointer">Custom</label>
        </div>
        <div
          v-if="radioValue === 'CUSTOM'"
          class="w-full flex flex-col gap-y-4 pl-8"
        >
          <multiple-select-search
            :server-side="false"
            :is-loading="shipmentIdLoading"
            :show-selected="false"
            :options="shipmentIdOptions"
            v-model="modelValue"
            keyName="name"
            keyValue="prefix"
            placeholder="Pilih"
            @focus="fetchShipmentId"
          />
        </div>
      </div>
    </custom-dropdown>
    <div v-if="modelValue.length > 0" class="p-2">
      <div class="mb-2">Item terpilih</div>
      <div class="items-center w-full flex flex-wrap">
        <div v-for="(item, index) in modelValue" :key="index">
          <div
            class="flex flex-row border border-gray-lp-400 rounded-full px-3 py-1 mr-2 mb-3 whitespace-no-wrap"
          >
            {{ item.name }}
            <svg
              v-if="!disabled"
              @click="removeSelect(item)"
              class="w-4 ml-2 cursor-pointer"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M5.29289 5.29289C5.68342 4.90237 6.31658 4.90237 6.70711 5.29289L12 10.5858L17.2929 5.29289C17.6834 4.90237 18.3166 4.90237 18.7071 5.29289C19.0976 5.68342 19.0976 6.31658 18.7071 6.70711L13.4142 12L18.7071 17.2929C19.0976 17.6834 19.0976 18.3166 18.7071 18.7071C18.3166 19.0976 17.6834 19.0976 17.2929 18.7071L12 13.4142L6.70711 18.7071C6.31658 19.0976 5.68342 19.0976 5.29289 18.7071C4.90237 18.3166 4.90237 17.6834 5.29289 17.2929L10.5858 12L5.29289 6.70711C4.90237 6.31658 4.90237 5.68342 5.29289 5.29289Z"
                fill="#ABACAE"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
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
    modelValue: {
      default: [],
      type: Array
    },
    disabled: {
      default: false,
      type: Boolean
    }
  }
})
export default class ComponentSelectShipmentId extends Vue {
  props: any = this.$props;
  isExpand = true;

  radioValue = "";
  onChangeRadioValue() {
    if (this.radioValue === "ALL") {
      this.$emit("update:modelValue", [
        {
          name: "All",
          prefix: "ALL"
        }
      ]);
    }
    if (this.radioValue === "CUSTOM") {
      this.$emit("update:modelValue", []);
    }
  }

  shipmentIdOptions: ShipmentPrefix[] = [];
  shipmentIdLoading = false;
  async fetchShipmentId() {
    this.shipmentIdLoading = true;
    this.shipmentIdOptions = await BookingCommissionController.fetchListShipmentPrefix();
    this.shipmentIdLoading = false;
  }

  removeSelect(item: any) {
    const indexItemSelected = this.props.modelValue.findIndex((data: any) => {
      return data["value"] ? data["value"] === item["value"] : data === item;
    });
    this.props.modelValue.splice(indexItemSelected, 1);
  }
}
</script>
<style scoped>
.city-exclude-radio ::v-deep(.p-radiobutton .p-radiobutton-box.p-highlight) {
  border-color: #B82025;
  background: #fff;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton
    .p-radiobutton-box:not(.p-disabled):not(.p-highlight):hover) {
  border-color: #B82025;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton-box.p-highlight .p-radiobutton-icon) {
  background: #B82025;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton .p-radiobutton-box:not(.p-disabled).p-focus) {
  box-shadow: 0 0 0 0.2rem rgba(0, 0, 0, 0);
}
</style>
