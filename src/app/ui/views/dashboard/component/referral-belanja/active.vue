<template>
  <div class="text-center text-gray-lp-300 xxl:text-16px px-12 mb-5">
    Scan QR Code di atas atau Anda juga bisa membagikan Link
  </div>
  <div class="text-center text-gray-lp-300">
    <p class="font-bold text-20px">Mau Bagikan Lewat Mana?</p>
    <div class="flex flex-wrap gap-8 justify-center pt-4">
      <div class="items-center flex flex-col xxl:text-14px">
        <a
          :href="`https://api.whatsapp.com/send?text=${whatsAppDetail}`"
          target="_blank"
        >
          <div
            class="
              rounded-full
              border border-gray-lp-1300
              flex
              items-center
              justify-center
              p-3
              mb-1
              cursor-pointer
            "
            style="height: 75px; width: 75px"
          >
            <Icons
              name="whatsapp-outline"
              width="26"
              height="26"
              class="text-green-lp-100"
            /></div
        ></a>
        WhatsApp
      </div>

      <div class="items-center flex flex-col xxl:text-14px">
        <div
          class="
            rounded-full
            border border-gray-lp-1300
            flex
            items-center
            justify-center
            cursor-pointer
            p-3
            mb-1
          "
          @click="autoCopyLink"
          style="height: 75px; width: 75px"
        >
          <Icons name="chain" width="26" height="26" />
        </div>
        Salin Link
      </div>
    </div>
  </div>
  <SnackbarCopy
    :model-value="copyNotification"
    @update:modelValue="removeCopyNotification"
  />
</template>
<script lang="ts">
import { Vue, prop } from "vue-class-component";
import copy from "copy-text-to-clipboard";
import convertHtmlToPlain from "@/app/infrastructures/misc/common-library/ConvertHtmlToPlain";

class Props {
  link = prop<string>({
    type: String,
    default: ""
  });
}

export default class Active extends Vue.with(Props) {
  copyNotification = false;
  autoCopyLink() {
    copy(convertHtmlToPlain(this.link));
    this.copyNotification = true;
  }

  removeCopyNotification() {
    this.copyNotification = false;
  }

  get whatsAppDetail() {
    return `Yuk, belanja di Lion Parcel. Tersedia banyak pilihan produk menarik dengan kualitas yang terjamin.
    Cek selengkapnya di ${this.link}`;
  }
}
</script>
