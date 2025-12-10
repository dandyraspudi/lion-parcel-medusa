<template>
  <div
    ref="modal"
    tabindex="0"
    v-if="modelValue"
    class="justify-center items-center flex bg-overlay fixed inset-0 z-50 overflow-hidden"
  >
    <div
      :style="`height: ${isErrorCaptionHeight ? '40rem' : '45rem'}`"
      class="relative bg-white text-gray-lp-300 max-w-full flex-col flex rounded-lg"
    >
      <div class="flex flex-no-wrap h-full overflow-scroll">
        <div style="width: 940px" class="relative">
          <div class="flex flex-row justify-between border-b-2 sticky top-0 bg-white z-10">
            <div class="text-20px font-semibold my-5 mx-4">
              {{ titlePopupSetorHarian }}
            </div>
            <div class="my-5 mx-4">
              <img
                src="@/app/ui/assets/svg/x.svg"
                class="w-6 cursor-pointer"
                style="top: 1.5rem; right: 1.5rem;"
                @click="forceCloseDialog"
                alt="close-icon"
              />
            </div>
          </div>
          <div class="flex flex-col p-4">
            <div class="input-scan w-full">
              <lp-input
                id="cod-reconcile-scan"
                ref="inputStt"
                :modelValue="sttNumber"
                sizeInput="24px"
                :labelStacked="$t('Contoh : 99LP1234567890123/88-22-12345678')"
                :placeholder="$t('Masukan no. STT atau scan barcode/QR code')"
                @enter="onScanSttNumber"
                @event="onFocusStt"
              />
            </div>
            <div class="overflow-auto">
              <TableV2
                ref="detailCourierTable"
                :columns="columns"
                :data="isEmptyList ? [] : detailCourier"
                :isEmpty="isEmptyList"
                @request="getDetailCourier"
                hidePagination
                :iconEmpty="emptyIcon"
                :emptyHeaderMessage="emptyTitle"
                :emptyMessage="emptyMessage"
                pinnedSubstractHeight="415px"
                isCheckBox
                :borderTop="false"
                :borderBottom="false"
                iconColor="green-lp-100"
                infiniteScroll
                isNoPaddingBottom
                :isDownloadCheckBox="false"
              />
            <div class="flex justify-end pt-5">
              <LpButton
                title="Batal"
                outline
                textColor="red-lp-100"
                class="mt-2 mr-4"
                @click="forceCloseDialog"
              />
              <LpButton
                title="Simpan"
                textColor="white"
                class="mt-2"
                :disabled="isDisabled"
                @click="postCourierDailyDeposit"
              />
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import formatPriceRP from "@/app/infrastructures/misc/common-library/FormatPriceRP";
import formatInputMoneyWithDecimal from "@/app/infrastructures/misc/common-library/FormatInputMoneyWithDecimal";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { Options, prop, Vue } from "vue-class-component";
import {
  CodDashboardCourierDetailRequest,
  CourierDailyDepositRequest
} from "@/data/payload/api/DashboardRequests";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { CodReconcileController } from "@/app/ui/controllers/CodReconcileController";
import { debounce } from "lodash";
import { CourierDetail, CourierDetailApiRequest } from "@/domain/entities/CodReconcile";
import whatsapp from "@/app/infrastructures/misc/common-library/Whatsapp";

class Props {
  modelValue = prop<boolean>({
    default: false,
    type: Boolean
  });
  detailDataCourier = prop<any>({
    default: null
  });
  isPicShuttle = prop<boolean>({
    default: false,
    type: Boolean
  });
  type = prop<string>({
    default: "courier",
    type: String
  });
  filterDate = prop<string>({
    default: "",
    type: String
  });
}

@Options({
  emits: ["update:modelValue"],
  components: {}
})
export default class PopupSetorHarianKurir extends Vue.with(Props) {

  sttNumber = ""
  isSearchSTT = false
  isEmptySTT = false
  refs = null as any;

