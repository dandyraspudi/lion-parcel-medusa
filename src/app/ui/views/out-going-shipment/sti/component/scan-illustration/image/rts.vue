<template>
  <div v-if="flag.toLowerCase() === 'lewat batas rts'">
    <div
      class="flex flex-col justify-center items-center gap-2"
      style="width: fit-content;"
    >
      <div class="flex flex-row justify-center items-center">
        <img
          src="@/app/ui/assets/svg/sti-reverse-scan/icon-rts.svg"
          alt="icon-pod"
        />
      </div>
      <div class="flex flex-row gap-4 items-center">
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
        <div v-if="regionName" class="flex flex-col justify-center items-center gap-2">
          <div
            class="px-4 py-2 rounded-full bg-green-lp-100 text-white text-2xl font-bold"
          >
            {{ regionName }}
          </div>
          <div class="text-red-lp-500 text-xl font-semibold">
            Batas RTS Terlewati
          </div>
        </div>
      </div>
      <div v-if="!regionName" class="text-red-lp-500 text-xl font-semibold">
        Batas RTS Terlewati
      </div>
    </div>
  </div>
  <div v-if="flag.toLowerCase() === 'rts sekarang'">
    <div
      class="flex flex-col justify-center items-center gap-2"
      style="width: fit-content;"
    >
      <div class="flex flex-row justify-center items-center">
        <img
          src="@/app/ui/assets/svg/sti-reverse-scan/icon-rts.svg"
          alt="icon-pod"
        />
      </div>
      <div class="flex flex-row gap-4 items-center">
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
        <div v-if="regionName" class="flex flex-col justify-center items-center gap-2">
          <div
            class="px-4 py-2 rounded-full bg-green-lp-100 text-white text-2xl font-bold"
          >
            {{ regionName }}
          </div>
          <div class="text-red-lp-500 text-xl font-semibold">
            Batas RTS Hari ini
          </div>
        </div>
      </div>
      <div v-if="!regionName" class="text-red-lp-500 text-xl font-semibold">
        Batas RTS Hari ini
      </div>
    </div>
  </div>
  <div v-if="flag.toLowerCase() === 'rts besok'">
    <div
      class="flex flex-col justify-center items-center gap-2"
      style="width: fit-content;"
    >
      <div class="flex flex-row justify-center items-center">
        <img
          src="@/app/ui/assets/svg/sti-reverse-scan/icon-rts.svg"
          alt="icon-pod"
        />
      </div>
      <div class="flex flex-row gap-4 items-center">
        <img
          v-if="isStiDest"
          src="@/app/ui/assets/svg/sti-reverse-scan/icon-sti-dest.svg"
          alt="icon-sti-sti-dest"
        />
        <img
          v-else
          src="@/app/ui/assets/svg/sti-reverse-scan/icon-sti.svg"
          alt="icon-sti"
          width="150"
          height="110"
        />
        <div v-if="regionName" class="flex flex-col justify-center items-center gap-2">
          <div
            class="px-4 py-2 rounded-full bg-green-lp-100 text-white text-2xl font-bold"
          >
            {{ regionName }}
          </div>
          <div class="text-red-lp-500 text-xl font-semibold">
            Batas RTS Besok
          </div>
        </div>
      </div>
      <div v-if="!regionName" class="text-red-lp-500 text-xl font-semibold">
        Batas RTS Besok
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
export default class RTSIcon extends Vue.with(Props) {}
</script>
