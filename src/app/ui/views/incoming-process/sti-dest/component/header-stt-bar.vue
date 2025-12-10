<template>
  <div class="flex flex-col px-0 bg-lp-white w-full">
    <div class="flex text-gray-lp-300 pb-2 font-semibold">
      Penting untuk diproses hari ini!
    </div>
    <div class="flex flex-row w-full gap-3">
      <!-- POD -->
      <div
        class="flex flex-grow gap-2 items-center cursor-pointer py-3 px-3 overflow-hidden border border-1 border-gray-lp-1300"
        style="border-radius: 12px; background-image: linear-gradient(90deg, #33333300, #FFF9F7);"
        @click="onClickCard('pod')"
      >
        <div v-if="isLoading" class="flex">
          <Skeleton height="24px" width="88px" />
        </div>
        <div v-if="!isLoading" class="flex text-20px font-semibold text-red-lp-300">
          {{ totalPodString }} STT
        </div>
        <div class="flex flex-grow text-12px font-semibold text-gray-lp-300">
          Segera POD
        </div>
        <div>
          <img
            src="@/app/ui/assets/svg/chevron-right-red.svg"
            alt=""
            class="h-5 mx-auto"
          />
        </div>
      </div>

      <!-- RTS -->
      <div
        class="flex flex-grow gap-2 items-center cursor-pointer py-3 px-3 overflow-hidden border border-1 border-gray-lp-1300"
        style="border-radius: 12px; background-image: linear-gradient(90deg, #33333300, #FFF9F7);"
        @click="onClickCard('rts')"
      >
        <div v-if="isLoading" class="flex">
          <Skeleton height="24px" width="88px" />
        </div>
        <div v-if="!isLoading" class="flex text-20px font-semibold text-yellow-lp-100">
          {{ totalRtsString }} STT
        </div>
        <div class="flex flex-grow text-12px font-semibold text-gray-lp-300">
          Segera RTS
        </div>
        <div>
          <img
            src="@/app/ui/assets/svg/chevron-right-orange.svg"
            alt=""
            class="h-5 mx-auto"
          />
        </div>
      </div>

      <!-- HAL -->
      <div
        class="flex flex-grow gap-2 items-center cursor-pointer py-3 px-3 overflow-hidden border border-1 border-gray-lp-1300"
        style="border-radius: 12px; background-image: linear-gradient(90deg, #33333300, #FFF9F7);"
        @click="onClickCard('hal')"
      >
        <div v-if="isLoading" class="flex">
          <Skeleton height="24px" width="88px" />
        </div>
        <div v-if="!isLoading" class="flex text-20px font-semibold text-yellow-lp-100">
          {{ totalHalString }} STT
        </div>
        <div class="flex flex-grow text-12px font-semibold text-gray-lp-300">
          Segera HAL
        </div>
        <div>
          <img
            src="@/app/ui/assets/svg/chevron-right-orange.svg"
            alt=""
            class="h-5 mx-auto"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import OverlayPanel from "primevue/overlaypanel";
import Skeleton from "@/app/ui/components/skeleton/index.vue";

class Props {
  totalPod = prop<number>({
    default: 0
  });
  totalRts = prop<number>({
    default: 0
  });
  totalHal = prop<number>({
    default: 0
  });
  isLoading = prop<boolean>({
    default: false
  });
}

@Options({
  components: {
    OverlayPanel,
    Skeleton
  }
})
export default class HeaderSTTShouldDel extends Vue.with(Props) {
  get totalPodString() {
    return this.totalPod.toLocaleString("id");
  }

  get totalRtsString() {
    return this.totalRts.toLocaleString("id");
  }

  get totalHalString() {
    return this.totalHal.toLocaleString("id");
  }

  onClickCard(stt: string) {
    this.$router.push(`/urgent-delivery-management/urgent-${stt}`);
  }
}
</script>
