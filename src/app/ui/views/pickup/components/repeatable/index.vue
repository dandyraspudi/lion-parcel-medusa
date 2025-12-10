<template>
  <div>
    <card>
      <div class="flex">
        <div
          class="flex text-14px font-semibold text-gray-lp-300 px-4 py-4 items-center"
        >
          Pengulangan setiap
        </div>
        <div
          class="px-4 py-4 flex items-center relative cursor-pointer"
          @click="showMenu"
        >
          <div
            class="flex px-4 py-2 text-14px text-gray-lp-300 rounded-md bg-gray-lp-1000"
          >
            <div>{{ interval }} Minggu</div>
            <div class="pl-1">
              <Icons
                :name="isMenu ? 'chevron-up' : 'chevron-down'"
                class="text-gray-lp-600 w-5 h-auto"
              />
            </div>
          </div>

          <div
            v-if="isMenu"
            class="absolute left-5 top-12 mt-3 bg-white rounded-md w-200px border border-gray-lp-400 px-4 pt-4 text-14px text-gray-lp-300"
          >
            <div
              v-for="(week, index) in optionWeeks"
              :key="index"
              class="pb-2 cursor-pointer"
              @click="selectWeek(week.value)"
            >
              {{ week.name }}
            </div>
          </div>
        </div>
      </div>

      <div class="flex">
        <div
          class="flex text-14px font-semibold text-gray-lp-300 px-4 py-4 items-center"
        >
          Ulangi setiap
        </div>
      </div>

      <div class="flex gap-3 px-4 mb-4">
        <div
          v-for="(day, index) in daysGetter"
          :key="index"
          :class="`${
            day.status
              ? 'bg-red-lp-100 text-white'
              : 'border border-gray-lp-1000 text-gray-lp-300'
          } rounded-full px-4 py-1 text-10px xl:text-14px xxl:text-14px cursor-pointer`"
          @click="setday(index)"
        >
          {{ day.name }}
        </div>
      </div>
    </card>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";

class Props {
  intervalValue = prop<number>({
    default: 1,
    required: true,
    type: Number
  });
  daysValue = prop<string[]>({
    default: [],
    required: true,
    type: Array
  });
}

@Options({
  emits: ["setInterval", "setDays"]
})
export default class Repetable extends Vue.with(Props) {
  optionWeeks = [
    {
      name: "1 Minggu",
      value: 1,
    },
    {
      name: "2 Minggu",
      value: 2,
    },
  ];

  isMenu = false;
  showMenu() {
    this.isMenu = !this.isMenu;
  }

  selectWeek(value: number) {
    this.interval = value;
  }

  days = [
    {
      name: "Senin",
      value: "monday",
      status: false,
    },
    {
      name: "Selasa",
      value: "tuesday",
      status: false,
    },
    {
      name: "Rabu",
      value: "wednesday",
      status: false,
    },
    {
      name: "Kamis",
      value: "thursday",
      status: false,
    },
    {
      name: "Jumat",
      value: "friday",
      status: false,
    },
    {
      name: "Sabtu",
      value: "saturday",
      status: false,
    },
    {
      name: "Minggu",
      value: "sunday",
      status: false,
    },
  ];

  get daysGetter() {
    const mappedDays = this.days.map(day => {
      return {
        ...day,
        status: this.daysValue.includes(day.value)
      };
    });

    this.days = mappedDays;
    return this.days;
  }

  get interval() {
    return this.intervalValue
  }

  set interval(val) {
    this.$emit("setInterval", val);
  }

  setday(index: number) {
    if (this.days[index].status) {
      this.days[index].status = false;
    } else {
      this.days[index].status = true;
    }

    const daysSelected = this.days.filter((item: any) => item.status);
    const daysFiltered = daysSelected.map((item: any) => item.value)
    this.$emit("setDays", daysFiltered)
  }
}
</script>
