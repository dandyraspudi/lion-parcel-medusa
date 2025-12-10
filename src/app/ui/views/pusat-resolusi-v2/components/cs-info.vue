<template>
  <div
    v-if="csInfoPopup"
    class="rounded-lg bg-blue-lp-600 px-2.5 py-1.5 flex items-center gap-y-1 flex-col"
  >
    <div v-if="isClaim" class="flex items-center gap-x-2">
      <Icons name="info" class="w-7 text-blue-lp-700" />

      <p class="text-sm text-blue-lp-500">
        Khusus informasi klaim Anda bisa melacak
        <a
          :href="`http://lionparcel.com/klaim/track?claim_id=${sttNo}`"
          class="font-bold underline"
          target="_blank"
        >
          di sini.
        </a>
      </p>
    </div>

    <div class="flex items-center gap-x-2">
      <Icons v-if="!isClaim" name="info" class="w-7 text-blue-lp-700" />

      <p class="text-sm text-blue-lp-500 text-left">
        Hubungi CS untuk melaporkan kendala baru.
      </p>
    </div>

    <div class="text-sm text-blue-lp-500 text-left flex">
      <span class="">
        Telepon:
        <a
          class="font-bold text-blue-lp-700 underline"
          :href="`tel:${formatCallPhoneNumber}`"
          target="_blank"
        >
          {{ callPhoneNumber }}
        </a>
      </span>

      <div class="px-2.5">
        <div class="h-full bg-blue-lp-100" style="width: 2px;" />
      </div>

      <span
        class="inline-flex items-center text-green-lp-100 cursor-pointer relative"
        @click="onClickWhatsapp"
      >
        <Icons
          name="whatsapp"
          class="w-4 absolute left-0 top-1/2 transform -translate-y-1/2"
        />
        <span class="font-bold text-blue-lp-700 underline ml-5">
          {{ waPhoneNumber }}
        </span>
      </span>
    </div>
  </div>
  <div
    v-else
    class="rounded-lg bg-blue-lp-600 px-2.5 py-1.5 flex flex-col gap-y-1"
  >
    <div v-if="isClaim" class="flex items-center gap-x-2">
      <Icons name="info" class="w-7 text-blue-lp-700" />

      <p class="text-sm text-blue-lp-500">
        Khusus informasi klaim Anda bisa melacak
        <a
          :href="`http://lionparcel.com/klaim/track?claim_id=${sttNo}`"
          class="font-bold underline"
          target="_blank"
        >
          di sini.
        </a>
      </p>
    </div>

    <div class="flex items-center gap-x-2">
      <Icons name="info" class="w-7 text-blue-lp-700" />

      <div class="text-sm text-blue-lp-500 text-left flex">
        Hubungi CS:
        <span class="ml-1">
          Telepon:
          <a
            class="font-bold text-blue-lp-700 underline"
            :href="`tel:${formatCallPhoneNumber}`"
            target="_blank"
          >
            {{ callPhoneNumber }}
          </a>
        </span>

        <div class="px-2.5">
          <div class="h-full bg-blue-lp-100" style="width: 2px;" />
        </div>

        <span
          class="inline-flex items-center text-green-lp-100 cursor-pointer relative"
          @click="onClickWhatsapp"
        >
          <Icons
            name="whatsapp"
            class="w-4 absolute left-0 top-1/2 transform -translate-y-1/2"
          />
          <span class="font-bold text-blue-lp-700 underline ml-5">
            {{ waPhoneNumber }}
          </span>
        </span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { whatsapp } from "@/app/infrastructures/misc/Utils";
import { cleanPhoneNumber } from "@/app/infrastructures/misc/common-library/Whatsapp";
import { prop, Vue } from "vue-class-component";

class Props {
  isClaim = prop<boolean>({
    default: false,
    type: Boolean
  });
  csInfoPopup = prop<boolean>({
    default: false,
    type: Boolean
  });
  sttNo = prop<string>({
    default: "",
    type: String
  });
}

export default class CsInfo extends Vue.with(Props) {
  callPhoneNumber = "+62-21-80820072";
  waPhoneNumber = "+62811-1956-1000";
  onClickWhatsapp() {
    whatsapp(this.waPhoneNumber);
  }

  get formatCallPhoneNumber() {
    return cleanPhoneNumber(this.callPhoneNumber);
  }
}
</script>
