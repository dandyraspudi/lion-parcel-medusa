<template>
  <div
    :class="ableToClick ? 'cursor-pointer' : ''"
    class="text-gray-lp-800 font-medium text-12px"
    @mouseover="onHover"
    @mouseleave="onLeaveHover"
    @click="$emit('click')"
  >
    <div :style="styleCard" :class="classContainer">
      <div
        :class="
          `flex flex-nowrap whitespace-nowrap items-center  text-14px text-black-lp-300 ${classTitle}`
        "
      >
        <bullet-point
          v-if="color && point"
          :style="`color:${color}`"
          class="w-2 mr-3"
        />
        {{ title }}
        <TooltipV2
          v-if="tooltipTitle"
          widthIcon="w-4"
          :description="tooltipTitle"
        />
      </div>
      <div v-if="loading">
        <Skeleton class="mt-2" height="1rem" />
        <Skeleton class="mt-2" height="1rem" />
      </div>
      <div v-else>
        <div
          class="my-1 text-20px whitespace-nowrap font-semibold"
          :class="colorValue"
          :style="styleText"
        >
          <div class="flex flex-wrap items-center gap-2">
            <span
              v-if="isValueCurrency"
              :class="`font-medium align-top ${classValue}`"
              >Rp</span
            >
            {{ formattedValue }}
            <slot name="suffix" />
          </div>
        </div>
        <slot />
        <div
          v-if="subValue"
          class="mt-2 text-gray-lp-300 text-12px font-medium"
        >
          {{ formattedSubValue }} Resi
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { formatPriceWithoutCurrency } from "@/app/infrastructures/misc/Utils";
import BulletPoint from "@/app/ui/components/icons/modules/bullet-point.vue";
class Props {
  title = prop<string>({
    default: "",
    type: String
  });
  classTitle = prop<string>({
    default: "font-semibold",
    type: String
  });
  value = prop<number>({
    default: 0,
    type: Number
  });
  subValue = prop<number>({
    default: 0,
    type: Number
  });
  tooltipTitle = prop<string>({
    default: "",
    type: String
  });
  loading = prop<boolean>({
    default: false,
    type: Boolean
  });
  colorValue = prop<string>({
    default: "text-gray-lp-300",
    type: String
  });
  isValueCurrency = prop<boolean>({
    default: false,
    type: Boolean
  });
  color = prop<string>({
    default: "",
    type: String
  });
  classContainer = prop<string>({
    default: "py-4",
    type: String
  });
  classValue = prop<string>({
    default: "text-12px",
    type: String
  });
  ableToClick = prop<boolean>({
    default: false,
    type: Boolean
  });
  point = prop<boolean>({
    default: true,
    type: Boolean
  });
}
@Options({
  emits: ["click"],
  components: { BulletPoint }
})
export default class DetailStatusCardDashboardClient extends Vue.with(Props) {
  get formattedValue() {
    return formatPriceWithoutCurrency(this.value);
  }
  get formattedSubValue() {
    return formatPriceWithoutCurrency(this.subValue);
  }

  styleText: any = "";
  styleCard: any = "";
  onHover() {
    if (!this.ableToClick) return;
    this.styleText = {
      color: this.color
    };
    this.styleCard = {
      backgroundColor: "#F5F5F5",
      paddingLeft: "1rem",
      paddingRight: "1rem"
    };
  }
  onLeaveHover() {
    this.styleText = "";
    this.styleCard = "";
  }
}
</script>
