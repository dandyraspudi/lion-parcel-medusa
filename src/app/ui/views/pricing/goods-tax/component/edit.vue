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
          Edit Pajak Barang
        </div>
      </div>
      <div class="inline-flex">
        <button-fill
          v-if="isSaveable()"
          title="Simpan"
          @click="onOpenSave"
          class="px-8 bg-red-lp-300"
        />
        <button-fill
          v-else
          title="Simpan"
          class="px-8 cursor-default"
          style="background-color: #a7a8aa; border-color: #a7a8aa"
        />
      </div>
    </div>

    <!-- Handle Error -->
    <ErrorMessage
      v-if="isError"
      :errorType="errorCause"
      :onTryAgain="getDetail"
    />

    <div v-else class="flex flex-row h-full pb-4">
      <div
        class="w-full px-4 text-12px xxl:text-14px pb-24 overflow-y-auto"
        style="padding-right: 50%"
      >
        <div class="pt-4">
          <div class="py-2 w-full">
            <div class="my-1 text-gray-lp-500">
              Kota Asal, Komoditas, dan Periode Aktif tidak boleh sama dengan
              Pajak Barang yang sudah tersedia pada status aktif.
            </div>
          </div>
          <div class="py-2 w-full">
            <div class="font-semibold text-black-lp-300 mb-2">Kota Asal</div>
            <MultipleSelectCity
              :model-value="detailData.goodsTaxOriginCity"
              disabled
            />
          </div>
          <div class="py-2 w-full">
            <div class="font-semibold text-black-lp-300 mb-2">Komoditas</div>
            <input
              :value="detailData.commodity"
              placeholder="e.g 1"
              type="text"
              disabled="true"
              class="py-1.5 xxl:py-3 px-3 rounded-r-none rounded-l-md border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full"
            />
          </div>
          <div class="py-2 w-full">
            <div class="font-semibold text-black-lp-300 mb-2 flex flex-row">
              Deminimus
              <div class="ml-1 relative">
                <img
                  @mouseenter="onOpenDeminimus(true)"
                  @mouseleave="onOpenDeminimus(false)"
                  :src="
                    isOpenDeminimus
                      ? require('@/app/ui/assets/svg/info-red.svg')
                      : require('@/app/ui/assets/svg/info.svg')
                  "
                  alt=""
                />
                <Tooltip
                  v-show="isOpenDeminimus"
                  title="Deminimus"
                  message="Batas minimal harga barang (Deminimus) saat ini adalah 3$ per barang."
                  footer=""
                  :isArrowBottom="false"
                  style="width: 300px; margin-left: 2.6em; margin-top: -2.6em"
                />
              </div>
            </div>
            <!-- input group -->
            <div class="flex flex-row items-center relative w-1/3">
              <input
                v-model="deminimus"
                @input="setDeminimus"
                placeholder="e.g 1"
                type="text"
                :class="
                  `py-1.5 xxl:py-3 px-3 rounded-r-none rounded-l-md border ${
                    deminimus < 0 ? 'border-red-lp-300' : 'border-gray-lp-400'
                  } focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-2/3`
                "
              />
              <div
                class="bg-gray-lp-700 rounded-r-md text-black-lp-300 text-center my-1.5 border-gray-lp-400 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2.5"
              >
                $
              </div>
            </div>
          </div>
          <div class="py-2 w-full flex flex-row">
            <div class="w-1/3">
              <div class="font-semibold text-black-lp-300 mb-2 flex flex-row">
                Biaya Masuk
                <div class="ml-1 relative">
                  <img
                    @mouseenter="onOpenBiayaMasuk(true)"
                    @mouseleave="onOpenBiayaMasuk(false)"
                    :src="
                      isOpenBiayaMasuk
                        ? require('@/app/ui/assets/svg/info-red.svg')
                        : require('@/app/ui/assets/svg/info.svg')
                    "
                    alt=""
                  />
                  <Tooltip
                    v-show="isOpenBiayaMasuk"
                    title="Biaya Masuk"
                    message="Tarif Bea Masuk (BM) akan dikenakan untuk barang dengan nilai Deminimus lebih dari 3$ sebesar 7,5% kecuali 4 komoditi (Tas, Sepatu, Produk Tekstil) akan dikenakan 15% - 20%, 25% - 30%, dan 15% - 25%."
                    footer=""
                    :isArrowBottom="false"
                    style="width: 300px; margin-left: 2.6em; margin-top: -2.6em"
                  />
                </div>
              </div>
              <!-- input group -->
              <div class="flex flex-row items-center relative w-full">
                <input
                  v-model="biayaMasuk"
                  @input="setBiayaMasuk"
                  placeholder="e.g 20"
                  type="text"
                  :class="
                    `py-1.5 xxl:py-3 px-3 rounded-r-none rounded-l-md border ${
                      biayaMasuk < 0
                        ? 'border-red-lp-300'
                        : 'border-gray-lp-400'
                    } focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-2/3`
                  "
                />
                <div
                  class="bg-gray-lp-700 rounded-r-md text-black-lp-300 text-center my-1.5 border-gray-lp-400 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2.5"
                >
                  %
                </div>
              </div>
            </div>
            <div class="w-1/3">
              <div class="font-semibold text-black-lp-300 mb-2 flex flex-row">
                PPH
                <div class="ml-1 relative">
                  <img
                    @mouseenter="onOpenPPH(true)"
                    @mouseleave="onOpenPPH(false)"
                    :src="
                      isOpenPPH
                        ? require('@/app/ui/assets/svg/info-red.svg')
                        : require('@/app/ui/assets/svg/info.svg')
                    "
                    alt=""
                  />
                  <Tooltip
                    v-show="isOpenPPH"
                    title="PPH"
                    message="Tarif Pajak Penghasilan (PPh) akan dikenakan sebesar 7,5% - 10% untuk barang dengan nilai Deminimus lebih dari 3$."
                    footer=""
                    :isArrowBottom="false"
                    style="width: 300px; margin-left: 2.6em; margin-top: -2.6em"
                  />
                </div>
              </div>
              <!-- input group -->
              <div class="flex flex-row items-center relative w-full">
                <input
                  v-model="PPH"
                  @input="setPPH"
                  placeholder="e.g 10"
                  type="text"
                  :class="
                    `py-1.5 xxl:py-3 px-3 rounded-r-none rounded-l-md border ${
                      PPH < 0 ? 'border-red-lp-300' : 'border-gray-lp-400'
                    } focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-2/3`
                  "
                />
                <div
                  class="bg-gray-lp-700 rounded-r-md text-black-lp-300 text-center my-1.5 border-gray-lp-400 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2.5"
                >
                  %
                </div>
              </div>
            </div>
            <div class="w-1/3">
              <div class="font-semibold text-black-lp-300 mb-2 flex flex-row">
                PPN
                <div class="ml-1 relative">
                  <img
                    @mouseenter="onOpenPPN(true)"
                    @mouseleave="onOpenPPN(false)"
                    :src="
                      isOpenPPN
                        ? require('@/app/ui/assets/svg/info-red.svg')
                        : require('@/app/ui/assets/svg/info.svg')
                    "
                    alt=""
                  />
                  <Tooltip
                    v-show="isOpenPPN"
                    title="PPN"
                    message="Besaran Pajak Pertambahan Nilai (PPN) adalah 10%."
                    footer=""
                    :isArrowBottom="false"
                    style="width: 300px; margin-left: 2.6em; margin-top: -2.6em"
                  />
                </div>
              </div>
              <!-- input group -->
              <div class="flex flex-row items-center relative w-full">
                <input
                  v-model="PPN"
                  @input="setPPN"
                  placeholder="e.g 10"
                  type="text"
                  :class="
                    `py-1.5 xxl:py-3 px-3 rounded-r-none rounded-l-md border ${
                      PPN < 0 ? 'border-red-lp-300' : 'border-gray-lp-400'
                    } focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-2/3`
                  "
                />
                <div
                  class="bg-gray-lp-700 rounded-r-md text-black-lp-300 text-center my-1.5 border-gray-lp-400 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2.5"
                >
                  %
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="py-4 border-t border-gray-lp-400">
          <div
            class="pt-2 text-12px xxl:text-14px text-gray-lp-300 font-semibold"
          >
            Periode Aktif
          </div>
          <div class="my-1 text-gray-lp-500">
            Pajak barang akan aktif sesuai dengan tanggal periode yang dipilih.
          </div>
          <div class="flex flex-row w-full">
            <div class="w-3/5 py-3 mr-2">
              <div class="flex flex-row">
                <div class="w-13/20 mr-4">
                  <div class="font-semibold text-black-lp-300 mb-2">
                    Dimulai Dari
                  </div>
                </div>
              </div>
              <div class="flex flex-row w-full">
                <DatePicker
                  :modelValue="new Date(detailData.startPeriod)"
                  :disabled="true"
                />
              </div>
            </div>
            <div class="w-3/5 py-3 ml-2">
              <div class="flex flex-row">
                <div class="w-13/20 mr-4">
                  <div class="font-semibold text-black-lp-300 mb-2">Sampai</div>
                </div>
              </div>
              <div
                :class="
                  `flex flex-row w-full ${invalidEndDate && 'date-error'}`
                "
              >
                <DatePicker
                  :modelValue="periodeEnd"
                  @selected="inputDateEnd"
                  :minDate="tomorrow"
                  :maxDate="new Date(detailData.endPeriod)"
                />
              </div>
              <span
                class="text-red-lp-100 text-12px xxl:text-14px mt-2 ml-1"
                v-if="invalidEndDate"
                >Tanggal akhir tidak boleh kurang atau sama dengan tanggal mulai
              </span>
            </div>
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400 mt-4"
        style="margin-left: -35%"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Status Pajak Barang
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    detailData.status.toLowerCase() === 'active'
                      ? 'bg-green-lp-300 text-green-lp-200'
                      : detailData.status.toLowerCase() === 'expired'
                      ? 'bg-red-lp-600 text-red-lp-500'
                      : 'bg-yellow-lp-200 text-yellow-lp-100'
                  }`
                "
              >
                <span class="capitalize">
                  {{ detailData.status }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Tanggal Dibuat
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            {{ formatDate(detailData.createdAt) }}
          </div>
          <div class="text-gray-lp-500">
            {{ detailData.createdBy }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Terakhir Diubah
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            {{ formatDate(detailData.updatedAt || detailData.createdAt) }}
          </div>
          <div class="text-gray-lp-500">
            {{ detailData.updatedBy }}
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :onSubmit="goBack"
    title="Perubahan Berhasil Disimpan !"
    :message="`Pajak Barang “${detailData.commodity}” berhasil diubah`"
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
    :onSubmit="onSave"
    :onClose="onCloseSave"
    title="Konfirmasi Perubahan Pajak Barang"
    :message="
      `Anda yakin ingin menyimpan perubahan Pajak Barang “${detailData.city} - ${detailData.commodity}”`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Handle Error Pop up -->
  <Modal
    v-show="isErrorEdit"
    :onClose="handleErrorClose"
    title="Terjadi kesalahan"
    :message="errorCause"
    image="warning"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import { dateToDateString, dateToTime } from "@/app/infrastructures/misc/Utils";
import { GoodsTaxController } from "@/app/ui/controllers/GoodsTaxController";

@Options({
  components: {
    Tooltip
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
    this.$router.back();
  }

  // Get Data
  mounted() {
    this.getDetailData();
  }

  get tomorrow(): Date {
    const date = new Date();
    const tomorrow = new Date(date);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow;
  }

  get id(): number {
    return Number(this.$route.params.id);
  }

  getDetailData() {
    GoodsTaxController.getGoodsTaxDetail(this.id);
  }

  // Handle Error
  get isLoading() {
    return GoodsTaxController.isLoading;
  }

  get isError() {
    return GoodsTaxController.isError;
  }
  get errorCause() {
    return GoodsTaxController.errorCause;
  }
  handleErrorClose() {
    GoodsTaxController.handleError();
  }

  get isErrorEdit() {
    return GoodsTaxController.isErrorEdit;
  }

  get isErrorSave() {
    return GoodsTaxController.isErrorSave;
  }

  // Modal Success
  get openSuccess() {
    return GoodsTaxController.openSuccess;
  }
  onCloseSuccess() {
    GoodsTaxController.setOpenSuccess(false);
  }

  // Save data
  onOpenSave() {
    return GoodsTaxController.setOpenModal(true);
  }
  get openSave() {
    return GoodsTaxController.openModal;
  }
  onCloseSave() {
    GoodsTaxController.setOpenModal(false);
  }

  onSave() {
    this.onCloseSave();
    GoodsTaxController.handleError();
    GoodsTaxController.editGoodsTax({
      id: this.detailData.id,
      deminimus: Number(String(this.deminimus).replace(/,/g, ".")),
      coverCharge: Number(String(this.biayaMasuk).replace(/,/g, ".")),
      pph: Number(String(this.PPH).replace(/,/g, ".")),
      ppn: Number(String(this.PPN).replace(/,/g, ".")),
      endDate: this.periodeEnd
    });
  }

  // Date
  invalidEndDate = false;
  get periodeEnd(): any {
    return new Date(GoodsTaxController.periodeEnd);
  }
  inputDateEnd(date: Date) {
    const starDate = new Date(this.detailData.startPeriod);
    const selectedDate = new Date(date);
    this.invalidEndDate = selectedDate === starDate || selectedDate < starDate;
    GoodsTaxController.setPeriodeEnd(selectedDate);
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

  // Tooltip
  isOpenDeminimus = false;
  isOpenBiayaMasuk = false;
  isOpenPPH = false;
  isOpenPPN = false;

  onOpenDeminimus(value: boolean) {
    this.isOpenDeminimus = value;
  }
  onOpenBiayaMasuk(value: boolean) {
    this.isOpenBiayaMasuk = value;
  }
  onOpenPPH(value: boolean) {
    this.isOpenPPH = value;
  }
  onOpenPPN(value: boolean) {
    this.isOpenPPN = value;
  }

  // Payload
  deminimus: any = "";
  biayaMasuk: any = "";
  PPH: any = "";
  PPN: any = "";

  isSaveable() {
    return (
      !this.invalidEndDate &&
      this.deminimus.length > 0 &&
      this.biayaMasuk.length > 0 &&
      this.PPH.length > 0 &&
      this.PPN.length > 0
    );
  }

  setDeminimus(e: any) {
    e.target.value = e.target.value
      .replace(/[^0-9.,]/, "")
      .replace(/\./g, ",")
      .replace(/,,/g, ",")
      .replace(/,\./g, ",")
      .replace(/,(\d+),/g, ",$1");
    this.deminimus = e.target.value;
  }
  setBiayaMasuk(e: any) {
    e.target.value = e.target.value
      .replace(/[^0-9.,]/, "")
      .replace(/\./g, ",")
      .replace(/,,/g, ",")
      .replace(/,\./g, ",")
      .replace(/,(\d+),/g, ",$1");
    this.biayaMasuk = e.target.value;
  }
  setPPH(e: any) {
    e.target.value = e.target.value
      .replace(/[^0-9.,]/, "")
      .replace(/\./g, ",")
      .replace(/,,/g, ",")
      .replace(/,\./g, ",")
      .replace(/,(\d+),/g, ",$1");
    this.PPH = e.target.value;
  }
  setPPN(e: any) {
    e.target.value = e.target.value
      .replace(/[^0-9.,]/, "")
      .replace(/\./g, ",")
      .replace(/,,/g, ",")
      .replace(/,\./g, ",")
      .replace(/,(\d+),/g, ",$1");
    this.PPN = e.target.value;
  }

  // Utils
  formatDate(date: string) {
    return `${dateToDateString(new Date(date))}, ${dateToTime(
      new Date(date)
    )} WIB`;
  }

  // dummy data
  get detailData() {
    const detail = GoodsTaxController.goodsTax;
    this.deminimus = String(detail.goodsTaxDeminimus).replace(/\./g, ",");
    this.biayaMasuk = String(detail.goodsTaxCoverCharge).replace(/\./g, ",");
    this.PPH = String(detail.goodsTaxPPH).replace(/\./g, ",");
    this.PPN = String(detail.goodsTaxPPN).replace(/\./g, ",");
    GoodsTaxController.setPeriodeEnd(detail.goodsTaxEndDate);
    return {
      ...detail,
      id: detail.id,
      city: detail.goodsTaxOriginCityName,
      commodity: detail.goodsTaxCommodityName,
      deminimus: detail.goodsTaxDeminimus,
      fee: detail.goodsTaxCoverCharge,
      ppn: detail.goodsTaxPPN,
      pph: detail.goodsTaxPPH,
      startPeriod: detail.goodsTaxStartDate,
      endPeriod: detail.goodsTaxEndDate,
      createdAt: detail.goodsTaxCreatedAt,
      updatedAt: detail.goodsTaxUpdatedAt,
      createdBy: detail.goodsTaxCreatedName,
      updatedBy: detail.goodsTaxUpdatedName,
      status: detail.goodsTaxStatus
    };
  }
}
</script>
<style>
input:disabled {
  background-color: white;
  color: #9e9e9e;
}
.mx-datepicker {
  width: 100%;
}
.date-error div {
  border-color: #b82025 !important;
}
.date-error input {
  border-color: #b82025 !important;
}
</style>
