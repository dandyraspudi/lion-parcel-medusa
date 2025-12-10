<template>
  <PageDetailLazyLoad v-if="isLoading" :onBack="goBack" />
  <div v-else class="h-full">
    <div
      class="flex flex-row justify-between items-center border-b border-gray-lp-400"
    >
      <div class="flex flex-row my-4">
        <img
          src="@/app/ui/assets/svg/arrow-left.svg"
          @click="goBack"
          class="w-5 mr-3 cursor-pointer"
          alt="back"
        />
        <div class="font-semibold text-20px mr-4 text-black-lp-200">
          Ubah Konversi
        </div>
      </div>
      <div class="inline-flex">
        <button-fill
          v-show="!isError"
          title="Simpan"
          @click="onOpenSave"
          class="px-8 bg-red-lp-300"
        />
      </div>
    </div>
    <ErrorMessage
      v-if="isError"
      :errorType="errorCause"
      :onTryAgain="getDetail"
    />
    <div v-else class="flex flex-row h-full">
      <div class="w-2/3 pr-4 text-12px xxl:text-14px pb-24">
        <div class="pt-4">
          <div class="text-gray-lp-500 w-4/5">
            Nilai Kurs Awal, Kurs Tukar, dan Periode Konversi yang akan dibuat
            tidak boleh sama dengan konversi mata uang yang sudah tersedia pada
            status aktif.
          </div>
          <div class="flex flex-row">
            <div class="py-3 w-3/4">
              <div class="font-semibold text-black-lp-300">Kurs Awal</div>
              <div class="inline-block relative w-full my-2 mr-4">
                <input
                  class="block appearance-none text-12px xxl:text-14px w-64 text-black-lp-300 bg-white border border-gray-lp-400 px-4 py-2 pr-16 rounded shadow leading-tight focus:outline-none"
                  :maxlength="56"
                  :placeholder="detailData.exchangeRateFrom"
                  :disabled="true"
                />
              </div>
            </div>
            <div class="py-3 w-3/4">
              <div class="font-semibold text-black-lp-300">Kurs Tukar</div>
              <div class="inline-block relative w-full my-2 mr-4">
                <input
                  class="block appearance-none text-12px xxl:text-14px w-64 text-black-lp-300 bg-white border border-gray-lp-400 px-4 py-2 pr-16 rounded shadow leading-tight focus:outline-none"
                  :maxlength="56"
                  :placeholder="detailData.exchangeRateTo"
                  :disabled="true"
                />
              </div>
            </div>
          </div>
          <div class="flex flex-row">
            <div class="flex flex-row w-3/4">
              <div class="py-3 w-full">
                <div class="font-semibold text-black-lp-300">Nilai Awal</div>
                <input
                  type="text"
                  placeholder="1"
                  :class="
                    `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-64 bg-white`
                  "
                  :disabled="true"
                />
              </div>
            </div>
            <div class="flex flex-row w-3/4">
              <div class="py-3 w-full">
                <div class="font-semibold text-black-lp-300">
                  Nilai Tukar
                </div>
                <div class="inline-flex flex-row">
                  <div
                    :class="
                      'bg-gray-lp-700 rounded-l-md text-black-lp-300 text-center my-1.5 border-gray-lp-400 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2'
                    "
                  >
                    IDR
                  </div>
                  <input
                    type="text"
                    @keydown.space.prevent
                    maxlength="15"
                    @input="e => formatted(e.target.value)"
                    v-model="exchangeRateValue"
                    placeholder="100,000,000"
                    :class="
                      'py-1.5 xxl:py-3 px-3 mr-4 rounded-l-none rounded-r-md border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-56'
                    "
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-4 pt-4 border-t border-gray-lp-400">
          <div class="py-2 text-20px text-gray-lp-300 font-semibold">
            Periode Konversi
          </div>
          <div class="text-gray-lp-500 text-12px">
            Konversi mata uang akan berlaku sesuai dengan tanggal periode yang
            dipilih.
          </div>
          <div class="flex flex-row">
            <div class="w-3/5 py-3">
              <div class="flex flex-row">
                <div class="w-13/20 mr-4">
                  <div class="font-semibold text-black-lp-300 mb-2">
                    Dimulai Dari
                  </div>
                </div>
              </div>
              <div class="flex flex-row w-full">
                <Pickers
                  :modelValue="periodeStart"
                  @selected="inputDateEnd"
                  :minDate="periodeStart"
                  :maxDate="periodeEnd"
                  :disabled="true"
                />
                <span
                  class="text-red-lp-100 text-12px xxl:text-14px whitespace-no-wrap"
                  v-show="invalidStartDate"
                  >Tanggal mulai tidak boleh lebih atau sama dengan tanggal
                  akhir</span
                >
              </div>
            </div>
            <div class="w-3/5 py-3">
              <div class="flex flex-row">
                <div class="w-13/20 mr-4">
                  <div class="font-semibold text-black-lp-300 mb-2">
                    Sampai
                  </div>
                </div>
              </div>
              <div class="flex flex-row">
                <Pickers
                  :modelValue="periodeEnd"
                  @selected="inputDateEnd"
                  :minDate="new Date()"
                />
                <span
                  class="text-red-lp-100 text-12px xxl:text-14px whitespace-no-wrap"
                  v-show="invalidEndDate"
                  >Tanggal akhir tidak boleh kurang atau sama dengan tanggal
                  mulai</span
                >
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Status
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    detailData.status.toLowerCase() === 'active'
                      ? 'bg-green-lp-300'
                      : detailData.status.toLowerCase() === 'expired'
                      ? 'bg-red-lp-600'
                      : 'bg-yellow-lp-200'
                  } ${
                    detailData.status.toLowerCase() === 'active'
                      ? 'text-green-lp-200'
                      : detailData.status.toLowerCase() === 'expired'
                      ? 'text-red-lp-500'
                      : 'text-yellow-lp-100'
                  }`
                "
              >
                <span class="capitalize font-medium">
                  {{
                    detailData.status.toLowerCase() === "pending"
                      ? "Pending"
                      : detailData.status.toLowerCase() === "expired"
                      ? "Expired"
                      : "Active"
                  }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Tanggal Dibuat</div>
          <div class="my-1 text-black-lp-300">{{ createdAt }}</div>
          <div class="text-gray-lp-500">{{ createdBy }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Terakhir Diubah</div>
          <div class="my-1 text-black-lp-300">{{ updatedAt }}</div>
          <div class="text-gray-lp-500">{{ updatedBy }}</div>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :onSubmit="goBack"
    title="Perubahan Disimpan"
    :message="
      `Konversi Mata Uang “${detailData?.exchangeRateFrom} - ${detailData?.exchangeRateTo}: ${detailData?.id}” berhasil diubah`
    "
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />

  <!-- Close when changed -->
  <Modal
    v-show="isEditTerminated"
    :onSubmit="handlerClose"
    :onClose="handlerCancelClose"
    title="Yakin ingin keluar?"
    message="Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Save data -->
  <Modal
    v-show="openSave"
    :onSubmit="_onEdit"
    :onClose="onCloseSave"
    title="Konfirmasi Perubahan Detail"
    :message="
      `Anda yakin akan menyimpan perubahan Konversi Mata Uang “${detailData?.exchangeRateFrom} - ${detailData?.exchangeRateTo}: ${detailData?.id}”`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Input from "@/app/ui/components/input/index.vue";
import Toggle from "@/app/ui/components/toggle/index.vue";
import dateToTime from "@/app/infrastructures/misc/common-library/DateToTime";
import ellipsisString from "@/app/infrastructures/misc/common-library/EllipsisString";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import formatDateNumber from "@/app/infrastructures/misc/common-library/FormatDateNumber";
import formatInputMoney from "@/app/infrastructures/misc/common-library/FormatInputMoney";
import formatPriceWithoutCurrency from "@/app/infrastructures/misc/common-library/FormatPriceWithoutCurrency";
import dateToDateString from "@/app/infrastructures/misc/common-library/DateToDateString";
import { ExchangeRateController } from "@/app/ui/controllers/ExchangeRateController";

@Options({
  components: {
    Input,
    Toggle
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.openSuccess) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      this.onCloseSuccess();
      next();
    }
  }
})
export default class Edit extends Vue {
  goBack() {
    this.$router.push(`/tarif/exchange-rate/${this.id}`);
  }

  get id(): number {
    return Number(this.$route.params.id);
  }

  disable = true;

  // Loading
  get isLoading() {
    return ExchangeRateController.isLoading;
  }

  // Handle Error
  get isError() {
    return ExchangeRateController.isError;
  }
  get isErrorEdit() {
    return ExchangeRateController.isErrorEdit;
  }
  handleErrorClose() {
    ExchangeRateController.setErrorEdit(false);
  }
  get errorCause() {
    return ExchangeRateController.errorCause;
  }

  // get data
  created() {
    this.getDetail();
  }

  getDetail() {
    ExchangeRateController.getDetailExchange({ id: this.id });
  }

  createdAt = "";
  createdBy = "";
  updatedAt = "";
  updatedBy = "";

  exchangeRateValue: any = 0;

  // Detail Data
  get detailData() {
    const detail = ExchangeRateController.exchangeRateDetail;
    this.createdAt = formatDate(detail.createdAt);
    this.createdBy = detail.createdBy;
    this.updatedAt =
      detail.updatedAt === "0001-01-01T00:00:00Z" || detail.updatedAt === null
        ? formatDate(detail.createdAt)
        : formatDate(detail.updatedAt);
    this.updatedBy = detail.updatedBy;
    this.exchangeRateValue = formatPriceWithoutCurrency(detail.exchangeRate);
    return detail;
  }

  // Only number
  formatted() {
    if (/^0/.test(this.exchangeRateValue)) {
      this.exchangeRateValue = this.exchangeRateValue.replace(/^0/, "");
    } else {
      this.exchangeRateValue = this.exchangeRateValue.replace(/[\D]+/g, "");
      this.exchangeRateValue = formatInputMoney(this.exchangeRateValue);
    }
  }

  // Modal Success
  get openSuccess() {
    return ExchangeRateController.openModalSuccess;
  }
  onCloseSuccess() {
    ExchangeRateController.setOpenModalSuccess(false);
  }

  // Save data
  onOpenSave() {
    return ExchangeRateController.setOpenModal(true);
  }
  get openSave() {
    return ExchangeRateController.openModal;
  }
  onCloseSave() {
    ExchangeRateController.setOpenModal(false);
  }
  _onEdit() {
    this.onCloseSave();
    ExchangeRateController._onEditExchange({
      id: Number(this.id),
      exchangeRate: Number(this.exchangeRateValue.split(".").join("")),
      endDate: formatDateNumber(this.periodeEnd)
    });
  }

  // Date
  invalidStartDate = false;
  invalidEndDate = false;
  get periodeStart(): any {
    return ExchangeRateController.convertPeriodeStart;
  }
  get periodeEnd(): any {
    return ExchangeRateController.convertPeriodeEnd;
  }
  get previousEndDate(): any {
    return ExchangeRateController.previousEndDate;
  }
  inputDateStart(param: Date) {
    ExchangeRateController.setPeriodeStart(param);
    const secondDate = new Date(this.periodeEnd);
    if (
      param.getTime() > secondDate.getTime() ||
      param.getTime() === secondDate.getTime()
    ) {
      this.invalidStartDate = true;
    } else {
      this.invalidStartDate = false;
    }
  }

  inputDateEnd(param: Date) {
    ExchangeRateController.setPeriodeEnd(param);
    const secondDate = new Date(this.periodeStart);
    if (
      param.getTime() < secondDate.getTime() ||
      param.getTime() === secondDate.getTime()
    ) {
      this.invalidEndDate = true;
    } else {
      this.invalidEndDate = false;
    }
  }

  // Close when changed
  isEditTerminated = false;
  newPath = "";
  answer = false;

  onOpenClosePage(to: any) {
    this.isEditTerminated = true;
    this.newPath = to.path;
  }

  handlerClose() {
    this.isEditTerminated = false;
    this.answer = true;
    this.$router.push(this.newPath);
  }

  handlerCancelClose() {
    this.answer = false;
    this.isEditTerminated = false;
  }

  // Ellipsis String
  ellipsisString(text: string) {
    return ellipsisString(text, 50);
  }

  // Object Format
  addObject = "";
  filterInputAddObject(e: any) {
    if (/^0/.test(e.target.value)) {
      e.target.value = e.target.value.replace(/^0/, "");
    } else {
      e.target.value = e.target.value.replace(/[\D]+/g, "");
      e.target.value = formatInputMoney(e.target.value);
    }
    this.addObject = e.target.value;
  }

  // Format Date
  formatDate(date: string) {
    return `${dateToDateString(new Date(date))} ${dateToTime(
      new Date(date)
    )} WIB`;
  }
}
</script>
