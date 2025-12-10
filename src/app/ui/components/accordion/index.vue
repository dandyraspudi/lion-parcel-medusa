<template>
  <div>
    <div
      @click="toggleAccordion"
      class="border-gray-lp-400 leading-tight font-normal"
      :class="
        `
        ${
          disabled
            ? 'cursor-not-allowed text-gray-lp-600'
            : 'cursor-pointer text-black-lp-300'
        } ${bgColor} flex flex-wrap flex-row items-center justify-between ${
          modelAccordion
            ? `${borderHeader} ${roundedHeader} py-2`
            : footer
            ? 'rounded-t-md border-l border-t border-r pb-0 pt-4'
            : `rounded-md ${borderHeader} py-2 `
        }
        ${customClass}`
      "
    >
      <div :class="customWidthHeader">
        <slot name="header">
          <div :class="`${titleFontWeight} label-accordion`">
            <template v-if="customLabel">
              <slot name="custom-label" />
            </template>
            <template v-else>
              {{ label }}
            </template>

            <div class="text-10px label-accordion font-light">
              {{ caption }}
            </div>
          </div>
        </slot>
      </div>
      <img
        :src="require(`@/app/ui/assets/svg/${expandIcon}.svg`)"
        class="w-6 justify-self-end"
        alt="expand"
      />
    </div>
    <div
      v-show="modelAccordion"
      :class="
        `w-full ${mainBorderEdge} ${
          footer ? '' : 'rounded-b-md'
        }  ${borderBody}text-gray-lp-300`
      "
    >
      <slot />
    </div>
    <div
      v-if="footer"
      class="w-full px-6 py-4 border-r border-l border-b rounded-b-md border-gray-lp-400 text-gray-lp-300"
    >
      <slot name="footer" />
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";

@Options({
  props: {
    bgColor: {
      type: String,
      default: "bg-white"
    },
    titleFontWeight: {
      type: String,
      default: "font-semibold"
    },
    defaultOpened: {
      type: Boolean,
      default: false
    },
    label: {
      type: String,
      default: ""
    },
    caption: {
      type: String,
      default: ""
    },
    disabled: {
      type: Boolean,
      default: false
    },
    customLabel: {
      type: Boolean,
      default: false
    },
    footer: {
      type: Boolean,
      default: false
    },
    borderHeader: {
      type: String,
      default: "border"
    },
    roundedHeader: {
      type: String,
      default: "rounded-t-md"
    },
    mainBorderEdge: {
      type: String,
      default: "border-r border-l border-b"
    },
    chevrons:{
      type: [],
      default: ["chevron-down","chevron-right"]
    },
    borderBody: {
      type: String,
      default: "border-gray-lp-400"
    },
    customWidthHeader: {
      type: String,
      default: "w-11/12"
    },
    modelValue: {
      required: true
    },
    customClass: {
      type: String,
      default: "px-6"
    }
  }
})
export default class Accordion extends Vue {
  mounted() {
    this.model = this.props.defaultOpened;
  }
  props: any = this.$props;
  model = false;

  get modelAccordion() {
    if (this.props.disabled) {
      return false;
    }
    return this.model;
  }

  get expandIcon() {
    return this.modelAccordion ? this.props.chevrons[0] : this.props.chevrons[1];
  }

  toggleAccordion() {
    if (this.props.disabled) {
      return;
    }
    this.model = !this.model;
    this.$emit('update:modelValue', this.model);
  }
}
</script>
<style scoped>
.label-accordion {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
