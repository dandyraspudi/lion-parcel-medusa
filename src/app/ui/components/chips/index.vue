<template>
  <div class="flex">
    <div
      :class="
      `text-${textSize}px ${padding} text-${
          textColor.includes('text-')
            ? textColor.replace('text-', '')
            : textColor
        } bg-${
          color.includes('bg-')
            ? color.replace('bg-', '')
            : disabled
            ? 'gray-lp-600'
            : color
        } ${rounded ? 'rounded-full' : 'rounded'} ${
          shadow ? 'border border-black' : ''
        } font-${weight} ${border ? `border border-${borderColor}` : ''}`
      "
      :style="`${shadow ? 'box-shadow: 2px 2px 0px #000000;' : ''}`"
    >
      <slot>
        <div class="flex flex-row items-center space-x-1">
          <img
            v-if="iconLeft"
            :src="require(`@/app/ui/assets/svg/${iconLeft}.svg`)"
            class="w-5"
            alt="iconLeft"
          />
          <div
            :class="textTransform"
            :style="
              `${
                shadow
                  ? disabled
                    ? 'text-shadow: 1px 1px 0px #000000, 2px 2px 0px #78787A;'
                    : 'text-shadow: 1px 1px 0px #000000, 2px 2px 0px #AD0020;'
                  : ''
              }`
            "
          >
            {{ label }}
          </div>
          <img
            v-if="icon"
            :src="require(`@/app/ui/assets/svg/${icon}.svg`)"
            class="w-5"
            alt="icon"
          />
        </div>
      </slot>
    </div>
  </div>
</template>

<script lang="ts">
import { prop, Vue } from "vue-class-component";

class Props {
  label = prop<string>({
    default: "",
    type: String
  });
  color = prop<string>({
    default: "gray-lp-200",
    type: String
  });
  textColor = prop<string>({
    default: "black-lp-300",
    type: String
  });
  textSize = prop<number>({
    default: 12,
    type: Number
  });
  weight = prop<string>({
    default: "normal",
    type: String
  });
  icon = prop<string>({
    default: "",
    type: String
  });
  iconLeft = prop<string>({
    default: "",
    type: String
  });
  rounded = prop<boolean>({
    default: false,
    type: Boolean
  });
  shadow = prop<boolean>({
    default: false,
    type: Boolean
  });
  disabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  padding = prop<string>({
    default: "px-2 py-0",
    type: String
  });
  border = prop<boolean>({
    default: false,
    type: Boolean
  });
  borderColor = prop<string>({
    default: "yellow-lp-500",
    type: String
  });
  textTransform = prop<string>({
    default: "capitalize",
    type: String
  });
}
export default class Chips extends Vue.with(Props) {}
</script>
