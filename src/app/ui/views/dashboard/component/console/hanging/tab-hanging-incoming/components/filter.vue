<template>
  <div class="flex items-center gap-x-2">
    <div class="w-1/4 items-center relative mb-1">
      <Search
        id="filter-search"
        :onInput="onSearch"
        :onClear="clearSearch"
        :value="filter.search"
        class="w-full rounded-md"
        placeholder="Cari atau scan"
        isIconLeft
        isIconClearRight
      />
      <img
        class="absolute right-3 top-3.5 bottom-4"
        src="@/app/ui/assets/svg/ics_o_barcode.svg"
        alt="barcode"
      />
    </div>

    <div class="flex items-center gap-2 w-1/4">
      <button
        v-for="(row, index) in filterDay"
        :key="index"
        @click="toggleActive(row.value)"
        class="rounded-md leading-tight px-2 align-middle font-semibold text-xs border h-10 w-full"
        :class="activeIndexes.includes(row.value) ? 'text-red-lp-100 font-semibold border-b-2 border-red-lp-100' : 'text-gray-lp-600 bg-white'"
      >
        {{ row.name }}
      </button>
    </div>
    <div class="w-1/4">
      <Select
        :dataSelect="statusData"
        :onOpenSelect="() => onOpenStatus(true)"
        :onCloseSelect="() => onOpenStatus(false)"
        :onChooseSelect="onSelectStatus"
        :value="filter.existenceStatus"
        :isOpenMenu="statusSelect"
        placeholder="Status Keberadaan paket"
      />
    </div>
    <div class="w-1/4">
      <CustomDropdown
        v-model:isExpand="statusSelectFollow"
        :options="statusFollowUp"
        @select="onSelectStatusFollow"
        :placeholder="isHangingIncoming ? 'Status aktivitas' : 'Status Follow Up'"
        class="w-full"
        isCustomWidth
        :selectedItem="filter.statusFollowUp"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";

class Props {
  isHangingIncoming = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  emits: [
    "filter"
  ]
})
export default class Filter extends Vue.with(Props) {
  filter = {
    search: "",
    days: [] as string[],
    existenceStatus: "",
    statusFollowUp: { name: "", value: "" },
  };
  get filterDay() {
    return [
      { name: "3 Hari", value: "3" },
      { name: "4 Hari", value: "4" },
      { name: "5 Hari", value: "5" },
      { name: "6 Hari", value: "6" },
      { name: "≥7 Hari", value: "7" },
    ];
  }
  activeIndexes: string[] = [];
  toggleActive = (value: string) => {
    if (this.activeIndexes.includes(value)) {
      this.activeIndexes = this.activeIndexes.filter((i) => i !== value);
    } else {
      this.activeIndexes.push(value);
      this.filter.days = [...this.activeIndexes];
    }
    this.$emit("filter", { search: this.filter.search, days: this.activeIndexes, existenceStatus: this.filter.existenceStatus, statusFollowUp: this.filter.statusFollowUp.value });
  };
  statusSelect = false;
  onOpenStatus(value: boolean) {
    this.statusSelect = value;
  }

  onSelectStatus(_: string, value: string) {
    this.filter.existenceStatus = value;
    this.onOpenStatus(false);
    this.$emit("filter", { search: this.filter.search, days: this.activeIndexes, existenceStatus: this.filter.existenceStatus, statusFollowUp: this.filter.statusFollowUp.value });
  }
  statusSelectFollow = false;

  onSelectStatusFollow(value: any) {
    if (this.filter.statusFollowUp.name === value.name) {
      this.filter.statusFollowUp = { name: "", value: "" };
    } else {
      this.filter.statusFollowUp = value;
    }
    this.$emit("filter", { search: this.filter.search, days: this.activeIndexes, existenceStatus: this.filter.existenceStatus, statusFollowUp: this.filter.statusFollowUp.value });
  }

  statusData = [
    { name: "Semua", value: "" },
    { name: "Belum ditemukan", value: "belum_ditemukan" },
    { name: "Aktual Paket di Konsol", value: "ditemukan_konsol" },
    { name: "Aktual Paket di POS", value: "ditemukan_pos" },
  ];

  statusFollowUp = [
    { name: "Semua", value: "" },
    { name: this.isHangingIncoming ? "Belum Selesai" : "Belum Follow Up", value: "belum" },
    { name: this.isHangingIncoming ? "Sudah Selesai" : "Sudah Follow Up", value: "sudah" },
  ];

  onSearch(value: string) {
    this.$emit("filter", { search: value, days: this.activeIndexes, existenceStatus: this.filter.existenceStatus, statusFollowUp: this.filter.statusFollowUp.value });
  }

  clearSearch() {
    this.filter.search = "";
    this.$emit("filter", { search: this.filter.search, days: this.activeIndexes, existenceStatus: this.filter.existenceStatus, statusFollowUp: this.filter.statusFollowUp.value });
  }
}
</script>

<style scoped></style>
