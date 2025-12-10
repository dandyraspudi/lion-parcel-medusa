<template>
  <div class="font-montserrat text-black-lp-300">
    <div
      class="justify-center items-center py-6 flex overflow-hidden fixed inset-0 z-40 outline-none focus:outline-none"
    >
      <div
        :class="
          `relative ${modalWidth} max-h-full flex flex-col justify-between bg-white ${
            customRound ? customRound : 'rounded'
          }`
        "
      >
        <div
          v-show="isHeader"
          class="px-8 py-4 mb-2 rounded-t border-b border-gray-lp-400"
        >
          <div class="inline-flex justify-between w-full">
            <div class="font-semibold text-20px mr-4">
              {{ title }}
            </div>
            <img
              src="@/app/ui/assets/svg/x.svg"
              class="w-4 cursor-pointer"
              @click="onClose"
              alt="x"
            />
          </div>
        </div>
        <div
          :class="`${isScroll && 'overflow-auto'} px-8`"
          style="max-height: 40rem"
        >
          <slot name="content" />
        </div>
        <div
          v-show="isFooter"
          :style="
            `${isBackgroundFooter && 'box-shadow: 0px -5px 5px -1px #e0e0e0'}`
          "
          :class="`${isBackgroundFooter && 'bg-gray-lp-200 z-20'}`"
          class="items-center justify-end flex flex-row rounded-b-md text-xs px-8 py-3"
        >
          <button-outline
            v-show="isCancelButton"
            custom="px-12 mr-4 font-normal"
            :title="buttonCancelTitle"
            @click="onClose"
            :isLoading="isLoading"
            :isDisabled="isDisabled"
            :iconLeft="icons"
          />
          <button-fill
            v-if="isIcon"
            custom="px-6 py-2 bg-red-lp-200 font-normal"
            :title="buttonTitle"
            @click="onSubmit"
            :isLoading="isLoading"
            :isDisabled="isDisabled"
            :iconLeft="icons"
          />
          <button-fill
            v-else
            custom="px-12 bg-red-lp-200"
            :title="buttonTitle"
            @click="onSubmit"
            :isLoading="isLoading"
            :isDisabled="isDisabled"
          />
        </div>
      </div>
    </div>
    <div class="opacity-75 fixed inset-0 z-30 bg-black"></div>
  </div>
</template>

<script lang="ts">
import { PropType } from "vue";
import { Vue, Options } from "vue-class-component";

@Options({
  components: {},
  props: {
    onClose: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onSubmit: {
      default: Function as PropType<() => void>,
      type: Function
    },
    isCancelButton: {
      default: false,
      type: Boolean
    },
    isLoading: {
      default: false,
      type: Boolean
    },
    title: {
      default: "Renew Rates",
      type: String
    },
    isScroll: {
      default: true,
      type: Boolean
    },
    buttonTitle: {
      default: "Simpan",
      type: String
    },
    buttonCancelTitle: {
      default: "Batal",
      type: String
    },
    isDisabled: {
      default: false,
      type: Boolean
    },
    isIcon: {
      default: false,
      type: Boolean
    },
    isHeader: {
      default: true,
      type: Boolean
    },
    isFooter: {
      default: true,
      type: Boolean
    },
    icons: {
      default: "",
      type: String
    },
    modalWidth: {
      default: "w-5/12",
      type: String
    },
    customRound: {
      default: "",
      type: String
    },
    isBackgroundFooter: {
      default: false,
      type: Boolean
    }
  }
})
export default class extends Vue {}
</script>
