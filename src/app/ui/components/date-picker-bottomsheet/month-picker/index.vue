<template>
  <section class="relative cursor-pointer">
    <div class="input-wrapper" @click="onToggleMonthPicker">
      <slot />
    </div>
    <div
      v-show="isPickerOpen"
      class="bg-white border border-grayPensive absolute right rounded z-10 w-max shadow"
    >
      <div
        class="flex flex-row justify-between items-center border-b border-grayPensive p-0.5"
      >
        <button class="py-2 px-0.5 hover:bg-grayPensive" @click="onPrevYear">
          <img src="@/app/ui/assets/svg/ics_o_chevron_left.svg" alt="prev" />
        </button>
        <button
          class="flex flex-row items-center hover:bg-grayPensive p-2"
          @click="onChangeMode"
        >
          {{ yearLabel }}
        </button>
        <button class="py-2 px-0.5 hover:bg-grayPensive" @click="onNextYear">
          <img
            style="transform: rotate(180deg);"
            src="@/app/ui/assets/svg/ics_o_chevron_left.svg"
            alt="next"
          />
        </button>
      </div>
      <div class="grid grid-cols-3 gap-0.5 p-0.5">
        <template v-if="selectMode === 'month'">
          <button
            v-for="(month, index) of months"
            :key="index"
            class="box"
            :class="[decideMonthClass(index, currentYear)]"
            :disabled="decideMonthClass(index, currentYear) === 'disabled'"
            @click="() => onSelectMonth(index, currentYear)"
          >
            {{ month }}
          </button>
        </template>
        <template v-if="selectMode === 'year'">
          <button
            v-for="(year, index) of getYearList(currentYear)"
            :key="index"
            class="box"
            :class="decideYearClass(year)"
            @click="() => onSelectYear(year)"
          >
            {{ year }}
          </button>
        </template>
      </div>
    </div>
  </section>
</template>
<script lang="ts">
import { prop, Vue } from "vue-class-component";

class Props {
  value = prop<Date>({
    default: new Date(),
    type: Date
  });
  maxMonth = prop<Date | undefined>({
    default: undefined,
    type: Date
  });
  minMonth = prop<Date | undefined>({
    default: undefined,
    type: Date
  });
}

export default class MonthPicker extends Vue.with(Props) {
  months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ];

  selectMode: "month" | "year" = "month";
  currentYear = new Date().getFullYear();
  isPickerOpen = false;

  get yearLabel(): string {
    return this.selectMode === "year"
      ? `${this.getYearList(this.currentYear)[0]} - ${
          this.getYearList(this.currentYear)[7]
        }`
      : `${this.currentYear}`;
  }

  get dateValue(): Date {
    return new Date(this.value?.setDate(1));
  }

  public getYearList(year: number): number[] {
    return Array.from({ length: 12 }, (_x, i) => year - 8 + i);
  }

  public decideMonthClass(month: number, year: number): string | undefined {
    if (this.maxMonth) {
      if (this.maxMonth.getFullYear() < year) {
        return "disabled";
      }

      if (
        this.maxMonth.getFullYear() === year &&
        new Date().getMonth() < month
      ) {
        return "disabled";
      }
    }

    if (
      this.dateValue.getMonth() === month &&
      this.currentYear === this.dateValue.getFullYear()
    ) {
      return "selected";
    }
  }

  public decideYearClass(year: number): string | undefined {
    if (this.maxMonth) {
      if (this.maxMonth.getFullYear() < year) {
        return "disabled";
      }
    }

    if (this.dateValue.getFullYear() === year) {
      return "selected";
    }
  }

  public onPrevYear(): void {
    if (this.selectMode === "year") {
      this.currentYear = this.getYearList(this.currentYear)[0] - 4;
    } else {
      this.currentYear--;
    }
  }

  public onNextYear(): void {
    if (this.selectMode === "year") {
      this.currentYear = this.getYearList(this.currentYear)[8] + 12;
    } else {
      this.currentYear++;
    }
  }

  public onChangeMode(): void {
    if (this.selectMode === "month") {
      this.selectMode = "year";
    } else {
      this.selectMode = "month";
    }
  }

  public onSelectYear(year: number): void {
    this.currentYear = year;
    this.selectMode = "month";
  }

  public onSelectMonth(month: number, year: number): void {
    const tempDate = new Date(new Date().setHours(0, 0, 0, 0));
    tempDate.setDate(1);
    this.$emit("input", new Date(tempDate.setFullYear(year, month)));
    this.isPickerOpen = false;
  }

  public onToggleMonthPicker(): void {
    this.isPickerOpen = !this.isPickerOpen;
  }
}
</script>
<style scoped>
button:disabled {
  @apply cursor-not-allowed;
}

.box {
  @apply text-center text-sm border border-gray-lp-400 rounded p-2 w-12;
}

.box:not(.disabled):hover {
  @apply bg-red-lp-200 text-white;
}

.box.selected {
  @apply bg-red-lp-200 text-white;
}

.box.disabled {
  @apply text-gray-lp-600;
}
</style>
