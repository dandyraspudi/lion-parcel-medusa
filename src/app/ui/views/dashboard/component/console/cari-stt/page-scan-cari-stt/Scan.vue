<template>
  <ModalAreaScan v-model="openConfirmArea" @confirm-area="onConfirmAreaPopup" @close="onCloseModal"/>

  <div class="flex flex-col items-center gap-y-4">
    <img
      v-if="sttNotFound"
      src="../assets/stt-not-found.svg"
      class="w-auto"
      style="height: 42px;"
      alt="receipt-not-found"
    />
    <template v-else-if="latestSttData.sttNo">
      <img
        v-if="isHanging"
        src="../assets/hanging.svg"
        class="w-auto"
        style="height: 42px;"
        alt="receipt-not-found"
      />
      <img
        v-else
        src="../assets/success-scan.svg"
        class="w-auto"
        style="height: 42px;"
        alt="receipt-not-found"
      />
    </template>

    <img
      v-if="sttNotFound"
      src="../assets/stt-not-found-illustration.svg"
      class="h-auto"
      style="width: 179px;"
      alt="receipt-not-found"
    />
    <img
      v-else-if="!latestSttData.sttNo"
      src="../assets/no-data-illustration.svg"
      class="h-auto"
      style="width: 179px;"
      alt="receipt-not-found"
    />
    <div v-else-if="isHanging" class="relative">
      <img
        src="../assets/hanging-found-illustration.svg"
        class="h-auto"
        style="width: 179px;"
        alt="receipt-not-found"
      />

      <span
        class="absolute text-white text-sm font-semibold bg-red-lp-100 px-2.5 rounded-full"
        style="bottom: 22px; right: 18px;"
      >
        {{ latestSttData.daysHanging }} hari
      </span>
    </div>
    <img
      v-else
      src="../assets/scan-success-illustration.svg"
      class="h-auto"
      style="width: 179px;"
      alt="receipt-not-found"
    />

    <span
      v-if="sttNotFound || latestSttData.sttNo"
      class="text-black-lp-200"
      style="font-size: 40px; font-weight: 800;"
    >
      {{ sttNotFound ? cacheForm.sttNo : latestSttData.sttNo }}
    </span>

    <div
      v-if="isHanging && latestSttData.note && !sttNotFound"
      class="px-4 py-2 rounded-full font-bold text-lg text-white bg-red-lp-2000 w-max"
    >
      {{ latestSttData.note }}
    </div>

    <div
      v-if="!isPosAccount"
      class="w-full rounded-2xl border border-gray-lp-1400 p-4 flex flex-col items-center gap-y-2.5"
    >
      <span class="font-bold text-black-lp-200 text-xl">
        Pilih lokasi area scan
      </span>

      <div class="flex items-center gap-x-2 gap-y-3">
        <img src="@/app/ui/assets/svg/icon-area-scan.svg" class="w-6" />

        <span class="text-sm text-black-lp-200">
          Silahkan pilih area scan dibawah ini sesuai dengan area Anda berada
        </span>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-2">
        <div
          v-for="item in locationArea"
          :key="item.name"
          :id="`location-area-${item.value}`"
          class="rounded-full p-3 text-white flex items-center cursor-pointer border"
          :class="{
            'bg-red-lp-100 text-white border-white': activeLocationArea(
              item.value
            ),
            'border-gray-lp-1400 text-black-lp-200': !activeLocationArea(
              item.value
            )
          }"
          @click="() => (form.scanLocation = item.value)"
        >
          <div
            class="w-5 h-5 rounded-full flex-shrink bg-white border-2 flex items-center justify-center"
            :class="{
              'border-gray-lp-1300': !activeLocationArea(item.value),
              'border-white': activeLocationArea(item.value)
            }"
          >
            <div
              v-show="activeLocationArea(item.value)"
              class="w-4 h-4 rounded-full flex-shrink bg-white border-2 border-red-lp-100"
            ></div>
          </div>

          <span :for="item.value" class="ml-2 text-base font-semibold">
            {{ item.name }}
          </span>
        </div>
      </div>

      <LpInput
        v-if="form.scanLocation === 'OTHERS'"
        id="scan-location-note"
        type="textarea"
        maxLength="255"
        placeholder="Silahkan masukkan lokasi area scan Anda"
        showMaxLength
        :textAreaRows="1"
        :format="replaceNewLine"
        v-model="form.scanLocationNote"
      />
    </div>

    <div
      class="w-full flex flex-col gap-y-2.5 items-center border border-gray-lp-1400 rounded-xl p-4"
    >
      <span class="text-gray-lp-600 text-sm">
        {{ $t("Contoh : 99LP1234567890123/88-22-12345678") }}
      </span>

      <input
        v-model="form.sttNo"
        ref="inputStt"
        class="w-full text-xl placeholder-gray-lp-600 text-center outline-none"
        :class="{
          'text-black-lp-200': sttNumber
        }"
        :placeholder="$t('Masukkan no STT atau scan barcode/QR code')"
        @keyup.enter="onScan"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import { SearchSttScanApiRequest } from "@/data/payload/api/CariSttApiRequest";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { playNotification } from "@/app/infrastructures/misc/UtilsAudio";
