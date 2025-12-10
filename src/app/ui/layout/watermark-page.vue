<template>
  <teleport to="body">
    <div
      class="watermark"
      style="
        position: fixed !important;
        top: 80px !important;
        left: 150px !important;
        right: 0 !important;
        bottom: 0 !important;
        z-index: 9999 !important;
        pointer-events: none !important;
        background-repeat: repeat !important;
        width: calc(100vw / var(--viewport-scale)) !important;
        height: calc(100vh / var(--viewport-scale)) !important;
        transform: scale(var(--viewport-scale)) !important;
        transform-origin: left top !important;
        visibility: visible !important;
        opacity: 1 !important;
      " 
      :style="svgBg"
    />
  </teleport>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { getWatermark } from '@/app/infrastructures/misc/Utils';

@Options({
  name: "Watermark"
})
export default class WatermarkPage extends Vue {
  get svgBg() {
    return getWatermark();
  }
}
</script>

<style scoped>
</style>
