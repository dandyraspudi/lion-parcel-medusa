<template>
  <div
    class="py-4 flex flex-row justify-start items-center border-b border-gray-lp-400"
  >
    <img
      v-if="isBack"
      src="@/app/ui/assets/svg/arrow-left.svg"
      @click="onBack"
      class="w-5 mr-3 cursor-pointer"
      alt="left"
    />
    <skeleton height="2rem" width="15rem" />
  </div>
  <div class="flex flex-row py-6 h-full overflow-y-auto">
    <div :class="`${fullPage ? 'w-full' : 'w-3/4'} px-4`">
      <skeleton width="7.5rem" height="1.2rem" />
      <skeleton width="11.5rem" height="1.3rem" class="mt-2" />
      <skeleton width="7.5rem" height="1.2rem" class="mt-8" />
      <skeleton width="33rem" height="6rem" class="mt-2" />
      <skeleton width="25rem" height="1.2rem" class="mt-8" />
      <skeleton width="11.5rem" height="1.3rem" class="mt-2" />
    </div>
    <div class="h-screen border-l"></div>
    <div v-if="!fullPage" class="w-1/4 px-8 border-gray-lp-400">
      <skeleton width="7.5rem" height="1.2rem" />
      <skeleton width="11.5rem" height="1.3rem" class="mt-2" />
      <template v-for="index in 2" :key="index">
        <skeleton width="7.5rem" height="1.2rem" class="mt-8" />
        <skeleton width="11.5rem" height="1.3rem" class="mt-2" />
        <skeleton width="7.5rem" height="1rem" class="mt-2" />
      </template>
    </div>
  </div>
</template>
<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import { PropType } from "vue";

class Props {
  onBack = prop<Function>({
    type: Function,
    required: false,
    default: Function as PropType<() => void>
  });
  isBack = prop<boolean>({
    type: Boolean,
    default: true
  });
  fullPage = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  components: {
    Skeleton
  }
})
export default class PageDetailLazyLoad extends Vue.with(Props) {}
</script>
