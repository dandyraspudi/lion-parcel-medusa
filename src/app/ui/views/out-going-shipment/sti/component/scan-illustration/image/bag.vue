<template>
  <div
    class="flex flex-col justify-center items-center gap-4"
    style="width: fit-content;"
  >
    <img
      src="@/app/ui/assets/svg/sti-reverse-scan/icon-bag.svg"
      alt="icon-bag-header"
    />
    <div class="flex flex-row items-center gap-4">
      <img
        v-if="isStiDest"
        src="@/app/ui/assets/svg/sti-reverse-scan/icon-sti-dest.svg"
        alt="icon-sti-sti-dest"
      />
      <img
        v-else
        src="@/app/ui/assets/svg/sti-reverse-scan/icon-sti.svg"
        alt="icon-sti"
      />
      <div class="flex flex-col gap-2 justify-center items-center">
        <div
          v-if="regionName"
          class="px-4 py-2 rounded-full bg-green-lp-100 text-white text-2xl font-bold"
        >
          {{ regionName }}
        </div>
        <img
          src="@/app/ui/assets/svg/sti-reverse-scan/icon-bag-note.svg"
          alt="icon-bag-note"
        />
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";

class Props {
  flag = prop<string>({
    type: String,
    default: "",
  });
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
export default class BagIcon extends Vue.with(Props) {}
</script>
