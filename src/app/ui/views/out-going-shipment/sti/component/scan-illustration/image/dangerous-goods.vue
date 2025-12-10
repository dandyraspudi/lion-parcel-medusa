<template>
  <div class="flex flex-row gap-2 items-center">
    <img
      src="@/app/ui/assets/svg/sti-reverse-scan/icon-dangerous-goods.svg"
      alt="dangerous-goods-icon"
      width="140"
    />
    <div class="flex flex-col gap-2 justify-center" style="width: fit-content;">
      <div class="flex flex-row items-center justify-center">
        <img
          src="@/app/ui/assets/svg/sti-reverse-scan/icon-dangerous-goods-text.svg"
          alt="dangerous-goods-label"
        />
      </div>
      <div class="flex flex-row items-center gap-4">
        <img
          v-if="isStiDest"
          src="@/app/ui/assets/svg/sti-reverse-scan/icon-sti-dest.svg"
          alt="sti-sti-dest-icon"
          width="180"
        />
        <img
          v-else
          src="@/app/ui/assets/svg/sti-reverse-scan/icon-sti.svg"
          alt="sti-sti"
          width="95"
        />
        <div
          v-if="regionName"
          class="px-4 py-2 rounded-full bg-green-lp-100 text-white text-2xl font-bold"
        >
          {{ regionName }}
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { prop, Vue } from "vue-class-component";

class Props {
  isStiDest = prop<boolean>({
    default: false,
    required: false,
    type: Boolean
  });
  regionName = prop<string>({
    default: "",
    required: false,
    type: String
  });
}

export default class DangerousGoodsIcon extends Vue.with(Props) {}
</script>
