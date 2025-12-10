<template>
  <div
    class="flex flex-col gap-4 justify-center items-center"
    style="width: fit-content;"
  >
    <img
      v-if="isStiDest"
      src="@/app/ui/assets/svg/sti-reverse-scan/icon-sti-dest.svg"
      alt="icon-sti-sti-dest"
      width="264"
      height="110"
    />
    <img
      v-else
      src="@/app/ui/assets/svg/sti-reverse-scan/icon-sti.svg"
      alt="icon-sti"
      width="150"
      height="110"
    />
    <div
      v-if="regionName"
      class="px-4 py-2 rounded-full bg-green-lp-100 text-white text-2xl font-bold"
    >
      {{ regionName }}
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
export default class STIIcon extends Vue.with(Props) {}
</script>
