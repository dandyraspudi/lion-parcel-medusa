<template>
  <div :class="`${!multipleBar ? 'h-6' : 'h-2'}`">
    <div
      role="progressbar"
      class="p-progressbar p-component p-progressbar-determinate"
      :style="`height: ${!multipleBar ? '8px' : '14px'}`"
      :aria-valuemin="0"
      :aria-valuenow="value"
      :aria-valuemax="100"
    >
      <div
        class="p-progressbar-value p-progressbar-value-animate"
        :style="`width: ${value}%; display: block; background: ${customColor}`"
      >
        <div v-if="multipleBar" class="text-10px text-white text-center">
          {{ realValue }}
        </div>
      </div>
    </div>
    <div class="flex flex-row justify-between" v-if="!multipleBar">
      <span class="text-gray-lp-800 text-12px">{{
        isFormatMoney ? formatMoney(startValue) : startValue
      }}</span>
      <span class="text-gray-lp-800 text-12px">{{
        isFormatMoney ? formatMoney(endValue) : endValue
      }}</span>
    </div>
  </div>
</template>
<script lang="ts">
import { Vue, prop, Options } from "vue-class-component";
import ProgressBar from "primevue/progressbar";
import { formatPriceRP } from "@/app/infrastructures/misc/Utils";

class Props {
  value = prop<number>({
    // actual progress
    type: Number,
    default: 0
  });
  realValue = prop<number>({
    type: Number,
    default: 0
  });
  startValue = prop<number>({
    type: Number,
    default: 0
  });
  endValue = prop<number>({
    type: Number,
    default: 0
  });
  isFormatMoney = prop<boolean>({
    type: Boolean,
    default: false
  });
  customColor = prop<string>({
    type: String,
    default: "#F05C72"
  });
  multipleBar = prop<boolean>({
    type: Boolean,
    default: false
  });
}

@Options({
  components: {
    ProgressBar
  }
})
export default class ProgressBars extends Vue.with(Props) {
  formatMoney(val: number) {
    return formatPriceRP(val);
  }
}
</script>
<style>
.p-progressbar {
  border: 0 none;
  background: #ebecf0;
  border-radius: 8px;
  height: 8px;
}
</style>
