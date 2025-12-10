<template>
  <section
    class="px-8 py-4 flex flex-row gap-4 items-center border-b border-gray-lp-1400 bg-white"
  >
    <button>
      <img
        class="w-6 h-6"
        src="@/app/ui/assets/svg/arrow-left.svg"
        alt="back"
        @click="goBack"
      />
    </button>
    <h1 class="text-black-lp-200 font-semibold text-xl">
      Update Out Hub
    </h1>
  </section>
  <div class="bg-gray-lp-1000 px-3 py-2.5 h-full flex flex-col gap-y-3">
    <div
      class="bg-white flex flex-col text-xs overflow-hidden h-screen relative w-full px-3 py-2 rounded-lg"
    >
      <div class="relative w-full flex items-center" style="min-height: 211px">
        <div class="absolute top-1 right-0">
          <Transition name="notification">
            <ScanFailedCard
              v-if="InHubScanFailedList.length"
              :data="InHubScanFailedList"
            />
          </Transition>
        </div>

        <div
          v-if="
            !temporaryList.length &&
              !loadingIllustration &&
              !illustrationData.isInvalid &&
              !controller.isLoadingTemporaryList &&
              !illustrationData.isPartially
          "
          class="flex flex-col gap-3 justify-center items-center w-full"
        >
          <img
            src="@/app/ui/assets/svg/sti-reverse-scan/scan-empty-state.svg"
            alt="empty-state"
          />
          <p class="text-sm font-semibold text-gray-lp-300">
            Yuk! Mulai masukkan/scan nomor STT sekarang.
          </p>
        </div>

        <!-- loading -->
        <div
          class="flex flex-col justify-center items-center gap-2 w-full"
          v-if="controller.isLoadingTemporaryList || loadingIllustration"
        >
          <Skeleton width="283px" height="61px" />
          <Skeleton width="264px" height="110px" />
          <Skeleton width="205px" height="24px" />
        </div>

        <!-- Out Hub Illustration -->
        <div
          v-if="
            temporaryList.length &&
              !loadingIllustration &&
              !illustrationData.isInvalid &&
              !controller.isLoadingTemporaryList &&
              !illustrationData.isPartially
          "
          class="flex flex-col gap-3 justify-center items-center w-full"
        >
          <img src="@/app/ui/assets/svg/out_hub_logo.svg" alt="in-hub" />
        </div>

        <div
          v-if="
            illustrationData.isInvalid &&
              !loadingIllustration &&
              !controller.isLoadingTemporaryList &&
              !illustrationData.isPartially
          "
          class="flex flex-col gap-3 justify-center items-center w-full"
        >
          <img
            src="@/app/ui/assets/svg/stt-not-valid.svg"
            alt="stt-not-valid"
          />
        </div>

        <div
          v-if="
            illustrationData.isPartially &&
              !loadingIllustration &&
              !controller.isLoadingTemporaryList
          "
          class="flex flex-col gap-3 justify-center items-center w-full pb-6"
        >
          <img
            src="@/app/ui/assets/svg/out-hub-logo-partially.svg"
            alt="in-hub-logo-partially"
          />
          <p
            class="text-sm text-gray-lp-300 py-1 px-2 bg-yellow-lp-400 rounded-lg shadow"
          >
            <b>{{ tempSttNo }}</b> sebagian STT berhasil diupdate.
          </p>
        </div>
      </div>

      <div class="input-scan w-full">
        <lp-input
          ref="inputStt"
          v-model="form.sttNumber"
          sizeInput="24px"
          :bold="!!form.sttNumber"
          :labelStacked="$t('Contoh : 99LP1234567890123/88-22-12345678')"
          :placeholder="$t('Masukan no. STT atau scan barcode/QR code')"
          @enter="onScanSttNumber"
          @focus="onSetFocusRefs"
        />
      </div>

      <div class="flex flex-row justify-between items-center w-full py-4">
        <div class="flex flex-row gap-2.5 items-center justify-start">
          <Search
            class="w-full mr-0"
            style="margin-right: 0; width: 220px;"
            placeholder="Cari no. Bag/STT"
            :value="form.search"
            :onInput="onSearch"
            :onClear="onClearSearch"
          />
          <div
            v-if="temporaryList.length"
            class="flex flex-row rounded-lg gap-x-4"
          >
            <div class="flex flex-row">
              <p class="text-14px font-normal text-gray-lp-800">
                Total STT/koli
              </p>
              <p class="ml-4 text-14px font-semibold text-black-lp-100">
                {{ totalStt }}/{{ totalPieces }}
              </p>
            </div>
            <div style="width: 1px; background: #D4D5D8;" class="h-auto" />
            <div class="flex flex-row">
              <p class="text-14px font-normal text-gray-lp-800">Berat Kotor</p>
              <p class="ml-4 text-14px font-semibold text-black-lp-100">
                {{ isValueDecimal(convertTotalKg(totalGrossWeight)) }} kg
              </p>
            </div>
          </div>
        </div>
        <div class="flex flex-row gap-2 items-center">
          <lp-button
            @click="onConfirmStiManifest"
            title="Proses manifest"
            text-color="white"
            :disabled="!temporaryList.length"
          />
        </div>
      </div>

      <div class="w-full h-screen pb-32 overflow-auto">
        <TableV2
          v-if="temporaryList.length"
          :columns="columns"
          :data="temporaryList"
          pagination-style="v2"
          :is-hard-pagination="true"
          isPinnedScrollBottom
          pinnedSubstractHeight="260px"
          :loading="controller.isLoadingTemporaryList"
          isBorderOnHeadBgWhite
          customClassPagination="absolute w-full bottom-16"
          isNoPaddingBottom="true"
          :pagination="pagination"
        />
        <div
          v-if="!temporaryList.length"
          class="flex justify-center w-full h-full flex-col items-center"
        >
          <template v-if="form.search">
            <img
              src="@/app/ui/assets/svg/noData_filter.svg"
              alt="not-data-filter"
              width="160"
              height="135"
            />
            <div class="text-sm text-gray-lp-800">
              No. bag/STT tidak ditemukan.
            </div>
          </template>
          <img
            v-else
            src="@/app/ui/assets/svg/no-data-list.svg"
            alt="not-data-list"
            width="160"
            height="135"
          />
          <div class="text-sm text-gray-lp-800">
            Belum ada paket yang discan.
          </div>
        </div>
      </div>
    </div>
    <ModalManifest 
      :isOpen="openModal" 
      :isStatus="'OUT-HUB'"
      @update:isOpen="openModal = $event"
    />
  </div>
