<template>
  <div
    class="px-6 py-4 pr-8 items-center grid grid-cols-3 gap-4 cursor-pointer border  rounded-lg relative"
    :class="
      `${isActive ? 'border-red-lp-1500 bg-red-lp-50' : 'border-gray-lp-400'}`
    "
    @click="onClick"
  >
    <div class="flex flex-row w-full items-center">
      <Icons :name="icon" class="w-6 text-gray-lp-600" />
      <div class="font-semibold flex ml-4">
        {{ type }}
        <span class="font-normal text-gray-lp-500">
          &nbsp;({{$t(isManual ? "Booking manual" : "Booking auto" )}})
        </span>
      </div>
    </div>
    <div class="w-full font-normal text-black-lp-300 flex flex-row capitalize">
      {{ origin }}
      <img
        src="@/app/ui/assets/svg/arrow-right-gray.svg"
        class="w-4 max-w-none mx-3"
        alt="arrow-right"
      />
      {{ destination }}
    </div>
    <div
      v-if="isManual && !isRecommended"
      class="w-full font-normal text-black-lp-300 flex flex-row capitalize"
    >
      {{ defaultRangeToday }}
    </div>

    <div
      v-if="isRecommended"
      class="text-center ellipsis-2 mt-1 absolute bottom-0 right-0"
    >
      <div
        class="bg-red-lp-100 text-white text-10px px-1 rounded-tl flex justify-center items-center gap-1"
        style="padding-top: 1px; padding-bottom: 1px"
      >
        <Icons name="star" class="w-3" />
        <span>Direkomendasikan</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { formatDateWithoutTime } from "@/app/infrastructures/misc/Utils";
import { Options, prop, Vue } from "vue-class-component";

class Props {
  icon = prop<string>({
    default: "",
    type: String
  });
  type = prop<string>({
    default: "",
    type: String
  });
  isManual = prop<boolean>({
    default: true,
    type: Boolean
  });
  origin = prop<string>({
    default: "",
    type: String
  });
  destination = prop<string>({
    default: "",
    type: String
  });
  isRecommended = prop<boolean>({
    default: false,
    type: Boolean
  });
  isActive = prop<boolean>({
    default: false,
    type: Boolean
  });
}
@Options({
  emits: "choose"
})
export default class CargoTypeCard extends Vue.with(Props) {
  onClick() {
    this.$emit("choose");
  }

  get defaultRangeToday() {
    const sevenDayAfterToday = new Date();
    sevenDayAfterToday.setDate(sevenDayAfterToday.getDate() + 6);
    return `${formatDateWithoutTime(new Date().toString())} -
     ${formatDateWithoutTime(new Date(sevenDayAfterToday).toString())}`;
  }
}
</script>
