<template>
  <div class="flex flex-row space-x-2 items-center">
    <p :class="`text-${fontSize}px font-${fontWeight} text-${textColor}`">
      {{ text }}
    </p>
    <div class="relative">
      <OverlayPanel ref="opTooltip" appendTo="body">
        <slot :hide="hide" />
        <div
          v-if="isTooltip"
          class="font-normal text-12px text-black-lp-300 font-montserrat"
          :style="`width: ${width}px`"
        >
          <div v-sanitize-html="description" />
        </div>
      </OverlayPanel>
      <div
        v-if="icon"
        @click="toggleTooltipHeader($event)"
        :class="
          `${text ? '' : 'mt-2'} ${
            disabled ? 'cursor-not-allowed' : 'cursor-pointer'
          }`
        "
      >
        <Icons :name="icon" class="w-5 text-gray-lp-600" />
      </div>
      <div
        v-else
        @mouseenter="toggleTooltipHeader($event)"
        @mouseleave="toggleTooltipHeader($event)"
        :class="`cursor-pointer ${adjustedPosition}`"
      >
        <Icons
          name="info"
          :class="
            `${
              isTooltip ? 'text-red-lp-100' : iconColor || 'text-gray-lp-600'
            } ${widthIcon}`
          "
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, prop } from "vue-class-component";

class Props {
  text = prop<string>({
    default: "",
    type: String
  });
  textColor = prop<string>({
    default: "black-lp-300",
    type: String
  });
  fontSize = prop<number>({
    default: 14,
    type: Number
  });
  fontWeight = prop<string>({
    default: "normal",
    type: String
  });
  description = prop<string>({
    default: "",
    type: String
  });
  icon = prop<string>({
    default: "",
    type: String
  });
  iconColor = prop<string>({
    default: "",
    type: String
  });
  width = prop<string>({
    default: "220",
    type: String
  });
  disabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  widthIcon = prop<string>({
    default: "w-5",
    type: String
  });
  adjustedPosition = prop<string>({
    default: "",
    type: String
  });
}
export default class TooltipV2 extends Vue.with(Props) {
  // tooltip
  isTooltip = false;
  toggleTooltipHeader(event: any) {
    if (!this.disabled) {
      this.isTooltip = !this.isTooltip;
      const refs: any = this.$refs;
      refs["opTooltip"].toggle(event);
    }
  }
  hide() {
    const refs: any = this.$refs;
    refs["opTooltip"]?.hide();
  }
}
</script>
