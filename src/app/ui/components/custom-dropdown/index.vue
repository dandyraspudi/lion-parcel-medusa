<template>
  <div
    class="inline-block relative bottom-0 left-0 text-12px xxl:text-14px"
    :class="`${isCustomWidth ? '' : 'w-full'} ${customClassHeight}`"
    v-click-outside="() => closeSelect()"
  >
    <div
      :class="
        `bg-white ${
          isExpand !== ''
            ? isExpand && openSelect && !isDisabled
              ? expandUpwards
                ? 'rounded-b'
                : 'rounded-t'
              : 'rounded'
            : openSelect && !isDisabled
            ? expandUpwards
              ? 'rounded-b'
              : 'rounded-t'
            : 'rounded'
        } ${
          isDisabled
            ? 'cursor-not-allowed text-gray-lp-600'
            : 'cursor-pointer text-black-lp-300'
        }
         ${
          error
            ? 'border-red-lp-100'
            : 'border-gray-lp-400'
        } ${
          disableBackground ? 'bg-gray-lp-1500' : ''
        } flex items-center border leading-tight px-3 py-2 xxl:py-2.5 font-normal truncate h-full`
      "
      @click="() => (openSelect ? closeSelect() : expandSelect())"
    >
      <span
        :class="
          `align-middle truncate w-full ${placeholderStyle} ${customValueStyle}`
        "
      >
        {{
          !value.length
            ? selectedItem?.name || defaultValue || placeholder
            : value
        }}
        <span v-if="counter" class="text-red-lp-100">({{ counter }})</span>
      </span>
      <div
        v-if="!isDisabled || isCustomChevronDisable"
        class="pointer-events-none relative inset-y-0 right-0 flex items-center px-2"
      >
        <img
          v-if="isExpand !== '' ? isExpand && openSelect : openSelect"
          src="@/app/ui/assets/svg/chevron-up.svg"
          :class="`w-4 ${customChevronStyle}`"
          alt="chevron-up"
        />
        <img
          v-else
          src="@/app/ui/assets/svg/chevron-down.svg"
          :class="`w-4 ${customChevronStyle}`"
          alt="chevron-down"
        />
      </div>
    </div>
    <div
      class="select w-full bg-white border border-gray-lp-400  pr-1 pl-4 py-1 z-50 flex-row"
      :class="
        `${expandUpwards ? 'border-b-0 rounded-t' : 'border-t-0 rounded-b'} ${customClassExpand}`
      "
      :style="`${expandUpwards ? 'bottom: 40px' : ``}`"
      v-if="
        isExpand !== ''
          ? isExpand && openSelect && !isDisabled
          : openSelect && !isDisabled
      "
    >
      <div
        v-if="options.length > 0"
        class="options w-full flex flex-col gap-y-4 text-black-lp-300 overflow-auto pr-3 py-1.5 px-2"
        :style="`${isCustomMaxHeight ? '' : `max-height: 200px`}`"
      >
        <div
          v-for="(option, index) in options"
          :key="`${index}`"
          :class="
            `${
              isActive(option) ? 'text-red-lp-100' : ''
            } ${customOptionStyle} flex justify-between align-middle items-center ${
              option?.disabled
                ? 'cursor-not-allowed text-gray-lp-600'
                : 'cursor-pointer hover:text-red-lp-100'
            }`
          "
          @click="() => onSelect(option)"
        >
          {{ option.name }}
          <img
            :src="require(`@/app/ui/assets/svg/check-red.svg`)"
            class="w-6 max-w-none"
            v-show="isCheck && isActive(option)"
            alt="check-red"
          />
        </div>
      </div>
      <slot />
    </div>
    <div
      v-show="error"
      class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2"
    >
      <img
        v-show="errorCaption"
        src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
        class="w-4.5 max-w-none"
        alt="exclamation-triangle"
      />
      {{ errorCaption }}
    </div>
  </div>
</template>
<script lang="ts">
import { OptionsClass } from "@/domain/entities/MainApp";
import { Options, prop, Vue } from "vue-class-component";

class Props {
  modelValue = prop<any>({
    required: true
  });
  placeholder = prop<string>({
    default: "",
    type: String
  });
  value = prop<string>({
    default: "",
    type: String
  });
  isDisabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  disableBackground = prop<boolean>({
    default: false,
    type: Boolean
  });
  isExpand = prop<string | boolean>({
    default: "",
    type: Boolean || String
  });
  options = prop<Array<any>>({
    default: [],
    type: Array
  });
  isCustomWidth = prop<boolean>({
    default: false,
    type: Boolean
  });
  selectedItem = prop<any>({
    default: { name: "", value: "" } || ""
  });
  customValueStyle = prop<string>({
    default: "",
    type: String
  });
  customChevronStyle = prop<string>({
    default: "",
    type: String
  });
  customOptionStyle = prop<string>({
    default: "",
    type: String
  });
  isCustomMaxHeight = prop<boolean>({
    default: false,
    type: Boolean
  });
  isCheck = prop<boolean>({
    default: false,
    type: Boolean
  });
  counter = prop<number>({
    default: 0,
    type: Number
  });
  error = prop<boolean>({
    default: false,
    type: Boolean
  });
  errorCaption = prop<string>({
    default: "",
    type: String
  });
  expandUpwards = prop<boolean>({
    default: false
  });
  customClassExpand = prop<string>({
    default: "absolute flex",
    type: String
  });
  customClassHeight = prop<string>({
    default: "h-10",
    type: String
  });
  preventUnselect = prop<boolean>({
    default: false,
    type: Boolean
  })
  isCustomChevronDisable = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  emits: [
    "update:isExpand",
    "update:modelValue",
    "update:selectedItem",
    "select"
  ]
})
export default class CustomSelect extends Vue.with(Props) {
  openSelect = false;
  expandSelect() {
    if (!this.isDisabled) {
      this.openSelect = true;
      this.$emit("update:isExpand", true);
    }
  }
  closeSelect() {
    if (!this.isDisabled) {
      this.openSelect = false;
      this.$emit("update:isExpand", false);
    }
  }

  get placeholderStyle() {
    if (this.isDisabled) {
      return "text-gray-lp-600";
    }
    if (this.value || this.selectedItem?.value || this.defaultValue) {
      return "text-black-lp-300";
    }
    return "text-gray-lp-600";
  }

  get defaultValue() {
    if (typeof this.selectedItem === "string") {
      return this.options.find(
        item =>
          item.name === this.selectedItem || item.value === this.selectedItem
      )?.name;
    }
    return "";
  }

  isActive(option: any) {
    return this.selectedItem.value === option.value;
  }

  onSelect(option: any) {
    if (option?.disabled) return;

    if (this.isActive(option) && !this.preventUnselect) {
      this.$emit("update:modelValue", { name: "", value: "" });
      this.$emit("update:selectedItem", { name: "", value: "" });
      this.$emit("select", new OptionsClass());
    } else {
      this.$emit("update:modelValue", option);
      this.$emit("update:selectedItem", option);
      this.$emit("select", option);
    }
    this.closeSelect();
  }
}
</script>
<style scoped>
.select > ::v-deep(div::-webkit-scrollbar) {
  background: transparent;
  width: 4px;
  left: -10px;
}
.select > ::v-deep(div::-webkit-scrollbar-track) {
  background: transparent;
}
.select > ::v-deep(div::-webkit-scrollbar-thumb) {
  width: 3px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.select > ::v-deep(div::-webkit-scrollbar-corner) {
  background-color: transparent;
}
</style>
