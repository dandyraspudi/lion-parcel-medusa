<template>
  <div
    class="py-4 flex flex-row justify-start items-center border-b border-gray-lp-400"
  >
    <img
      src="@/app/ui/assets/svg/arrow-left.svg"
      @click="onBack"
      class="w-5 mr-3 cursor-pointer"
      alt="left"
    />
    <skeleton height="2rem" width="15rem" />
  </div>
  <div class="flex flex-row py-6 h-full overflow-y-auto">
    <div class="w-2/3 px-4">
      <skeleton width="7.5rem" height="1.2rem" />
      <skeleton width="11.5rem" height="1.3rem" class="mt-2" />
      <skeleton width="7.5rem" height="1.2rem" class="mt-8" />
      <skeleton width="33rem" height="6rem" class="mt-2" />
      <skeleton width="25rem" height="1.2rem" class="mt-8" />
      <skeleton width="11.5rem" height="1.3rem" class="mt-2" />
    </div>
  </div>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import { PropType } from "vue";

@Options({
  components: {
    Skeleton
  },
  props: {
    onBack: {
      type: Function,
      default: Function as PropType<() => void>
    }
  }
})
export default class PageAddLazyload extends Vue {}
</script>
