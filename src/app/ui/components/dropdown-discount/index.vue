<template>
  <custom-drowpdown
    :placeholder="placeholder"
    :value="radioValue"
    :isDisabled="false"
    v-model:isExpand="dropdownDiscountOpened"
  >
    {{ watchModelValue }}
    <div class="w-full flex flex-col gap-y-4 city-exclude-radio">
      <div class="p-field-radiobutton gap-x-3 flex flex-row" @click="onChange">
        <RadioButton
          id="discount1"
          name="city-exclude"
          value="Default"
          v-model="radioValue"
        />
        <label for="discount1" class="cursor-pointer">Default</label>
      </div>
      <div class="p-field-radiobutton gap-x-3 flex flex-row" @click="onChange">
        <RadioButton
          id="discount2"
          name="city-exclude"
          value="Custom"
          v-model="radioValue"
        />
        <label for="discount2" class="cursor-pointer">Custom</label>
      </div>
      <div class="flex flex-row py-4">
        <div class="w-full px-6 space-x-8 flex flex-row">
          <DataWrapper label="Diskon" class="w-full">
            <LpInput
              :modelValue="discountValue"
              @change="onChangeValueDiscount"
              type="number"
              suffix="%"
              :error="discountValue > 25"
              errorCaption="Maks. 25 %"
              :errorIcon="false"
              :disabled="modelValue[0].name === 'Default'"
            />
          </DataWrapper>
        </div>
      </div>
    </div>
  </custom-drowpdown>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import CustomDrowpdown from "@/app/ui/components/custom-dropdown/index.vue";
import RadioButton from "primevue/radiobutton";

@Options({
  emits: ["change", "update:modelValue", "update:discountValue"],
  components: {
    CustomDrowpdown,
    RadioButton
  },
  props: {
    placeholder: {
      default: "Pilih",
      type: String
    },
    modelValue: {
      default: {},
      required: true
    },
    discountValue: {
      default: 0,
      requires: true
    }
  }
})
export default class DiscountDropdown extends Vue {
  props: any = this.$props;

  dropdownDiscountOpened = true;

  get selectedValue() {
    if (this.radioValue === "Default") {
      return [{ name: "Default", discount: 0 }];
    } else {
      return [
        {
          name: "Custom",
          discount: this.props.modelValue.discount
        }
      ];
    }
  }

  get parseDefaultValue() {
    return this.props.modelValue.find(
      (item: any) => item.name.toLowerCase() === "default"
    )
      ? "Default"
      : "Custom";
  }
  get watchModelValue() {
    this.radioValue =
      this.props.modelValue.length > 0 ? this.parseDefaultValue : "Custom";
    return "";
  }
  //radio
  radioValue = "";

  onChange() {
    this.$emit("change", this.selectedValue);
    this.$emit("update:modelValue", this.selectedValue);
  }

  onChangeValueDiscount(e: any) {
    this.$emit("change", e);
    this.$emit("update:discountValue", e);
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