  mounted() {
    this.getDetailCourier();
    this.refs = this.$refs
  }
  get titlePopupSetorHarian() {
    if (this.isPicShuttle) {
      return "Setor Harian PIC Shuttle";
    }
    return "Setor Harian Kurir";
  }
  get actorName() {
    if (this.isPicShuttle) {
      return "PIC Shuttle";
    }
    return "Kurir";
  }
  closeDialog() {
    this.$emit("update:modelValue", false);
  }
  forceCloseDialog() {
    this.$emit("update:modelValue", false);
  }
  resetForm() {
    this.form.deposit = 0;
    this.form.DEX = 0;
    this.form.CODREJ = 0;
    this.isErrorDeposit = false;
    this.isErrorCodrej = false;
    this.isErrorDex = false;
  }
  async onSelectDatePicker(date: Date) {
    MainAppController.showLoading();
    try {
      const response = await DashboardController.fetchDetailCourierPartnerCodDashboard(
        new CodDashboardCourierDetailRequest({
          filterDate: this.$moment(date).format("YYYY-MM-DD"),
          driverPhone: this.detailData.courierPhoneNumber
        })
      );
      this.detailData.depositMoney = response.totalOutstanding;
      this.detailData.sttDex = response.totalSttDexOutstanding;
      this.detailData.sttCodrej = response.totalSttCodrejOutstanding;
    } catch (e) {
      this.detailData.depositMoney = 0;
      this.detailData.sttDex = 0;
      this.detailData.sttCodrej = 0;
    } finally {
      this.resetForm();
      MainAppController.closeLoading();
    }
  }

  get validationDepositMoney() {
    return this.detailData.depositMoney === 0 ? false : !this.form.deposit;
  }
  get validationCodrej() {
    return this.detailData.sttCodrej === 0 ? false : !this.form.CODREJ;
  }
  get validationDex() {
    return this.detailData.sttDex === 0 ? false : !this.form.DEX;
  }
  get isZero() {
    return (
      this.detailData.depositMoney === 0 &&
      this.detailData.sttCodrej === 0 &&
      this.detailData.sttDex === 0
    );
  }
  get isDisabled() {
    if (this.isZero) {
      return true;
    }
    return (
      this.validationDepositMoney ||
      this.validationCodrej ||
      this.validationDex ||
      this.isErrorDeposit ||
      this.isErrorCodrej ||
      this.isErrorDex
    );
  }

  detailData = {
    courierName: this.detailDataCourier.courierName,
    courierPhoneNumber: this.detailDataCourier.phoneNumber,
    depositMoney: this.detailDataCourier.depositMoney,
    sttCodrej: this.detailDataCourier.sttCodrej,
    sttDex: this.detailDataCourier.sttDex
  };

  form = {
    date: DashboardController.filterDateCodDashboard,
    deposit: this.detailData.depositMoney === 0 ? 0 : "",
    CODREJ: this.detailData.sttCodrej === 0 ? 0 : "",
    DEX: this.detailData.sttDex === 0 ? 0 : ""
  };
  maxDate = new Date();
  formatMoney(value: string) {
    return formatInputMoneyWithDecimal(value, 10);
  }
  formatNumber(value: string) {
    return value.replace(/[\D]+/g, "");
  }
  formatPriceRp(value: number) {
    return formatPriceRP(value);
  }
  isErrorDeposit = false;
  isErrorCodrej = false;
  isErrorDex = false;
  validationInput(value: string, type: string) {
    const inputValue = value.toString();
    const inputDeposit = Number(
      inputValue.replace(/[.]/g, "").replace(/[,]/g, ".")
    );
    const inputNumber = Number(value);
    if (type === "deposit") {
      this.isErrorDeposit =
        inputDeposit !== this.detailData.depositMoney &&
        this.detailData.depositMoney !== 0;
    }
    if (type === "codrej") {
      this.isErrorCodrej =
        inputNumber !== this.detailData.sttCodrej &&
        this.detailData.sttCodrej !== 0;
    }
    if (type === "dex") {
      this.isErrorDex =
        inputNumber !== this.detailData.sttDex && this.detailData.sttDex !== 0;
    }
    return false;
  }
  get isErrorCaptionHeight() {
    return !this.isErrorDeposit && !this.isErrorCodrej && !this.isErrorDex;
  }

  async postCourierDailyDeposit() {
    try {
      MainAppController.showLoading();
      const response = await DashboardController.postCourierDailyDeposit({
        type: this.type,
        payload: new CourierDailyDepositRequest({
          driverPhone: this.detailData.courierPhoneNumber,
          picPhone: this.detailData.courierPhoneNumber,
          filterDate: this.$moment(this.form.date).format("YYYY-MM-DD"),
          totalAmount: this.detailData.depositMoney,
          totalSttDex: this.detailData.sttDex,
          totalSttCodrej: this.detailData.sttCodrej
        })
      });
      if (response.success) {
        MainAppController.showMessageModal(
          new ModalMessageEntities({
            title: `Setor harian ${this.actorName} berhasil`,
            textSuccess: "OK",
            onSubmit: () => {
              MainAppController.closeMessageModal();
              this.forceCloseDialog();
            }
          })
        );
      }
    } catch (e) {
      MainAppController.showErrorMessage(parsingErrorResponse(e));
    } finally {
      MainAppController.closeLoading();
    }
  }

