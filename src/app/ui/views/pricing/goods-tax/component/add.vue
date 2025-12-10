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
          Buat Pajak Barang Baru
        </div>
      </div>
      <div class="inline-flex">
        <button-fill
          v-if="isSaveable"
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
    <div class="flex flex-row h-full pb-4">
      <div
        class="w-full px-4 text-12px xxl:text-14px pb-24 overflow-y-auto"
        style="padding-right: 40%"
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
              v-model="city"
              placeholder="Ketik atau pilih kota asal"
            />
            <span
              v-show="isExist || isErrorValidation"
              class="text-red-lp-100 text-12px xxl:text-14px mt-2 ml-1"
              >Data pajak barang sudah tersedia</span
            >
          </div>
          <div class="py-2 w-full">
            <div class="font-semibold text-black-lp-300 mb-2">Komoditas</div>
            <SelectSearchOriginDestination
              placeholder="Ketik atau pilih nama komoditas"
              :value="commodityName"
              :dataSearch="commodityList"
              :onSearch="onSearchCommodity"
              :onOpenSearch="onOpenCommodity"
              :onCloseSearch="onCloseCommodity"
              :onChooseSearch="onChooseCommodity"
              :isOpenSearch="isOpenCommodity"
              :notFound="commodityList.length < 1"
              :isError="isExist || isErrorValidation"
              class="w-full"
              >sadasdasd
            </SelectSearchOriginDestination>
            <span
              v-show="isExist || isErrorValidation"
              class="text-red-lp-100 text-12px xxl:text-14px mt-2 ml-1"
              >Data pajak barang sudah tersedia</span
            >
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
                class="py-1.5 xxl:py-3 px-3 rounded-r-none rounded-l-md border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-2/3"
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
                  class="py-1.5 xxl:py-3 px-3 rounded-r-none rounded-l-md border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-2/3"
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
                  class="py-1.5 xxl:py-3 px-3 rounded-r-none rounded-l-md border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-2/3"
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
                  class="py-1.5 xxl:py-3 px-3 rounded-r-none rounded-l-md border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-2/3"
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
          <span
            class="text-red-lp-100 text-12px xxl:text-14px whitespace-no-wrap"
            v-show="isErrorValidation"
            >{{ errorMessage }}</span
          >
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
                <div
                  :class="
                    `relative ${(invalidStartDate || isExist) && 'date-error'}`
                  "
                >
                  <DatePicker
                    :modelValue="periodeStart"
                    @selected="inputDateStart"
                    :minDate="tomorrow"
                  />
                  <div
                    v-show="isExist"
                    class="absolute inset-y-0 flex items-center text-gray-700 bg-white h-6 w-6"
                    style="right: 3px; top: 5px"
                  >
                    <img
                      src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                      class="w-5"
                      alt="warning"
                    />
                  </div>
                </div>
              </div>
              <span
                class="text-red-lp-100 text-12px xxl:text-14px mt-2"
                v-if="invalidStartDate"
                >Tanggal mulai tidak boleh lebih atau sama dengan tanggal
                sekarang</span
              >
              <span
                class="text-red-lp-100 text-12px xxl:text-14px mt-2"
                v-if="isErrorValidation"
                >Masa berlaku Pajak Barang<br />
                sudah tersedia dengan <br />
                Kota Asal dan Komoditas yang sama.</span
              >
              <span
                v-show="isExist"
                class="text-red-lp-100 text-12px xxl:text-14px mt-2"
                >Data pajak barang sudah tersedia</span
              >
            </div>
            <div class="w-3/5 py-3 ml-2">
              <div class="flex flex-row">
                <div class="w-13/20 mr-4">
                  <div class="font-semibold text-black-lp-300 mb-2">Sampai</div>
                </div>
              </div>
              <div class="flex flex-row w-full">
                <div
                  :class="
                    `relative ${(invalidEndDate || isExist) && 'date-error'}`
                  "
                >
                  <DatePicker
                    :modelValue="periodeEnd"
                    @selected="inputDateEnd"
                    :minDate="tomorrow"
                  />
                  <div
                    v-show="isExist"
                    class="absolute inset-y-0 flex items-center text-gray-700 bg-white h-6 w-6"
                    style="right: 3px; top: 5px"
                  >
                    <img
                      src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                      class="w-5"
                      alt="warning"
                    />
                  </div>
                </div>
              </div>
              <span
                class="text-red-lp-100 text-12px xxl:text-14px mt-2"
                v-if="invalidEndDate"
                >Tanggal akhir tidak boleh kurang atau sama dengan tanggal
                sekarang</span
              >
              <span
                class="text-red-lp-100 text-12px xxl:text-14px mt-2"
                v-show="isErrorValidation"
                >Masa berlaku Pajak Barang<br />
                sudah tersedia dengan <br />
                Kota Asal dan Komoditas yang sama.</span
              >
              <span
                v-show="isExist"
                class="text-red-lp-100 text-12px xxl:text-14px mt-2"
                >Data pajak barang sudah tersedia</span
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
    :onSubmit="goBack"
    title="Pembuatan Berhasil !"
    :message="`Pajak Barang “${commodityName}” berhasil dibuat.`"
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
    :onSubmit="disableSubmit ? null : onSave"
    :isDisabled="disableSubmit"
    :onClose="onCloseSave"
    title="Konfirmasi Pembuatan"
    :message="
      `Anda yakin ingin menyimpan pembuatan Pajak Barang “${commodityName}” ?`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import SelectSearchOriginDestination from "@/app/ui/components/select-search-origin-destination/index.vue";
