<template>
  <div class="font-montserrat">
    <div
      class="justify-center items-center py-6 flex overflow-hidden fixed inset-0 z-40 outline-none focus:outline-none"
    >
      <div
        :class="
          `${width} relative max-h-full flex flex-col justify-between bg-white ${isRounded ? 'rounded' : ''}`
        "
        :style="`height: ${height};`"
      >
        <slot>
          <div :class="`${titlePadding} ${isRounded ? 'rounded-t' : ''} ${showBorderTitle ? 'border-b' : ''} border-gray-lp-400 ${marginHeader}`">
            <div class="inline-flex justify-between w-full">
              <div class="w-full" v-if="isCustomTitle">
                <slot name="custom-title" />
              </div>
              <div v-else class="font-semibold text-20px mr-4">
                {{ title }}
              </div>
            </div>
          </div>
          <div
            class="content"
            :class="`${scrollable ? 'overflow-auto' : 'overflow-hidden'}  ${contentPadding} ${contentBgColor}`"
            style="max-height: 40rem"
          >
            <slot name="content" />
          </div>
          <div
            v-show="showFooter"
            class="text-xs"
            :class="`${isRounded ? 'rounded-b-md' : ''} ${footerPadding} ${marginFooter} ${footerBgColor}`"
            style="box-shadow: 0px -5px 5px -1px #e0e0e0"
          >
            <slot name="footer" />
          </div>
          <button class="absolute top-4 right-4" @click="onClose">
            <img
              src="@/app/ui/assets/svg/x.svg"
              class="w-4 cursor-pointer"
              alt="x"
            />
        </button>
        </slot>
      </div>
    </div>
    <div class="opacity-75 fixed inset-0 z-30 bg-black"></div>
  </div>
</template>

<script lang="ts">
import { PropType } from "vue";
import { Vue, Options } from "vue-class-component";

@Options({
  name: "ModalV2",
  props: {
    title: {
      default: "",
      type: String
    },
    onClose: {
      default: Function as PropType<() => void>,
      type: Function
    },
    showFooter: {
      default: true,
      type: Boolean
    },
    width: {
      default: "w-8/12",
      type: String
    },
    height: {
      default: "",
      type: String
    },
    isCustomTitle: {
      default: false,
      type: Boolean
    },
    showBorderTitle: {
      default: true,
      type: Boolean
    },
    scrollable: {
      default: true,
      type: Boolean
    },
    isRounded: {
      default: true,
      type: Boolean
    },
    titlePadding: {
      default: "px-8 py-4",
      type: String
    },
    contentPadding: {
      default: "px-8 py-4",
      type: String
    },
    footerPadding: {
      default: "px-8 py-6",
      type: String
    },
    contentBgColor: {
      default: "bg-white",
      type: String
    },
    footerBgColor: {
      default: "bg-gray-lp-700",
      type: String
    },
    marginHeader: {
      default: "mb-2",
      type: String
    },
    marginFooter: {
      default: "mt-2",
      type: String
    },
  }
})
export default class extends Vue {}
</script>

<style>
/* Scroll content */
.content::-webkit-scrollbar {
  background: transparent;
  width: 5px;
  left: -10px;
}
.content::-webkit-scrollbar-track {
  background: transparent;
}
.content::-webkit-scrollbar-thumb {
  width: 5px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.content::-webkit-scrollbar-corner {
  background-color: transparent;
}
</style>
