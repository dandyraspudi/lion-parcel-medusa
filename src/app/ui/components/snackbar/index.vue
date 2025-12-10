<template>
  <transition name="notification">
    <div
      v-if="modelValue"
      class="rounded-lg p-4 flex items-center justify-between gap-3 top-0 right-0 fixed mt-12 mr-10 font-montserrat z-60 whitespace-normal"
      style="width: 390px"
      :style="backgroundColorStyle"
    >
      <div class="flex items-center gap-x-3">
        <img
          v-if="iconLeft"
          :src="require(`@/app/ui/assets/svg/${iconLeft}.svg`)"
          alt="refresh"
          class="w-10 max-w-none"
        />
        <div class=" text-12px break-word" :class="textColor" v-html="message" />
      </div>
      <img
        v-if="timeout === 0"
        :src="require(`@/app/ui/assets/svg/x-white.svg`)"
        class="cursor-pointer w-5 ml-6"
        @click="closeSnackbar"
        alt="x"
      />
    </div>
  </transition>
</template>

<script lang="ts">
import { Vue, prop, Options } from "vue-class-component";
import { MainAppController } from "@/app/ui/controllers/MainAppController";

class Props {
  modelValue = prop<boolean>({
    type: Boolean,
    default: false
  });
  iconLeft = prop<string>({
    default: "",
    type: String
  });
  message = prop<string>({
    type: String,
    default: ""
  });
  isPositive = prop<boolean>({
    type: Boolean,
    default: true
  });
  timeout = prop<number>({
    type: Number,
    default: 0
  });
  autoClose = prop<boolean>({
    type: Boolean,
    default: false
  });
  snackbarBackgroundColor = prop<string>({
    type: String,
    default: ""
  });
  textColor = prop<string>({
    type: String,
    default: "text-white"
  });
}

let timeout: any = null;

@Options({
  emits: ["update:modelValue", "onClose"],
  watch: {
    $route() {
      this.closeSnackbar();
    },
    modelValue() {
      if (this.modelValue) {
        if (this.timeout > 0 || this.autoClose) {
          timeout = setTimeout(
            () => {
              this.closeSnackbar();
            },
            this.autoClose ? 2000 : this.timeout
          );
        }
        return;
      }
    }
  }
})
export default class Snackbar extends Vue.with(Props) {
  closeSnackbar() {
    MainAppController.setSnackbarTimeout(0);
    MainAppController.setSnackbarPositivity(true);
    MainAppController.setSnackbarBackgroundColor('');
    this.$emit("onClose");
    this.$emit("update:modelValue", false);
  }

  unmounted() {
    clearTimeout(timeout);
    this.closeSnackbar();
  }

  get backgroundColorStyle() {
    if (this.snackbarBackgroundColor) {
      return { backgroundColor: this.snackbarBackgroundColor };
    }
    return this.isPositive
      ? { backgroundColor: "#00875A" }
      : { backgroundColor: "#B82025" };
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
  transition: all 750ms ease-out;
}
.notification-enter-from,
.notification-leave-to {
  transform: translateX(500px);
}
</style>
