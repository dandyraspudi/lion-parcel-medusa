<template>
  <div class="flex items-center gap-x-5 w-full">
    <div
      v-if="isExpand"
      class="flex text-red-lp-300 flex-grow-0 flex-shrink-0 cursor-pointer"
      @click="onExpand"
    >
      <Icons name="chevron-up-down" style="width:18px" />
      <span class="whitespace-nowrap font-semibold">
        Lihat {{ countSeeMore }} Balasan Lainnya
      </span>
    </div>
    <div
      v-if="isHide"
      class="flex text-red-lp-300 flex-grow-0 flex-shrink-0 cursor-pointer"
      @click="onHide"
    >
      <Icons name="chevron-down-up" style="width:18px" />
      <span class="whitespace-nowrap font-semibold cursor-pointer">Tutup</span>
    </div>
    <hr class="flex-grow" />
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";

class Props {
  isExpand = prop<boolean>({
    default: false,
    type: Boolean
  });
  isHide = prop<boolean>({
    default: false,
    type: Boolean
  });
  countSeeMore = prop<number>({
    default: 0,
    type: Number
  });
}
@Options({
  emits: ["expand", "hide"]
})
export default class extends Vue.with(Props) {
  onExpand() {
    this.$emit("expand");
  }
  onHide() {
    this.$emit("hide");
  }
}
</script>
