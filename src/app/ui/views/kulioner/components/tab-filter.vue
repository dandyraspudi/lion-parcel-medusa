<template>
  <div class="bg-white rounded-lg p-2">
    <div class="flex flex-row gap-x-2 justify-between">
      <div
        v-for="(filter, index) in this.filterOptions"
        :key="index.toString()"
        class="w-full cursor-pointer"
      >
        <div
          class="w-full rounded-lg p-2 text-14px font-semibold text-center"
          :class="`${modelValue === filter.value ? 'bg-red-lp-100 text-white border-0' : 'bg-white text-gray-lp-600 border border-gray-lp-1600'}`"
          @click="() => onSelectFilter(filter.value)"
        >
        {{ filter.label }} {{ filterCounter(filter.value) }}
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";

class Props {
  modelValue = prop<any>({
    required: true
  });
  summary = prop<any>({
    required: true
  });
}

@Options({
  emits: [
    "update:modelValue",
    "change"
  ]
})
export default class TabFilter extends Vue.with(Props) {
  
  filterOptions = [
    { label: "Semua", value: ""},
    { label: "Pesanan baru", value: "ORDWTC"},
    { label: "Diproses", value: "ORDPRC"},
    { label: "Perlu dikirim", value: "ORDBKD"},
    { label: "Dikirim", value: "ORDDLV"},
    { label: "Selesai", value: "ORDRCV"},
    { label: "Dibatalkan", value: "CNCWRF"}
  ]

  onSelectFilter(filter: string) {
    this.$emit("update:modelValue", filter);
    this.$emit("change", filter);
  }

  filterCounter(value: any) {
    const counter = value ? this.summary[value] : Object.values(this.summary).reduce((acc: any, curr: any) => acc + curr, 0)
    return `(${counter || 0})`
  }

}
</script>
