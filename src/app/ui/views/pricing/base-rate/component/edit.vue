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
          Edit Versi
        </div>
      </div>
      <div class="inline-flex">
        <button-fill
          v-if="!isError"
          title="Simpan"
          @click="onOpenSave"
          class="px-8 bg-red-lp-300"
          :isDisabled="isDisabled || !isRatesStatus"
        />
      </div>
    </div>

    <!-- Handle Error Pop up -->
    <ErrorMessage
      v-if="isErrorEdit"
      :onCancel="handleErrorClose"
      :errorType="errorCause"
      :onTryAgain="_onEdit"
      modal
    />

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
          <div class="py-2 w-3/4">
            <div class="font-semibold text-black-lp-300 mb-2">Nama Versi</div>
            <textarea
              class="
                py-1.5 xxl:py-3 px-4 rounded border bg-white border-gray-lp-400 focus:outline-none focus:shadow w-full resize-none text-gray-lp-600"
              rows="2"
              v-model="detailData.rateVersionName"
              :disabled="true"
            />
          </div>
          <div class="py-3 w-3/4">
            <div class="font-semibold text-black-lp-300 mb-2">Total Route</div>
            <input
              :class="
                `block appearance-none text-12px xxl:text-14px w-full bg-white border border-gray-lp-400 px-4 py-2 pr-16 rounded leading-tight focus:outline-none text-gray-lp-600`
              "
              v-model="detailData.rateVersionTotalRoute"
              :disabled="true"
            />
          </div>
        </div>
        <div class="py-4 border-t border-gray-lp-400">
          <div
            class="pt-2 text-12px xxl:text-14px text-gray-lp-300 font-semibold"
          >
            Periode Harga
          </div>
          <div class="my-1 text-gray-lp-500">
            Harga akan aktif sesuai dengan tanggal periode yang dipilih.
          </div>
          <div class="flex gap-x-4">
            <DataWrapper label="Dimulai Dari" class="w-6/12">
              <DatePickers
                :modelValue="periodeStart"
                @selected="inputDateStart"
                :minDate="
                  new Date(
                    $moment()
                      .add(1, 'days')
                      .toISOString()
                  )
                "
                class="my-2"
                disabled
              />
              <div
                v-show="invalidStartDate"
                class="text-red-lp-100 text-12px xxl:text-14px"
              >
                Tanggal mulai tidak boleh lebih dari tanggal akhir
              </div>
            </DataWrapper>
            <DataWrapper label="Sampai" class="w-6/12">
              <DatePickers
                :modelValue="periodeEnd"
                @selected="inputDateEnd"
                :minDate="
                  new Date(
                    $moment(periodeStart)
                      .add(1, 'days')
                      .toISOString()
                  )
                "
                class="my-2"
                disabled
              />
              <div
                v-show="invalidEndDate"
                class="text-red-lp-100 text-12px xxl:text-14px"
              >
                Tanggal akhir tidak boleh kurang dari tanggal mulai
              </div>
            </DataWrapper>
          </div>
          <div class="pt-3 w-3/4">
            <div class="font-semibold text-black-lp-300 mb-2">
              Berkas Lampiran
            </div>
            <download-attachment
              :name="detailData.rateVersionFiledUpload"
              :url="detailData.rateVersionFiledUpload"
              :maxLength="45"
              class="my-2 text-gray-lp-300"
            />
          </div>
        </div>
        <div class="py-4 border-t border-gray-lp-400 w-3/4">
          <div
            class="pt-2 text-12px xxl:text-14px text-gray-lp-300 font-semibold"
          >
            Status Publish Version Rates
          </div>
          <div class="my-1 text-gray-lp-500">
            Status version rates yang diaktfikan akan menjadi publish for sale.
            Version rates yang sudah diaktifkan tidak dapat diubah kembali.
          </div>
          <div
            class="my-2 flex flex-row text-12px xxl:text-14px items-center text-black-lp-300"
          >
            <Toggle
              :onChange="
                () =>
                  isRatesStatus ? changeRatesStatus() : onOpenRatesStatus(true)
              "
              :isActive="isRatesStatus"
            />
            <div class="ml-4">
              Version Rates
              {{ isRatesStatus ? "Publish For Sales" : "Tidak Aktif" }}
            </div>
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400 mt-4"
        style="margin-left:-35%"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Status Versi
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    detailData.rateVersionStatus.toLowerCase() === 'active' ||
                    detailData.rateVersionStatus.toLowerCase() === 'for-sales'
                      ? 'bg-green-lp-300'
                      : detailData.rateVersionStatus.toLowerCase() ===
                          'expired' ||
                        detailData.rateVersionStatus.toLowerCase() ===
                          'inactive'
                      ? 'bg-red-lp-600'
                      : 'bg-gray-lp-200'
                  } ${
                    detailData.rateVersionStatus.toLowerCase() === 'active' ||
                    detailData.rateVersionStatus.toLowerCase() === 'for-sales'
                      ? 'text-green-lp-200'
                      : detailData.rateVersionStatus.toLowerCase() ===
                          'expired' ||
                        detailData.rateVersionStatus.toLowerCase() ===
                          'inactive'
                      ? 'text-red-lp-500'
                      : 'text-gray-lp-300'
                  }`
                "
              >
                <span class="capitalize">
                  {{ capitalize(detailData.rateVersionStatus) }}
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
            {{ formatDate(detailData.rateVersionCreatedAt) }}
          </div>
          <div class="text-gray-lp-500">
            {{ detailData.rateVersionCreatedBy }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300 text-12px xxl:text-14px">
            Terakhir Diubah
          </div>
          <div
            class="my-1 text-black-lp-300 text-12px xxl:text-14px font-normal"
          >
            {{
              formatDate(
                detailData.rateVersiondUpdatedAt ||
                  detailData.rateVersionCreatedAt
              )
            }}
          </div>
          <div class="text-gray-lp-500">
            {{ detailData.rateVersiondUpdatedBy }}
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal Rates Status -->
  <Modal
    v-show="openRatesStatus"
    :onClose="() => onOpenRatesStatus(false)"
    :onSubmit="changeRatesStatus"
    title="Yakin Ingin Mengubah Status?"
    message=" Saat status menjadi publish for sales, Anda tidak akan dapat mengubah informasi detail mengenai version rate ini lagi"
    image="warning"
    textSuccess="Ubah Status"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :onSubmit="goBack"
    title="Perubahan Disimpan"
    :message="`Detail Versi “${detailData.rateVersionName}” berhasil diubah`"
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
    title="Konfirmasi Perubahan Detail Versi"
    :message="
      `Anda yakin akan menyimpan perubahan untuk versi “${detailData.rateVersionName}”`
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
import dateToDateString from "@/app/infrastructures/misc/common-library/DateToDateString";
import firstCapitalize from "@/app/infrastructures/misc/common-library/FirstCapitalize";
import { BaseRateController } from "@/app/ui/controllers/BaseRateController";
import { RatesDetail } from "@/domain/entities/BaseRates";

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
    this.$router.push(`/tarif/base-rate/${this.id}`);
  }

  get id(): number {
    return Number(this.$route.params.id);
  }

  // Get Data
  created() {
    this.getDetail();
  }

  // Detail Data
  getDetail() {
    BaseRateController._onGetDetail(this.id);
  }
  get detailData(): RatesDetail {
    return BaseRateController.ratesDetail;
  }

  // Loading
  get isLoading() {
    return BaseRateController.isLoading;
  }

  // Handle Error
  get isError() {
    return BaseRateController.isError;
  }
  get errorCause() {
    return BaseRateController.isErrorCause;
  }
  handleErrorClose() {
    BaseRateController.setErrorEdit(false);
  }
  get isErrorEdit() {
    return BaseRateController.isErrorEdit;
  }

  // Modal Success
  get openSuccess() {
    return BaseRateController.openSuccess;
  }
  onCloseSuccess() {
    BaseRateController.setOpenSuccess(false);
  }

  // Save data
  onOpenSave() {
    return BaseRateController.setOpenModal(true);
  }
  get openSave() {
    return BaseRateController.openModal;
  }
  onCloseSave() {
    BaseRateController.setOpenModal(false);
  }

  _onEdit() {
    BaseRateController._onEdit({
      id: this.id,
      name: this.detailData.rateVersionName,
      status: this.isRatesStatus ? "for-sales" : "draft"
    });
  }

  // Date
  invalidStartDate = false;
  invalidEndDate = false;
  get periodeStart(): any {
    return BaseRateController.convertPeriodeStart;
  }
  get periodeEnd(): any {
    return BaseRateController.convertPeriodeEnd;
  }

  validateDateStartEnd() {
    const dateStart = new Date(this.periodeStart);
    const dateEnd = new Date(this.periodeEnd);
    this.invalidStartDate =
      dateStart.getTime() > dateEnd.getTime() ||
      dateStart.getTime() === dateEnd.getTime();
    this.invalidEndDate =
      dateEnd.getTime() < dateStart.getTime() ||
      dateEnd.getTime() === dateStart.getTime();
  }
  inputDateStart(param: Date) {
    BaseRateController.setPeriodeStart(param);
    this.validateDateStartEnd();
  }

  inputDateEnd(param: Date) {
    BaseRateController.setPeriodeEnd(param);
    this.validateDateStartEnd();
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

  onDelete() {
    alert("Delete is maintenance");
  }

  // Format Date
  formatDate(date: string) {
    return `${dateToDateString(new Date(date))} ${dateToTime(
      new Date(date)
    )} WIB`;
  }

  // Toggle Rates Status
  openRatesStatus = false;
  onOpenRatesStatus(value: boolean) {
    this.openRatesStatus = value;
  }
  get isRatesStatus() {
    return BaseRateController.isRatesStatus;
  }
  get isCacheRatesStatus() {
    return BaseRateController.isCacheRatesStatus;
  }
  changeRatesStatus() {
    BaseRateController.setRatesStatus(!this.isRatesStatus);
    this.openRatesStatus = false;
  }

  // disable
  get isDisabled() {
    return this.invalidEndDate || this.invalidStartDate;
  }

  // Capitalize
  capitalize(text: string) {
    return firstCapitalize(text);
  }
}
</script>
