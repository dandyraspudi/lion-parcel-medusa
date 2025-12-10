<template>
  <div
    class="bg-red-lp-100 box-border flex flex-row absolute top-0 py-2 px-4 max-w-max items-center z-50 gap-2 border-solid border-2 rounded-full border-white"
  >
    <span
      class="text-center font-montserrat font-14px font-normal not-italic text-white grow-0"
    >
      Ada {{ total }} STT baru sudah lunas</span
    >
    <img
      src="@/app/ui/assets/svg/x-white.svg"
      class="w-4 cursor-pointer"
      @click="onCloseTotalNotification"
      alt="x"
    />
  </div>
</template>

<script lang="ts">
import { prop, Vue } from "vue-class-component";
import { PropType } from "vue";

class Props {
  total = prop<number>({
    default: 0,
    type: Number
  });
  onCloseTotalNotification = prop<any>({
    default: Function as PropType<() => void>,
    type: Function
  });
}
export default class TotalNotification extends Vue.with(Props) {}
</script>
