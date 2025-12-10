<template>
  <div class="relative w-screen md:w-8/12 lg:w-5/12 h-screen flex flex-col justify-between bg-white">
    <div class="border-b border-gray-lp-400 py-4">
      <div class="px-8 inline-flex justify-between w-full">
        <Skeleton height="1.3rem" width="10rem" />
        <img
          src="@/app/ui/assets/svg/x.svg"
          class="w-4 cursor-pointer"
          @click="onClose"
          alt="x"
        />
      </div>
    </div>
    <div class="px-4 py-4 overflow-auto h-screen">
      <div class="px-4 pt-2">
        <div class="flex flex-row my-4">
          <div class="w-1/2 flex flex-col">
            <div class="font-semibold text-gray-lp-300">
              <Skeleton height="1.3rem" width="7.5rem" />
            </div>
            <div class="my-2 mr-4 text-gray-lp-300">
              <Skeleton height="1.3rem" width="10.5rem" />
            </div>
          </div>
          <div class="w-1/2 flex flex-col">
            <div class="font-semibold text-gray-lp-300">
              <Skeleton height="1.3rem" width="7.5rem" />
            </div>
            <div class="my-2 mr-4 text-gray-lp-300">
              <Skeleton height="1.3rem" width="10.5rem" />
            </div>
          </div>
        </div>
        <div class="flex flex-col my-4">
          <div class="font-semibold text-gray-lp-300">
            <Skeleton height="1.3rem" width="9rem" />
          </div>
          <div class="my-2 mr-4 text-gray-lp-300">
            <Skeleton height="1.3rem" width="15.5rem" />
          </div>
        </div>
        <div class="flex flex-col my-4">
          <div class="font-semibold text-gray-lp-300">
            <Skeleton height="1.3rem" width="8rem" />
          </div>
          <div class="my-2 mr-4 text-gray-lp-300">
            <Skeleton height="1.3rem" width="12.5rem" />
          </div>
        </div>
        <div class="flex flex-col my-4">
          <div class="font-semibold text-gray-lp-300">
            <Skeleton height="1.3rem" width="9rem" />
          </div>
          <div class="my-2 mr-4 text-gray-lp-300">
            <Skeleton height="1.3rem" width="10.5rem" />
          </div>
        </div>
      </div>
      <div class="border-t border-gray-lp-400 px-4 pt-2">
        <div class="flex flex-col my-4">
          <div class="font-semibold text-gray-lp-300">
            <Skeleton height="1.3rem" width="8.5rem" />
          </div>
          <div class="my-2 mr-4 text-gray-lp-300">
            <Skeleton height="1.3rem" width="12.5rem" />
          </div>
        </div>
        <div class="flex flex-col my-4">
          <div class="font-semibold text-gray-lp-300">
            <Skeleton height="1.3rem" width="12.5rem" />
          </div>
          <div class="my-2 mr-4 text-gray-lp-300">
            <Skeleton height="1.3rem" width="100%" />
          </div>
        </div>
        <div class="flex flex-col my-4">
          <div class="font-semibold text-gray-lp-300">
            <Skeleton height="1.3rem" width="13rem" />
          </div>
          <div class="my-2 mr-4 text-gray-lp-300">
            <Skeleton height="1.3rem" width="100%" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import { PropType } from "vue";

@Options({
  name: "LoadingDetail",
  components: {
    Skeleton
  },
  props: {
    onClose: {
      default: Function as PropType<() => void>,
      type: Function
    }
  }
})
export default class extends Vue {}
</script>
