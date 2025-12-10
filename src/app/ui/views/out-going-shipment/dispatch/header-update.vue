<template>
  <div class="flex flex-col w-full items-center">
    <div class="relative w-full" style="min-height: 220px">
      <div class="absolute top-5 left-0">
        <Transition name="summary-card">
          <SummaryCard
            v-if="scanNo && SummarySummaryLocalStorage.dtDemTotal > 0 && SummarySummaryLocalStorage.dtDemTotalNow >= 0"
            :posName="valueSummary"
            :current="SummarySummaryLocalStorage.dtDemTotalNow"
            :total="SummarySummaryLocalStorage.dtDemTotal"
            :demStatus="demStatus"
            />
        </Transition>
      </div>
      <div class="relative w-full">
        <div
          v-if="scanData.length < 1 && !errorScan"
          class="flex flex-col gap-3 justify-center items-center w-full"
        >
          <img
            src="@/app/ui/assets/svg/sti-reverse-scan/scan-empty-state.svg"
            alt="empty-state"
          />
          <p class="text-sm font-semibold text-gray-lp-300">
            Yuk, update status ke dispatch!
          </p>
        </div>
        <div
          v-else
          class="flex flex-col gap-7 justify-center items-center w-full top-3"
        >
          <img
            :src="scanIllustration"
            alt="illustration"
            class="mt-3"
          />
          <div 
            class="flex flex-row p-2 rounded-lg border border-gray-lp-2100 items-center"
            :class="`${backgroundStyling}`"
          >
            <div class="flex flex-row gap-1">
              <p class="font-bold text-sm text-gray-lp-300">{{ scanNo }}</p>
              <p class="font-normal text-sm text-gray-lp-300">{{ scanMessage }}</p>
            </div>
            <div 
              v-show="scanStatus !== 'partial' || errorScan"
            >
              <img
                v-if="scanStatus === 'success' && !errorScan"
                class="p-0.5"
                src="@/app/ui/assets/svg/check-circle.svg"
                alt="success"
              />
              <img
                v-else
                src="@/app/ui/assets/svg/close-circle.svg"
                alt="error"
              />
            </div>
          </div>
        </div>
        <div class="absolute top-1 right-0">
          <Transition name="notification">
            <ScanFailedCard
              :data="scanFailedList"
              title="Daftar gagal scan"
              isDispatch
              dataDirection="flex-col"
            />
          </Transition>
        </div>
      </div>
    </div>
    <div class="input-scan w-full">
      <lp-input
        v-model="clearScan"
        sizeInput="24px"
        :bold="true"
        :labelStacked="$t('Contoh: DEM1234567894/88LP1234567890')"
        :placeholder="$t('Scan/masukkan No. Shipment/STT/DEM')"
        @enter="onScan"
      />
    </div>
  </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { playNotification } from "@/app/infrastructures/misc/UtilsAudio";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { DispatchController } from "@/app/ui/controllers/DispatchController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { UpdateDispatchRequest } from "@/data/payload/api/DispatchApiRequest";
import { DispatchTemporary, UpdateDispatch, UpdateDispatchStt } from "@/domain/entities/Dispatch";
import { debounce } from "lodash";
import { Vue, Options, prop } from "vue-class-component";
import SummaryCard from "./components/summary-card.vue";
import {
  getDataLocalStorage,
  storeDatatoLocalStorage
} from "@/app/infrastructures/misc/Utils";
import ScanFailedCard from "@/app/ui/views/cargo/component/scan-failed-card/index.vue";
import { CargoScanFailed } from "@/domain/entities/Cargo";

class Props {
  scanData = prop<any[]>({
    default: [],
    type: Array
  });
  demStatus = prop<boolean>({
    default: false,
    type: Boolean
  });
  scanFailedList = prop<CargoScanFailed[]>({
    default: [],
    type: Array
  });
}

@Options({
  emits: ["scan"],
  components: {
    // Add your components here
    SummaryCard,
    ScanFailedCard
  },
})
export default class HeaderUpdate extends Vue.with(Props) {
  inputNo = ""
  errorScan = false
  errorType = ""
  errorMessageScan = ""
  isLoading = false
  clearScan = ""

  get roleType() {
    return AccountController.accountData.role_type;
  }

  get scanStatus() {
    return this.scanData[0]?.dtDemNo === this.scanData[0]?.dtScanNo
      ? this.scanData[0]?.dtDemStatus
      : this.scanData[0]?.dtScanStatus;
  }

  get successIllustration() {
    const isKonsolChecker = this.roleType !== "konsol_shuttle"
    let image = ""
    if (this.scanStatus === "success") {
      image = isKonsolChecker ? "kondispatch_success" : "stldispatch_success"
    } else if (this.scanStatus === "partial") {
      image = isKonsolChecker ? "kondispatch_partially" : "stldispatch_partially"
    } else {
      image = "dispatch_error"
    }
    return image
  }

  get errorIllustration() {
    let image = ""
    if (this.errorType === "server") {
      image = require(`@/app/ui/assets/svg/dispatch/dispatch_server_error.svg`)
    } else if (this.errorType === "internet") {
      image = require(`@/app/ui/assets/svg/dispatch/dispatch_internet_error.svg`)
    } else {
      image = require(`@/app/ui/assets/svg/dispatch/dispatch_error.svg`)
    }
    return image
  }

  get scanIllustration() {
    return this.errorScan ? this.errorIllustration : require(`@/app/ui/assets/svg/dispatch/${this.successIllustration}.svg`)
  }

