<template>
  <section class="w-full" :class="customClass">
    <button
      :class="
        `flex flex-row items-center relative w-full ${
          disabled ? 'cursor-not-allowed' : 'cursor-pointer'
        }`
      "
      style="height:100%"
      @click="openSheet"
    >
      <div
        class="flex flex-row align-middle items-center bg-gray-lp-700 rounded-l-md text-black-lp-300 text-center border-r-0 border-gray-lp-400 border outline-none focus:shadow px-2.5"
        style="height: 39px"
      >
        <img src="@/app/ui/assets/svg/calendar.svg" alt="calendar" />
      </div>
      <div
        class="
          flex flex-row align-middle justify-between items-center rounded-r-md px-2 text-sm font-light text-center w-full border-gray-lp-400 border
        "
        :class="`${disabled ? 'text-gray-lp-600' : 'text-black-lp-300'}`"
        style="height: 39px"
      >
        {{ label }}
        <img
          class="ml-3"
          style="transform: rotate(270deg);"
          src="@/app/ui/assets/svg/ics_o_chevron_left.svg"
          alt="next"
          width="16"
          height="16"
        />
      </div>
      <div></div>
    </button>
    <BottomSheet v-model="isSheetOpen" title="Pilih Rentang Waktu">
      <div>
        <DatePicker
          v-if="isSheetOpen"
          :type="type"
          :modelValue="modelValue"
          :maxDate="maxDate"
          :minDate="minDate"
          @update:modelValue="onChange"
        />
      </div>
    </BottomSheet>
  </section>
</template>
<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import BottomSheet from "../bottom-sheet/index.vue";
import DatePicker from "./date-picker/index.vue";
import { formatDateNormal } from "@/app/infrastructures/misc/Utils";

class Props {
  maxDate = prop<Date>({
    default: null,
    type: Date
  });
  minDate = prop<Date>({
    default: null,
    type: Date
  });
  disabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  modelValue = prop<string>({
    default: "",
    type: String
  });
  placeholder = prop<string>({
    default: "Pilih Rentang Tanggal",
    type: String
  });
  type = prop<"single" | "range" | "range-1" | "range-1-button" | string>({
    default: "range-1",
    type: String
  });
  customClass = prop<string>({
    default: "",
    type: String
  });
}

@Options({
  components: {
    BottomSheet,
    DatePicker
  }
})
export default class DatePickerBottomSheet extends Vue.with(Props) {
  isSheetOpen = false;

  get label() {
    const modelValue = this.modelValue as any;

    if (this.type === "single" && modelValue) {
      return formatDateNormal(modelValue, "DD MMM YYYY");
    }

    if (this.type.includes("range") && modelValue.start) {
      return `${formatDateNormal(
        modelValue.start,
        "DD MMM YYYY"
      )} - ${formatDateNormal(modelValue.end, "DD MMM YYYY")}`;
    }

    return this.placeholder;
  }

  openSheet() {
    this.isSheetOpen = true;
  }

  onChange(val: any) {
    this.$emit("update:modelValue", val);
    this.$emit("change", val);
    this.isSheetOpen = false;
  }
}
</script>
