<template>
  <div
    class="flex flex-row justify-between items-center border-b border-gray-lp-400 font-montserrat"
  >
    <div class="flex flex-row my-4">
      <img
        src="@/app/ui/assets/svg/arrow-left.svg"
        @click="goBack"
        class="w-5 mr-3 cursor-pointer"
        alt="back"
      />
      <div class="font-semibold text-20px mr-4 text-black-lp-200">
        Buat Konversi
      </div>
    </div>
    <div class="inline-flex">
      <button-fill
        title="Simpan"
        @click="onOpenSave"
        :isDisabled="isDisabled"
        class="px-8"
      />
    </div>
  </div>
  <div class="flex flex-row h-screen py-6">
    <div class="w-2/3 px-4 text-12px xxl:text-14px">
      <div class="text-gray-lp-500">
        Nilai Kurs Awal, Kurs Tukar, dan Periode Konversi yang akan dibuat tidak
        boleh sama dengan konversi mata uang yang sudah tersedia pada status
        aktif.
      </div>
      <div class="flex flex-row">
        <div class="py-3 w-3/4">
          <div class="font-semibold text-black-lp-300">Kurs Awal</div>
          <div class="inline-block relative w-3/4">
            <SelectSearchV2
              @filter="fetchCountryCurrency"
              :isLoading="isLoadingCountry"
              :options="countryListData"
              keyName="name"
              keyValue="value"
              placeholder="Pilih Kurs Awal"
              v-model="kursAwal"
              @update:modelValue="onSelectKursAwal"
              class="mb-2"
              :isError="isErrorValidation"
            />
            <div
              v-show="isErrorValidation"
              class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700"
            >
              <img
                src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                class="w-5 mr-3"
                alt="warning"
              />
            </div>
          </div>
          <div
            class="text-red-lp-100 my-2 text-12px xxl:text-14px"
            v-show="isErrorValidation"
          >
            Data exchange rate sudah tersedia
          </div>
        </div>
        <div class="py-3 w-3/4">
          <div class="font-semibold text-black-lp-300">Kurs Tukar</div>
          <div class="inline-block relative w-3/4">
            <Select
              :dataSelect="kursTukarData"
              :onOpenSelect="onOpenKursTukarSelect"
              :onCloseSelect="onCloseKursTukarSelect"
              :onChooseSelect="onSelectKursTukar"
              :value="kursTukarName"
              :isOpenMenu="kursTukarSelect"
              :class="'w-64'"
              :isError="isErrorValidation"
            />
            <div
              v-show="isErrorValidation"
              class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700"
            >
              <img
                src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                class="w-5 mr-3"
                alt="warning"
              />
            </div>
          </div>
          <div
            class="text-red-lp-100 my-2 text-12px xxl:text-14px"
            v-show="isErrorValidation"
          >
            Data exchange rate sudah tersedia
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
                `py-1.5 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-64 ${isDisabled &&
                  'bg-white'}`
              "
              :disabled="true"
            />
          </div>
        </div>
        <div class="flex flex-row w-3/4">
          <div class="py-3 w-full">
            <div class="font-semibold text-black-lp-300">Nilai Tukar</div>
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
      <div
        class="flex flex-col h-full text-12px border-t border-gray-lp-400 my-6 py-2"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Periode Konversi
          </div>
          <div class="my-1 mb-2 text-gray-lp-500 max-w-md">
            Konversi mata uang akan berlaku sesuai dengan tanggal periode yang
            dipilih.
          </div>
          <span
            class="text-red-lp-100 text-12px xxl:text-14px whitespace-no-wrap"
            v-show="isErrorValidation"
            >{{ errorMessage }}</span
          >
        </div>
        <div class="flex flex-row space-x-20 py-3">
          <div class="w-3/4">
            <div class="flex flex-row">
              <div class="w-13/20 mr-4">
                <div class="font-semibold text-black-lp-300 mb-2">
                  Dimulai Dari
                </div>
              </div>
            </div>
            <div class="flex flex-col mr-4 w-11/12">
              <Pickers
                :modelValue="periodeStart"
                @selected="inputDateStart"
                :minDate="minDate"
                :class="`${isErrorValidation ? 'border-red-lp-100' : ''}`"
              />
              <span
                class="text-red-lp-100 text-12px xxl:text-14px"
                v-show="invalidStartDate"
                >Tanggal mulai tidak boleh lebih atau sama dengan tanggal
                akhir</span
              >
              <span
                class="text-red-lp-100 text-12px xxl:text-14px"
                v-show="isErrorValidation"
                >Masa berlaku Exchange Rate sudah tersedia dengan Kurs yang
                sama.</span
              >
            </div>
          </div>
          <div class="w-3/4">
            <div class="flex flex-col">
              <div class="w-13/20 mr-4">
                <div class="font-semibold text-black-lp-300 mb-2">
                  Sampai
                </div>
              </div>
            </div>
            <div class="flex flex-col mr-4">
              <Pickers
                :modelValue="periodeEnd"
                @selected="inputDateEnd"
                :minDate="minDate"
                :class="`${isErrorValidation ? 'border-red-lp-100' : ''}`"
              />
              <span
                class="text-red-lp-100 text-12px xxl:text-14px"
                v-show="invalidEndDate"
                >Tanggal akhir tidak boleh kurang atau sama dengan tanggal
                mulai</span
              >
              <span
                class="text-red-lp-100 text-12px xxl:text-14px"
                v-show="isErrorValidation"
                >Masa berlaku Exchange Rate sudah tersedia dengan Kurs yang
                sama.</span
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :onSubmit="onCloseSuccess"
    title="Pembuatan Konversi Selesai"
    :message="
      `Konversi Mata uang '${kursAwal?.value} - ${kursTukarValue}' berhasil dibuat`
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
    :onSubmit="_onCreate"
    :onClose="onCloseSave"
    title="Konfirmasi Pembuatan Konversi Mata Uang"
    :message="
      `Anda yakin akan menyimpan pembuatan Konversi Mata Uang '${kursAwal?.value} - ${kursTukarValue}'`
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
import router from "@/app/ui/router";
import { ExchangeRateController } from "@/app/ui/controllers/ExchangeRateController";
import {
  dateToDateString,
  formatDateNumber,
  formatDateWithoutTime,
  formatInputMoney
} from "@/app/infrastructures/misc/Utils";
import { LocationController } from "@/app/ui/controllers/LocationController";
import debounce from "lodash/debounce";
import SelectSearchV2 from "@/app/ui/components/select-search/index.vue";
import { CountryData } from "@/domain/entities/Location";

