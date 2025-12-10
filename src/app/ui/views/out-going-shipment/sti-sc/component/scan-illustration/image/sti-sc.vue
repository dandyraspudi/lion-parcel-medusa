<template>
  <div class="flex flex-col gap-2 justify-center" style="width: fit-content;">
    <div v-if="isHal" class="flex flex-row items-center justify-center">
      <img
        src="@/app/ui/assets/svg/sti-reverse-scan/icon-hal.svg"
        alt="hal-icon"
      />
    </div>
    <div
      class="flex flex-col gap-4 justify-center items-center"
      style="width: fit-content;"
    >
      <img
        src="@/app/ui/assets/svg/sti-sc-reverse-scan/icon-sti-sc.svg"
        alt="icon-sti"
        width="376.88"
        height="130"
      />
    </div>
  </div>
</template>
<script lang="ts">
import { Vue, prop } from "vue-class-component";

class Props {
  isHal = prop<boolean>({
    type: Boolean,
    default: false
  });
  flag = prop<string>({
    type: String,
    default: ""
  });
}

export default class STISCIcon extends Vue.with(Props) {}
</script>
