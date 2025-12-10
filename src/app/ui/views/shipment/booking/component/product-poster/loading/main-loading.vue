<template>
  <div class="flex flex-col items-center justify-center">
    <skeleton width="6.2rem" height="1.2rem" class="mt-1" />
    <skeleton width="5.5rem" height="1.8rem" class="mt-1" />
    <skeleton width="5rem" height="0.8rem" class="mt-3" />
    <skeleton width="3rem" height="0.8rem" class="mt-1" />
  </div>
  <div
    class="absolute bottom-0 left-0 top-12 w-full rounded-b-md text-center"
    style="margin-top: 80px"
  >
    <skeleton width="100%" height="100%" />
  </div>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";
export default class MainLoading extends Vue {}
</script>