@Options({
  components: {
    Input,
    SelectSearchV2
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (this.hasChanged && !this.openSuccess) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      ExchangeRateController.setOpenModalSuccess(false);
      this.name = "";
      next();
    }
  }
})
export default class Add extends Vue {
  goBack() {
    this.$router.back();
  }

  mounted() {
    ExchangeRateController.setErrorValidation(false);
    this.fetchCountryCurrency("");
  }

  // filter kurs awal
  kursAwalSelect = false;
  kursAwal: any = "";
  onSelectKursAwal(object: any) {
    this.kursAwal = object;
  }

  // kurs awal select
  resetSelectSearch = 0;
  fetchCountryCurrency = debounce((search: string) => {
    LocationController.getCountryList({
      search: search,
      status: "active",
      page: 1,
      limit: 10
    });
  }, 250);

  get isLoadingCountry() {
    return LocationController.isLoadingCountry;
  }

  get countryListData() {
    return LocationController.countryData.countryData
      .filter((key: CountryData) => {
        return key.name !== "INDONESIA";
      })
      .map(e => {
        return {
          name: e.name + " - " + e.currency,
          value: e.currency
        };
      });
  }

  // filter kurs tukar
  kursTukarData = [
    { name: "Pilih Kurs Tukar", value: "" },
    { name: "INDONESIA - IDR", value: "IDR" }
  ];
  kursTukarSelect = false;
  kursTukarName = "";
  kursTukarValue = "";
  onOpenKursTukarSelect() {
    this.kursTukarSelect = true;
  }
  onCloseKursTukarSelect() {
    this.kursTukarSelect = false;
  }
  onSelectKursTukar(name: string, value: string) {
    this.kursTukarName = name;
    this.kursTukarValue = value;
    this.onCloseKursTukarSelect();
  }

