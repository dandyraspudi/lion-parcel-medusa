<template>
  <div
    :class="
      `cursor-pointer flex flex-row items-center py-1 ${index === length - 1 &&
        'pb-2'} ${isSelected(item) ? 'text-red-lp-100' : 'text-black-lp-200'}`
    "
    @click="onChooseSelect(item)"
  >
    <svg
      v-if="isSelected(item)"
      class="w-4 mr-3"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 448 512"
    >
      <path
        fill="#B82025"
        d="M400 480H48c-26.51 0-48-21.49-48-48V80c0-26.51 21.49-48 48-48h352c26.51 0 48 21.49 48 48v352c0 26.51-21.49 48-48 48zm-204.686-98.059l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.248-16.379-6.249-22.628 0L184 302.745l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.25 16.379 6.25 22.628.001z"
      ></path>
    </svg>
    <svg
      v-else
      class="w-4 mr-3"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 448 512"
    >
      <path
        fill="#e0e0e0"
        d="M400 32H48C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48zm-6 400H54c-3.3 0-6-2.7-6-6V86c0-3.3 2.7-6 6-6h340c3.3 0 6 2.7 6 6v340c0 3.3-2.7 6-6 6z"
      ></path>
    </svg>
    <span
      class="text-12px xxl:text-14px text-black-lp-300 hover:text-red-lp-100"
      >{{ item[keyName] || item }}</span
    >
  </div>
</template>
<script lang="ts">
import { PropType } from "vue";
import { Options, Vue } from "vue-class-component";

@Options({
  props: {
    item: {
      default: {},
      type: Object
    },
    keyName: {
      default: "",
      type: String
    },
    index: {
      default: 0,
      type: Number
    },
    length: {
      default: 0,
      type: Number
    },
    isSelected: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onChooseSelect: {
      default: Function as PropType<() => void>,
      type: Function
    }
  }
})
export default class Select extends Vue {}
</script>
