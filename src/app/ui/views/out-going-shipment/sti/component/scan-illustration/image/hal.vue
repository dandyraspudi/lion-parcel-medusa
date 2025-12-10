<template>
  <div class="flex flex-col gap-2 justify-center" style="width: fit-content;">
    <div class="flex flex-row items-center justify-center">
      <img
        src="@/app/ui/assets/svg/sti-reverse-scan/icon-hal.svg"
        alt="hal-icon"
      />
    </div>
    <div class="flex flex-row items-center gap-4">
      <img
        v-if="isStiDest"
        src="@/app/ui/assets/svg/sti-reverse-scan/icon-sti-dest.svg"
        alt="sti-sti-dest-icon"
      />
      <img
        v-else
        src="@/app/ui/assets/svg/sti-reverse-scan/icon-sti.svg"
        alt="sti-sti"
      />
      <div
        v-if="regionName"
        class="px-4 py-2 rounded-full bg-green-lp-100 text-white text-2xl font-bold"
      >
        {{ regionName }}
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";

class Props {
  regionName = prop<string>({
    type: String,
    default: "",
  });
  isStiDest = prop<boolean>({
    type: Boolean,
    default: false
  })
}

@Options({})
export default class HalIcon extends Vue.with(Props) {}
</script>
