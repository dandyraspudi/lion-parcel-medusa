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
          Edit Embargo
        </div>
      </div>
      <div class="inline-flex">
        <button-fill
          title="Simpan"
          @click="onOpenSave"
          class="px-8 bg-red-lp-300"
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
                v-model="detailData.embargo_name"
                @input="e => setEmbargoName(e.target.value)"
                class="block appearance-none text-12px xxl:text-14px w-full text-black-lp-300 bg-white border border-gray-lp-400 px-4 py-2 pr-16 rounded shadow leading-tight focus:outline-none"
                :maxlength="56"
                placeholder="Masukkan nama aktivitas upload"
              />
              <div
                class="cursor-pointer absolute inset-y-0 right-0 flex items-center px-2 text-gray-lp-500 mr-2 text-12px"
                @click="onClear"
              >
                {{ embargoName.length }}/56
              </div>
            </div>
          </div>
          <div class="py-3 w-3/4 max-w-full">
            <div class="font-semibold text-black-lp-300 pb-2">Kota Asal</div>
            <MultipleSelectSearch
              :options="originCityListData"
              v-model="this.detailData.origin_detail"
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
              v-model="this.detailData.destination_detail"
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
              v-model="this.detailData.product_type_detail"
              modalTitle="Produk Pengiriman"
              keyName="product_type_code"
              keyValue="product_type_code"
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
              v-model="this.detailData.commodity_type_detail"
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
              <span class="text-gray-lp-500 font-normal">(Optional)</span>
            </div>
            <div class="w-1/3">
              <LpInput
                v-model="detailData.max_weight"
                placeholder="Berat maksimal"
                suffix="Kg"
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
              :minDate="minDatePeriodeStart"
              :disabled="true"
              showTimePicker
              class="my-2"
            />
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
              :disabled="invalidStartDate"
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
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Status Embargo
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
                <span class="capitalize">
                  {{
                    detailData.status.toLowerCase() === "pending"
                      ? "Upcoming"
                      : detailData.status.toLowerCase() === "expired"
                      ? "Inactive"
                      : "Active"
                  }}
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
            {{ formatDate(detailData.created_at) }}
          </div>
          <div class="text-gray-lp-500">{{ detailData.created_by }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Terakhir Diubah
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            {{ formatDate(detailData.updated_at || detailData.created_at) }}
          </div>
          <div class="text-gray-lp-500">
            {{ detailData.updated_by || detailData.created_by }}
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :onSubmit="goBack"
    title="Perubahan Disimpan"
    :message="`Rute embargo “${embargoName}” berhasil diubah`"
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
    title="Konfirmasi Perubahan Rute Embargo"
    :message="
      `Anda yakin akan menyimpan perubahan untuk rute embargo Anda yakin akan menyimpan perubahan untuk   rute embargo “${embargoName}”`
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
import {
  convertArrayToString,
  dateToTime,
  ellipsisString,
  formatDateWithoutTime
} from "@/app/infrastructures/misc/Utils";
import { EmbargoController } from "@/app/ui/controllers/EmbargoController";
import dateToDateString from "@/app/infrastructures/misc/common-library/DateToDateString";
import { ComodityTypeDetail, EmbargoDetail } from "@/domain/entities/Embargo";
import InputAdornment from "@/app/ui/components/input-adornment/index.vue";

@Options({
  components: {
    Input,
    Toggle,
    InputAdornment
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
    this.$router.push(`/network/embargo/${this.id}`);
  }

  get id(): number {
    return Number(this.$route.params.id);
  }

  // Loading
  get isLoading() {
    return EmbargoController.isLoading;
  }

  // Embargo Name
  get embargoName() {
    return EmbargoController.embargoName;
  }
  setEmbargoName(value: string) {
    EmbargoController.setEmbargoName(value);
  }

  // Modal Success
  get openSuccess() {
    return EmbargoController.openSuccess;
  }
  onCloseSuccess() {
    EmbargoController.setOpenSuccess(false);
  }

  // Save data
  onOpenSave() {
    return EmbargoController.setOpenModal(true);
  }
  get openSave() {
    return EmbargoController.openModal;
  }
  onCloseSave() {
    EmbargoController.setOpenModal(false);
  }

  _onEdit() {
    EmbargoController._onEdit({
      embargoId: this.id,
      embargoName: this.embargoName,
      originId: this.convertToString(this.originCityExclude, "code"),
      destinationId: this.convertToString(this.destinationCityExclude, "code"),
      serviceType: this.convertToString(this.typeExclude, "value"),
      productType: this.convertToString(
        this.productExclude,
        "product_type_code"
      ),
      commodityType: this.convertToString(
        this.commodityExclude,
        "commodity_id"
      ),
      maxWeight: Number(this.detailData.max_weight),
      startDateTime: this.convertDateTime(this.periodeStart, this.periodeStartTime),
      endDateTime: this.convertDateTime(this.periodeEnd, this.periodeEndTime)
    });
  }

  // disable
  get isDisabled() {
    return (
      !this.embargoName ||
      !this.originCityExclude.length ||
      !this.destinationCityExclude.length ||
      !this.productExclude.length ||
      !this.commodityExclude.length ||
      !this.detailData.max_weight ||
      this.invalidStartDate ||
      this.invalidEndDate
    );
  }

  // Detail Embargo
  get detailData(): EmbargoDetail {
    return EmbargoController.embargoDetailData;
  }

  mounted() {
    this.getData();
  }

  getData() {
    EmbargoController._onGetDetail(this.id);
    this.fetchOriginCity("");
    this.fetchDestinationCity("");
    this.fetchProduct("");
    this.fetchCommodity("");
  }

  // Origin City
  fetchOriginCity(value: string) {
    EmbargoController.getCityOriginList({
      search: value,
      status: "",
      page: 1,
      limit: 10
    });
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
  get originCityExclude() {
    return this.detailData.origin_detail;
  }
  get isLoadingOriginCity() {
    return EmbargoController.isLoadingOriginCity;
  }

  // Destination City
  fetchDestinationCity(value: string) {
    EmbargoController.getCityDestinationList({
      search: value,
      status: "",
      page: 1,
      limit: 10
    });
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
  get destinationCityExclude() {
    return this.detailData.destination_detail;
  }
  get isLoadingDestinationCity() {
    return EmbargoController.isLoadingDestinationCity;
  }

  // Type
  typeListData: Array<any> = [
    { name: "PACKAGE", value: "PACKAGE" },
    { name: "DOCUMENT", value: "DOCUMENT" }
  ];
  get typeExclude() {
    return EmbargoController.typeExclude;
  }
  get isLoadingType() {
    return false;
  }

  // Product
  fetchProduct(value: string) {
    EmbargoController.getProductList({
      search: value,
      status: "",
      page: 1,
      limit: 10,
      productCode: ""
    });
  }
  get productListData() {
    return EmbargoController.productOptionsData.map((e: any) => ({
      // eslint-disable-next-line @typescript-eslint/camelcase
      product_type_code: e.name
    }));
  }
  get productExclude() {
    return this.detailData.product_type_detail;
  }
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
    const tmp: Array<ComodityTypeDetail> = [
      new ComodityTypeDetail("ALL", "ALL", "ALL")
    ];
    return [...tmp, ...EmbargoController.commodityOptionsData];
  }
  get commodityExclude() {
    return this.detailData.commodity_type_detail;
  }
  get isLoadingCommodity() {
    return EmbargoController.isLoadingCommodity;
  }

  // Date
  invalidStartDate = false;
  invalidEndDate = false;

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
    if (
      formatDateWithoutTime(new Date()) ===
      formatDateWithoutTime(new Date(param))
    ) {
      this.invalidStartDate = !(
        param.getHours() >= new Date().getHours() &&
        param.getMinutes() >= new Date().getMinutes()
      );
    } else if (
      formatDateWithoutTime(new Date(param)) ===
      formatDateWithoutTime(new Date(this.periodeEnd))
    ) {
      this.invalidStartDate = true;
    } else if (new Date(this.periodeStart) > new Date(this.periodeEnd)) {
      this.invalidEndDate = true;
    } else this.invalidStartDate = false;
  }

  inputDateEnd(param: Date) {
    EmbargoController.setPeriodeEnd(param);
    this.invalidEndDate =
      formatDateWithoutTime(new Date(this.periodeStart)) ===
        formatDateWithoutTime(new Date(param)) ||
      new Date(this.periodeStart) > new Date(this.periodeEnd);
  }
  inputDateEndTime(param: Date) {
    EmbargoController.setPeriodeEndTime(param);
  }

  // Convert data
  convertToString(data: Array<any>, key: string) {
    return convertArrayToString(data, key);
  }

  convertDate(date: Date, time: string) {
    return new Date(
      `${date.getMonth() +
        1}-${date.getDate()}-${date.getFullYear()} ${time} UTC`
    ).toISOString();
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

  // Format Date
  formatDate(date: string) {
    return `${dateToDateString(new Date(date))} ${dateToTime(
      new Date(date)
    )} WIB`;
  }

  convertDateTime(date: Date, time: Date) {
    const resultDate = new Date(date).toLocaleDateString("fr-CA");

    const timeString = time?.toLocaleTimeString([], {
      hour12: false
    });
    return `${resultDate}T${timeString}.000+07:00`;
  }
}
</script>
