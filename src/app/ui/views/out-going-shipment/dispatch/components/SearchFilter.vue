<template>
  <div class="flex justify-between items-center w-full">
    <div class="flex gap-2.5 items-center justify-start">
      <Search
        class="w-full mr-0"
        style="margin-right: 0; width: 230px;"
        placeholder="No. Shipment/STT/DEM"
        :value="searchValue"
        :onInput="onSearch"
        :onClear="onClearSearch"
      />
    </div>
    <div class="flex gap-2 items-center">
      <CourierShuttleSelector
        v-model:selectedItem="selectedCourierShuttle"
        @courierShuttleChange="handleCourierShuttleChange"
        class="w-64"
      />
      <lp-button
        title="Proses"
        text-color="white"
        :disabled="disabled"
        @click="onProcess"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { OptionsClass } from "@/domain/entities/MainApp";
import CourierShuttleSelector from "./CourierShuttleSelector.vue";
import { CategorizedItem } from "@/app/ui/components/categorized-selector/index.vue";

class Props {
  searchValue = prop<string>({ default: "" });
  disabled = prop<boolean>({ default: true });
}

@Options({
  emits: ["search", "clearSearch", "process"],
  components: {
    CourierShuttleSelector
  }
})
export default class SearchFilter extends Vue.with(Props) {
  selectedCourierShuttle: CategorizedItem | null = null;

  onSearch(val: string) {
    this.$emit("search", val);
  }

  onClearSearch() {
    this.$emit("clearSearch");
  }

  onProcess() {
    this.$emit("process");
  }

  handleCourierShuttleChange(item: CategorizedItem) {
    this.selectedCourierShuttle = item;
    this.$emit("courierShuttleChange", item);
  }
}
</script>
