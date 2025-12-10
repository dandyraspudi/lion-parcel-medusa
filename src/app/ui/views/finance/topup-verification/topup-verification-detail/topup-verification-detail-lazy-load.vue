<template>
  <div>
    <div
      v-for="index in 2"
      :key="index"
      class="grid grid-cols-2 gap-6 border-b py-6"
    >
      <skeleton v-for="index in 8" :key="index" height="1.5rem" />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Skeleton from "@/app/ui/components/skeleton/index.vue";

@Options({
  components: {
    Skeleton
  }
})
export default class TopUpVerificationDetailLazyLoad extends Vue {}
</script>
