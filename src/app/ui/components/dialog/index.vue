<template>
  <div
    ref="modal"
    tabindex="0"
    @keyup.esc="closeDialog"
    v-if="modelValue"
    @click.self="closeDialog"
    class="justify-center items-center flex bg-overlay fixed inset-0 z-50"
    :class="showOverflow ? '' : 'overflow-hidden'"
  >
    <div class="relative bg-white max-w-full m-auto flex-col flex rounded-lg">
      <slot name="header">
        <div v-if="header" :class="`${title && 'border-b border-gray-lp-400'}`">
          <div class="px-8 py-5 inline-flex justify-between w-full">
            <div :class="`font-semibold text-${titleSize}px ${textColor}`">
              {{ title }}
            </div>
            <img
              :id="`${$attrs.buttonId}`"
              :src="require(`@/app/ui/assets/svg/${closeIcon}.svg`)"
              class="w-5 cursor-pointer"
              @click="forceCloseDialog"
              alt="close"
            />
          </div>
        </div>
      </slot>

      <div
        :id="`${$attrs.contentId}`"
        :style="
          `min-height: 0; ${customHeight ? `height:${customHeight};` : ''}`
        "
        :class="
          `${customBody} dialog ${showOverflow ? 'overflow-y-auto' : ''} ${
            customHeight ? 'scroll-height-modal' : ''
          }`
        "
      >
        <slot></slot>
      </div>

      <slot name="main-footer">
        <div
          v-if="footer"
          class="rounded-b-md text-xs px-8 py-3 bg-gray-lp-700"
          style="box-shadow: 0px -5px 5px -1px #e0e0e0"
        >
          <slot name="footer"></slot>
        </div>
      </slot>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";

class Props {
  modelValue = prop<boolean>({
    default: false,
    type: Boolean
  });
  title = prop<string>({
    default: "",
    type: String
  });
  persistent = prop<boolean>({
    default: false,
    type: Boolean
  });
  onReset = prop<Function>({
    default: null,
    type: Function
  });
  showOverflow = prop<boolean>({
    default: false,
    type: Boolean
  });
  header = prop<boolean>({
    default: true,
    type: Boolean
  });
  footer = prop<boolean>({
    default: false,
    type: Boolean
  });
  customBody = prop<string>({
    default: "px-8 py-3",
    type: String
  });
  customHeight = prop<string>({
    default: "",
    type: String
  });
  titleSize = prop<string>({
    default: "20",
    type: String
  });
  closeIcon = prop<string>({
    default: "x",
    type: String
  });
  textColor = prop<string>({
    default: "",
    type: String
  });
}

@Options({
  emits: ["update:modelValue"]
})
export default class Dialog extends Vue.with(Props) {
  closeDialog() {
    if (this.persistent) {
      return;
    }
    this.$emit("update:modelValue", false);
    this.onResetDialog();
  }
  forceCloseDialog() {
    this.$emit("update:modelValue", false);
    this.onResetDialog();
  }
  onResetDialog() {
    if (!this.onReset) return;
    this.onReset();
  }
}
</script>

<style scoped>
.scroll-height-modal {
  margin-right: 5px;
  margin-left: 5px;
  height: calc(calc(100vh / var(--viewport-scale)) - 143px);
}
.scroll-height-modal::-webkit-scrollbar {
  background: transparent;
  width: 8px;
}
.scroll-height-modal::-webkit-scrollbar-track {
  background: transparent;
}
.scroll-height-modal::-webkit-scrollbar-thumb {
  width: 8px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.scroll-height-modal::-webkit-scrollbar-corner {
  background-color: transparent;
}
</style>