</template>

<script lang="ts">
import { debounce } from "lodash";
import { Options, Vue } from "vue-class-component";
import { Data } from "@vue/composition-api";
import ScanFailedCard from "@/app/ui/views/out-going-shipment/sti/component/scan-failed-card/index.vue";
import {
  HubManifestTemporaryItem,
  InHubScanFailed,
  InHubScanGenerate,
  InHubScanGenerateList,
  InHubScanTemporaryListRequest
} from "@/domain/entities/HubToHub";
import { Pagination } from "@/domain/entities/Pagination";
import {
  convertDecimal,
  convertDecimalWithComma,
  getDataLocalStorage,
  storeDatatoLocalStorage
} from "@/app/infrastructures/misc/Utils";
import { GenerateInHubScanRequest } from "@/data/payload/api/HubToHubApiRequest";
import { playNotification } from "@/app/infrastructures/misc/UtilsAudio";
import { HubToHubController } from "@/app/ui/controllers/HubToHubController";
import ModalManifest from "../../components/modal-manifest.vue";

@Options({
  components: {
    ScanFailedCard,
    ModalManifest
  }
})
export default class UpdateOutHub extends Vue {
  openModal = false;
  mounted(): void {
    this.fetchTemporaryList();
    this.controller.setScanFailedData([]);
    const outHubScanFailedList = JSON.parse(
      getDataLocalStorage("out-hub-scan-failed")
    ) as InHubScanFailed[];

    this.controller.setScanFailedData(outHubScanFailedList || []);
  }
  form = {
    sttNumber: "",
    search: ""
  };
  illustrationData = {
    flag: "",
    isSTT: true,
    regionName: "",
    isStiDest: false,
    isInvalid: false,
    isPartially: false,
    isEmpty: true,
    sttNo: "",
    isUnderpaid: false,
    type: "STT" as "STT" | "BAG",
    isDangerousGoods: false,
    isRelabel: false
  };
  refs?: Data = undefined;
  pagination = new Pagination(1, 20);
  loadingIllustration = false;
  tempSttNo = "";

