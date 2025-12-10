<template>
  <div :class="`${className} text-left`">
    <Checkbox
      :id="keyName"
      v-model="valueChecked"
      @change="onChecked"
      :binary="true"
      :disabled="disabled"
    />
    <label
      :class="
        `ml-2 text-px xxl:text-${textSize}px text-black-lp-100 font-${labelWeight}`
      "
    >
      {{ label }}
      <span v-show="hint" class="text-gray-lp-500 font-normal">{{ hint }}</span>
    </label>
  </div>
</template>
<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import Checkbox from "primevue/checkbox";

class Props {
  value = prop<boolean>({
    default: false,
    type: Boolean
  });
  disabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  label = prop<string>({
    default: "",
    type: String
  });
  hint = prop<string>({
    default: "",
    type: String
  });
  textSize = prop<number>({
    default: 12,
    type: Number
  });
  keyName = prop<string>({
    default: "",
    type: String
  });
  labelWeight = prop<string>({
    default: "semibold",
    type: String
  });
  className = prop<string>({
    default: "p-field-checkbox",
    type: String
  });
}
@Options({
  emits: ["update:value"],
  components: {
    Checkbox
  }
})
export default class CheckBoxV2 extends Vue.with(Props) {
  valueChecked = this.value;
  onChecked() {
    this.$emit("update:value", this.valueChecked);
  }

  setDefault() {
    this.valueChecked = false;
  }
}
</script>
<style>
.p-checkbox .p-checkbox-box.p-highlight {
  background-color: #b82025 !important;
  border-color: #b82025 !important;
}
.p-focus {
  border-color: #b82025 !important;
  box-shadow: 0 0 0 0.2rem #f9bdc8 !important;
}
.p-checkbox:hover {
  border-color: #f9bdc8 !important;
}
.p-field-checkbox-grey .p-checkbox .p-checkbox-box{
  background-color: #E0E0E0 !important;
  border-color: #E0E0E0 !important;
}
.p-field-checkbox-grey .p-checkbox .p-checkbox-box.p-highlight {
  background-color: #E0E0E0 !important;
  border-color: #E0E0E0 !important;
}
.p-field-checkbox-grey .p-focus {
  border-color: #E0E0E0 !important;
  box-shadow: none !important;
}
.p-field-checkbox-grey .p-checkbox:hover {
  border-color: none !important;
}
</style>
