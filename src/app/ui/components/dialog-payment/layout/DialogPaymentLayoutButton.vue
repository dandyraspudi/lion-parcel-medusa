<template>
  <div class="pt-3 items-center mx-auto flex flex-row rounded-b-md text-xs">
    <slot />
  </div>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";
export default class DialogPaymentLayoutButton extends Vue {}
</script>
