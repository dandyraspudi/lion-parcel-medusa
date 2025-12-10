<template>
  <section class="rounded-lg border border-gray-lp-1400">
    <div class="border-b border-gray-lp-1400 p-2">
      <div class="flex flex-row items-center justify-between">
        <div class="flex flex-col" style="gap: 2px;">
          <div class="flex flex-row gap-1 items-center">
            <div class="text-gray-lp-300 text-base font-semibold">{{ detailData.sttNo }}</div>
            <div
              class="rounded-2xl bg-gray-lp-200 px-2 text-xs text-gray-lp-300 font-medium"
              style="width: fit-content;"
            >
              {{ detailData.lastStatus }}
            </div>
          </div>
          <div class="text-xs font-medium text-gray-lp-800">Tanggal diperbarui: {{ updatedAt }}.</div>
        </div>
        <button
          v-if="!isSummary"
          class="p-2 hover:bg-gray-100 rounded-full"
          @click="() => isCollapsed = !isCollapsed"
        >
          <img
            src="@/app/ui/assets/svg/chevron-down-black.svg"
            class="w-6 h-6 transition-transform duration-200"
            :class="{ 'transform rotate-180': !isCollapsed }"
            alt="chevron"
          />
        </button>
      </div>
    </div>
    <div :class="[{'h-0 p-0 overflow-hidden hidden': isCollapsed}, {'px-2 py-2.5': !isCollapsed}]">
      <div v-if="!isSummary" class="flex flex-col gap-1" style="width: 96%;">
        <div class="text-sm font-medium text-gray-lp-600">Tanggal booking</div>
        <div class="flex flex-col">
          <div class="font-semibold text-gray-lp-300">{{ bookingDate }}</div>
          <div class="flex flex-row gap-2 items-center">
            <div class="text-xs font-medium text-gray-lp-800 whitespace-nowrap overflow-ellipsis overflow-hidden">{{ detailData.posName }}</div>
            <div v-if="detailData.posLevel" class="flex flex-row items-center">
              <img width="16" height="16" :src="require(`@/app/ui/assets/svg/level/${level?.icon}.svg`)" alt="level" />
              <div :class="`text-xs font-medium text-${level?.color}`">
                {{ level?.title }}
              </div>
            </div>  
          </div>
        </div>
      </div>
      <div class="flex flex-row items-baseline justify-between mt-3">
        <div class="flex flex-col gap-1">
          <div class="text-sm font-medium text-gray-lp-600">Rute pengiriman</div>
          <div class="flex flex-row items-center font-semibold text-gray-lp-300">
            {{ detailData.origin }}
            <img
              width="64"
              src="@/app/ui/assets/svg/ics_f_plane_flight_line.svg"
              alt="plane-line"
            />
            {{ detailData.destination }}
          </div>
        </div>
        <div class="flex flex-col gap-1">
          <div class="text-sm font-medium text-gray-lp-600 text-right">Jenis pengiriman</div>
          <div class="flex flex-row items-center gap-2">
            <img :src="mapProductLogo(detailData.productType)" style="height: 16px;" />
            <img
              v-if="detailData.isCOD && !detailData.isDFOD"
              src="@/app/ui/assets/svg/new-cod.svg"
              style="height: 15px;"
            />
            <img
              v-if="detailData.isCOD && detailData.isDFOD"
              src="@/app/ui/assets/svg/new-dfod.svg"
              style="height: 15px;"
            />
            <div
              v-if="!detailData.isCOD && !detailData.isDFOD"
              class="border border-gray-lp-1600 bg-gray-lp-1000 text-gray-lp-800 text-10px px-3 py-1"
              style="border-radius: 4px;"
            >
              Non COD
            </div>
          </div>
        </div>
      </div>
      <div class="flex flex-col gap-1 mt-3">
        <div class="text-sm font-medium text-gray-lp-600">Estimasi pengiriman</div>
        <div class="flex flex-row items-center gap-1">
          <div class="font-semibold text-red-lp-100" :class="{'text-gray-lp-300': detailData.isOnSLA}">{{ estimationDate }}</div>
          <div v-show="showBadgeSLA">
            <div v-if="detailData.isOnSLA" class="text-sm font-medium rounded-2xl px-2 bg-green-lp-300 text-green-lp-400">On SLA</div>
            <div v-else class="text-sm font-medium rounded-2xl px-2 bg-red-lp-600 text-red-lp-100">Over SLA</div>
          </div>
        </div>
      </div>
    </div>
    <div :class="[{'h-0 p-0 border-0 overflow-hidden hidden': isCollapsed}, {'border-t border-gray-lp-1400 p-2 flex flex-row justify-center items-center': !isCollapsed}]">
      <button
        class="underline text-sm text-red-lp-100 font-semibold flex flex-row justify-center items-center gap-1"
        @click="onTrackingSTT"
      >
        <img src="@/app/ui/assets/svg/ics_f_cursor.svg" width="18" height="18" />
        Lacak
      </button>
    </div>
  </section>
  <ModalV2
    v-if="isShowTrackingModal"
    class="tracking-modal-pusat-resolusi-v2"
    title="Detail tracking STT"
    isCustomTitle
    :onClose="onCloseTrackingModal"
    :showFooter="false"
  >
    <template #custom-title>
      <div class="text-xl text-gray-lp-300 font-semibold">Detail tracking STT</div>
    </template>
    <template #content>
      <TrackingV2  :isForModal="true" />
    </template>
  </ModalV2>
