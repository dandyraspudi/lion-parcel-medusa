<template>
  <div class="relative flex w-full">
    <div
      class="flex w-full overflow-x-auto scroll pb-2"
      ref="horizontalScrollContainer"
    >
      <div
        v-for="(step, index) of steps"
        :key="`${index}`"
        class="flex flex-col items-center justify-center whitespace-nowrap px-1.5 relative"
        style="width: 115px; flex-shrink: 0; line-height: initial;"
        :style="`${index > 0 ? 'margin-left: 118px' : ''}`"
      >
        <!-- chip -->
        <div
          class="rounded-xl pxpreview serial-3 text-shadow text-16px font-medium text-white px-3 mb-3"
          :class="
            progress >= step.progress
              ? 'bg-red-lp-300 text-shadow-active'
              : 'bg-gray-lp-600 text-shadow-secondary'
          "
          :style="
            progress >= step.progress
              ? 'border: 0.5px solid #000000;'
              : 'border: 0.3px solid #000000;'
          "
        >
          {{ step.chip }}
        </div>
        <!-- dots -->
        <div
          v-if="index < steps.length - 1"
          class="absolute flex"
          style="top: 47.5px; left: 52.5px;"
        >
          <div
            v-for="(dots, index) in 4"
            :key="`${index}`"
            class="rounded-md w-2 bg-gray-lp-600"
            style="height: 0.3rem; flex-shrink: 0; margin-left: 42px"
          ></div>
        </div>
        <!-- red progress -->
        <div
          v-if="index < steps.length - 1"
          class="absolute bg-red-lp-300 border border-black rounded-md"
          style="top: 46px; left: 52px; height: 0.5rem;"
          :style="
            `width: calc(245px * ${
              progress < steps[index + 1].progress
                ? `${(Math.round(
                    ((progress - step.progress) /
                      (steps[index + 1].progress - step.progress) /
                      2) *
                      10
                  ) *
                    2) /
                    10} + 5px`
                : '1'
            })`
          "
        ></div>
        <!-- milestone dot -->
        <div
          class="w-6 h-6 rounded-full flex items-center justify-center z-20 cursor-pointer"
          :class="
            progress >= step.progress
              ? 'bg-white border border-black'
              : 'bg-trasparent'
          "
          v-tooltip.bottom="
            `<span style='font-weight: 500'>${step.tooltip}</span>`
          "
        >
          <div
            class="w-4 h-4 rounded-full"
            :class="
              checkProgressAndScroll(
                index,
                steps.length,
                progress,
                step.progress
              )
                ? 'bg-red-lp-300 border border-black'
                : 'bg-gray-lp-600 border-2 border-gray-lp-600'
            "
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, prop, Options } from "vue-class-component";
import debounce from "lodash/debounce";

class Props {
  steps = prop<
    {
      chip: string; // chip title
      tooltip: string; // tooltip milestone
      progress: number; // milestone progress
    }[]
  >({
    type: Array,
    default: () => []
  });
  progress = prop<number>({
    // actual progress
    type: Number,
    default: 0
  });
}

@Options({})
export default class StepProgressBar extends Vue.with(Props) {
  container: any = null;
  mounted() {
    this.container = this.$refs.horizontalScrollContainer;
  }

  debounceScroll = debounce((percent: number) => {
    this.container?.scroll({
      left:
        (this.container.scrollWidth - this.container.offsetWidth) * percent +
        (600 * percent - 310),
      behavior: "smooth"
    });
  }, 300);
  checkProgressAndScroll(
    index: number,
    total: number,
    progress: number,
    step: number
  ) {
    if (progress >= step) {
      const percent = index / (total - 1);
      this.debounceScroll(percent);
    }
    return progress >= step;
  }
}
</script>

<style scoped>
.scroll::-webkit-scrollbar {
  background: transparent;
  height: 7px;
}

.scroll::-webkit-scrollbar-thumb {
  background: #d4d5d8;
  @apply rounded-lg;
}

.text-shadow-active {
  text-shadow: 1px 1px 0px #000000, 2px 2px 0px #ad0020;
  box-sizing: border-box;
  box-shadow: 2px 2px 0px #000000;
}
.text-shadow-secondary {
  text-shadow: 1px 1px 0px #000000, 2px 2px 0px #78787a;
  box-sizing: border-box;
  box-shadow: 2px 2px 0px #000000;
}
</style>
