<template>
  <div
    class="relative"
    v-click-outside="
      (e) => {
        if (isMenu) {
          e.preventDefault();
          showMenu();
        }
      }
    "
  >
    <div @click="showMenu" class="flex flex-row cursor-pointer">
      <div
        class="flex justify-center bg-gray-lp-700 rounded-l-md text-black-lp-300 text-center border-r-0 border-gray-lp-400 border outline-none focus:shadow py-2.5 px-3"
      >
        <img src="@/app/ui/assets/svg/clock.svg" class="w-6 max-w-none" alt="clock" />
      </div>
      <div
        class="py-2.5 px-3 rounded border focus:outline-none focus:shadow w-full flex flex-row justify-between"
      >
        <div>
          <p v-if="!value" class="text-14px font-normal text-gray-lp-600">
            {{ placeholder }}
          </p>
          <p v-else class="text-14px font-normal text-gray-lp-300">
            {{ value }}
          </p>
        </div>
        <div
          v-if="value"
          class="flex items-center"
          style="cursor: pointer"
          @click="onClear"
        >
          <Icons name="icon-x" width="24" height="24" class="w-4 text-gray-lp-600" />
        </div>
      </div>
    </div>
    <div
      v-if="isMenu"
      class="absolute mt-1 z-30 bg-white w-50 rounded-lg border border-gray-lp-400 p-4 text-14px text-gray-lp-300 right-0"
      :class="[{ 'dropdown-above': isAbove }]"
    >
      <div class="flex flex-col h-350px">
        <p class="text-gray-lp-300 text-14px font-semibold font-montserrat">
          {{ titlePickup }}
        </p>

        <div
          style="height: 350px"
          class="relative overflow-y-auto scroll border border-gray-lp-400 mt-4 rounded-lg pb-2 pt-2"
        >
          <div
            v-for="(key, index) in times"
            :key="key"
            @click="onSelectTime(key)"
            :class="`flex items-center justify-center hover:bg-gray-lp-700 w-full pt-3 cursor-pointer ${
              isSelected() === index && value ? 'bg-gray-lp-700' : ''
            }`"
          >
            <div>
              <p
                :class="`font-normal font-montserrat ${
                  isSelected() === index && value ? 'text-red-lp-100' : 'text-gray-lp-300'
                } text-16px mb-4 cursor-pointer w-full`"
              >
                {{ key }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";

class Props {
  disabled = prop<boolean>({
    default: false,
    type: Boolean,
  });
  placeholder = prop<string>({
    default: "",
    type: String,
  });
  titlePickup = prop<string>({
    default: "Pilih jam Pick Up",
    type: String,
  });
  interval = prop<number>({
    default: 60,
    type: Number,
  });
  modelValue = prop<any>({
    required: true,
  });
  maxHeight = prop<number>({
    default: 300,
    required: false
  })
}
@Options({
  emits: ["onSelect", "onRemove"],
})
export default class TimeRangePickerV2 extends Vue.with(Props) {
  isMenu = false;
  times: any = [];
  optimizedHeight = this.maxHeight;
  preferredOpenDirection = "below";

  get value() {
    return this.modelValue;
  }

  set value(val) {
    this.$emit("update:modelValue", val);
  }

  mounted() {
    this.onSetItems();
  }

  onSelectTime(item: any) {
    this.value = item;
    this.$emit("onSelect");
    if (this.value) this.showMenu();
  }

  onClear() {
    this.value = "";
    this.$emit("onRemove");
  }

  onSetItems() {
    const result = [];
    for (let i = 0; i <= 60 * 24; i += this.interval) {
      const hours = Math.floor(i / 60);
      const minutes = i % 60;
      result.push(
        `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`
      );
    }
    this.times = result.slice(0, -1);
  }
  showMenu() {
    this.isMenu = !this.isMenu;
    if (this.isMenu) {
      this.adjustPosition();
    }
  }

  isSelected() {
    return this.times.findIndex((element: any) => element === this.value);
  }

  private adjustPosition(): void {
    if (typeof window === "undefined") return;

    const spaceAbove = this.$el.getBoundingClientRect().top;
    const spaceBelow =
      window.innerHeight - this.$el.getBoundingClientRect().bottom;
    const hasEnoughSpaceBelow = spaceBelow > this.maxHeight;

    if (hasEnoughSpaceBelow || spaceBelow > spaceAbove) {
      this.preferredOpenDirection = "below";
      this.optimizedHeight = Math.min(spaceBelow - 40, this.maxHeight);
    } else {
      this.preferredOpenDirection = "above";
      this.optimizedHeight = Math.min(spaceAbove - 40, this.maxHeight);
    }
  }

  get isAbove() {
    return this.preferredOpenDirection === "above";
  }
}
</script>
<style>
.scroll::-webkit-scrollbar {
  background: transparent;
  width: 4px;
  left: -10px;
}
.scroll::-webkit-scrollbar-track {
  background: transparent;
}
.scroll::-webkit-scrollbar-thumb {
  width: 3px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.scroll::-webkit-scrollbar-corner {
  background-color: transparent;
}

.bg-pickup-time {
  background-color: white;
}

.bg-pickup-time:hover {
  background-color: #d4d5d8;
}

.dropdown-above {
  @apply shadow-xl;

  bottom: 50px;
  box-shadow: 0px -4px 8px 0px #1a142126;
}
</style>