</template>
<script lang="ts">
import {Vue, prop, Options} from "vue-class-component";
import levelingPartner from '@/app/infrastructures/misc/common-library/LevelingPartner';
import { SummarySTTData } from '@/domain/entities/PusatResolusiV2';
import { formatDate, formatDateNormal } from '@/app/infrastructures/misc/Utils';
import TrackingV2 from "@/app/ui/views/shipment/tracking-stt-cargo/tracking-stt-tab/v2/index.vue";
import { TrackingController } from '@/app/ui/controllers/TrackingController';
import { TrackingSttData, TrackingSttDetailData } from '@/domain/entities/TrackingStt';

class Props {
  isSummary = prop<boolean>({
    type: Boolean,
    default: false
  });
  detailData = prop<SummarySTTData>({
    type: SummarySTTData,
    required: true
  });
}

@Options({
  components: {
    TrackingV2
  }
})
export default class SummarySTT extends Vue.with(Props) {
  isShowTrackingModal = false;
  isCollapsed = false;

  get level() {
    return levelingPartner(this.detailData.posLevel)
  }

  get updatedAt() {
    return formatDate(this.detailData.updatedAt, "DD MMMM YYYY, HH:mm");
  }

  get bookingDate() {
    return formatDate(this.detailData.bookingDate, "DD MMMM YYYY, HH:mm");
  }

  get estimationDate() {
    return this.detailData.estimationDate ? formatDateNormal(this.detailData.estimationDate, "DD MMMM YYYY") : "-";
  }


  mapProductLogo(productCode: string) {
    const logoMap: any = {
      REGPACK: require("@/app/ui/assets/svg/product-logo/regpack-active.svg"),
      BOSSPACK: require("@/app/ui/assets/svg/product-logo/bosspack-active.svg"),
      INTERPACK: require("@/app/ui/assets/svg/product-logo/interpack-active.svg"),
      JAGOPACK: require("@/app/ui/assets/svg/product-logo/jagopack-active.svg"),
      JUMBOPACK: require("@/app/ui/assets/svg/product-logo/jumbopack-active.svg"),
      JUMBOPACKH2H: require("@/app/ui/assets/svg/product-logo/jumbopackh2h-active.svg"),
      ONEPACK: require("@/app/ui/assets/svg/product-logo/onepack-active.svg"),
      OTOPACK150: require("@/app/ui/assets/svg/product-logo/otopack-150-active.svg"),
      OTOPACK250: require("@/app/ui/assets/svg/product-logo/otopack-250-active.svg"),
      SAMEDAY: require("@/app/ui/assets/svg/product-logo/sameday-active.svg"),
      BIGPACK: require("@/app/ui/assets/svg/product-logo/bigpack-active.svg"),
      BIGPACKFAST: require("@/app/ui/assets/svg/product-logo/bigpackfast-active.svg"),
      INTERPACKMAXI: require("@/app/ui/assets/svg/product-logo/interpackmaxi-active.svg"),
    };

    return logoMap[productCode] || null;
  }

  async onTrackingSTT() {
    await this.$router.replace({query: {'stt-no': this.detailData.sttNo}})
    TrackingController.setLoading(true);
    this.isShowTrackingModal = true;
  }

  async onCloseTrackingModal() {
    await this.$router.replace({query: {}})
    TrackingController.setTrackingSttData(new TrackingSttData(new TrackingSttDetailData(), []));
    TrackingController.setTrackingSttSecondData(new TrackingSttData(new TrackingSttDetailData(), []));
    this.isShowTrackingModal = false;
  }

  get showBadgeSLA() {
    const hideSLA = ["CLAIM", "CNX", "RTS", "RTSHQ", "REROUTE"]
    return !hideSLA.includes(this.detailData.lastStatus) && this.detailData.estimationDate;
  }
}
  
</script>
<style>
#app > div > div.px-8.pt-4.flex.flex-col.w-full.overflow-hidden.relative.pb-4 > div.flex.flex-col.h-full > div.flex-grow.p-6.overflow-auto.flex > div.w-1\/3.pl-4.border-l > div > div.mt-3.overflow-hidden > div > div > div.justify-center.items-center.py-6.flex.overflow-hidden.fixed.inset-0.z-40.outline-none.focus\:outline-none > div,
#app > div > div.px-8.pt-4.flex.flex-col.w-full.overflow-hidden.relative.pb-4 > div.flex.flex-col.h-full > div.flex-grow.p-6.overflow-auto.flex > div.w-1\/3.pl-4.border-l > div > div.mt-3.overflow-hidden > div > div > div.font-montserrat.tracking-modal-pusat-resolusi-v2 > div.justify-center.items-center.py-6.flex.overflow-hidden.fixed.inset-0.z-40.outline-none.focus\:outline-none > div {
  width: 925px;
  height: 575px;
  border-radius: 16px;
  justify-content: unset;
}

