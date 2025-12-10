<template>
  <div :class="`${isWidthFull ? 'w-full' : ''} font-medium text-12px xxl:text-14px group`">
    <button
      :id="id"
      type="submit"
      :class="
        `${isWidthFull ? 'w-full' : ''} ${
          rounded ? 'rounded-full' : 'rounded-md'
        } ${
          small
            ? 'px-2 py-2'
            : tight
            ? 'px-2 py-0'
            : dense
            ? 'px-0 py-2'
            : compact
            ? 'px-0 py-0'
            : 'px-6 py-2 xxl:py-2.5'
        }
        ${medium ? ' px-12 py-2' : ''}
         ${
          disabled ? 'cursor-not-allowed' : 'cursor-pointer'
        } flex items-center ${textAlign ||
          'justify-center'} focus:outline-none ${buttonStyle} ${customClass} hover:border-${colorHover} hover:text-${textColorHover} group-hover:text-${textColorHover} hover:bg-${bgColorHover}`
      "
      :disabled="disabled"
      @click="onClick"
    >
      <span
        v-if="loading"
        class="loader rounded-full border-2 border-t-2 h-4 xxl:h-5 w-5 mx-auto"
      />
      <template v-else>
        <span class="gap-x-2 justify-center items-center flex">
          <img
            v-if="iconLeft && !iconV2"
            :style="
              `height: ${sizeIcon}; width: ${sizeIcon}; min-width: ${sizeIcon}`
            "
            :src="require(`@/app/ui/assets/svg/${iconLeft}.svg`)"
            class="w-auto"
            alt="icon left"
          />
          <Icons
            v-if="iconLeft && iconV2"
            :name="iconLeft"
            :class="
              `${sizeIcon || 'w-5'} text-${
                disabled && (outline || flat)
                  ? 'gray-lp-600 cursor-not-allowed'
                  : iconColor || textColor || color + ' ' + 'cursor-pointer'
              } group-hover:${iconGroupHoverColor}`
            "
            :fill="iconV2Fill"
          />
          <span
            v-if="title"
            :class="
              `w-auto whitespace-nowrap font-montserrat ${
                fontBold
                  ? 'font-bold'
                  : fontWeight
                  ? `font-${fontWeight}`
                  : 'font-medium'
              } text-${textSize}px xxl:text-14px`
            "
            >{{ title }}
          </span>
          <img
            v-if="icon && !iconV2"
            :src="require(`@/app/ui/assets/svg/${icon}.svg`)"
            :style="
              `height: ${sizeIcon}; width: ${sizeIcon}; min-width: ${sizeIcon}`
            "
            class="w-auto"
            alt="icon right"
          />
          <Icons
            v-if="icon && iconV2"
            :name="icon"
            :class="
              `w-5 cursor-pointer text-${
                disabled && (outline || flat)
                  ? 'gray-lp-600'
                  : !iconV2Fill ? iconColor || textColor || color : ''
              }`
            "
            :fill="iconV2Fill"
          />
          <slot name="suffix"/>
        </span>
      </template>
    </button>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";

class Props {
  id = prop<string>({
    type: String,
    default: ""
  });
  title = prop<string>({
    default: "",
    type: String
  });
  icon = prop<string>({
    default: "",
    type: String
  });
  iconV2 = prop<boolean>({
    default: false,
    type: Boolean
  });
  iconV2Fill = prop<boolean>({
    default: false,
    type: Boolean
  });
  iconLeft = prop<string>({
    default: "",
    type: String
  });
  textSize = prop<number>({
    default: 12,
    type: Number
  });
  loading = prop<boolean>({
    default: false,
    type: Boolean
  });
  disabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  color = prop<string>({
    default: "red-lp-300",
    type: String
  });
  textColor = prop<string>({
    default: "",
    type: String
  });
  iconColor = prop<string>({
    default: "",
    type: String
  });
  flat = prop<boolean>({
    default: false,
    type: Boolean
  });
  outline = prop<boolean>({
    default: false,
    type: Boolean
  });
  rounded = prop<boolean>({
    default: false,
    type: Boolean
  });
  customClass = prop<string>({
    default: "",
    type: String
  });
  small = prop<boolean>({
    default: false,
    type: Boolean
  });
  medium = prop<boolean>({
    default: false,
    type: Boolean
  });
  dense = prop<boolean>({
    default: false,
    type: Boolean
  });
  compact = prop<boolean>({
    default: false,
    type: Boolean
  });
  tight = prop<boolean>({
    default: false,
    type: Boolean
  });
  sizeIcon = prop<string>({
    default: "20px",
    type: String
  });
  fontBold = prop<boolean>({
    default: false,
    type: Boolean
  });
  fontWeight = prop<string>({
    default: "",
    type: String
  });
  colorHover = prop<string>({
    default: "",
    type: String
  });
  textColorHover = prop<string>({
    default: "",
    type: String
  });
  bgColorHover = prop<string>({
    default: "",
    type: String
  });
  isWidthFull = prop<boolean>({
    default: false,
    type: Boolean
  });
  textAlign = prop<string>({
    default: "",
    type: String
  });
  bgOutline = prop<string>({
    default: "bg-white",
    type: String
  });
  iconGroupHoverColor = prop<string>({
    default: "text-red-lp-100",
    type: String
  });
}

@Options({
  emits: ["click"],
  computed: {
    buttonStyle() {
      if (this.flat) {
        if (this.disabled) {
          return "text-gray-lp-600";
        }
        return `text-${this.textColor}`;
      }
      if (this.outline) {
        if (this.disabled) {
          return "border border-gray-lp-600 bg-white text-gray-lp-600";
        }
        return `border border-${this.color} text-${this.textColor} ${this.bgOutline}`;
      }
      if (this.disabled) {
        return "bg-gray-lp-600 border border-gray-lp-600 text-white";
      }
      return `border border-${this.color} bg-${this.color} text-${this.textColor}`;
    }
  },
  methods: {
    onClick(e: any) {
      if (this.disabled) {
        return;
      }
      this.$emit("click", e);
    }
  }
})
export default class LpButton extends Vue.with(Props) {}
</script>