  async getDetailCourier() {
    await CodReconcileController.getCourierDetailV2({
      params: new CourierDetailApiRequest({
        type: this.type,
        filterDate: this.$moment(this.form.date).format("YYYY-MM-DD"),
        driverPhone: this.detailDataCourier.courierPhone,
        picPhone: this.detailDataCourier.courierPhone,
        status: "failed",
      }),
      version: "v3"
  });
    this.isSearchSTT = false;
    this.isEmptySTT = false;
  }

  isScanning = false;
  lastScanChar = "";

  onScanSttNumber(val: string, self = this) {
    const splitVal = val.split("#")[0];
    const refs: any = self.refs.detailCourierTable;
    const selectedValue = self.detailCourier.find((item: any) => {
      return item.sttNo === self.sttNumber
    });

    self.sttNumber = splitVal;
    self.isSearchSTT = true
    if (selectedValue) {
      refs.selectedCheckbox.push(selectedValue)
      self.isEmptySTT = false
    } else {
      self.isEmptySTT = true
    }
    if (!self.isEmptySTT) {
      self.sttNumber = ""
    }
    this.isScanning = false;
  };

  onFocusStt(event: any) {
    const val = event.target.value;
    const inputType = event.inputType;
    const inputEl = document.getElementById("cod-reconcile-scan") as HTMLInputElement
    if (!this.isScanning) {
      this.sttNumber = "";
      inputEl.value = "";
      this.lastScanChar = val[val.length - 1] || "";
      this.isScanning = true;
      if (this.isEmptySTT) {
        if (inputType === "deleteContentBackward") {
          this.sttNumber = ""
        } else {
          if (inputType === "insertFromPaste") {
            let splitVal = val.split(" ");
            splitVal = splitVal[splitVal.length - 1];
            this.sttNumber = splitVal;
          } else {
            this.sttNumber = this.lastScanChar
          }
        }
      } else {
        this.sttNumber = val
      }
    } else {
      this.sttNumber = val;
    }
    if (this.isEmptySTT) {
      this.isEmptySTT = false;
    }
  }

  // table
  get detailCourier() {
    return CodReconcileController.courierDetailList.data;
  }

  get isLoading() {
    return CodReconcileController.isLoading;
  }

  get isEmptyList(): boolean {
    return (
      !this.detailCourier.length ||
      this.isEmptySTT
    );
  }

  get emptyIcon(): string {
    return this.isSearchSTT ? "noData_filter" : "noData_empty"
  }

  get emptyTitle(): string {
    return this.isSearchSTT ? "Nomor STT tidak ditemukan" : ""
  }

  get emptyMessage(): string {
    return this.isSearchSTT ? "Pastikan nomor STT sudah sesuai, cek & ubah lagi." : "Belum ada STT yang harus di setor"
  }
  
  get columns() {
    return [
      {
        name: "No",
        styleHead: "w-12 text-left whitespace-no-wrap",
        render: (item: CourierDetail, index: any) => {
          return `<div class="overflow-ellipsis text-left text-14px">${index + 1}</div>`;
        },
      },
      {
        name: "No. STT",
        styleHead: "w-44 text-left whitespace-nowrap",
        render: (item: CourierDetail) => {
          return `<div class="text-left text-14px">${item.sttNo}</div>`;
        },
      },
      {
        name: "Status terakhir",
        styleHead: "w-44 text-left whitespace-nowrap",
        render: (item: CourierDetail) => {
          return `<div class="overflow-ellipsis text-left break-all text-14px">${item.sttStatus}</div>`;
        },
      },
      {
        name: "Alasan",
        styleHead: "w-56 text-left whitespace-nowrap",
        render: (item: CourierDetail) => {
          return `<div class="overflow-ellipsis text-left break-all text-14px">${item.sttReason}</div>`;
        },
      },
      {
        name: "Nama penerima",
        key: "actionable_column",
        styleHead: "w-52 text-left whitespace-nowrap",
        render: (item: CourierDetail) => {
          return `<div class="overflow-ellipsis text-left break-all text-14px">${
            item.sttRecipientName
          }</div>
            <div class="text-black-lp-300 font-semibold text-14px">${
              item.sttRecipientPhone
            }</div>`;
        },
        showButton: () => true,
        styleCustom: "items-end",
        icon: "whatsapp",
        disableButtonValue: () => false,
        onClickValue: this.onCLickWhatsapp,
      },
    ];
  }

  // whatsapp
  onCLickWhatsapp(item: CourierDetail) {
    whatsapp(item.sttRecipientPhone);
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
</style>
