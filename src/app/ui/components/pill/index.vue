<template>
  <div class="text-11px bg-green-lp-100 rounded-full text-white px-2">
    {{ text }}
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";

@Options({
  props: {
    text: {
      default: "",
      type: String
    }
  }
})
export default class Pill extends Vue {}
</script>
