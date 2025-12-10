<template>
  <div class="flex flex-col items-center justify-center">
    <skeleton width="5.5rem" height="1.8rem" class="mt-3" />
    <skeleton width="5.5rem" height="1.8rem" class="mt-1" />
    <skeleton width="5.5rem" height="1.8rem" class="mt-1" />
    <skeleton width="8rem" height="1rem" class="mt-5" />
  </div>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";
export default class MoreLoading extends Vue {}
</script>