  controller = HubToHubController;

  goBack() {
    this.$router.back();
  }

  clearLocalStorage() {
    this.controller.setScanFailedData([]);
    storeDatatoLocalStorage("out-hub-scan-failed", []);
  }

  onScanSttNumber = debounce((val: string) => {
    const splitVal = val.split("#")[0];

    this.form.sttNumber = splitVal;
    this.generateInHubScan(splitVal);
    this.setSttInputEl();
  }, 500);

  generateInHubScan(sttNo: string) {
    if (this.loadingIllustration) return;
    if (!this.form.sttNumber) return;
    const payload = new GenerateInHubScanRequest({
      scanNo: sttNo,
      status: "OUT-HUB"
    });
    this.tempSttNo = sttNo;

    this.loadingIllustration = true;
    this.controller
      .generateInHubScan(payload)
      .then(async (resp) => {
        if (resp.success) {
          this._processSuccessScan(resp);
        } else {
          playNotification("error");
          this.illustrationData = {
            ...this.illustrationData,
            isInvalid: true,
            isEmpty: false,
            isPartially: false
          };
          this.form.sttNumber = "";
        }
      })
      .catch((err) => {
        this._processErrorScan(err);
      })
      .finally(() => {
        this.loadingIllustration = false;
      });
  }

  async _processSuccessScan(resp: InHubScanGenerateList) {
    this._resetForm();

    const isFailed = resp.data[0]?.hmtDemOrBagStatus === "failed";
    const isPartially = resp.data[0]?.hmtDemOrBagStatus === "partially";

    // 🔹 Handle Failed / Partially
    if (isFailed) {
      this._handleFailedScan(resp);
      return;
    }

    if (isPartially) {
      this._handlePartiallyScan(resp);
    } else {
      this._handleSuccessScan(resp);
    }
  }

  private _resetForm() {
    this.form = {
      ...this.form,
      search: "",
      sttNumber: ""
    };
  }

  private _handleFailedScan(resp: InHubScanGenerateList) {
    const scanFailedData = this.controller.scanFailedData || [];
    const failedItem = {
      sttOrBag: this.tempSttNo,
      errorMessage: "STT tidak valid"
    };
    const isExist = scanFailedData.some(
      (existing) => existing.sttOrBag === this.tempSttNo
    );
    if (!isExist) {
      scanFailedData.unshift(failedItem);
    }
    this.controller.setScanFailedData(scanFailedData);
    storeDatatoLocalStorage("out-hub-scan-failed", scanFailedData);

    this.illustrationData = {
      ...this.illustrationData,
      isInvalid: true,
      isEmpty: false,
      isPartially: false
    };

    playNotification("error");
  }

  private _handlePartiallyScan(resp: InHubScanGenerateList) {
    const scanFailedData = this._mergeFailedData(resp);
    this.controller.setScanFailedData(scanFailedData);
    storeDatatoLocalStorage("out-hub-scan-failed", scanFailedData);

    this.illustrationData = {
      ...this.illustrationData,
      isInvalid: false,
      isEmpty: false,
      isPartially: true
    };

    // hanya simpan yang success ke temporary list
    const successData = resp.data.filter(
      (item) => item.hmtScanStatus === "success"
    );
    this._updateTemporaryList(successData);

    playNotification("success");
  }

