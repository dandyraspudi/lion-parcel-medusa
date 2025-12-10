<template>
  <div class="flex w-full">
    <div
      @click="selectOption(option)"
      v-for="option in options"
      :key="option.value"
      :class="
        `w-full px-4 pt-6 pb-8 space-y-3 text-center ${
          this.isDisabled(option) ? 'cursor-not-allowed' : 'cursor-pointer'
        } ${isSelected(option) ? 'border-red-lp-100 border' : 'border'} ${
          isDisabled(option) ? 'opacity-70' : ''
        }`
      "
    >
      <div
        :class="
          `font-semibold text-16px flex justify-center gap-x-4 items-center ${
            isSelected(option) ? 'text-red-lp-100' : 'text-black-lp-300'
          }`
        "
      >
        <div>{{ option.label }}</div>
      </div>
      <div class="border-b-2"></div>
      <div class="text-12px text-gray-lp-800">
        {{ option.description }}
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";

class Props {
  modelValue = prop<any>({
    required: true
  });
  options = prop<Array<any>>({
    type: Array,
    default: []
  });
  disabledKey = prop<string>({
    type: String,
    default: ""
  });
  disabledValue = prop<string>({
    type: String,
    default: ""
  });
}
@Options({
  emits: ["update:modelValue", "input"]
})
export default class CardSelector extends Vue.with(Props) {
  isSelected(option: any) {
    return option.value === this.modelValue;
  }
  selectOption(option: any) {
    if (!this.isDisabled(option)) {
      this.$emit("input", option.value);
      this.$emit("update:modelValue", option.value);
    }
  }
  isDisabled(item: any) {
    if (this.disabledKey && this.disabledValue) {
      return item[this.disabledKey] !== this.disabledValue;
    }
    return false;
  }
}
</script>
