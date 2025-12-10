<template>
  <div
    :class="
      `flex flex-col ${border} ${backgroundColor} ${borderColor} ${rounded}`
    "
  >
    <div v-if="startDate && endDate" class="flex justify-end w-full">
      <div
        :class="
          `flex flex-row items-center space-x-2 max-w-max py-1 px-2 text-12px bg-gray-lp-700 text-red-lp-400 ${styleTimer}`
        "
      >
        <Icons name="timer" class="h-4" />
        <h3 v-if="isCountdown">
          sisa waktu
          <span
            :class="
              `${
                this.time.hours === 0 && this.time.minutes === 0
                  ? ''
                  : 'font-bold'
              }`
            "
            >{{ timer }}</span
          >
        </h3>
        <h3 class="text-12px font-medium">
          Maksimal Pukul
          <span :class="{ 'font-bold': maxTime }">
            {{ !loading && maxTime ? maxTime : "-- : --" }}
          </span>
        </h3>
      </div>
    </div>
    <div
      :class="`flex flex-row px-6 space-x-4 leading-tight`"
      :style="
        `${
          startDate && endDate
            ? 'padding-bottom: 15px;'
            : 'padding-bottom: 15px; padding-top: 15px;'
        }`
      "
    >
      <div v-if="icon" class="h-full items-center flex">
        <div :class="`${backgroundColorIcon} rounded-full p-3 flex max-w-max`">
          <Icons :name="icon" class="text-white h-5" fill />
        </div>
      </div>
      <div class="flex flex-col justify-start leading-tight">
        <p v-if="loading" class="flex justify-start max-w-max">
          <Spinner class="loader" style="height: 35px;" color="#EBECF0" />
        </p>
        <p v-else class="font-bold text-20px text-black-lp-300">
          {{ formatPriceWithoutCurrency(totalStt) }}
        </p>
        <div class="flex flex-row items-center">
          <p class="text-12px text-gray-lp-800">{{ title }}</p>
          <div class="h-full">
            <DashboardOptions :data="data" :disabled="!totalStt" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import {
  countdownTimer,
  formatDate,
  formatPriceWithoutCurrency
} from "@/app/infrastructures/misc/Utils";
import DashboardOptions from "./dashboard-options.vue";

class Props {
  loading = prop<boolean>({
    default: false,
    type: Boolean
  });
  title = prop<string>({
    default: "",
    type: String
  });
  icon = prop<string>({
    default: "",
    type: String
  });
  startDate = prop<string>({
    default: "",
    type: String
  });
  endDate = prop<string>({
    default: "",
    type: String
  });
  backgroundColor = prop<string>({
    default: "",
    type: String
  });
  border = prop<string>({
    default: "",
    type: String
  });
  borderColor = prop<string>({
    default: "border-gray-lp-400",
    type: String
  });
  backgroundColorIcon = prop<string>({
    default: "",
    type: String
  });
  iconColor = prop<string>({
    default: "white",
    type: String
  });
  rounded = prop<string>({
    default: "",
    type: String
  });
  styleTimer = prop<string>({
    default: "",
    type: String
  });
  totalStt = prop<number>({
    default: 0,
    type: Number
  });
  data = prop<any>({
    default: {},
    type: Object
  });
  isCountdown = prop<boolean>({
    default: false
  });
}
@Options({
  components: { DashboardOptions },
  watch: {
    data() {
      if (this.startDate && this.endDate) {
        countdownTimer({
          startDate: this.startDate,
          endDate: this.endDate,
          format: "hh : mm",
          callback: this.setCountdownTimer
        });
      }
    }
  }
})
export default class CardConsole extends Vue.with(Props) {
  timer = "";
  setCountdownTimer(value: string) {
    this.timer = value;
  }

  mounted() {
    if (this.startDate && this.endDate) {
      if (this.isCountdown) {
        countdownTimer({
          startDate: this.startDate,
          endDate: this.endDate,
          format: "hh : mm",
          callback: this.setCountdownTimer
        });
      } else {
        this.setTimezone();
      }
    }
  }

  get time() {
    const getTime = this.timer.replace(/[\D]/g, "");
    return {
      hours: Number(getTime?.slice(0, getTime.length - 2)),
      minutes: Number(getTime?.slice(-2))
    };
  }
  get stylesTimer() {
    let style = "";
    if (this.time.hours === 0 && this.time.minutes === 0) {
      style = "bg-gray-lp-400 text-black-lp-300";
    } else if (this.time.hours < 1) {
      style = "bg-red-lp-1100 text-red-lp-1000";
    } else if (this.time.hours < 2) {
      style = "bg-yellow-lp-400 text-yellow-lp-800";
    } else {
      style = "bg-green-lp-500 text-green-lp-400";
    }
    return `${this.styleTimer} ${style}`;
  }

  formatPriceWithoutCurrency(value: number) {
    return formatPriceWithoutCurrency(value);
  }
  maxTime = "";
  setTimezone() {
    this.maxTime = "";
    if (
      new Date() > new Date(this.startDate) &&
      new Date() <= new Date(this.endDate) &&
      !this.endDate?.match(/0001-01-01T00:00:00/)
    ) {
      this.maxTime = formatDate(this.endDate, "HH:mm");
    }
  }
}
</script>