#app > div > div.px-8.pt-4.flex.flex-col.w-full.overflow-hidden.relative.pb-4 > div.flex.flex-col.h-full > div.flex-grow.p-6.overflow-auto.flex > div.w-1\/3.pl-4.border-l > div > div.mt-3.overflow-hidden > div > div > div.justify-center.items-center.py-6.flex.overflow-hidden.fixed.inset-0.z-40.outline-none.focus\:outline-none > div > div.content.overflow-auto.px-8.py-4,
#app > div > div.px-8.pt-4.flex.flex-col.w-full.overflow-hidden.relative.pb-4 > div.flex.flex-col.h-full > div.flex-grow.p-6.overflow-auto.flex > div.w-1\/3.pl-4.border-l > div > div.mt-3.overflow-hidden > div > div > div.font-montserrat.tracking-modal-pusat-resolusi-v2 > div.justify-center.items-center.py-6.flex.overflow-hidden.fixed.inset-0.z-40.outline-none.focus\:outline-none > div > div.content.overflow-auto.px-8.py-4 {
  padding: 0px 16px 16px 16px;
}

#app > div > div.px-8.pt-4.flex.flex-col.w-full.overflow-hidden.relative.pb-4 > div.flex.flex-col.h-full > div.flex-grow.p-6.overflow-auto.flex > div.w-1\/3.pl-4.border-l > div > div.mt-3.overflow-hidden > div > div > div.justify-center.items-center.py-6.flex.overflow-hidden.fixed.inset-0.z-40.outline-none.focus\:outline-none > div > div.content.overflow-auto.px-8.py-4 > div.w-full.tracking-height.overflow-y-auto.pb-8.relative > div.py-4.sticky.bg-white,
#app > div > div.px-8.pt-4.flex.flex-col.w-full.overflow-hidden.relative.pb-4 > div.flex.flex-col.h-full > div.flex-grow.p-6.overflow-auto.flex > div.w-1\/3.pl-4.border-l > div > div.mt-3.overflow-hidden > div > div > div.font-montserrat.tracking-modal-pusat-resolusi-v2 > div.justify-center.items-center.py-6.flex.overflow-hidden.fixed.inset-0.z-40.outline-none.focus\:outline-none > div > div.content.overflow-auto.px-8.py-4 > div.w-full.tracking-height.overflow-y-auto.pb-8.relative > div.py-4.sticky.bg-white {
  padding: 0px;
}

#app > div > div.px-8.pt-4.flex.flex-col.w-full.overflow-hidden.relative.pb-4 > div.flex.flex-col.h-full > div.flex-grow.p-6.overflow-auto.flex > div.w-1\/3.pl-4.border-l > div > div.mt-3.overflow-hidden > div > div > div.justify-center.items-center.py-6.flex.overflow-hidden.fixed.inset-0.z-40.outline-none.focus\:outline-none > div > div.px-8.py-4.rounded-t.border-b.border-gray-lp-400.mb-2,
#app > div > div.px-8.pt-4.flex.flex-col.w-full.overflow-hidden.relative.pb-4 > div.flex.flex-col.h-full > div.flex-grow.p-6.overflow-auto.flex > div.w-1\/3.pl-4.border-l > div > div.mt-3.overflow-hidden > div > div > div.font-montserrat.tracking-modal-pusat-resolusi-v2 > div.justify-center.items-center.py-6.flex.overflow-hidden.fixed.inset-0.z-40.outline-none.focus\:outline-none > div > div.px-8.py-4.rounded-t.border-b.border-gray-lp-400.mb-2 {
  padding-left: 16px;
}

#app > div > div.px-8.pt-4.flex.flex-col.w-full.overflow-hidden.relative.pb-4 > div.flex.flex-col.h-full > div.flex-grow.p-6.overflow-auto.flex > div.w-1\/3.pl-4.border-l > div > div.mt-3.overflow-hidden > div > div > div.justify-center.items-center.py-6.flex.overflow-hidden.fixed.inset-0.z-40.outline-none.focus\:outline-none > div > div.px-8.py-4.rounded-t.border-b.border-gray-lp-400.mb-2 > div > img,
#app > div > div.px-8.pt-4.flex.flex-col.w-full.overflow-hidden.relative.pb-4 > div.flex.flex-col.h-full > div.flex-grow.p-6.overflow-auto.flex > div.w-1\/3.pl-4.border-l > div > div.mt-3.overflow-hidden > div > div > div.font-montserrat.tracking-modal-pusat-resolusi-v2 > div.justify-center.items-center.py-6.flex.overflow-hidden.fixed.inset-0.z-40.outline-none.focus\:outline-none > div > div.px-8.py-4.rounded-t.border-b.border-gray-lp-400.mb-2 > div > img {
  width: 24px;
  opacity: 0.3;
}
</style>
