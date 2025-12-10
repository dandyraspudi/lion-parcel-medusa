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
      <div class="flex flex-no-wrap h-full">
        <div style="width: 940px" class="relative">
          <div class="flex flex-row justify-between border-b-2">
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
            <DataWrapper
              :label="actorName"
              :value="detailData.courierName"
              class="mt-2"
            />
            <DataWrapper
              label="Uang yang harus disetor"
              :value="formatPriceRp(detailData.depositMoney)"
              class="mt-4"
            />
            <DataWrapper label="Jumlah STT yang harus disetor" class="mt-4">
              <div>
                <span
                  >Gagal dikirim (CODREJ)
                  <strong>{{ detailData.sttCodrej }} STT</strong></span
                >
              </div>
              <div>
                <span
                  >Gagal dikirim (DEX)
                  <strong>{{ detailData.sttDex }} STT</strong></span
                >
              </div>
            </DataWrapper>
            <div class="flex flex-row mt-4 border-b-2 pb-6">
              <DataWrapper label="Tanggal STT" class="w-2/4">
                <Datepicker
                  class="mt-1.5"
                  v-model="form.date"
                  :maxDate="maxDate"
                  @selected="onSelectDatePicker(form.date)"
                  disabled
                />
              </DataWrapper>
              <DataWrapper label="Uang yang disetor" class="w-2/4 ml-8">
                <LpInput
                  v-model="form.deposit"
                  placeholder="e.g 100.000"
                  prefix="Rp"
                  :format="formatMoney"
                  :disabled="detailData.depositMoney === 0"
                  @change="value => validationInput(value, 'deposit')"
                  class="py-3"
                  :error="isErrorDeposit"
                  errorCaption="Masukkan jumlah sesuai dengan uang yang harus disetor"
                  :isErrorIconInput="false"
                />
              </DataWrapper>
            </div>
            <Title label="STT yang disetor" class="mt-4" />
            <div class="flex flex-row mt-2">
              <DataWrapper label="(Gagal Kirim - CODREJ)" class="w-2/4">
                <LpInput
                  v-model="form.CODREJ"
                  placeholder="e.g 15"
                  class="py-3"
                  @change="value => validationInput(value, 'codrej')"
                  :disabled="detailData.sttCodrej === 0"
                  :format="formatNumber"
                  :error="isErrorCodrej"
                  errorCaption="Masukan jumlah sesuai dengan STT yang harus disetor gagal kirim CODREJ"
                  :isErrorIconInput="false"
                />
              </DataWrapper>
              <DataWrapper label="(Gagal Kirim - DEX)" class="w-2/4 ml-8">
                <LpInput
                  v-model="form.DEX"
                  placeholder="e.g 15"
                  class="py-3"
                  :disabled="detailData.sttDex === 0"
                  @change="value => validationInput(value, 'dex')"
                  :format="formatNumber"
                  :error="isErrorDex"
                  errorCaption="Masukan jumlah sesuai dengan STT yang harus disetor gagal kirim DEX"
                  :isErrorIconInput="false"
                />
              </DataWrapper>
            </div>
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
}

@Options({
  emits: ["update:modelValue"],
  components: {}
})
export default class PopupSetorHarianKurir extends Vue.with(Props) {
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
}
</script>
