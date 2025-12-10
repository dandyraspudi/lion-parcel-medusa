<template>
  <div class="flex items-center">
    <Search
      id="filter-search"
      :onInput="onSearch"
      :onClear="clearSearch"
      :value="filter.search"
      class="w-1/4 mb-1 rounded-md"
      placeholder="Cari atau scan"
      isIconLeft
      isIconClearRight
    />

    <div class="flex items-center gap-2">
      <button
        v-for="(row, index) in filterDay"
        :key="index"
        @click="toggleActive(row.value)"
        class="rounded-md leading-tight px-2 align-middle font-semibold text-xs border h-10 w-16"
        :class="activeIndexes.includes(row.value) ? 'text-red-lp-100 font-semibold border-b-2 border-red-lp-100' : 'text-gray-lp-600 bg-white'"
      >
        {{ row.name }}
      </button>
    </div>
    <div class="w-1/4 ml-1">
      <TimeRangePicker
        id="filter-date-range-hanging-history"
        class="my-2"
        :placeholder="$t('placeholderDatePicker')"
        :default="$t('hari ini')"
        :startDate="filter.startDate"
        :endDate="filter.endDate"
        @select="setDateRange"
        :advanceStyle="{
          width: '490px'
        }"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { HistoryHangingIncomingFilterRequest } from "@/domain/entities/HangingIncoming";
import { Vue, Options } from "vue-class-component";
@Options({
  emits: ["filter"]
})
export default class FilterHistory extends Vue {
  filter = new HistoryHangingIncomingFilterRequest();
  get filterDay() {
    return [
      { name: "3 Hari", value: "3" },
      { name: "4 Hari", value: "4" },
      { name: "5 Hari", value: "5" },
      { name: "6 Hari", value: "6" },
      { name: ">7 Hari", value: "7" },
    ];
  }
  activeIndexes: string[] = [];
  toggleActive = (value: string) => {
    if (this.activeIndexes.includes(value)) {
      this.activeIndexes = this.activeIndexes.filter((i) => i !== value);
      this.filter.days = [...this.activeIndexes];
    } else {
      this.activeIndexes.push(value);
      this.filter.days = [...this.activeIndexes];
    }
    this.$emit("filter", this.filter);
  };

  onSearch(value: string) {
    this.filter.search = value;
    this.$emit("filter", this.filter);
  }
  clearSearch() {
    this.filter.search = "";
    this.$emit("filter", this.filter);
  }

  setDateRange([startDate, endDate]: string[]) {
    this.filter = new HistoryHangingIncomingFilterRequest({
      ...this.filter,
      startDate,
      endDate
    });
    startDate && endDate && this.$emit("filter", this.filter);
  }
}
</script>

<style scoped></style>
