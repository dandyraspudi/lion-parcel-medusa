<template>
  <div
    class="flex flex-col gap-2 justify-center"
    style="width: fit-content;"
  >
    <div class="flex flex-row items-center justify-center">
      <img
        src="@/app/ui/assets/svg/sti-reverse-scan/icon-taken-by-recipient.svg"
        alt="taken-by-recipient-icon"
      />
    </div>
    <div class="flex flex-row items-center gap-4 justify-center">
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
    </div>
  </div>
</template>
<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";

class Props {
  isStiDest = prop<boolean>({
    type: Boolean,
    default: false
  })
}

@Options({})
export default class TakenByRecipientIcon extends Vue.with(Props) {}
</script>
