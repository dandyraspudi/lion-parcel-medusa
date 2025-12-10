<template>
  <div class="flex flex-row items-center">
    <div class="flex flex-row">
      <div
        v-show="showDatePicker"
        class="bg-gray-lp-700 rounded-l-md text-black-lp-300 text-center border-r-0 border-gray-lp-400 border outline-none focus:shadow py-1.8 px-2.5"
        style="height:34px;margin-right:-1px"
      >
        <img src="../../assets/svg/calendar.svg" alt="calendar" />
      </div>
      <date-picker
        v-show="showDatePicker"
        @input="e => selectDate(e)"
        :type="type"
        :clearable="false"
        :disabled="disabledDate"
        :value="value"
        :placeholder="placeholder"
        :format="format"
      ></date-picker>
    </div>
    <div class="flex flex-row mb-3">
      <div
        class="bg-gray-lp-700 rounded-l-md text-black-lp-300 text-center border-r-0 border-gray-lp-400 border outline-none focus:shadow py-1.8 px-2.5 items-center"
        v-show="showTimePicker"
      >
        <img src="../../assets/svg/clock.svg" alt="clock" />
      </div>
      <date-picker
        v-show="showTimePicker"
        @input="e => selectTime(e)"
        type="time"
        :clearable="false"
        :minute-step="minuteStep"
        :disabled="disabledTime"
        :value="valueTime"
        :hour-options="hours"
        valueType="format"
        :placeholder="placeholderTime"
        :format="formatTime"
      ></date-picker>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { PropType } from "vue";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";

// REFERENCE https://github.com/mengxiong10/vue2-datepicker

@Options({
  props: {
    format: {
      default: "",
      type: String
    },
    formatTime: {
      default: "HH:mm",
      type: String
    },
    disabledDate: {
      default: false,
      type: Boolean
    },
    disabledTime: {
      default: false,
      type: Boolean
    },
    value: {
      default: "",
      type: Date
    },
    valueTime: {
      default: "",
      type: String
    },
    type: {
      default: "date",
      type: String
    },
    showDatePicker: {
      default: true,
      type: Boolean
    },
    showTimePicker: {
      default: false,
      type: Boolean
    },
    selectDate: {
      default: Function as PropType<() => void>,
      type: Function
    },
    selectTime: {
      default: Function as PropType<() => void>,
      type: Function
    },
    placeholder: {
      default: "Select Date",
      type: String
    },
    placeholderTime: {
      default: "HH:mm",
      type: String
    },
    // range per minute
    minuteStep: {
      default: 30,
      type: Number
    },
    // amount of hours
    hours: {
      default: Array.from({ length: 24 }).map((_, i) => i),
      type: Array
    }
  },
  name: "Pickers",
  components: {
    DatePicker
  }
})
export default class LpDatePicker extends Vue {}
</script>