import { GoodsTaxController } from "@/app/ui/controllers/GoodsTaxController";
import { CommodityController } from "@/app/ui/controllers/CommodityController";
import { formatDateNumber } from "@/app/infrastructures/misc/Utils";
import { RequestListCommodity } from "@/data/payload/api/CommodityApiRequest";
import { CityData } from "@/domain/entities/Location";

@Options({
  components: {
    SelectSearchOriginDestination,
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
export default class Add extends Vue {
  goBack() {
    this.$router.push(`/tarif/goods-tax/`);
  }

  // Get Data
  created() {
    this.getCommodityList();
    this.getCityList();
    GoodsTaxController.setErrorValidation(false);
    GoodsTaxController.setIsExist(false);
    GoodsTaxController.setOpenSuccess(false);
  }

  mounted() {
    GoodsTaxController.setPeriodeStart("");
    GoodsTaxController.setPeriodeEnd("");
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

  get disableSubmit() {
    return GoodsTaxController.disableSubmit;
  }

  onSave() {
    this.onCloseSave();
    GoodsTaxController.handleError();
    GoodsTaxController.addGoodsTax({
      originCityCode: this.city.map((e: CityData) => e.code).toString(),
      commodityCode: this.commodityValue,
      deminimus: Number(String(this.deminimus).replace(/,/g, ".")),
      coverCharge: Number(String(this.biayaMasuk).replace(/,/g, ".")),
      pph: Number(String(this.PPH).replace(/,/g, ".")),
      ppn: Number(String(this.PPN).replace(/,/g, ".")),
      startDate: this.periodeStart,
      endDate: this.periodeEnd
    });
  }

  // Date
  invalidStartDate = false;
  invalidEndDate = false;
  get periodeStart(): any {
    return GoodsTaxController.periodeStart;
  }
  get periodeEnd(): any {
    return GoodsTaxController.periodeEnd;
  }
  inputDateStart(param: Date) {
    const result = new Date(formatDateNumber(param) + " " + "00:00" + " UTC");
    GoodsTaxController.setPeriodeStart(result);
    const secondDate = new Date(this.periodeEnd);
    if (
      param.getTime() > secondDate.getTime() ||
      param.getDate() === secondDate.getDate()
    ) {
      this.invalidStartDate = true;
      this.invalidEndDate = true;
    } else {
      this.invalidStartDate = false;
      this.invalidEndDate = false;
    }
    GoodsTaxController.setIsExist(false);
    GoodsTaxController.setErrorValidation(false);
  }

  get tomorrow(): Date {
    const date = new Date();
    const tomorrow = new Date(date);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow;
  }

  inputDateEnd(param: Date) {
    const result = new Date(formatDateNumber(param) + " " + "00:00" + " UTC");
    GoodsTaxController.setPeriodeEnd(result);
    const secondDate = new Date(this.periodeStart);
    if (
      param.getTime() < secondDate.getTime() ||
      param.getDate() === secondDate.getDate()
    ) {
      this.invalidEndDate = true;
      this.invalidStartDate = true;
    } else {
      this.invalidEndDate = false;
      this.invalidStartDate = false;
    }
    GoodsTaxController.setIsExist(false);
    GoodsTaxController.setErrorValidation(false);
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

  // Select Search
  cityName = "";
  commodityName = "";
  isOpenCity = false;
  isOpenCommodity = false;
  city = [];
  commodityValue = "";

  onOpenCommodity() {
    this.isOpenCommodity = true;
    this.commodityName.toLowerCase() === "all commodity"
      ? this.getCommodityList()
      : this.onSearchCommodity(this.commodityName);
  }

  onCloseCommodity() {
    this.isOpenCommodity = false;
  }

  onChooseCommodity(name: string, code: string) {
    this.commodityName = name;
    this.commodityValue = code;
    GoodsTaxController.setIsExist(false);
    GoodsTaxController.setErrorValidation(false);
  }

  getCommodityList() {
    CommodityController.getCommodityList(new RequestListCommodity());
  }

  getCityList() {
    GoodsTaxController.getCityList({
      search: "",
      status: "",
      page: 1,
      limit: 10,
      freeTradeZone: "yes"
    });
  }
  get errorMessage() {
    return GoodsTaxController.errorMessage;
  }
  get isErrorValidation() {
    return GoodsTaxController.isErrorValidation;
  }
  get cityList() {
    return GoodsTaxController.cityData.cityData.map(item => {
      return { id: item.id, name: item.name, code: item.code };
    });
  }
  get commodityList() {
    const list = CommodityController.commodities.data.map(item => {
      return {
        id: item.commodity_id,
        name: item.commodity_name,
        code: item.commodity_code
      };
    });
    list.length > 0 &&
      (this.commodityName.length === 0 ||
        this.commodityName.toLowerCase() === "all commodity") &&
      list.splice(0, 0, {
        id: 0,
        name: "All Commodity",
        code: "all"
      });
    return list;
  }
  onSearchCity(value: string) {
    this.cityName = value;
    if (value.length > 2 || !value) {
      GoodsTaxController.getCityList({
        search: this.cityName,
        status: "",
        page: 1,
        limit: 10,
        freeTradeZone: "yes"
      });
    }
  }
  onSearchCommodity(value: string) {
    this.commodityName = value;
    CommodityController.getCommodityList(
      new RequestListCommodity({
        search: value
      })
    );
  }

  // Payload
  deminimus: any = "";
  biayaMasuk: any = "";
  PPH: any = "";
  PPN: any = "";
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

  // Validation
  get isSaveableOthers(): boolean {
    return (
      !this.isExist &&
      !this.invalidStartDate &&
      !this.invalidEndDate &&
      this.periodeStart.length !== 0 &&
      this.periodeEnd.length !== 0
    );
  }
  get isSaveable(): boolean {
    return (
      this.isSaveableOthers &&
      !!this.city.length &&
      this.commodityValue.length > 0 &&
      Number(this.deminimus.replace(/,/, ".")) > 0 &&
      this.biayaMasuk.length > 0 &&
      this.PPH.length > 0 &&
      this.PPN.length > 0
    );
  }

  get isExist() {
    return GoodsTaxController.isExist;
  }
}
</script>
<style>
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
