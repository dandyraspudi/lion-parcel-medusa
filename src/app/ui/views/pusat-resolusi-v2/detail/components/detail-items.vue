<template>
  <div
    :class="
      `${
        isCollapsed ? '' : 'pb-2'
      } pt-2 bg-white rounded-lg border border-gray-lp-1400 mt-2`
    "
  >
    <div
      :class="
        `${
          isCollapsed ? '' : 'mb-2'
        } pb-2 flex items-center justify-between border-b px-2`
      "
    >
      <h2 class="text-base font-semibold text-gray-lp-300">Detail barang</h2>
      <button
        class="p-2 hover:bg-gray-100 rounded-full"
        @click="toggleCollapse"
      >
        <img
          src="@/app/ui/assets/svg/chevron-down-black.svg"
          class="w-6 h-6 transition-transform duration-200"
          :class="{ 'transform rotate-180': !isCollapsed }"
          alt="chevron"
        />
      </button>
    </div>

    <div v-show="!isCollapsed" class="space-y-1 px-2">
      <!-- First Section -->
      <div class="flex flex-col gap-1 pb-2">
        <div class="flex flex-row gap-3">
          <div class="font-medium text-sm text-gray-lp-600 w-1/2">Berat kotor</div>
          <div class="font-medium text-sm text-gray-lp-600 w-1/2">Dimensi</div>
        </div>
        <div class="flex flex-row gap-3">
          <div class="font-semibold text-base text-gray-lp-300 w-1/2">{{ formatWeightNumber(summary.grossWeight) }} kg</div>
          <div class="font-semibold text-base text-gray-lp-300 w-1/2">{{ summary.dimLength }} x {{ summary.dimWidth }} x {{ summary.dimHeight }} cm</div>
        </div>
      </div>

      <!-- Second Section -->
      <div class="flex flex-col gap-1 pb-2">
        <div class="flex flex-row gap-3">
          <div class="font-medium text-sm text-gray-lp-600 w-1/2">Berat dikenakan biaya</div>
          <div class="font-medium text-sm text-gray-lp-600 w-1/2">Koli</div>
        </div>
        <div class="flex flex-row gap-3">
          <div class="font-semibold text-base text-gray-lp-300 w-1/2">{{ formatWeightNumber(summary.chargeableWeight) }} kg</div>
          <div class="font-semibold text-base text-gray-lp-300 w-1/2">{{ summary.totalPiece }}</div>
        </div>
      </div>

      <!-- Third Section -->
      <div class="flex flex-col gap-1 pb-2">
        <div class="flex flex-row gap-3">
          <div class="font-medium text-sm text-gray-lp-600 w-1/2">Tagihan COD</div>
          <div class="font-medium text-sm text-gray-lp-600 w-1/2">Harga barang</div>
        </div>
        <div class="flex flex-row gap-3">
          <div class="font-semibold text-base text-gray-lp-300 w-1/2">{{ formatPriceNumber(summary.codAmount) }}</div>
          <div class="font-semibold text-base text-gray-lp-300 w-1/2">{{ formatPriceNumber(summary.goodsPrice) }}</div>
        </div>
      </div>

      <!-- Fourth Section -->
      <div class="flex flex-col gap-1 pb-2">
        <div class="font-medium text-sm text-gray-lp-600">Asuransi</div>
        <div class="font-semibold text-base text-gray-lp-300">{{ summary.isInsurance ? "Ya" : "Tidak" }}</div>
      </div>

      <!-- Last Courier Section -->
      <div class="flex flex-col gap-1">
        <div class="font-medium text-sm text-gray-lp-600">Komoditas</div>
        <div class="flex flex-row gap-1">
          <div class="overflow-ellipsis overflow-hidden whitespace-nowrap">
            <div 
              class="font-semibold text-base overflow-ellipsis overflow-hidden whitespace-nowrap text-gray-lp-300 cursor-default" 
              @mouseenter="toggleTooltip($event)"
              @mouseleave="toggleTooltip($event)"
            >
              {{ summary.commodityName }}
            </div>
            <OverlayPanel
              ref="commodityName"
              appendTo="body"
              :style="{
                backgroundColor: '#4D4D4D',
                color: '#ffffff'
              }"
            >
              <div class="flex flex-col text-12px">
                <div class="font-bold">
                  {{ summary.commodityName }}
                </div>
              </div>
            </OverlayPanel>
          </div>
          <div 
            v-if="summary.commodityIsQuarantine || summary.commodityIsDg"
            class="flex flex-row gap-1 justify-end items-center"
          >
            <span v-if="summary.commodityIsQuarantine" class="bg-yellow-lp-200 rounded text-center text-yellow-lp-100 font-medium text-xs px-1">
              K
            </span>
            <span v-if="summary.commodityIsDg" class="ml-1 bg-red-lp-600 rounded text-center text-red-lp-1600 font-medium text-xs px-1">
              DG
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { formatDate, formatPrice } from "@/app/infrastructures/misc/Utils";
import { Options, prop, Vue } from "vue-class-component";
import OverlayPanel from "primevue/overlaypanel";

class Props {
  summary = prop<any>({
    required: true
  });
}

@Options({
  components: {
    OverlayPanel
  }
})

export default class DetailItems extends Vue.with(Props) {
  private isCollapsed = false;

  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
  formatDateTime(date: any): string {
    return formatDate(date);
  }

  formatPriceNumber(price: number) {
    return price? formatPrice(price) : "-";
  }

  formatWeightNumber(weight: number) {
    const fixed = weight.toFixed(2);
    const [integerPart, decimalPart] = fixed.split('.');
    return decimalPart === '00' ? integerPart : `${integerPart},${decimalPart}`;
  }

  toggleTooltip(event: any) {
    const refs: any = this.$refs;
    refs["commodityName"].toggle(event);
  }
}
</script>
