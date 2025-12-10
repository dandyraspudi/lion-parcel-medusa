<template>
  <div class="flex flex-col px-0 bg-lp-white w-full">
    <div class="flex text-gray-lp-300 font-semibold">
      Telat DEL, proses sekarang!
      <div v-if="statusChipsStyle" class="ml-1 mb-2 relative">
        <img
          @mouseenter="toggleStatusPanel($event, 'tooltipStatus')"
          @mouseleave="toggleStatusPanel($event, 'tooltipStatus')"
          :src="
            toolTip1
              ? require('@/app/ui/assets/svg/info-red.svg')
              : require('@/app/ui/assets/svg/info.svg')
          "
          alt=""
        />
        <OverlayPanel ref="tooltipStatus" appendTo="body">
          <div class="text-12px text-gray-lp-300">
            STT telah sampai di Consolidator (STI DEST). Delivery sekarang!
          </div>
        </OverlayPanel>
      </div>
    </div>
    <div
      class="relative flex flex-col flex-grow py-3 px-3 overflow-hidden text-white cursor-pointer"
      style="border-radius: 12px; background-image: linear-gradient(90deg, #FFCB01, #F5A324); height: 202px;"
      @click="onClickCard"
    >
      <img
        class="absolute bottom-0 right-0 size-full"
        src="@/app/ui/assets/svg/bg-header-stt-overdue-del.svg"
      />
      <div class="flex items-center">
        <div class="flex flex-grow text-20px">
          Total STT
        </div>
        <div>
          <img src="@/app/ui/assets/svg/chevron-right-white.svg" alt="" />
        </div>
      </div>
      <div
        v-if="!isLoading"
        class="flex flex-grow text-left content-center font-bold"
        style="font-size: clamp(14px, 4vw, 50px);"
      >
        {{ totalStt }}
      </div>
      <div v-if="isLoading" class="flex flex-grow">
        <Skeleton height="3rem" width="100%" />
      </div>
      <div class="text-left" style="font-size: clamp(14px, 1vw, 16px);">
        Dalam kota / Antar kota
      </div>
      <div
        v-if="!isLoading"
        class="text-left font-semibold"
        style="font-size: clamp(16px, 1vw, 20px);"
      >
        {{ totalDelIntracity }} / {{ totalDelIntercity }} STT
      </div>
      <div v-if="isLoading" class="flex">
        <Skeleton height="2rem" width="100%" />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import OverlayPanel from "primevue/overlaypanel";
import Skeleton from "@/app/ui/components/skeleton/index.vue";

class Props {
  totalDelOverdue = prop<number>({
    default: 0
  });
  totalDelIntracity = prop<number>({
    default: 0
  });
  totalDelIntercity = prop<number>({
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
  toolTip1 = false;
  statusChipsStyle = true;

  toggleStatusPanel(event: any, name: string) {
    const refs: any = this.$refs;
    if (name === "tooltipStatus") {
      this.toolTip1 = !this.toolTip1;
    }
    refs[name].toggle(event);
  }

  get totalStt() {
    return this.totalDelOverdue.toLocaleString("id");
  }

  onClickCard() {
    this.$router.push(
      "/sti-dest/need-to-sti-dest-del?filter-now=false&filter-overdue=true"
    );
  }
}
</script>
