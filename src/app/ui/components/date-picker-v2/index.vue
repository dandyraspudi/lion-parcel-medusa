<template>
  <div :class="`${customClass} flex flex-row items-center relative`">
    <div
      v-if="showDatePicker"
      class="flex flex-row w-full"
      :class="[{ 'border border-red-lp-1500 rounded': isError }]"
    >
      <div
        v-if="showIcon"
        :style="`height: ${height}rem; margin-right: -1px;`"
        :class="
          `bg-gray-lp-1000 rounded-l-md text-black-lp-300 text-center border outline-none focus:shadow items-center py-2.5 text-12px xxl:text-14px px-3`
        "
      >
        <img src="../../assets/svg/calendar.svg" alt="calendar" />
      </div>
      <Calendar
        :placeholder="placeholder"
        :modelValue="setDefaultDate || modelValue ? new Date(modelValue) : ''"
        @date-select="onDateSelected"
        class="w-full rounded-r-md font-montserrat"
        :inputStyle="
          `${
            disabled
              ? 'background: #f0f0f0 !important; opacity: 1 !important; cursor: not-allowed;'
              : ''
          }`
        "
        :style="`height: ${height}rem`"
        :minDate="minDate"
        :disabled="disabled"
        :manualInput="manualInput"
        :maxDate="maxDate"
        :yearNavigator="yearNavigator"
        :yearRange="yearRange"
        :disabledDays="disabledDays"
        :disabledDates="disabledDates"
        :dateFormat="dateFormat"
        :showButtonBar="showButtonBar"
        @clear-click="onClearDate"
        @month-change="e => $emit('month-change', e)"
        @year-change="e => $emit('year-change', e)"
        @show="() => (chevronUp = true)"
        @hide="() => (chevronUp = false)"
      />
      <div
        v-if="!disabled && showChevron"
        class="absolute right-0 mr-2 inset-y px-1 flex flex-row items-center content-center h-full"
      >
        <img
          v-if="chevronUp"
          src="@/app/ui/assets/svg/chevron-up.svg"
          :class="`w-4`"
          alt="up"
        />
        <img
          v-else
          src="@/app/ui/assets/svg/chevron-down.svg"
          :class="`w-4`"
          alt="down"
        />
      </div>
    </div>
    <div
      v-show="showTimePicker"
      :class="
        `flex flex-row items-center ${
          showDatePicker ? 'ml-4' : ''
        } ${customClassTime}`
      "
    >
      <div
        v-if="showIcon"
        :class="
          `flex justify-center bg-gray-lp-700 rounded-l-md text-black-lp-300 text-center border-r-0 ${
            isError ? 'border-red-lp-1500' : 'border-gray-lp-400'
          } border outline-none focus:shadow py-1.8 px-2.5`
        "
        style="height: 2.435rem; margin-right: -1px"
      >
        <img
          src="../../assets/svg/clock.svg"
          class="w-4 max-w-none"
          alt="clock"
        />
      </div>
      <Calendar
        v-show="showTimePicker"
        :model-value="manualInput ? timeValue : modelValueTime"
        :placeholder="placeholder"
        @date-select="onTimeSelected"
        @input="onInput"
        @blur="onBlur"
        :disabled="disabled"
        :timeOnly="true"
        :manualInput="manualInput"
        :style="`height: ${height}rem`"
        @show="() => (chevronUp = true)"
        @hide="() => (chevronUp = false)"
        :inputStyle="isError ? 'border: 1px solid #B82025;' : ''"
        :panel-class="manualInput ? 'hidden' : ''"
        class="w-full font-montserrat"
      />
      <div
        class="absolute right-0 mr-2 inset-y px-1 flex flex-row items-center content-center h-full"
        v-if="!disabled && showChevron"
      >
        <img
          v-if="chevronUp"
          src="@/app/ui/assets/svg/chevron-up.svg"
          :class="`w-4`"
          alt="up"
        />
        <img
          v-else
          src="@/app/ui/assets/svg/chevron-down.svg"
          :class="`w-4`"
          alt="down"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import Calendar from "primevue/calendar";

