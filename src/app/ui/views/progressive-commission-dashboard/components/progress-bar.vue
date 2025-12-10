<template>
  <div>
    <Card rounded="2xl" :isShadow="false">
      <div class="flex flex-row">
        <div
          class="w-9/12 p-6 overflow-x-scroll whitespace-nowrap frame"
          ref="horizontalScrollContainer"
        >
          <div
            class="flex flex-rowtext-gray-lp-300 pb-1"
            style="font-size: 24px;"
          >
            <p>
              Total pendapatan bulan ini
              <strong>{{ formatPrice(currentTotal) }}</strong>
            </p>
            <div
              class="
                ml-5
                rounded-xl
                pxpreview
                serial-3
                text-shadow text-14px
                font-medium
                text-white
                px-3
                mb-3
                bg-red-lp-300
                text-shadow-active
              "
              style="border: 0.5px solid #000000"
            >
              Tambahan
              {{ progress[progress.length - 1]?.commissionTierAmount }}%
            </div>
          </div>
          <div class="flex flex-row text-xl text-gray-lp-300 relative">
            <div
              v-for="(step, index) of steps"
              :key="`${index}`"
              style="width: 160px; flex-shrink: 0; line-height: initial"
              class="flex flex-row w-full relative"
            >
              <div
                class="
                  w-6
                  h-6
                  rounded-full
                  flex
                  items-center
                  justify-center
                  z-20
                  cursor-pointer
                "
              >
                <div
                  class="w-6 h-6 rounded-full items-center flex justify-center"
                  :class="
                    `${
                      checkProgressAndScroll(
                        index,
                        steps.length,
                        progress[index]
                      )
                        ? 'bg-red-lp-300'
                        : 'bg-gray-lp-600'
                    }`
                  "
                >
                  <Icons
                    :name="progress[index] ? 'check' : 'lock'"
                    color="white"
                    width="12px"
                  />
                </div>
              </div>
              <div
                class="mt-8 absolute"
                style="font-size: 12px;"
                :class="
                  progress[index]
                    ? 'font-bold text-gray-lp-300'
                    : 'text-gray-lp-600'
                "
              >
                <p>Tambahan {{ step.bonus }}%</p>
              </div>
              <div
                v-if="index < steps.length - 1"
                :class="`bg-gray-lp-1300 w-full absolute mt-2 ml-1`"
              >
                <div
                  :class="
                    `${
                      progress[index] ? 'bg-red-lp-300' : 'bg-gray-lp-1300'
                    } rounded-full`
                  "
                  :style="
                    `width: ${
                      progress[index] && progress[index + 1] ? '100%' : `0%`
                    };height: 10px`
                  "
                />
              </div>
            </div>
          </div>
          <div class="flex text-gray-lp-800 mt-10" style="font-size: 14px;">
            <p>
              Ayo tingkatkan pendapatan! Anda agar lebih cuan tiap bulannya!
            </p>
          </div>
          <div class="flex" style="margin-top: 10px">
            <div
              class="
                flex
                text-sm text-gray-lp-800
                bg-red-lp-1100
                p-2
                rounded-lg
              "
            >
              <Icons name="clock" color="#e40101" width="18px" />
              <p
                class="ml-2 font-bold text-red-lp-1200"
                style="font-size: 12px;"
              >
                Tersisa {{ countDown }} hari lagi untuk bulan ini
              </p>
            </div>
          </div>
        </div>
        <div class="w-3/12 relative pt-8 pr-2">
          <img
            :src="
              require(`@/app/ui/assets/images/progressive-commission/progress-commission.png`)
            "
            alt="progress-commission"
            class="bottom-0 right-0 m-auto"
          />
        </div>
      </div>
    </Card>
  </div>
</template>

<script lang="ts">
import { Vue, prop, Options } from "vue-class-component";
import { formatPrice } from "@/app/infrastructures/misc/Utils";
import debounce from "lodash/debounce";

class Props {
  steps = prop<any[]>({
    type: Array,
    default: () => []
  });
  progress = prop<any[]>({
    type: Array,
    default: () => []
  });
  currentTotal = prop<number>({
    type: Number,
    default: 0
  });
}

@Options({})
export default class ProgressBar extends Vue.with(Props) {
  formatPrice(val: number) {
    return formatPrice(val);
  }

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
  checkProgressAndScroll(index: number, total: number, progress: number) {
    if (progress) {
      const percent = index / (total - 1);
      this.debounceScroll(percent);
    }
    return progress;
  }

  get countDown() {
    const dateToday = new Date();
    const lastDayOfMonth = new Date(
      dateToday.getFullYear(),
      dateToday.getMonth() + 1,
      0
    ).getDate();
    const daysUntilEndOfMonth = lastDayOfMonth - dateToday.getDate();
    return daysUntilEndOfMonth;
  }
}
</script>

<style scoped>
.text-shadow-active {
  text-shadow: 1px 1px 0px #000000, 2px 2px 0px #ad0020;
  box-sizing: border-box;
  box-shadow: 2px 2px 0px #000000;
}
.frame {
  overflow-x: scroll;
  margin-left: 10px;
}

.frame::-webkit-scrollbar {
  -webkit-appearance: none;
}

.frame::-webkit-scrollbar-thumb {
  background: #a7a8aa;
  border-radius: 5px;
}

.frame::-webkit-scrollbar:horizontal {
  height: 5px;
}
</style>
