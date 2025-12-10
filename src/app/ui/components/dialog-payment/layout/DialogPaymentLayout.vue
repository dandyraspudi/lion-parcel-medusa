<template>
  <div
    class="justify-center items-center flex overflow-hidden fixed inset-0 z-60 outline-none focus:outline-none"
  >
    <div class="relative" style="max-width: 800px; min-width: 400px">
      <div
        class="rounded-xl xxl:rounded-2xl shadow-lg p-6 relative flex flex-col bg-white outline-none focus:outline-none"
      >
        <slot />
      </div>
    </div>
  </div>
  <div class="opacity-50 fixed inset-0 z-30 bg-black"></div>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";

export default class DialogPaymentLayout extends Vue {}
</script>
