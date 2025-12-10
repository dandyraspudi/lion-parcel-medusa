<template>
  <div :class="`flex flex-col overflow-hidden mt-${marginTop} w-full bg-white`">
    <div
      :class="
        `flex gap-x-${gap} text-20px mb-${marginBottom} ${
          contained || rounded ? '' : 'border-b border-gray-lp-400'
        } ${newHeaderLayout ? 'pl-8' : ''}`
      "
    >
      <button
        v-for="tab in data"
        :key="tab.value"
        @click="changeTabs(tab.value)"
        :class="
          `text-${titleSize}px font-semibold hover:text-red-lp-100 focus:outline-none ${styles(
            tab.value
          )} ${
            isTabActive(tab.value)
              ? 'text-red-lp-100 border-red-lp-100'
              : 'text-gray-lp-600 border-gray-lp-600'
          } ${customClass}`
        "
      >
        {{ tab.title }}
      </button>
    </div>
    <slot />
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import { TabsData } from "./module";

class Props {
  modelValue = prop<string>({
    default: "",
    type: String,
    required: true
  });
  data = prop<Array<TabsData>>({
    default: [],
    type: Array
  });
  rounded = prop<boolean>({
    default: true,
    type: Boolean
  });
  contained = prop<boolean>({
    default: false,
    type: Boolean
  });
  marginBottom = prop<number>({
    default: 8,
    type: Number
  });
  titleSize = prop<number>({
    default: 14,
    type: Number
  });
  gap = prop<number>({
    default: 6,
    type: Number
  });
  marginTop = prop<number>({
    default: 6,
    type: Number
  });
  newHeaderLayout = prop<boolean>({
    default: false,
    type: Boolean
  })
  customClass = prop<string>({
    default: "",
    type: String
  });
}
@Options({ emits: ["change", "update:modelValue"] })
export default class Tabs extends Vue.with(Props) {
  changeTabs(value: string) {
    this.$emit("update:modelValue", value);
    this.$emit("change", value);
  }

  isTabActive(value: string) {
    return value === this.modelValue;
  }

  styles(value: string) {
    if (this.rounded) {
      return `px-4 py-2 border rounded-full ${
        this.isTabActive(value) ? "bg-red-lp-1100" : ""
      }`;
    }
    if (this.contained) {
      return `px-4 py-2 rounded-lg ${
        this.isTabActive(value) ? "bg-red-lp-1100" : ""
      }`;
    }

    return `pt-2 pb-4 ${
      this.isTabActive(value) ? "border-b-2 border-red-lp-100" : ""
    }`;
  }
}
</script>