// REFERENCE https://primefaces.org/primevue/showcase/#/calendar
class Props {
  dateFormat = prop<string>({
    default: "dd MM yy",
    type: String
  });
  isError = prop<boolean>({
    default: false,
    type: Boolean
  });
  disabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  showDatePicker = prop<boolean>({
    default: true,
    type: Boolean
  });
  showTimePicker = prop<boolean>({
    default: false,
    type: Boolean
  });
  modelValue = prop<string>({
    required: true
  });
  modelValueTime = prop<string>({
    default: "",
    type: String
  });
  stepHour = prop<number>({
    default: 1,
    type: Number
  });
  stepMinute = prop<number>({
    default: 1,
    type: Number
  });
  minDate = prop<string | Date>({
    // minDate	Date	null	The minimum selectable date. Ex: MinDate = new Date ()
    default: null,
    type: [Date, String]
  });
  maxDate = prop<string | Date>({
    // maxDate	Date	null	The maximum selectable date. Ex: MaxDate = new Date()
    default: null,
    type: [Date, String]
  });
  disabledDays = prop<Array<any>>({
    // Ex: :disabledDays="[0,6]" (index-> 0:minggu)
    default: null,
    type: Array
  });
  disabledDates = prop<Array<any>>({
    // disabledDates="[today,invalidDate]" today=new Date()
    default: null,
    type: Array
  });
  yearNavigator = prop<boolean>({
    default: true,
    type: Boolean
  });
  yearRange = prop<string>({
    // yearRange	string	null	The range of years displayed in the year drop-down in (nnnn:nnnn) format such as (2000:2020).
    default: "2010:2040",
    type: String
  });
  manualInput = prop<boolean>({
    default: false,
    type: Boolean
  });
  placeholder = prop<string>({
    type: String,
    default: "Pilih tanggal"
  });
  showIcon = prop<boolean>({
    default: true,
    type: Boolean
  });
  height = prop<number>({
    default: 2.435,
    type: Number
  });
  customClass = prop<string>({
    default: "mb-2",
    type: String
  });
  customClassTime = prop<string>({
    default: "",
    type: String
  });
  setDefaultDate = prop<boolean>({
    default: false,
    type: Boolean
  });
  showChevron = prop<boolean>({
    default: true,
    type: Boolean
  });
  showButtonBar = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  emits: [
    "selected",
    "selected-time",
    "update:modelValue",
    "update:isError",
    "update:modelValueTime"
  ],
  components: {
    Calendar
  },
  watch: {
    modelValue() {
      this.$emit("update:isError", !this.modelValue);
    }
  }
})
export default class LpDatePickerV2 extends Vue.with(Props) {
  timeValue: any = "";
  chevronUp = false;
  onDateSelected(value: Date) {
    this.$emit("update:modelValue", value);
    this.$emit("selected", value);
  }
  onTimeSelected(value: Date) {
    this.$emit("update:modelValueTime", value);
    this.$emit("selected-time", value);
  }
  created() {
    if (this.setDefaultDate && this.modelValue) {
      this.timeValue = new Date(this.modelValue);
      return;
    }
    this.timeValue = this.modelValue;
  }
  timeFormat(time: string): string {
    return time
      .replace(/[^0-9:]+/, "")
      .replace(/(\d{2})(\d{2})/g, "$1:$2")
      .slice(0, 5);
  }
  onInput(event: any) {
    event.target.value = this.timeFormat(event.target.value);
    const time = event.target.value.split(":");
    const hours = time[0];
    const minutes = time[1] || "0";

    if (time.length === 2 && hours.length === 2 && minutes.length === 2) {
      const val = this.modelValue
        ? new Date(
            new Date(this.modelValue).setHours(Number(hours), Number(minutes))
          )
        : new Date(new Date().setHours(Number(hours), Number(minutes)));

      this.timeValue = val;
      this.$emit("update:modelValue", val);
      this.$emit("selected", val);
    }
  }
  onBlur(event: any) {
    event.target.value = this.timeFormat(event.target.value);
    const time = event.target.value.split(":");
    const hours = time[0];
    const minutes = time[1] || "0";

    if (
      hours.length !== 2 ||
      Number(hours) >= 24 ||
      minutes.length !== 2 ||
      Number(minutes) > 60
    ) {
      const defaultTime = new Date(
        new Date().setHours(Number(hours), Number(minutes))
      );

      this.timeValue = defaultTime;
      this.$emit("update:modelValue", defaultTime);
      this.$emit("selected", defaultTime);
    }
  }
  onClearDate() {
    this.$emit("clear", null);
  }
}
</script>
<style>
::placeholder {
  @apply font-montserrat text-sm;
}
</style>
