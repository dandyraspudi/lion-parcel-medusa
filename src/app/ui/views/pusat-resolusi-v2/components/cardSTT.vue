<template>
  <div class="relative" v-show="dataSTT.length > 0">
    <div class=" text-gray-lp-600 text-xs mb-2">STT/shipment id terakhir</div>
    <div
      ref="cardContainer"
      class="w-full flex flex-row space-x-2 overflow-hidden scroll-smooth"
    >
      <!-- Card -->
      <div v-for="(item, index) in dataSTT" :key="index">
        <div
          class="inline-block border rounded-md p-2 border-gray-lp-1400 bg-white cursor-pointer"
          @click="() => onSelectStt(item)"
        >
          <div class="flex flex-row gap-2 mb-2">
            <p class="text-gray-lp-300 text-xs font-semibold">
              {{ item.sttNo }}
            </p>
            <div
              class=" w-auto h-auto whitespace-nowrap text-gray-lp-300 text-10px font-semibold bg-gray-lp-200 text-center rounded-2xl px-2 py-0.5"
            >
              {{ item.lastStatus }}
            </div>
          </div>
          <div class="flex flex-row items-center space-x-2">
            <p class="text-gray-lp-800 text-xs font-medium">
              {{ item.senderName.split(' ')[0] }}
            </p>
            <img
              src="@/app/ui/assets/svg/ics_ellipse.svg"
              class=" w-1 h-1 block m-auto"
              alt="icon-ellipse"
            />
            <p class="text-gray-lp-800 text-xs font-medium ">
              {{ item.originCity }}
            </p>
            <img
              src="@/app/ui/assets/svg/ics_o_arrow_right.svg"
              class="w-4 h-4 block m-auto"
              alt="arrow-right"
            />
            <p class="text-gray-lp-800 text-xs font-medium ">
              {{ item.destinationCity }}
            </p>
          </div>
        </div>
      </div>
    </div>
    <!-- btn_next -->
    <div
      v-if="showRightButton"
      class="cursor-pointer absolute right-0 z-20"
      style="top: 40%;"
      @click="scrollRight(true)"
    >
      <img
        src="@/app/ui/assets/svg/chevron_circle.svg"
        alt="next"
        width="50"
        height="50"
      />
    </div>
    <div
      v-if="showLeftButton"
      class="cursor-pointer absolute left-0 z-20"
      style="top: 36%;"
      @click="scrollRight(false)"
    >
      <img
        style="transform: rotate(180deg);"
        src="@/app/ui/assets/svg/chevron_circle.svg"
        alt="prev"
        width="50"
        height="50"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { PusatResolusiV2Controller } from "@/app/ui/controllers/PusatResolusiV2Controller";
import { PusatResolusiSTT } from "@/domain/entities/PusatResolusiV2";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import { ListSTTPusatResolusi } from '@/data/payload/api/PusatResolusiV2ApiRequest';

@Options({
  emits: ["select"]
})
export default class CardSTT extends Vue {
  private scrollAmount = 300;
  public showLeftButton = false;
  public showRightButton = true;
  private currentPage = 1;
  private isLoading = false;
  private hasMoreData = true;

  public mounted() {
    this.updateNavigationButtons();
    this.getSTTList();
  }

  public updateNavigationButtons() {
    const container = this.$refs.cardContainer as HTMLElement;
    if (container) {
      this.showLeftButton = container.scrollLeft > 0;
      this.showRightButton =
        container.scrollLeft < container.scrollWidth - container.clientWidth;
    }
  }

  get dataSTT(): PusatResolusiSTT[] {
    return PusatResolusiV2Controller.lastSttOrShipmentNoList;
  }
 

  private shouldLoadMoreData(isRight: boolean, newScrollPosition: number, maxScroll: number): boolean {
    return isRight && 
           newScrollPosition >= maxScroll * 0.8 && 
           !this.isLoading && 
           this.hasMoreData;
  }

  public scrollRight(isRight = true) {
    const container = this.$refs.cardContainer as HTMLElement;
    if (container) {
      const maxScroll = container.scrollWidth - container.clientWidth;
      const newScrollPosition = isRight
        ? Math.min(container.scrollLeft + this.scrollAmount, maxScroll)
        : Math.max(container.scrollLeft - this.scrollAmount, 0);

      container.scrollTo({
        left: newScrollPosition,
        behavior: "smooth"
      });

      if (this.shouldLoadMoreData(isRight, newScrollPosition, maxScroll)) {
        this.loadMoreData();
      }

      setTimeout(() => {
        this.updateNavigationButtons();
      }, 500);
    }
  }

  onSelectStt(item: PusatResolusiSTT) {
    this.$emit("select", item);
  }
  
  private async loadMoreData() {
    this.currentPage++;
    await this.getSTTList(false);
  }

  async getSTTList(reset = true) {
    if (this.isLoading) return;

    try {
      this.isLoading = true;
      if (reset) {
        this.currentPage = 1;
        MainAppController.showLoading();
      }

      const getData = await PusatResolusiV2Controller.getSTTList({
        params: new ListSTTPusatResolusi({
          page: this.currentPage,
          limit: 20
        })
      });

      if (reset) {
        PusatResolusiV2Controller.setLastSttOrShipmentNoList(getData.data);
      } else {
        // Append new data to existing list
        PusatResolusiV2Controller.setLastSttOrShipmentNoList([
          ...PusatResolusiV2Controller.lastSttOrShipmentNoList,
          ...getData.data
        ]);
      }

      // Check if we have more data
      this.hasMoreData = getData.data.length === 20;

      this.$nextTick(() => {
        this.updateNavigationButtons();
      });
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Gagal mengambil data STT!")
      );
    } finally {
      this.isLoading = false;
      if (reset) {
        MainAppController.closeLoading();
      }
    }
  }
}
</script>

<style scoped>
.scroll-smooth {
  -ms-overflow-style: none; /* Internet Explorer dan Edge */
  scrollbar-width: none; /* Firefox */
}

.scroll-smooth::-webkit-scrollbar {
  display: none; /* Chrome, Safari dan Opera */
}
</style>