import { LOCATION_AREA } from "../misc";
import { SearchSttScan } from "@/domain/entities/ListCariSTT";
import { ListCariSTTController } from "@/app/ui/controllers/ListCariSTTController";
import { removeNewLineWhitespace } from "@/app/infrastructures/misc/Utils";
import ModalAreaScan from "./ModalAreaScan.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";

class Props {
  latestSttData = prop<SearchSttScan>({
    required: true,
    default: new SearchSttScan()
  });
}

@Options({
  emits: ["success", "error"],
  components: {
    ModalAreaScan
  }
})
export default class SearchSttScanComponent extends Vue.with(Props) {
  locationArea = LOCATION_AREA;
  activeLocationArea(key: string) {
    return this.form.scanLocation === key;
  }

  form = new SearchSttScanApiRequest();
  cacheForm = new SearchSttScanApiRequest();
  sttNotFound = false;
  openConfirmArea = !this.isPosAccount;

  onConfirmAreaPopup(data: {
    locationArea: string;
    radioLocationArea: string;
  }) {
    this.form = new SearchSttScanApiRequest({
      scanLocation: data.radioLocationArea,
      scanLocationNote: data.locationArea
    });
  }

  get isValidScan() {
    if (this.isPosAccount) {
      this.form.scanLocation = "POS";
    }
    return (
      this.form.sttNo &&
      this.form.scanLocation &&
      (this.form.scanLocation !== "OTHERS" || this.form.scanLocationNote)
    );
  }

  async onScan() {
    if (!this.isValidScan) return;

    try {
      this.sttNotFound = false;
      MainAppController.showLoading();
      const res = await ListCariSTTController.searchSttScan(this.form);
      playNotification("success");

      this.$emit("success", res);

      this.form = new SearchSttScanApiRequest();
      this.cacheForm = new SearchSttScanApiRequest();
    } catch (error) {
      playNotification("error");
      this.$emit("error", error);
      this.sttNotFound = true;
      this.cacheForm = new SearchSttScanApiRequest(this.form);
    } finally {
      MainAppController.closeLoading();
    }
  }
  get isHanging() {
    return this.latestSttData.status.toLowerCase() === "hanging";
  }

  replaceNewLine(value: string) {
    const removedNewLineAddress = removeNewLineWhitespace(value, " ");
    this.form.scanLocationNote = removedNewLineAddress;
    return removedNewLineAddress;
  }

  onCloseModal() {
    const inputStt: any = this.$refs.inputStt;
    inputStt.focus();
  }

  get isPosAccount() {
    return AccountController.accountData.isPosAccount;
  }
}
</script>
