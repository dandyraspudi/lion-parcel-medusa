<template>
  <card :isShadow="false" class="relative px-5" style="height: 210px">
    <div class="flex flex-col items-center justify-center">
      <skeleton width="7.5rem" height="2rem" class="mt-3" />
      <skeleton width="6.5rem" height="1rem" class="mt-1" />
      <skeleton width="6rem" height="0.8rem" class="mt-3" />
      <skeleton width="4rem" height="0.8rem" class="mt-1" />
    </div>
    <div
      class="absolute bottom-0 left-0 top-12 w-full rounded-b-md text-center"
      style="margin-top: 100px"
    >
      <skeleton width="100%" height="100%" />
    </div>
  </card>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";
export default class HighlightLoading extends Vue {}
</script>