  private _handleSuccessScan(resp: InHubScanGenerateList) {
    this.illustrationData = {
      ...this.illustrationData,
      isInvalid: false,
      isEmpty: false,
      isPartially: false
    };

    const newData = resp.data.filter(
      (item) => !this.checkIsSTTAlreadyExist(item.hmtSttNo)
    );

    if (newData.length > 0) {
      this._updateTemporaryList(newData);
    }

    playNotification("success");
  }

  private _mergeFailedData(resp: InHubScanGenerateList) {
    const failedData = resp.data.filter(
      (item) => item.hmtScanStatus !== "success"
    );
    const scanFailedData = this.controller.scanFailedData || [];

    const failedDataMapped = failedData.map((item) => ({
      sttOrBag: item.hmtSttNo,
      errorMessage: "STT tidak valid"
    }));

    failedDataMapped.forEach((failedItem) => {
      const isExist = scanFailedData.some(
        (existing) => existing.sttOrBag === failedItem.sttOrBag
      );
      if (!isExist) {
        scanFailedData.unshift(failedItem); // taruh di atas
      }
    });

    return scanFailedData;
  }

  private _updateTemporaryList(data: any[]) {
    const currentTemporaryListData = this.temporaryList;
    const newTemporaryDataList = data.map((item) =>
      this._mapOutHubScanTemporary(item)
    );

    newTemporaryDataList.forEach((item) => {
      currentTemporaryListData.unshift(item);
    });

    this.controller.setInHubScanTemporaryData(currentTemporaryListData);
  }

  _processErrorScan(err: any) {
    let isUnderpaid = false;
    if (err?.response) {
      isUnderpaid = err.response.data.message.en.includes("underpaid");
    }
    playNotification("error");
    this.illustrationData = {
      ...this.illustrationData,
      isInvalid: true,
      isEmpty: false,
      isSTT: true,
      isUnderpaid
    };
    this.form.sttNumber = "";
  }

  _mapOutHubScanTemporary(item: InHubScanGenerate): HubManifestTemporaryItem {
    if (!item) return new HubManifestTemporaryItem();
    return new HubManifestTemporaryItem({
      hmtId: item.hmtId,
      hmtSttNo: item.hmtSttNo,
      hmtBagNo: item.hmtBagNo,
      hmtRefNo: item.hmtRefNo,
      hmtPieces: item.hmtPiece,
      hmtGrossWeight: item.hmtGrossWeight,
      hmtProductType: item.hmtProductType,
      hmtDemNo: item.hmtDemNo
    });
  }

  checkIsSTTAlreadyExist(sttNo: string): boolean {
    if (this.isSttNumber(sttNo)) {
      return this.temporaryList.some((item) => item.hmtSttNo === sttNo);
    }

    return false;
  }

  isSttNumber(sttNumber: string): boolean {
    return /^\d{1,2}LP\w+$/g.test(sttNumber);
  }

  onSetFocusRefs() {
    this.refs = this.$refs;
  }

  setSttInputEl() {
    const inputElement = this.$refs?.["inputStt"] as
      | HTMLInputElement
      | undefined;

    if (inputElement) {
      inputElement.focus();
    }
  }

  onSearch(val: string): void {
    this.form.search = val;
    this.fetchTemporaryList();
  }

  onClearSearch(): void {
    this.form.search = "";
    this.fetchTemporaryList();
  }

  onConfirmStiManifest() {
    // action proses manifest
    this.openModal = true;
    // clear local storage failed stt when success process
    this.clearLocalStorage();
  }

  get columns() {
    return [...this.columnsFirstSection, ...this.columnSecondSection];
  }

