<template>
  <PageDetailLazyLoad v-if="isLoading" :onBack="goBack" />
  <div v-else class="h-full">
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
          Buat Embargo Baru
        </div>
      </div>
      <div>
        <button-fill
          title="Simpan"
          @click="() => onOpenSave()"
          class="px-8"
          :isDisabled="isDisabled"
        />
      </div>
    </div>
    <div class="flex flex-row h-full">
      <div class="w-2/3 px-4 text-12px xxl:text-14px overflow-y-auto pb-24">
        <div class="pt-4">
          <div class="py-2 text-20px text-gray-lp-300 font-semibold">
            Detail Embargo
          </div>
          <div class="py-3 w-3/4">
            <div class="font-semibold text-black-lp-300">Nama Embargo</div>
            <div class="inline-block relative w-full my-2 mr-4">
              <input
                v-model="form.name"
                class="block appearance-none text-12px xxl:text-14px w-full text-black-lp-300 bg-white border border-gray-lp-400 px-4 py-2 pr-16 rounded shadow leading-tight focus:outline-none"
                :maxlength="56"
                placeholder="Masukkan nama embargo"
              />
              <div
                class="cursor-pointer absolute inset-y-0 right-0 flex items-center px-2 text-gray-lp-500 mr-2 text-12px"
                @click="onClear"
              >
                {{ form.name.length }}/56
              </div>
            </div>
          </div>
          <div class="py-3 w-3/4 max-w-full">
            <div class="font-semibold text-black-lp-300 pb-2">Kota Asal</div>
            <MultipleSelectSearch
              :options="originCityListData"
              v-model="originCityExclude"
              modalTitle="Kota Asal"
              keyName="name"
              keyValue="code"
              :isLoading="isLoadingOriginCity"
              placeholder="Ketik atau pilih kota asal"
              @filter="fetchOriginCity"
            />
          </div>
          <div class="py-3 w-3/4">
            <div class="font-semibold text-black-lp-300 pb-2">Destinasi</div>
            <MultipleSelectSearch
              :options="destinationCityListData"
              v-model="destinationCityExclude"
              modalTitle="Destinasi"
              keyName="name"
              keyValue="code"
              :isLoading="isLoadingDestinationCity"
              placeholder="Ketik atau pilih destinasi"
              @filter="fetchDestinationCity"
            />
          </div>
          <div class="py-3 w-3/4">
            <div class="font-semibold text-black-lp-300 pb-2">
              Tipe Pengiriman
            </div>
            <MultipleSelectSearch
              :options="typeListData"
              v-model="typeExclude"
              modalTitle="Tipe Pengiriman"
              keyName="name"
              keyValue="value"
              placeholder="Ketik atau pilih tipe pengiriman"
            />
          </div>
        </div>
        <div class="mt-4 pt-4 border-t border-gray-lp-400">
          <div class="py-2 text-20px text-gray-lp-300 font-semibold">
            Detail Produk
          </div>
          <div class="py-3 w-3/4">
            <div class="font-semibold text-black-lp-300 pb-2">
              Produk Pengiriman
            </div>
            <MultipleSelectSearch
              :options="productListData"
              v-model="productExclude"
              modalTitle="Produk Pengiriman"
              keyName="name"
              keyValue="name"
              :isLoading="isLoadingProduct"
              placeholder="Ketik atau pilih produk pengiriman"
              @filter="fetchProduct"
            />
          </div>
          <div class="py-3 w-3/4">
            <div class="font-semibold text-black-lp-300 pb-2">
              Komoditas Pengiriman
            </div>
            <MultipleSelectSearch
              :options="commodityListData"
              v-model="commodityExclude"
              modalTitle="Komoditas Pengiriman"
              keyName="commodity_name"
              keyValue="commodity_id"
              :isLoading="isLoadingCommodity"
              placeholder="Ketik atau pilih komoditas pengiriman"
              @filter="fetchCommodity"
            />
          </div>
          <div class="py-3 w-3/4">
            <div class="font-semibold text-black-lp-300 pb-2">
              Berat Maksimal
            </div>
            <div class="w-1/3 my-4">
              <InputAdornment
                v-model:weight="form.maxWeight"
                @change="onChangeWeight"
                adornment="Kg"
                placeholder="Berat maksimal"
              />
            </div>
          </div>
        </div>
        <div class="mt-4 pt-4 border-t border-gray-lp-400">
          <div class="py-2 text-20px text-gray-lp-300 font-semibold">
            Periode Embargo
          </div>
          <div class="w-3/5 py-3">
            <div class="flex flex-row">
              <div class="w-13/20 mr-4">
                <div class="font-semibold text-black-lp-300 mb-2">
                  Dimulai Dari
                </div>
              </div>
            </div>
            <DatePickerV2
              :modelValue="periodeStart"
              :modelValueTime="periodeStartTime"
              @selected="inputDateStart"
              @selected-time="inputDateStartTime"
              :minDate="minDatePeriodeStart"
              showTimePicker
              class="my-2"
            />
            <span
              class="text-red-lp-100 text-12px xxl:text-14px whitespace-no-wrap"
              v-show="invalidStartTime"
              >Waktu mulai tidak boleh kurang atau sama dengan waktu saat
              ini</span
            >
            <span
              class="text-red-lp-100 text-12px xxl:text-14px whitespace-no-wrap"
              v-show="invalidStartDate"
              >Tanggal mulai tidak boleh lebih atau sama dengan tanggal
              akhir</span
            >
          </div>
          <div class="w-3/5 py-3">
            <div class="flex flex-row">
              <div class="w-13/20 mr-4">
                <div class="font-semibold text-black-lp-300 mb-2">
                  Sampai
                </div>
              </div>
            </div>
            <DatePickerV2
              :modelValue="periodeEnd"
              :modelValueTime="periodeEndTime"
              @selected="inputDateEnd"
              @selected-time="inputDateEndTime"
              :minDate="minDatePeriodeEnd"
              showTimePicker
              class="my-2"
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

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :onSubmit="onCloseSuccess"
    title="Buat Rute Embargo Selesai"
    :message="` Rute embargo “${form.name}” berhasil dibuat`"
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
    title="Konfirmasi Pembuatan Rute Embargo"
    :message="`Anda yakin akan menyimpan rute embargo “${form.name}”`"
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Input from "@/app/ui/components/input/index.vue";
import { EmbargoController } from "@/app/ui/controllers/EmbargoController";
import {
  convertArrayToString,
  formatDateWithoutTime
} from "@/app/infrastructures/misc/Utils";
import InputAdornment from "@/app/ui/components/input-adornment/index.vue";

