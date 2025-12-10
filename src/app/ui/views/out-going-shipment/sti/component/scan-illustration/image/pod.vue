<template>
  <div v-if="flag.toLowerCase().includes('kiriman penting')">
    <div
      class="flex flex-col justify-center items-center gap-2"
      style="width: fit-content;"
    >
      <div class="flex flex-row justify-center items-center">
        <img
          src="@/app/ui/assets/svg/sti-reverse-scan/icon-pod.svg"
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
            Kiriman Penting
          </div>
        </div>
      </div>
      <div v-if="!regionName" class="text-red-lp-500 text-xl font-semibold">
        Kiriman Penting
      </div>
    </div>
  </div>
  <div v-if="flag.toLowerCase().includes('lewat batas sla')">
    <div
      class="flex flex-col justify-center items-center gap-2"
      style="width: fit-content;"
    >
      <div class="flex flex-row justify-center items-center">
        <img
          src="@/app/ui/assets/svg/sti-reverse-scan/icon-pod.svg"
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
            Batas POD Terlewati
          </div>
        </div>
      </div>
      <div v-if="!regionName" class="text-red-lp-500 text-xl font-semibold">
        Batas POD Terlewati
      </div>
    </div>
  </div>
  <div
    v-if="
      flag.toLowerCase().includes('sla hari ini') ||
        flag.toLowerCase().includes('delivery ulang')
    "
  >
    <div
      class="flex flex-col justify-center items-center gap-2"
      style="width: fit-content;"
    >
      <div class="flex flex-row justify-center items-center">
        <img
          src="@/app/ui/assets/svg/sti-reverse-scan/icon-pod.svg"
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
            Batas POD Hari Ini
          </div>
        </div>
      </div>
      <div v-if="!regionName" class="text-red-lp-500 text-xl font-semibold">
        Batas POD Hari Ini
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
export default class PodIcon extends Vue.with(Props) {}
</script>