  get columnsFirstSection() {
    return [
      {
        name: "No.",
        styleHead: "text-left w-12",
        render: (item: HubManifestTemporaryItem, index: number) => {
          return `<div class="text-sm text-black-lp-300 text-left">${index +
            1 +
            this.pagination.limit * (this.pagination.page - 1)}</div>`;
        }
      },
      {
        name: "No. Bag/DEM",
        styleHead: "text-left w-40",
        render: (item: HubManifestTemporaryItem) =>
          `<div class="text-sm text-black-lp-300 text-left">
            ${item.hmtBagNo || item.hmtDemNo || "-"}
          </div>`
      },
      {
        name: "No. STT",
        styleHead: "text-left w-40",
        render: (item: HubManifestTemporaryItem) =>
          `<div class="text-sm text-black-lp-300 text-left">
            ${item.hmtSttNo || "-"}
          </div>`
      }
    ];
  }

  get columnSecondSection() {
    return [
      {
        name: "No. Referensi",
        styleHead: "text-left w-40",
        render: (item: HubManifestTemporaryItem) =>
          `<div class="text-sm text-black-lp-300 text-left break-all">
            ${item.hmtRefNo || "-"}
          </div>`
      },
      {
        name: "Koli",
        styleHead: "text-left w-36",
        render: (item: HubManifestTemporaryItem) =>
          `<div class="text-sm text-black-lp-300 text-left">
            ${item.hmtPieces}
          </div>`
      },
      {
        name: "Berat",
        styleHead: "text-left w-36",
        render: (item: HubManifestTemporaryItem) =>
          `<div class="text-sm text-black-lp-300 text-left">
            ${item.hmtGrossWeight} Kg
          </div>`
      },
      {
        name: "Produk",
        styleHead: "text-left w-36",
        render: (item: HubManifestTemporaryItem) =>
          `<div class="text-sm text-black-lp-300 text-left">
            <div class="rounded px-2 py-0 bg-gray-lp-400">
            ${item.hmtProductType}
            </div>
          </div>`
      }
    ];
  }

  get totalStt() {
    return this.temporaryList.length;
  }

  get calculatedStt() {
    return this.temporaryList.reduce(
      (a, b) => {
        return {
          sttTotalPiece: a.sttTotalPiece + b.hmtPieces,
          sttGrossWeight: a.sttGrossWeight + b.hmtGrossWeight
        };
      },
      {
        sttTotalPiece: 0,
        sttGrossWeight: 0
      }
    );
  }

  // convert value decimal
  isValueDecimal(value: any) {
    return convertDecimal(value);
  }

  // format total kg
  convertTotalKg(value: any) {
    return convertDecimalWithComma(value, 2);
  }

  async fetchTemporaryList(): Promise<void> {
    const payload = new InHubScanTemporaryListRequest({
      hmtIsInHub: false,
      q: this.form.search
    });

    const res = await this.controller.getListHubManifestTemporary(payload);

    if (!res.length) {
      this.controller.setInHubScanTemporaryData([]);
      this.resetIllustration();
      return;
    }
    if (this.form.search.length) return;
  }

  resetIllustration() {
    this.illustrationData = {
      flag: "",
      isSTT: true,
      regionName: "",
      isStiDest: false,
      isInvalid: false,
      isPartially: false,
      isEmpty: true,
      sttNo: "",
      isUnderpaid: false,
      type: "STT",
      isDangerousGoods: false,
      isRelabel: false
    };
  }

  get totalPieces() {
    return this.calculatedStt.sttTotalPiece;
  }
  get totalGrossWeight() {
    return this.calculatedStt.sttGrossWeight;
  }

  get temporaryList() {
    return this.controller.InHubScanTemporaryList;
  }
  get InHubScanFailedList() {
    return this.controller.scanFailedData;
  }
}
</script>

<style scoped>
.input-scan ::v-deep div > div {
  @apply w-full text-center text-sm;
}

.input-scan ::v-deep div > input {
  @apply text-center text-xl;
}

::v-deep table thead th {
  @apply bg-white;
}

::v-deep table {
  @apply mt-0;
}
</style>