  get backgroundStyling() {
    return this.errorScan ? "bg-red-lp-1100" : this.scanStatus === "success" ? "bg-green-lp-1300" : this.scanStatus === "partial" ? "bg-yellow-lp-400" : "bg-red-lp-1100"
  }

  get scanMessage() {
    const dem: any = (status: string) => {
      const obj = {
        success: "berhasil diupdate.",
        partial: "sebagian STT berhasil diupdate.",
        failed: "gagal diupdate."
      } as any
      return obj[status] ?? ""
    }
    const stt: any = (status: string) => {
      const obj = {
        success: "berhasil diupdate.",
        partial: "sebagian STT berhasil diupdate.",
        failed_unpaid: "gagal diupdate karena belum bayar.",
        failed_destination: "gagal diupdate karena kota tujuan tidak sesuai.",
        "failed_IN-HUB": "STT gagal diupdate karena status belum In Hub",
      } as any
      return (
        obj[status] ??
        `gagal diupdate karena status tidak sesuai (${this.scanData[0]?.sttLastStatusId}).`
      );
    }
    const message =
      this.scanData[0]?.dtDemNo === this.scanData[0]?.dtScanNo
        ? dem(this.scanStatus)
        : stt(this.scanStatus);
    return !this.errorScan ? message : this.errorMessageScan
  }

  onScan = debounce((val: string) => {
    const splitVal = val.split("#")[0];
    this.updateDispatch(splitVal)
  }, 500);

  successScannedData(res: UpdateDispatch) {
    const mapDispatchData = (source: UpdateDispatchStt) =>
      new DispatchTemporary({
        dtId: 0,
        dtAccountId: 0,
        dtIsActive: false,
        dtSttNo: source.sttNo,
        dtProductType: source.sttProductType,
        dtDestinationCityId: source.sttDestinationCityId,
        dtDestinationDistrictId: source.sttDestinationDistrictId,
        dtDestinationDistrictName: source.sttDestinationDistrictName,
        dtDestinationDistrictUrsaCode: source.sttDestinationDistrictUrsaCode,
        dtRefNo: source.refNo,
        dtDemNo: source.demNo,
        dtPieces: source.sttTotalPiece,
        dtChargeableWeight: source.sttGrossWeight,
        dtScanStatus: source.dtScanStatus,
        dtMeta: {},
        dtCreatedAt: source.dtCreatedAt,
        dtUpdatedAt: source.dtUpdatedAt,
        dtDemStatus: res.demStatus,
        dtScanNo: source.dtScanNo,
        sttLastStatusId: source.sttLastStatusId,
        dtRecipientName: source.sttRecipientName,
        dtRecipientPhone: source.sttRecipientPhone,
        dtRecipientAddress: source.sttRecipientAddress,
        dtDemTotal: res.dtDemTotal,
        dtDemTotalNow: res.dtDemTotalNow,

    });
    return res.dem.length > 0 ? res.dem.map(mapDispatchData) : [mapDispatchData(res.stt)]
  }

  handleError(error: any) {
    this.errorType = ""
    if (error?.response) {
      if (error.response?.status === 400) {
        this.errorMessageScan = error.response.data.message.id === "Nomor Dem atau Stt pernah discan"
          ? "sudah ada di dalam daftar."
          : "tidak valid, cek & ubah kembali."
      } else {
        this.errorType = "server"
        this.errorMessageScan = "gagal diupdate karena terjadi gangguan sistem. Cek & coba kembali."
      }
    } else {
        this.errorType = "internet"
        this.errorMessageScan = "gagal diupdate karena jaringan internet terputus. Cek & coba kembali."
    }
  }

  async updateDispatch(scanNo: string) {
    if (this.isLoading) return
    try {
      MainAppController.showLoading();
      this.isLoading = true
      const res = await DispatchController.updateDispatch(new UpdateDispatchRequest(scanNo))
      storeDatatoLocalStorage("dispatch-summary", res);
      this.inputNo = ""
      this.$emit("scan", this.successScannedData(res));
      this.errorScan = false
      const status = res.dem?.length ? res.demStatus : res.stt.dtScanStatus;
      if (status.includes("failed")) {
        playNotification("error");
      } else {
        playNotification("success");
      }
    } catch(error) {
      playNotification("error");
      this.handleError(error)
      this.errorScan = true
      this.inputNo = scanNo
    } finally {
      MainAppController.closeLoading();
      this.isLoading = false
      this.clearScan = ""
    }
  }

  get scanNo() {
    return this.errorScan ? this.inputNo : this.scanData[0]?.dtScanNo
  }
  get demNo() {
    return this.scanData[0]?.dtDemNo
  }

  get valueSummary() {
    return this.scanData[0]?.dtDemNo
      ? this.scanData[0]?.dtDemNo
      : this.scanData[0]?.dtScanNo;
  }

  get SummarySummaryLocalStorage() {
    if(this.scanData[0]?.dtDemTotalNow) {
      return this.scanData[0];
    } else {
      const summaryData =
      (JSON.parse(
        getDataLocalStorage("dispatch-summary")
      ) as any) || [];
      return summaryData.length > 0 ? summaryData[0] : summaryData;
    }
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
.summary-card-enter-active,
.summary-card-leave-active {
  transition: all 2.5s ease-out;
}
.summary-card-enter-from,
.summary-card-leave-to {
  transform: translateX(-500px);
}
</style>
