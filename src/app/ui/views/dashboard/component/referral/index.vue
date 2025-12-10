<template>
  <div
    @click="toggleReferalDialog(true)"
    class="mt-2 w-full bg-white rounded relative cursor-pointer overflow-hidden"
  >
    <div class="text-right flex">
      <img
        class="self-end w-full"
        src="@/app/ui/assets/svg/referral/banner-referal.svg"
        alt="banner-referral"
        id="banner-referral"
      />
    </div>
  </div>
  <referral-modal
    v-if="referralDialogModelValue"
    title="POS Referral"
    :showFooter="false"
    width="w-6/12"
    :onClose="onCloseModal"
  >
    <template #content>
      <img
        src="@/app/ui/assets/svg/referral/banner-referal.svg"
        class="w-full"
        alt="banner-referral"
      />
      <p class="mt-4 px-1 text-14px">
        Ajak teman Anda bergabung menjadi Agen Mitra POS Lion Parcel dengan
        menggunakan kode referral dan dapatkan insentif jika memenuhi syarat dan
        ketentuan.
      </p>
      <p class="mt-4 px-1 text-14px">
        Bagikan kode referral ini dan ajak teman Anda bergabung menjadi Agen
        Mitra POS Lion Parcel.
      </p>
      <div class="text-center mt-6">
        <div class="inline-block relative mr-4 text-12px xxl:text-14px">
          <input
            :value="referralCode"
            disabled
            class="
              text-red-lp-300
              font-bold
              text-20px
              block
              appearance-none
              bg-white
              border border-gray-lp-400
              pl-3
              py-3
              rounded
              leading-tight
              focus:outline-none
            "
          />
          <div
            class="
              absolute
              inset-y-0
              right-0
              flex
              items-center
              px-5
              bg-gray-lp-200
              rounded-r
            "
          >
            <Icons
              name="auto-copy"
              @click="autoCopy"
              class="text-red-lp-100 cursor-pointer"
            />
          </div>
        </div>
      </div>
      <div class="text-14px mt-6 px-1">
        <p class="font-bold mt-6">Syarat dan Ketentuan:</p>
        <div class="pl-6 mt-3" v-sanitize-html="term"></div>
      </div>
      <div class="mt-6 flex items-center justify-center">
        <div class="p-4 cursor-pointer border rounded">
          <a
            :href="
              `https://lionparcel.com/agen/perorangan-app?referral=${this.referralCode}`
            "
            target="_blank"
            rel="noopener"
          >
            <div class="flex flex-row w-full">
              <div class="w-8/12 pl-3 text-14px self-center">
                <p class="font-bold">Daftar Sekarang!</p>
              </div>
              <div class="w-4/12">
                <img
                  :src="
                    require(`@/app/ui/assets/svg/referral/referral-register-icon.svg`)
                  "
                  class="w-full"
                  alt="referral-register-icon"
                />
              </div>
            </div>
          </a>
        </div>
      </div>
    </template>
  </referral-modal>
  <SnackbarCopy
    :model-value="copyNotification"
    @update:modelValue="removeCopyNotification"
  />
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import ReferralModal from "@/app/ui/components/modal-v2/index.vue";
import copy from "copy-text-to-clipboard";
import {
  convertHtmlToPlain,
  formatPrice
} from "@/app/infrastructures/misc/Utils";
import term from "./term";

class Props {
  referralCode = prop<string>({
    type: String,
    default: ""
  });
}

@Options({
  components: {
    ReferralModal
  }
})
export default class Dashboard extends Vue.with(Props) {
  referralDialogModelValue = false;
  toggleReferalDialog(bool: boolean) {
    this.referralDialogModelValue = bool;
  }

  onCloseModal() {
    this.referralDialogModelValue = false;
  }

  get term() {
    return term({
      period: "April - September 2022",
      topUp: formatPrice(3000000),
      incentive: formatPrice(500000),
      code: this.referralCode,
      paidPeriod: "M+1",
      phone: "0812-1027-7690"
    });
  }

  copyNotification = false;
  autoCopy() {
    const contentCopy =
      "Hai, Punya mimpi untuk punya usaha pengiriman sendiri? dan bisa dapat komisi ratusan juta tiap bulan?\n\n" +
      "Ayo bergabung menjadi Agen Mitra POS Lion Parcel, modal kecil CUAN BESAR!\n\n" +
      "Kenapa harus Lion Parcel?\n" +
      "- Proses mudah dan cepat! Hanya 10 hari!\n" +
      "- Komisi besar untuk setiap agen\n" +
      "- Harga ongkir kompetitif\n" +
      "- Lion Parcel sudah tersebar di seluruh Indonesia\n\n" +
      `Daftar Sekarang menjadi Agen Mitra POS Lion Parcel. Klik disini untuk mendaftar https://lionparcel.com/agen/perorangan-app?referral=${this.referralCode} dan masukkan kode referral ${this.referralCode}`;
    copy(convertHtmlToPlain(contentCopy));
    this.copyNotification = true;
  }

  removeCopyNotification() {
    this.copyNotification = false;
  }
}
</script>
