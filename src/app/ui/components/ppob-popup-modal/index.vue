<template>
  <div
    v-if="modelValue"
    class="justify-center items-center flex bg-overlay fixed inset-0 z-50"
  >
    <div
      class="bg-white px-2 pb-2 justify-center items-center flex flex-col rounded-lg"
      style="width: 65%; height: 85%;"
    >
      <div class="w-full flex flex-row justify-between p-2">
        <div class="text-14px font-bold text-gray-lp-300">
          Payment Point Online Banking
        </div>
        <img
          src="@/app/ui/assets/svg/x.svg"
          class="w-6 cursor-pointer"
          style="top: 1.5rem; right: 1.5rem;"
          @click="forceCloseDialog"
          alt="ppob-image"
        />
      </div>
      <iframe :src="urlPPOB" width="100%" height="100%" title="ppob-modal">
        <p>Your browser does not support iframes.</p>
      </iframe>
    </div>
  </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, Vue, prop } from "vue-class-component";
import CryptoJS from "crypto-js";
import { AccountController } from "../../controllers/AccountController";
import { QueryParamsEntities2 } from "@/domain/entities/MainApp";

class Props {
  modelValue = prop<boolean>({
    type: Boolean
  });
}

@Options({
  emits: ["update:modelValue"]
})
export default class PPOBPopupModal extends Vue.with(Props) {
  props = this.$props;
  closeDialog() {
    this.$emit("update:modelValue", false);
  }
  forceCloseDialog() {
    this.$emit("update:modelValue", false);
  }
  get posID() {
    return AccountController.accountData.account_type_detail.id;
  }
  get dateTime() {
    return Math.round(new Date().getTime() / 1000);
  }

  get EncryptPosID() {
    const key: string = process.env.VUE_APP_AES_KEY || "";
    const iv: string = process.env.VUE_APP_AES_IV || "";
    const data = this.posID.toString();

    const cipher = CryptoJS.AES.encrypt(data, CryptoJS.enc.Utf8.parse(key), {
      iv: CryptoJS.enc.Utf8.parse(iv),
      padding: CryptoJS.pad.Pkcs7,
      mode: CryptoJS.mode.CBC
    });

    return cipher.toString();
  }

  get urlPPOB(): string {
    const base = process.env.VUE_APP_URL_PPOB;
    if (base) {
      const params = {
        partner_id: process.env.VUE_APP_PPOB_PARTNER_ID,
        user_id: this.EncryptPosID
      };
      return `${base}/#/?${new QueryParamsEntities2(params).queryString}`;
    }
    return "";
  }
}
</script>
