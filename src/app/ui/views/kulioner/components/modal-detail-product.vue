<!-- eslint-disable @typescript-eslint/camelcase -->
<template>
  <div v-if="showPopupDetailProduct" class="font-montserrat">
    <div
      class="justify-center items-center py-6 flex overflow-hidden fixed inset-0 z-40 outline-none focus:outline-none"
    >
      <div
        :class="
          `w-2/5 relative flex flex-col justify-between bg-white rounded-xl`
        "
      >
        <slot>
          <div :class="`px-4 py-2 border-gray-lp-400 border-b`">
            <div class="inline-flex justify-between w-full">
              <div class="font-semibold text-base mr-4 text-gray-lp-300">
                Semua produk pesanan
              </div>
              <img
                src="@/app/ui/assets/svg/x.svg"
                class="w-4 cursor-pointer"
                @click="onClosePopup"
                alt="x"
              />
            </div>
          </div>
          <div class="content overflow-auto px-4" style="height: 25vh">
            <div v-for="(detail, index) in data" :key="index">
              <div class="flex gap-4 py-2 text-black-lp-100">
                <div class="items-center flex text-sm">
                  {{ index + 1 }}
                </div>
                <img
                  :src="detail.kodProductThumbnail"
                  alt="Gambar"
                  class="w-10 rounded"
                />
                <div class="overflow-hidden">
                  <p class="text-[16px] font-bold overflow-hidden overflow-ellipsis whitespace-nowrap">
                    {{ detail.kodProductName }}
                  </p>
                  <p class="text-sm">
                    {{ detail.kodQuantity }} X {{ formatPrice(detail.kodPrice) }}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div class="text-sm border-t px-4 py-2 flex justify-between text-gray-lp-300">
            <div>
              Total kuantitas
            </div>
            <div class="font-bold">{{ sumQuantity }}</div>
          </div>
        </slot>
      </div>
    </div>
    <div class="opacity-75 fixed inset-0 z-30 bg-black"></div>
  </div>
</template>

<script lang="ts">
import { formatPriceRP } from "@/app/infrastructures/misc/Utils";
import { prop, Vue } from "vue-class-component";

class Props {
  showPopupDetailProduct = prop<boolean>({
    default: false,
    type: Boolean
  });
  onClosePopup = prop<Function>({
    required: true
  });
  data = prop<any>({
    required: true
  });
}
export default class ModalDetailProductKulioner extends Vue.with(Props) {
  get sumQuantity() {
    return this.data.reduce((sum: any, item: any) => sum + item.kodQuantity, 0);
  }
  formatPrice(val: any) {
    return formatPriceRP(val);
  }
}
</script>

<style>
/* Scroll content */
.content::-webkit-scrollbar {
  background: transparent;
  width: 5px;
  left: -10px;
}
.content::-webkit-scrollbar-track {
  background: transparent;
}
.content::-webkit-scrollbar-thumb {
  width: 5px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.content::-webkit-scrollbar-corner {
  background-color: transparent;
}
</style>
