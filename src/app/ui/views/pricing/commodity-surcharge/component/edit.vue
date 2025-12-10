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
          alt="arrow-left"
        />
        <div class="font-semibold text-20px mr-4 text-black-lp-200">
          Edit Commodity Surcharge
        </div>
      </div>
      <div class="inline-flex">
        <button-fill
          title="Simpan"
          @click="onOpenSave"
          :class="`px-8 bg-red-lp-300`"
          :isDisabled="isDisabledSave"
        />
      </div>
    </div>
    <div class="flex flex-row h-full">
      <div class="w-2/3 px-4 text-12px xxl:text-14px overflow-y-auto pb-24">
        <div class="pt-4">
          <div class="py-3 w-3/4">
            <div class="font-semibold text-black-lp-300">Nama Komoditas</div>
            <div class="inline-block relative w-full my-2 mr-4">
              <input
                class="block appearance-none text-12px xxl:text-14px w-full text-black-lp-300 bg-white border border-gray-lp-400 px-4 py-2 pr-16 rounded shadow leading-tight focus:outline-none"
                :maxlength="56"
                :placeholder="dataDetail.commodityName"
                :disabled="true"
              />
            </div>
          </div>
          <div class="flex flex-row w-3/4">
            <div class="py-3 w-2/3 mr-4">
              <div class="font-semibold text-black-lp-300 pb-2">
                Tipe Biaya
              </div>
              <Select
                :dataSelect="typeData"
                :onOpenSelect="onOpenTypeChargeSelect"
                :onCloseSelect="onCloseTypeChargeSelect"
                :onChooseSelect="onSelectTypeCharge"
                :value="typeChargeName"
                :isOpenMenu="typeChargeSelect"
                class="w-full z-10"
              />
            </div>
          </div>
          <div class="flex flex-row w-3/4">
            <div class="py-3 w-1/2 mr-4">
              <div
                class="font-semibold text-black-lp-300 pb-2 flex flex-row space-x-2"
              >
                <p class="whitespace-no-wrap">Nilai Biaya</p>
              </div>
              <div v-show="typeChargeValue === 'percentage'">
                <div class="flex flex-row items-center relative w-1/2">
                  <input
                    type="text"
                    class="py-1.5 xxl:py-3 px-3 rounded-r-none rounded-l-md border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full"
                    v-model="dataDetail.amount"
                    @input="onInputFormatRupiah(minPrice)"
                    @keydown.space.prevent
                  />
                  <div
                    class="bg-gray-lp-700 rounded-r-md text-black-lp-300 text-center my-1.5 border-gray-lp-400 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2"
                  >
                    %
                  </div>
                </div>
              </div>
              <div
                v-show="
                  typeChargeValue === 'per_kg' || typeChargeValue === 'flat'
                "
              >
                <div class="flex flex-row items-center relative w-1/2">
                  <div
                    class="bg-gray-lp-700 rounded-l-md text-black-lp-300 text-center my-1.5 border-gray-lp-400 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2"
                  >
                    IDR
                  </div>
                  <input
                    type="text"
                    class="py-1.5 xxl:py-3 px-3 rounded-l-none rounded-r-md border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full"
                    v-model="dataDetail.amount"
                    @input="onInputFormatRupiah(minPrice)"
                    @keydown.space.prevent
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="py-3 w-3/4">
            <div class="font-semibold text-black-lp-300">
              Objek Tambahan
            </div>
            <multiple-select-search
              v-if="typeChargeValue.toLowerCase() === 'percentage'"
              :options="addObjectOptionsData"
              v-model="additionalObject"
              keyName="name"
              keyValue="value"
              placeholder="Ketik atau pilih Objek Tambahan"
              @filter="onSearchAddObject"
            />
            <input
              v-else
              v-model="addObject"
              @input="filterInputAddObject"
              class="block appearance-none my-2 text-12px xxl:text-14px w-full text-black-lp-300 bg-white border border-gray-lp-400 px-4 py-2 pr-16 rounded shadow leading-tight focus:outline-none opacity-50"
              :maxlength="56"
              placeholder="Volume Barang"
              disabled
            />
          </div>
        </div>
        <div class="mt-4 pt-4 border-t border-gray-lp-400">
          <div class="py-2 text-20px text-gray-lp-300 font-semibold">
            Target Kota Asal dan Tujuan
          </div>
          <div class="text-12px text-gray-lp-500 w-3/4">
            Komoditas denga target kota asal dan kota tujuan yang sudah memiliki
            Commodity Surcharge tidak dapat dibuat kembali sampai status
            inactive.
          </div>
          <div class="py-3 w-3/4">
            <div class="font-semibold text-black-lp-300">Kota Asal</div>
            <div class="inline-block relative w-full my-2 mr-4">
              <input
                class="block appearance-none text-12px xxl:text-14px w-full text-black-lp-300 bg-white border border-gray-lp-400 px-4 py-2 pr-16 rounded shadow leading-tight focus:outline-none"
                :maxlength="56"
                :placeholder="dataDetail.originCityCode"
                :disabled="true"
              />
            </div>
          </div>
          <div class="py-3 w-3/4">
            <div class="font-semibold text-black-lp-300">Kota Tujuan</div>
            <div class="inline-block relative w-full my-2 mr-4">
              <input
                class="block appearance-none text-12px xxl:text-14px w-full text-black-lp-300 bg-white border border-gray-lp-400 px-4 py-2 pr-16 rounded shadow leading-tight focus:outline-none"
                :maxlength="56"
                :placeholder="dataDetail.destinationCityCode"
                :disabled="true"
              />
            </div>
          </div>
        </div>
        <div class="mt-4 pt-4 border-t border-gray-lp-400">
          <div class="py-2 text-20px text-gray-lp-300 font-semibold">
            Periode Commodity Surcharge
          </div>
          <div class="text-gray-lp-500 text-12px">
            Commodity Surcharge akan berlaku sesuai dengan tanggal periode yang
            dipilih.
          </div>
          <div class="flex flex-row w-3/5 py-3">
            <div>
              <div class="flex flex-row">
                <div class="w-13/20 mr-4">
                  <div class="font-semibold text-black-lp-300 mb-2">
                    Dimulai Dari
                  </div>
                </div>
              </div>
              <div class="flex flex-col mr-4">
                <Pickers
                  v-model="periodeStart"
                  :class="`${invalidStartDate && 'date-error'}`"
                  :minDate="pastStartDate"
                  :disabled="true"
                  @selected="setPeriodeStart"
                />
                <span
                  class="text-red-lp-100 text-12px xxl:text-14px"
                  v-show="invalidStartDate"
                  >Tanggal mulai tidak boleh lebih atau sama dengan tanggal
                  akhir</span
                >
              </div>
            </div>
            <div>
              <div class="flex flex-col">
                <div class="w-13/20 mr-4">
                  <div class="font-semibold text-black-lp-300 mb-2">
                    Sampai
                  </div>
                </div>
              </div>
              <div class="flex flex-col mr-4">
                <Pickers
                  v-model="periodeEnd"
                  :minDate="
                    new Date(
                      new Date(periodeStart).setDate(
                        new Date(periodeStart).getDate() + 1
                      )
                    )
                  "
                  :maxDate="pastEndDate"
                  @selected="setPeriodeEnd"
                />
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
            Status Commodity Surcharge
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    dataDetail.status.toLowerCase() === 'active'
                      ? 'bg-green-lp-300'
                      : dataDetail.status.toLowerCase() === 'inactive'
                      ? 'bg-red-lp-600'
                      : 'bg-yellow-lp-200'
                  } ${
                    dataDetail.status.toLowerCase() === 'active'
                      ? 'text-green-lp-200'
                      : dataDetail.status.toLowerCase() === 'inactive'
                      ? 'text-red-lp-500'
                      : 'text-yellow-lp-100'
                  }`
                "
              >
                <span class="capitalize">
                  {{
                    dataDetail.status.toLowerCase() === "pending"
                      ? "Upcoming"
                      : dataDetail.status.toLowerCase() === "inactive"
                      ? "Inactive"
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
          <div class="my-1 text-black-lp-300">{{ updateAt }}</div>
          <div class="text-gray-lp-500">{{ updateBy }}</div>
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
      `Commodity Surcharge “${dataDetail.commodityName}” berhasil diubah`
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
    title="Konfirmasi Perubahan Commodity Surcharge"
    :message="
      `Anda yakin akan menyimpan perubahan untuk Commodity Surcharge “${dataDetail.commodityName}”`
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
  dateToTime,
  formatInputMoney,
  firstCapitalize,
  dateToDateString
} from "@/app/infrastructures/misc/Utils";
import { CommoditySurchargeController } from "@/app/ui/controllers/CommoditySurchargeController";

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
    this.$router.push(`/tarif/surcharge/${this.id}`);
  }

  get id(): number {
    return Number(this.$route.params.id);
  }

  disable = true;

  // Loading
  get isLoading() {
    return CommoditySurchargeController.isLoading;
  }

  // get data
  created() {
    this.getDetailCommodity();
  }
  getDetailCommodity() {
    CommoditySurchargeController._onGetDetail(Number(this.$route.params.id));
  }

  createdAt: any = "";
  createdBy: any = "";
  updateAt: any = "";
  updateBy: any = "";

  get typeCost() {
    return CommoditySurchargeController.typeCost;
  }

  get dataDetail() {
    const detail = CommoditySurchargeController.commoditySurcharge;
    this.createdAt = this.formatDate(detail.createdAt);
    this.createdBy = detail.createdBy;
    this.updateAt =
      detail.updatedAt === "0001-01-01T00:00:00Z" || detail.updatedAt === null
        ? this.formatDate(detail.createdAt)
        : this.formatDate(detail.updatedAt);
    this.addObject = detail.quantifier;
    this.updateBy = detail.updatedBy;
    return detail;
  }

  // Modal Success
  get openSuccess() {
    return CommoditySurchargeController.openSuccess;
  }
  onCloseSuccess() {
    CommoditySurchargeController.setOpenSuccess(false);
  }

  // Save data
  onOpenSave() {
    return CommoditySurchargeController.setOpenModal(true);
  }
  get openSave() {
    return CommoditySurchargeController.openModal;
  }
  onCloseSave() {
    CommoditySurchargeController.setOpenModal(false);
  }

  // validation
  get isDisabledSave() {
    return (
      this.invalidStartDate ||
      (this.typeChargeValue === "percentage" &&
        this.additionalObject.length < 1)
    );
  }

  _onEdit() {
    this.onCloseSave();
    CommoditySurchargeController._onEdit({
      Id: Number(this.$route.params.id),
      type: this.typeChargeValue,
      amount: Number(
        `${this.dataDetail.amount}`.replace(/\./g, "").replace(/,/g, ".")
      ),
      quantifier:
        this.typeChargeValue === "percentage"
          ? this.additionalObject.map((i: any) => i.value).toString()
          : this.addObject,
      startedAt: new Date(this.periodeStart.setUTCHours(0)).toISOString(),
      expiredAt: new Date(this.periodeEnd.setUTCHours(0)).toISOString()
    });
  }

  // Type biaya
  typeChargeSelect = false;
  onOpenTypeChargeSelect() {
    this.typeChargeSelect = true;
  }
  onCloseTypeChargeSelect() {
    this.typeChargeSelect = false;
  }
  typeChargeName = `${this.typeCost}`;
  typeChargeValue = `${this.typeCost}`;
  onSelectTypeCharge(name: string, value: string) {
    this.onCloseTypeChargeSelect();
    this.typeChargeName = name;
    this.typeChargeValue = value;
  }

  typeData = [
    { name: "Percentage", value: `percentage` },
    { name: "Per Kg", value: "per_kg" },
    { name: "Flat", value: "flat" }
  ];

  // Type Pengiriman
  get addObjectOptionsData() {
    return CommoditySurchargeController.addObjectOptionsData;
  }

  valueAddObject: Array<any> = [];
  optionsSearchAddObject: Array<any> = [];
  addObjectSelect = false;

  onSearchAddObject(value: string) {
    const temp = this.addObjectOptionsData.filter(
      item =>
        item.name.toLowerCase().includes(value.toLowerCase()) ||
        item.value.toLowerCase().includes(value.toLowerCase())
    );
    this.optionsSearchAddObject = temp;
  }
  additionalObject = this.parseQuantifier;
  get parseQuantifier() {
    if (this.dataDetail.quantifier.split(",").length > 0) {
      const newQuantifier = this.dataDetail.quantifier.split(",");

      return newQuantifier.map(e => ({
        name: firstCapitalize(e.split("_").join(" ")),
        value: e
      }));
    }
    return [];
  }

  // Date
  get pastStartDate(): any {
    return CommoditySurchargeController.pastStartDate;
  }
  get pastEndDate(): any {
    return CommoditySurchargeController.pastEndDate;
  }
  get periodeStart(): any {
    return CommoditySurchargeController.convertPeriodeStart;
  }
  setPeriodeStart(date: any) {
    CommoditySurchargeController.setPeriodeStart(date);
  }
  get periodeEnd(): any {
    return CommoditySurchargeController.convertPeriodeEnd;
  }
  setPeriodeEnd(date: any) {
    CommoditySurchargeController.setPeriodeEnd(date);
  }
  get invalidStartDate() {
    return new Date(
      this.periodeStart.getFullYear(),
      this.periodeStart.getMonth(),
      this.periodeStart.getDate()
    ).getTime() >=
      new Date(
        this.periodeEnd.getFullYear(),
        this.periodeEnd.getMonth(),
        this.periodeEnd.getDate()
      ).getTime()
      ? true
      : false;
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

  // Object Format
  addObject = "";
  filterInputAddObject(e: any) {
    if (/^0/.test(e.target.value)) {
      e.target.value = e.target.value.replace(/^0/, "");
    } else {
      e.target.value = e.target.value.replace(/\D+/g, "");
      e.target.value = formatInputMoney(e.target.value);
    }
    this.addObject = e.target.value;
  }

  // Format Date
  formatDate(date: any) {
    return `${dateToDateString(new Date(date))}, ${dateToTime(
      new Date(date)
    )} WIB`;
  }
}
</script>
<style>
.date-error div {
  border-color: #B82025 !important;
}
.date-error input {
  border-color: #B82025 !important;
}
</style>
