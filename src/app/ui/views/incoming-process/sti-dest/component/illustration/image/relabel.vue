<template>
  <div
    class="flex flex-col justify-center items-center gap-2"
    style="width: fit-content;"
  >
    <img
      src="@/app/ui/assets/svg/sti-reverse-scan/icon-sti-dest-relabel.svg"
      alt="icon-sti-dest-relabel"
    />
  </div>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";

@Options({})
export default class RelabelIcon extends Vue {}
</script>
