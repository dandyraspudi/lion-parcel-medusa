<template>
  <div class="flex flex-col" style="height: 234px">
    <div class="font-semibold">Belum STI-DEST, proses sekarang!</div>
    <div
      class="background-gradient-blue text-white pl-4 pr-2 py-3 rounded-lg w-full flex justify-between items-center cursor-pointer relative mt-2"
      @click="onClickCard"
      style="height: 202px;"
    >
      <img class="absolute top-0 right-0 bottom-0 object-cover h-full"
        src="@/app/ui/assets/svg/bg-header-before-sti-dest.svg" />
      <div id="textContainer" class="flex flex-col w-full pr-2">
        <div class="flex justify-between">
          <div class="font-montserrat line-height-075 text-20px">
            Kargo pesawat | Truk | Kapal
          </div>
          <img class="ml-2" src="@/app/ui/assets/svg/chevron-right-white.svg" />
        </div>
        <skeleton class="mt-3" width="100%" height="62px" v-show="isLoading" />
        <div class="flex flex-row font-montserrat font-bold text-center" v-show="!isLoading">
          <div id="textCargo1" class="cargo-text-container">{{ totalCargoPlane }}</div>
          <div id="textDivider1" class="content-center mx-1 cargo-text-divider-container">|</div>
          <div id="textCargo2" class="cargo-text-container">{{ totalCargoTruck }}</div>
          <div id="textDivider2" class="content-center mx-1 cargo-text-divider-container">|</div>
          <div id="textCargo3" class="cargo-text-container">{{ totalCargoShip }}</div>
        </div>
        <skeleton class="mt-6" width="340px" height="30px" v-show="isLoading" />
        <div class="font-montserrat font-semibold mt-6" style="font-size: 24px" v-show="!isLoading">
          {{ totalSttNeedStiDest.toLocaleString("id") }} STT
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options,prop, Vue } from "vue-class-component";
import Skeleton from "@/app/ui/components/skeleton/index.vue";

class Props {
  totalCargoTruck = prop<number>({
    default: 0
  });
  totalCargoPlane = prop<number>({
    default: 0
  });
  totalCargoShip = prop<number>({
    default: 0
  });
  totalSttNeedStiDest = prop<number>({
    default: 0
  });
  isLoading = prop<boolean>({
    default: false
  });
}

@Options({
  components: {
    Skeleton
  }
})
export default class HeaderBeforeSTIDest extends Vue.with(Props) {
  mounted() {
    this.adjustFontSize();
    window.onload = this.adjustFontSize;
    window.addEventListener("resize", this.adjustFontSize);
  }

  adjustFontSize() {
    const textContainer = document.getElementById('textContainer') as HTMLElement;
    const textCargo1 = document.getElementById('textCargo1') as HTMLElement;
    const textCargo2 = document.getElementById('textCargo2') as HTMLElement;
    const textCargo3 = document.getElementById('textCargo3') as HTMLElement;
    const textDivider1 = document.getElementById('textDivider1') as HTMLElement;
    const textDivider2 = document.getElementById('textDivider2') as HTMLElement;

    if (!textContainer) {
      return;
    }

    let fontCargoSize = 60;
    let fontDividerSize = 24;
    const minCargoFontSize = 28;

    while (textContainer.scrollWidth > textContainer.clientWidth && fontCargoSize > minCargoFontSize) {
      fontCargoSize -= 1;
      fontDividerSize -= 0.5;
      textCargo1.style.fontSize = `${fontCargoSize}px`;
      textCargo2.style.fontSize = `${fontCargoSize}px`;
      textCargo3.style.fontSize = `${fontCargoSize}px`;
      textDivider1.style.fontSize = `${fontDividerSize}px`;
      textDivider2.style.fontSize = `${fontDividerSize}px`;
    }
  }

  onClickCard() {
    this.$router.push(
      "/sti-dest/need-to-sti-dest-del?filter-now=false&filter-overdue=false"
    );
  }
}
</script>

<style scoped>
.background-gradient-blue {
  background: linear-gradient(90deg, #1C54C5 0%, #1C54C5 98.5%);
}

.line-height-075 {
  line-height: 0.75;
}

.cargo-text-container {
  font-size: 60px;
}

.cargo-text-divider-container {
  font-size: 24px;
}
</style>