<template>
  <div
    ref="modal"
    tabindex="0"
    @keyup.esc="closeModal"
    v-if="modelValue"
    @click.self="closeModal"
    class="justify-center items-center flex bg-overlay fixed inset-0 z-50 overflow-hidden"
  >
    <div
      style="max-height: 80vh; width: 90vw"
      class="relative bg-white text-gray-lp-300 max-w-full flex-col justify-between flex rounded-2xl"
    >
      <div class="flex flex-no-wrap">
        <div
          style="border-radius: 1rem 0 0 1rem; width: 30%;"
          class="bg-gray-lp-200 mx-auto pb-6 pt-12 flex flex-col justify-between"
        >
          <div class="flex flex-wrap justify-center">
            <img
              :src="qrCode"
              :class="`w-1/2 mb-6 mt-0 ${expiredAt && 'opacity-50'}`"
              alt="qrcode-referral"
            />
          </div>
          <ActiveQR v-if="!expiredAt" :link="link" />
          <InActiveQR v-else :expiredAt="expiredAt" />
        </div>
        <div style="width: 70%" class="relative">
          <img
            src="@/app/ui/assets/svg/x.svg"
            class="w-6 cursor-pointer absolute"
            style="top: 1rem; right: 1.5rem;"
            @click="closeModal"
            alt="x"
          />
          <div
            class="inline-flex justify-between w-full border-b border-gray-lp-400"
          >
            <div class="text-20px font-semibold px-6 py-4">
              Program Affiliate
            </div>
          </div>
          <div class="p-6 text-black-lp-300">
            <img
              src="@/app/ui/assets/images/banner-bisa-belanja-popup.webp"
              class="w-full h-auto"
              alt="banner-bisa-belanja"
            />
            <div class="font-bold text-14px mt-6">
              Dapatkan Komisi dengan mengajak pelanggan Anda belanja di
              <span class="text-red-lp-300">BisaBelanja</span> dengan cara :
            </div>
            <ul class="list-disc px-8 mt-3 font-normal space-y-1 text-14px">
              <li>
                Lion Parcel Agent membagikan
                <span class="font-bold">link toko</span> kemitraannya kepada
                pelanggan
              </li>
              <li>
                <span class="font-bold">Link toko</span> akan masuk ke website
                dan dapat diakses oleh pelanggan
              </li>
              <li>
                Pelanggan melakukan login / signup untuk memesan produk
              </li>
              <li>
                Pelanggan melakukan check out dan melakukan pembayaran sesuai
                metode pembayaran yang tersedia
              </li>
              <li>
                Barang dikirim oleh Lion parcel dan diterima oleh pelanggan
              </li>
              <li>
                POS mendapatkan komisi yang akan diberikan ke dalam saldo
                genesis
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import ActiveQR from "./active.vue";
import InActiveQR from "./inactive.vue";

class Props {
  modelValue = prop<boolean>({
    type: Boolean,
    default: false
  });
  link = prop<string>({
    type: String,
    default: ""
  });
  qrCode = prop<string>({
    type: String,
    default: ""
  });
  expiredAt = prop<string>({
    type: String,
    default: ""
  });
}

@Options({
  emits: ["update:modelValue"],
  components: {
    ActiveQR,
    InActiveQR
  }
})
export default class ReferralBelanja extends Vue.with(Props) {
  closeModal() {
    this.$emit("update:modelValue", false);
  }
}
</script>
