<template>
  <div
    class="flex flex-row space-x-4 px-6 py-4 bottom-0 z-10 right-0 w-full justify-between bg-white"
  >
    <div v-if="totalData === 0" />
    <div v-else class="text-12px">Menampilkan 1 - {{ totalData }} Data</div>
    <div class="flex flex-row space-x-4">
      <button class="border h-8 w-6 focus:outline-none" @click="onPrevious()">
        <img
          src="@/app/ui/assets/svg/chevron-prev.svg"
          alt=""
          class="h-4 mx-auto"
        />
      </button>
      <div>
        <p class="my-1 text-12px xxl:text-14px">{{ page }}</p>
      </div>
      <button
        class="border h-8 w-6 focus:outline-none"
        @click="onNext()"
        v-show="isButtonNext"
      >
        <img
          src="@/app/ui/assets/svg/chevron-next.svg"
          alt=""
          class="h-4 mx-auto"
        />
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import { PropType } from "vue";
import { Options, Vue } from "vue-class-component";

@Options({
  props: {
    onNext: {
      default: Function as PropType<() => void>,
      type: Function
    },
    onPrevious: {
      default: Function as PropType<() => void>,
      type: Function
    },
    page: {
      default: 1,
      type: Number
    },
    isButtonNext: {
      default: false,
      type: Boolean
    },
    totalData: {
      default: 0,
      type: Number
    }
  }
})
export default class Pagination extends Vue {}
</script>
