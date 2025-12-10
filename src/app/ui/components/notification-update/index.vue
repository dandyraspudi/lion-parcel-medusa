<template>
  <transition name="notification">
    <div
      v-if="modelValue"
      class="rounded-lg p-4 flex items-center gap-3 fixed top-0 right-0 mt-5 mr-5 font-montserrat z-60"
      style="background-color: #00875A;"
    >
      <img
        :src="require(`@/app/ui/assets/svg/refresh-white.svg`)"
        alt="refresh"
        class="w-5 max-w-none"
      />
      <span class="text-white text-12px">Terdapat pembaharuan fitur</span>
    </div>
  </transition>
</template>

<script lang="ts">
import { Vue, prop, Options } from "vue-class-component";

class Props {
  modelValue = prop<boolean>({
    type: Boolean,
    default: false
  });
}

@Options({
  emits: ["update:modelValue", "update"]
})
export default class SttPiecesSuccessNotification extends Vue.with(Props) {
  onUpdate(e: any) {
    this.$emit("update", e);
    this.$emit("update:modelValue", false);
  }
}
</script>

<style scoped>
.notification-card {
  position: fixed;
  right: 2rem;
  top: 2rem;
}
.notification-enter-active,
.notification-leave-active {
  transition: all 1s ease-out;
}
.notification-enter-from,
.notification-leave-to {
  transform: translateX(500px);
}
</style>
