<template>
  <Transition name="fade" @enter="enter">
    <div
      v-if="modelValue"
      class="
        bg-gray-lp-300
        text-white text-center
        rounded
        p-2
        fixed
        z-60
        items-center
        bold
        text-14px
        fixed-position
      "
    >
      {{ message }}
    </div>
  </Transition>
</template>

<script lang="ts">
import { Vue, prop, Options } from "vue-class-component";

class Props {
  modelValue = prop<boolean>({
    type: Boolean,
    default: false
  });
  message = prop<string>({
    type: String,
    default: "Copied"
  });
}

@Options({
  emits: ["update:modelValue"]
})
export default class SnackbarCopy extends Vue.with(Props) {
  enter() {
    setTimeout(() => {
      this.$emit("update:modelValue", false);
    }, 1000);
  }
}
</script>
<style scoped>
.fixed-position {
  bottom: 60px;
  left: 50%;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 1s;
}

.fade-enter,
.fade-leave-to
/* .fade-leave-active in <2.1.8 */ {
  opacity: 0;
}
</style>