  // Modal Success
  messageSuccess = "";
  get openSuccess() {
    return ExchangeRateController.openModalSuccess;
  }
  onCloseSuccess() {
    router.push(`/tarif/exchange-rate`);
  }

  // Save data
  get openSave() {
    return ExchangeRateController.openModal;
  }
  onOpenSave() {
    ExchangeRateController.setOpenModal(true);
  }
  onCloseSave() {
    ExchangeRateController.setOpenModal(false);
  }
  _onCreate() {
    this.onCloseSave();
    ExchangeRateController._onAddExchangeRate({
      from: this.kursAwal?.value,
      to: this.kursTukarValue,
      exchangeRate: Number(this.exchangeRateValue.split(".").join("")),
      startDate: formatDateNumber(this.periodeStart),
      endDate: formatDateNumber(this.periodeEnd)
    });
  }

  // Close when changed
  isEditTerminated = false;
  newPath = "";
  answer = false;

  get hasChanged() {
    return this.kursAwal !== "" || this.kursTukarName !== "";
  }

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

  exchangeRateValue: any = 0;

  formatted() {
    if (/^0/.test(this.exchangeRateValue)) {
      this.exchangeRateValue = this.exchangeRateValue.replace(/^0/, "");
    } else {
      this.exchangeRateValue = this.exchangeRateValue.replace(/[\D]+/g, "");
      this.exchangeRateValue = formatInputMoney(this.exchangeRateValue);
    }
  }

  // disable
  get isDisabled() {
    return (
      !this.kursAwal ||
      !this.kursTukarValue ||
      !this.exchangeRateValue ||
      this.invalidStartDate ||
      this.invalidEndDate ||
      dateToDateString(this.periodeStart) === dateToDateString(this.periodeEnd)
    );
  }

  //Error
  get isError() {
    return ExchangeRateController.isError;
  }

  get isErrorValidation() {
    return ExchangeRateController.isErrorValidation;
  }

  get errorMessage() {
    return ExchangeRateController.errorMessage;
  }

  //Error Cause
  get errorCause() {
    return ExchangeRateController.errorCause;
  }

  handleErrorClose() {
    ExchangeRateController.handleError();
  }

  // Date
  invalidStartDate = false;
  invalidEndDate = false;
  get periodeStart(): any {
    return ExchangeRateController.convertPeriodeStart;
  }
  get minDate() {
    const date = new Date();
    const minDate = new Date(date);
    minDate.setDate(minDate.getDate() + 1);
    return minDate;
  }
  get periodeEnd(): any {
    return ExchangeRateController.convertPeriodeEnd;
  }
  inputDateStart(param: Date) {
    ExchangeRateController.setPeriodeStart(param);
    if (
      formatDateWithoutTime(new Date()) ===
      formatDateWithoutTime(new Date(param))
    ) {
      if (
        param.getHours() === new Date().getHours() - 1 &&
        param.getMinutes() >= new Date().getMinutes()
      ) {
        this.invalidStartDate = false;
      } else
        this.invalidStartDate = param.getHours() <= new Date().getHours() - 1;
    }
  }
  inputDateEnd(param: Date) {
    ExchangeRateController.setPeriodeEnd(param);
    if (
      formatDateWithoutTime(new Date()) ===
      formatDateWithoutTime(new Date(param))
    ) {
      if (
        param.getHours() === new Date().getHours() - 1 &&
        param.getMinutes() >= new Date().getMinutes()
      ) {
        this.invalidEndDate = false;
      } else
        this.invalidEndDate = param.getHours() <= new Date().getHours() - 1;
    }
  }

  // check online status
  online = window.navigator.onLine;
}
</script>