@Options({
  components: {
    Input,
    InputAdornment
  }
})
export default class Add extends Vue {
  goBack() {
    this.$router.back();
  }

  id() {
    return this.$route.params.id;
  }

  // Loading
  get isLoading() {
    return EmbargoController.isLoading;
  }

  form = {
    name: "",
    maxWeight: 0
  };

  item = {
    status: "Active"
  };

  // Modal Success
  get openSuccess() {
    return EmbargoController.openSuccess;
  }
  onCloseSuccess() {
    EmbargoController.setOpenSuccess(false);
    this.$router.push(`/network/embargo`);
  }

  // Save data
  get openSave() {
    return EmbargoController.openModal;
  }
  onOpenSave() {
    return EmbargoController.setOpenModal(true);
  }
  onCloseSave() {
    EmbargoController.setOpenModal(false);
  }

  _onCreate() {
    EmbargoController._onAdd({
      embargoName: this.form.name,
      originId: this.convertToString(this.originCityExclude, "code"),
      destinationId: this.convertToString(this.destinationCityExclude, "code"),
      serviceType: this.convertToString(this.typeExclude, "value"),
      productType: this.convertToString(this.productExclude, "name"),
      commodityType: this.convertToString(
        this.commodityExclude,
        "commodity_id"
      ),
      maxWeight: Number(this.form.maxWeight),
      startDateTime: this.convertDateTime(this.periodeStart, this.periodeStartTime),
      endDateTime: this.convertDateTime(this.periodeEnd, this.periodeEndTime)
    });
  }

  // disable
  get isDisabled() {
    return (
      !this.form.name ||
      this.originCityExclude.length === 0 ||
      this.destinationCityExclude.length === 0 ||
      this.productExclude.length === 0 ||
      this.commodityExclude.length === 0 ||
      !this.form.maxWeight ||
      this.invalidStartDate ||
      this.invalidStartTime ||
      this.invalidEndDate
    );
  }

  // Close when changed
  isEditTerminated = false;
  newPath = "";
  answer = false;

