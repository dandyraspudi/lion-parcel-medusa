<template>
  <div class="flex rounded-lg gap-x-4">
    <div class="flex">
      <p class="text-14px font-normal text-gray-lp-800">Total STT/koli</p>
      <p class="ml-4 text-14px font-semibold text-black-lp-100">
        {{ totalStt }}/{{ totalPieces }}
      </p>
    </div>
    <div style="width: 1px; background: #D4D5D8;" class="h-auto" />
    <div class="flex">
      <p class="text-14px font-normal text-gray-lp-800">Berat</p>
      <p class="ml-4 text-14px font-semibold text-black-lp-100">
        {{ totalWeight }} kg
      </p>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, prop } from "vue-class-component";

class Props {
  totalStt = prop<number>({ default: 0 });
  totalPieces = prop<number>({ default: 0 });
  totalWeight = prop<string>({ default: "0" });
}

export default class SummaryInfo extends Vue.with(Props) {}
</script>
