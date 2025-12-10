<template>
  <div class="relative inline-block">
    <!-- Trigger -->
    <div ref="triggerRef" @click="toggle">
      <slot name="trigger"></slot>
    </div>

    <!-- Overlay -->
    <transition name="fade-scale">
      <div
        v-if="isOpen"
        ref="overlayRef"
        class="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border z-50"
        :style="{ width: overlayWidth }"
      >
        <!-- Arrow -->
        <div
          :class="`absolute -top-2 ${arrowPosition} w-4 h-4 overflow-hidden`"
        >
          <div
            class="w-3 h-2 bg-white border-l border-t border-gray-200 transform rotate-45 translate-x-1 translate-y-1"
          ></div>
        </div>

        <!-- Header -->
        <div v-if="$slots.header" class="p-3 border-b">
          <slot name="header"></slot>
        </div>

        <!-- Content -->
        <div :class="`${isContentHavePadding ? 'p-2' : ''}`">
          <slot></slot>
        </div>
      </div>
    </transition>
  </div>
</template>

<script lang="ts">
import { prop, Vue } from "vue-class-component";

class Prop {
  arrowPosition = prop<string>({
    default: "right-6",
    type: String
  });
  overlayWidth = prop<string>({
    default: "225px",
    type: String
  });
  isContentHavePadding = prop<boolean>({
    default: true,
    type: Boolean
  });
}

export default class CustomOverlay extends Vue.with(Prop) {
  isOpen = false;
  triggerRef: HTMLElement | null = null;
  overlayRef: HTMLElement | null = null;

  mounted() {
    document.addEventListener("click", this.handleClickOutside);
  }

  beforeUnmount() {
    document.removeEventListener("click", this.handleClickOutside);
  }

  toggle() {
    this.isOpen = !this.isOpen;
  }

  handleClickOutside(event: MouseEvent) {
    const target = event.target as Node;
    if (
      this.overlayRef &&
      !this.overlayRef.contains(target) &&
      this.triggerRef &&
      !this.triggerRef.contains(target)
    ) {
      this.isOpen = false;
    }
  }
}
</script>

<style scoped>
/* Smooth transition */
.fade-scale-enter-active,
.fade-scale-leave-active {
  transition: all 0.2s ease;
}
.fade-scale-enter-from {
  opacity: 0;
  transform: scale(0.95);
}
.fade-scale-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