  get hasChanged() {
    return false;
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

  mounted() {
    this.fetchOriginCity("");
    this.fetchDestinationCity("");
    this.fetchProduct("");
    this.fetchCommodity("");
    EmbargoController.setResetPeriodeStart();
    EmbargoController.setResetPeriodeEnd();
  }

  // Origin City
  fetchOriginCity(value: string) {
    if (value.length > 2 || !value) {
      EmbargoController.getCityOriginList({
        search: value,
        status: "",
        page: 1,
        limit: 10
      });
    }
  }
  get originCityListData() {
    const tmp: Array<any> = [{ name: "ALL", code: "ALL" }];
    const origin = EmbargoController.originCityOptionsData;
    const isExist = this.destinationCityExclude.find(
      e => e.name === tmp[0].name
    );

    if (!isExist) {
      return [...tmp, ...origin];
    }
    return origin;
  }
  originCityExclude: Array<any> = [];
  get isLoadingOriginCity() {
    return EmbargoController.isLoadingOriginCity;
  }

  // Destination City
  fetchDestinationCity(value: string) {
    if (value.length > 2 || !value) {
      EmbargoController.getCityDestinationList({
        search: value,
        status: "",
        page: 1,
        limit: 10
      });
    }
  }
  get destinationCityListData() {
    const tmp: Array<any> = [{ name: "ALL", code: "ALL" }];
    const destination = EmbargoController.destinationCityOptionsData;
    const isExist = this.originCityExclude.find(e => e.name === tmp[0].name);

    if (!isExist) {
      return [...tmp, ...destination];
    }
    return destination;
  }
  destinationCityExclude: Array<any> = [];
  get isLoadingDestinationCity() {
    return EmbargoController.isLoadingDestinationCity;
  }

  // Type
  typeListData: Array<any> = [
    { name: "PACKAGE", value: "PACKAGE" },
    { name: "DOCUMENT", value: "DOCUMENT" }
  ];
  typeExclude = [];
  get isLoadingType() {
    return false;
  }

  // Product
  fetchProduct(value: string) {
    EmbargoController.getProductList({
      search: value,
      status: "ACTIVE",
      page: 1,
      limit: 100,
      productCode: ""
    });
  }
  get productListData() {
    return EmbargoController.productOptionsData;
  }
  productExclude = [];
  get isLoadingProduct() {
    return EmbargoController.isLoadingProduct;
  }

  // Commodity
  fetchCommodity(value: string) {
    EmbargoController.getCommodityList({
      search: value,
      status: "",
      page: 1,
      limit: 10
    });
  }
  get commodityListData() {
    // eslint-disable-next-line @typescript-eslint/camelcase
    const tmp: Array<any> = [{ commodity_id: "ALL", commodity_name: "ALL" }];
    return [...tmp, ...EmbargoController.commodityOptionsData];
  }
  commodityExclude = [];
  get isLoadingCommodity() {
    return EmbargoController.isLoadingCommodity;
  }

  // Date

  get minDatePeriodeStart() {
    const date = new Date();
    return new Date(date.setDate(date.getDate()));
  }
  get minDatePeriodeEnd() {
    return new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate() + 1
    );
  }
  get periodeStart(): any {
    return EmbargoController.convertPeriodeStart;
  }
  get periodeEnd(): any {
    return EmbargoController.convertPeriodeEnd;
  }
  get periodeStartTime(): any {
    return EmbargoController.periodeStartTime;
  }
  get periodeEndTime(): any {
    return EmbargoController.periodeEndTime;
  }
  inputDateStart(param: Date) {
    EmbargoController.setPeriodeStart(param);
  }

  inputDateEnd(param: Date) {
    EmbargoController.setPeriodeEnd(param);
  }

  inputDateStartTime(param: Date) {
    EmbargoController.setPeriodeStartTime(param);
  }

  inputDateEndTime(param: Date) {
    EmbargoController.setPeriodeEndTime(param);
  }

  get invalidStartTime() {
    if (
      formatDateWithoutTime(new Date()) ===
      formatDateWithoutTime(new Date(this.periodeStart))
    ) {
      return !(
        this.periodeStartTime.getHours() >= new Date().getHours() &&
        this.periodeStartTime.getMinutes() >= new Date().getMinutes() + 1
      );
    }
    return false;
  }

  get invalidStartDate() {
    return (
      new Date(formatDateWithoutTime(new Date(this.periodeStart))).getTime() >=
      new Date(formatDateWithoutTime(new Date(this.periodeEnd))).getTime()
    );
  }

  get invalidEndDate() {
    return (
      formatDateWithoutTime(new Date(this.periodeStart)) ===
        formatDateWithoutTime(new Date(this.periodeEnd)) ||
      new Date(this.periodeStart).getTime() >
        new Date(this.periodeEnd).getTime()
    );
  }

  // Convert Value
  convertToString(data: Array<any>, key: string) {
    return convertArrayToString(data, key);
  }

  convertDate(date: Date, time: string) {
    return new Date(
      `${date.getMonth() +
        1}-${date.getDate()}-${date.getFullYear()} ${time} UTC`
    ).toISOString();
  }

  // Only number
  filterInput(e: any) {
    e.target.value = e.target.value.replace(/\D+/g, "");
  }

  convertDateTime(date: Date, time: Date) {
    const resultDate = new Date(date).toLocaleDateString("fr-CA");

    const timeString = time?.toLocaleTimeString([], {
      hour12: false
    });
    return `${resultDate}T${timeString}.000+07:00`;
  }

  onChangeWeight(obj: any) {
    this.form.maxWeight = obj.weight;
  }
}
</script>
