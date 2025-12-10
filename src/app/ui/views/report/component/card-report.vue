<template>
  <div
    class="border-b-2 border-t border-l border-r border-gray-lp-400 rounded shadow px-4 pt-2 pb-6 cursor-pointer"
    :style="`border-bottom-color: ${color}`"
  >
    <div v-if="isLoading" class="space-y-2">
      <skeleton width="20.5rem" height="1.8rem" />
      <div class="flex flex-row justify-between">
        <skeleton width="15.5rem" height="2.2rem" />
        <skeleton width="2.5rem" height="2.2rem" />
      </div>
      <skeleton width="18.5rem" height="1.4rem" />
    </div>
    <div v-else class="flex flex-col space-y-1">
      <div class="text-12px text-gray-lp-800">
        {{ title }}
      </div>
      <div class="font-bold text-12px xxl:text-14px text-black-lp-300">
        {{ description }}
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import Skeleton from "@/app/ui/components/skeleton/index.vue";

@Options({
  components: {
    Title,
    Skeleton
  },
  props: {
    title: {
      default: "",
      type: String
    },
    description: {
      default: "",
      type: String
    },
    color: {
      default: "",
      type: String
    },
    isLoading: {
      default: false,
      type: Boolean
    }
  }
})
export default class CardReport extends Vue {}
</script>
