<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full"
  >
    <DetailLayout
      :onBack="goBack"
      :title="$t('Ubah Cargo')"
      :vertical-separator="false"
      fullPage
      is-floating-action
    >
      <template #data>
        <div class="flex flex-row">
          <Icons :name="cargoType.icon" class="w-8 mr-4 text-gray-lp-600" />
          <div class="grid grid-cols-2">
            <span
              class="text-20px text-black-lp-300 col-span-2 capitalize font-semibold"
            >
              {{ `${$t('Kargo')} ${$t(cargoType.label)}` }}
            </span>
            <div class="flex flex-row col-span-2 text-gray-lp-600">
              <span class="pr-2">
                {{ detailData.originCityCode }} -
                {{ detailData.originCityName }}
              </span>
              <img
                src="@/app/ui/assets/svg/arrow-right-gray.svg"
                class="w-5"
                alt="arrow-right"
              />
              <span class="pl-2 mr-6">
                {{ detailData.destinationCityCode }} -
                {{ detailData.destinationCityName }}
              </span>
              <span class="px-6 border-l border-gray-lp-400">{{
                formatDate(detailData.departureDate)
              }}</span>
              <span
                class="pl-6 pr-2 border-l border-gray-lp-400"
                v-if="detailData.cargoType === 'plane'"
                >{{ formatTimeNumber(detailData.departureDate) }}</span
              >
              <img
                src="@/app/ui/assets/svg/arrow-right-gray.svg"
                class="w-5"
                v-if="detailData.cargoType === 'plane'"
                alt="arrow-right"
              />
              <span class="pl-2 pr-6" v-if="detailData.cargoType === 'plane'">{{
                formatTimeNumber(detailData.arrivalDate)
              }}</span>
              <span
                class="px-6 border-l border-gray-lp-400"
                v-if="detailData.cargoType === 'plane'"
                >{{
                  detailData.totalVolumeWeight > detailData.totalGrossWeight
                    ? detailData.totalVolumeWeight
                    : detailData.totalGrossWeight
                }}
                Kg</span
              >
            </div>
          </div>
        </div>
        <div class="py-3">
          <hr />
        </div>

        <!-- Form cargo type plane -->
        <div v-if="detailData.cargoType === 'plane'" class="w-full space-y-6">
          <div class="grid gap-6 grid-cols-2">
            <DataWrapper :label="`No. ${$t('kargo')}`">
              <lp-input
                id="input_cargo_number_edit_cargo"
                v-model="detailData.cargoNumber"
                disabled
                :disableBackground="true"
              />
            </DataWrapper>
            <DataWrapper :label="`${$t('No. penerbangan')}`">
              <lp-input
                id="input_vehicle_number_edit_cargo"
                v-model="detailData.vehiclePoliceNumber"
                disabled
                :disableBackground="true"
              />
            </DataWrapper>
          </div>
          <div class="grid gap-6 grid-cols-4">
            <DataWrapper :label="$t('Komoditas group (kargo)')">
              <lp-input
                id="input_cargo_commodity_edit_cargo"
                v-model="detailData.cargoCommodity"
                disabled
                :disableBackground="true"
              />
            </DataWrapper>
            <DataWrapper label="NOG">
              <lp-input
                id="input_cargo_nog_edit_cargo"
                v-model="detailData.nog"
                type="textarea"
                :placeholder="$t('Masukan NOG')"
                :maxLength="100"
                textAreaRows="1"
                disabled
                :disableBackground="true"
              />
            </DataWrapper>
            <DataWrapper label="SHC">
              <lp-input
                id="input_shc_edit_cargo"
                v-model="shcValue"
                disabled
                :disableBackground="true"
              />
            </DataWrapper>
            <DataWrapper :label="$t('Produk kargo')">
              <lp-input
                id="input_cargo_product_edit_cargo"
                v-model="detailData.cargoProduct"
                disabled
                :disableBackground="true"
              />
            </DataWrapper>
          </div>
        </div>
        <div v-else class="grid gap-6 grid-cols-2 w-3/4">
          <DataWrapper :label="$t('Nama Partner')">
            <lp-input v-model="detailData.partnerName" disabled />
          </DataWrapper>
          <DataWrapper :label="$t('Tipe User')">
            <lp-input v-model="typeUser" disabled />
          </DataWrapper>
          <DataWrapper :label="$t('Komoditas Kargo')">
            <lp-input v-model="detailData.cargoCommodity" disabled />
          </DataWrapper>
          <DataWrapper :label="$t('Produk Kargo')">
            <lp-input v-model="detailData.cargoProduct" disabled />
          </DataWrapper>
          <DataWrapper :label="`No. ${$t('Kargo')}`">
            <lp-input v-model="detailData.cargoNumber" disabled />
          </DataWrapper>
          <DataWrapper :label="`${$t('No. Seri Kendaraan')}`">
            <lp-input v-model="detailData.vehiclePoliceNumber" disabled />
          </DataWrapper>
          <div class="flex flex-row gap-6">
            <div class="flex-grow">
              <DataWrapper :label="$t('Tanggal Keberangkatan')">
                <Datepicker class="mt-2" v-model="departureDate" disabled />
              </DataWrapper>
            </div>
            <div class="w-40">
              <DataWrapper :label="$t('Waktu Berangkat')">
                <Datepicker
                  class="mt-2"
                  v-model="departureDate"
                  :showDatePicker="false"
                  :showTimePicker="true"
                  disabled
                  :placeholder="$t('Pilih waktu')"
                />
              </DataWrapper>
            </div>
          </div>
          <div class="flex flex-row gap-6">
            <div class="flex-grow">
              <DataWrapper :label="$t('Tanggal Kedatangan')">
                <Datepicker class="mt-2" v-model="arrivalDate" disabled />
              </DataWrapper>
            </div>
            <div class="w-32">
              <DataWrapper :label="$t('Waktu Tiba')">
                <Datepicker
                  class="mt-2"
                  v-model="arrivalDate"
                  :showDatePicker="false"
                  :showTimePicker="true"
                  disabled
                  :placeholder="$t('Pilih waktu')"
                />
              </DataWrapper>
            </div>
          </div>
        </div>
        
        <div class="grid gap-4 grid-cols-4 w-full">
          <DataWrapper
            :label="$t('No. STT/bagging')"
            :class="{
              'col-span-2': isMaxTotalBagOrSttForPlane,
              'col-span-3': !isMaxTotalBagOrSttForPlane
            }"
          >
            <LpInput
              :error="errorSttNumber !== '' || isUnpaid || isDiffDestination"
              @change="onCloseNotification"
              :isErrorIconInput="false"
              :isErrorIconCaption="false"
              :errorCaption="errorSttNumber"
              ref="inputStt"
              @enter="addScanSttNumber"
              sizeInput="24px"
              :labelStacked="
                $t('Contoh: no. STT/bagging: 99LP1234567890123/88-22-12345678')
              "
              v-model="scanNumber"
              :placeholder="$t('Masukkan nomor STT/bagging atau scan barcode')"
              :bold="!!scanNumber"
            />
          </DataWrapper>

          <ScanFailedCard :data="scanFailedList" />

          <DataWrapper
            v-if="isMaxTotalBagOrSttForPlane"
            class="col-span-1 flex flex-row items-center justify-center"
          >
            <img
              :src="require(`@/app/ui/assets/svg/warning.svg`)"
              class="w-28 mr-3"
              alt="warning"
            />
            <div class="flex">
              <div
                class="bg-red-lp-300 rounded-full text-white flex flex-col px-4 py-2"
              >
                <div class="text-18px font-semibold">
                  {{ $t('Maks.') }} {{ maxBagOrSttNumber }} STT
                </div>
              </div>
            </div>
          </DataWrapper>
        </div>
        <div class="w-2/12">
          <LpButton
            @click="addSttNumber"
            customClass="px-12 py-2.5"
            :title="$t('Tambah')"
            textColor="white"
            :disabled="isDisableAddSttNumber"
          />
        </div>
        <div class="py-3">
          <hr />
        </div>
        <!-- new dimension koli  -->
      
        <DimensionPerKoli  v-if="!showEditDimensiPerKoliV1 && showNewDimensionPerKoli" :isEdit="true" />
        <!-- old dimension koli -->
        <div class="flex items-end flex-col gap-2 w-full" v-else>
            <WeightSummaryStt
              :grossWeight="sttCalculation.grossWeight"
              :volumeWeight="sttCalculation.volumeWeight"
            />
            <div class="py-2"></div>
            <WeightSummaryTimbangUlang
              v-model="detailData"
              v-model:isDimensionChanged="isDimensionChanged"
              v-model:isEditFirstLanding="isEditFirstLanding"
              :actualChargeableWeight="actualChargeableWeight"
              :isEdit="true"
              :isErrorEditWeight="isErrorChargeableWeight"
            />
            <SectionUploadPhotoForWeightAdjusment
              v-if="isShowUploadPhotoSection"
              class="w-full"
              title="Upload bukti foto untuk ubah berat"
              :marginBottom="false"
              :defaultOpened="true"
              v-model:showViewAdjustment="openAdjustmentWeight"
              v-model="detailData.photoProof"
              @onUploadImage="onUploadAdjustmentWeight"
              @onDeleteImage="onRemoveAdjustmentWeight"
              @showViewAdjustment="openAdjustmentWeight = !openAdjustmentWeight"
            />
        </div>

        <div class="py-3">
          <hr />
        </div>
        <div class="flex items-end justify-between">
          <!-- <div class="flex gap-x-16">
            <div class="space-y-2">
              <div class="font-semibold text-black-lp-300">
                {{$t('Total STT')}}
              </div>
              <div class="font-semibold text-20px text-red-lp-300">
                {{ totalStt }}
              </div>
            </div>
            <div class="space-y-2">
              <div class="font-semibold text-black-lp-300">
                {{$t('Total Koli')}}
              </div>
              <div class="font-semibold text-20px text-red-lp-300">
                {{ countPcs }}
              </div>
            </div>
            <div class="space-y-2">
              <div class="font-semibold text-black-lp-300">
                {{ $t('Total Berat Kotor Kargo') }}
              </div>
              <div class="font-semibold text-20px text-red-lp-300">
                {{ convertDecimal(totalGrossWeight) }} Kg
              </div>
            </div>
            <div class="space-y-2">
              <div class="font-semibold text-black-lp-300">
                {{ $t('Total Berat Volume Kargo') }}
              </div>
              <div class="font-semibold text-20px text-red-lp-300">
                {{ convertDecimal(totalVolumeWeight) }} Kg
              </div>
            </div>
          </div> -->
        </div>
        <div class="relative">
          <TableV2
            :data="sttResultFinal"
            :columns="columns"
            :borderTop="false"
            :pagination="pagination"
            :is-hard-pagination="true"
            :is-quick-search="true"
            :is-sorting="true"
            pagination-style="v2"
            :customButtonAction="customButton"
            autoHeight
            :isEmpty="isSttEmpty"
            :emptyMessage="$t('Tidak ada STT atau bagging di dalam kargo ini')"
            :totalColumnFreeze="1"
            :isRightFreeze="true"
          >
            <template #top-left-table>
              <div></div>
            </template>
          </TableV2>
        </div>
      </template>
      <template #top-right>
        <div>
            <LpButton
              @click="e => isFormValid && togglePanel(e)"
              :icon="
                $refs.op?.visible ? 'chevron-up-white' : 'chevron-down-white'
              "
              :title="$t('Process')"
              textColor="white"
              :disabled="!isFormValid"
              id="button_process_edit_cargo"
            />
            <OverlayPanel ref="op" appendTo="body" style="width: auto;">
              <LpButton
                class="w-60"
                @click="createAndPrint(false)"
                flat
                dense
                iconLeft="cargo"
                :title="$t('Ubah Kargo')"
              />
              <hr />
              <LpButton
                class="w-full"
                @click="createAndPrint(true)"
                flat
                dense
                iconLeft="printer"
                :title="$t('Ubah & Print PDF')"
              />
              <hr />
              <LpButton
                class="w-full"
                @click="createAndPrint(false, true)"
                flat
                dense
                iconLeft="invoice-gray"
                :title="$t('Ubah & Print Label')"
              />
            </OverlayPanel>
          </div>
      </template>
    </DetailLayout>
  </div>

  <!-- Modal Popup -->
  <Modal
    v-show="openSuccess || isErrorTyping || isFailed || isPartial"
    :onSubmit="
      isPartial || isFailed ? alertPopup.onDownload : alertPopup.onClick
    "
    :onClose="isPartial || isFailed ? alertPopup.onClick : () => {}"
    :title="alertPopup.title"
    :message="alertPopup.message"
    :image="alertPopup.image"
    :textSuccess="isPartial || isFailed ? 'Download' : 'OK'"
    :textCancel="isPartial || isFailed ? 'OK' : ''"
    class="px-8"
    :customButton="isPartial || isFailed ? 'px-10' : 'px-6'"
  >
    <template #custom>
      <div
        class="flex-col grid col-gap-2 grid-cols-8 justify-center w-full mt-2"
      >
        <div class="col-span-2"></div>
        <div class="col-span-4 space-y-1">
          <div v-show="isPartial" class="flex flex-row space-x-2 items-center">
            <img
              src="@/app/ui/assets/svg/check-circle.svg"
              class="w-5"
              alt="check-circle"
            />
            <div class="text-12px text-black-lp-300">
              {{ countSuccess }} {{$t('No. STT Sukses')}}
            </div>
          </div>
          <div
            v-show="isPartial || isFailed"
            class="flex flex-row space-x-2 items-center"
          >
            <img
              src="@/app/ui/assets/svg/x-circle.svg"
              class="w-5"
              alt="x-circle"
            />
            <div class="text-12px text-black-lp-300">
              {{ countFailed }} {{ $t('No. STT Gagal') }}
            </div>
          </div>
        </div>
      </div>
    </template>
  </Modal>

  <!-- Close when changed -->
  <Modal
    v-show="openConfirmationLeave"
    :onSubmit="handlerClose"
    :onClose="handlerCancelClose"
    :title="$t('Yakin ingin keluar?')"
    :message="$t('Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini.')"
    image="are-you-sure"
    :textSuccess="$t('Keluar')"
    :textCancel="$t('Kembali')"
    class="px-8"
  />

  <!-- Save data -->
  <Modal
    v-show="openConfirmationSave"
    :onSubmit="onSave"
    :onClose="handleConfirmationSave"
    :title="$t('bagging.baggingConfirmationEditTitle')"
    :message="$t('cargo.confirmSubtitleEditCargo', {cargoNo: detailData.cargoNumber})"
    image="are-you-sure"
    :textSuccess="$t('Simpan')"
    :textCancel="$t('Batal')"
    class="px-8"
  />

  <Modal
    v-show="isShowModalDeleteConfirmation || successModalDelete"
    :onSubmit="popUpDelete?.success?.action"
    :onClose="popUpDelete?.cancel?.action"
    :title="popUpDelete?.title"
    :message="popUpDelete?.message"
    :image="popUpDelete?.image"
    :textSuccess="popUpDelete?.success?.text"
    :textCancel="popUpDelete?.cancel?.text"
    class="px-8"
  />

  <!-- Notification -->
  <Notification
    :titleMessageError="$t('No. STT/bagging tidak bisa di booking cargo')"
    :data="detailSttNotification"
    v-model="notification"
    :status="isErrorNotification ? 'error' : 'success'"
    @close="onCloseNotification"
    :messageError="messageErrorNotification"
  />

  <!-- Generate Logo -->
  <img
    id="logo"
    :src="require(`@/app/ui/assets/images/logo-${roleAccount}.png`)"
    class="hidden"
    alt="logo"
  />
  <div class="hidden">
    <Print ref="print" />
  </div>
</template>

<script lang="ts">
import { mixins, Options } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import Notification from "@/app/ui/components/notification/index.vue";
import OverlayPanel from "primevue/overlaypanel";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import InputDimension from "@/app/ui/components/input-dimension/index.vue";
import InputAdornment from "@/app/ui/components/input-adornment/index.vue";
import {
  DimensionPerKoliDetail,
  CargoDetailSttPiece,
  CargoDetailBagData,
  CargoScanFailed,
  CargoStorageKey
} from "@/domain/entities/Cargo";
import {
  CargoData,
  CargoDetailStt,
  DimensionData,
  DimensionPerKoliData
} from "@/domain/entities/Cargo";
import {
  formatDateWithoutTime,
  formatTimeNumber,
  CARGO_SPECIAL_TYPE,
  MAX_CARGO_FOR_PLANE,
  ellipsisString,
  convertDecimalWithComma,
  formatInputDecimalOnly2Digits,
  checkValueOnBlurInput,
  commaDecimalToDecimal,
  parsingErrorResponse
} from "@/app/infrastructures/misc/Utils";
import Print from "@/app/ui/views/cargo/modules/print.vue";
import { CargoController } from "@/app/ui/controllers/CargoController";
import OutGoingMixins from "@/app/ui/views/out-going-shipment/out-going-mixin";
import {
  EditCargoBagOrStt,
  BagOrSttNumber
} from "@/data/payload/api/CargoApiRequest";
import uniqBy from "lodash/uniqBy";
import { playNotification } from "@/app/infrastructures/misc/UtilsAudio";
import { cargoTypeData, getConfigDimensionDivider } from "../modules/cargo-module";
import { ResponseBagSttDetail } from "@/domain/entities/ResponsePayload";
import { TrackingController } from "@/app/ui/controllers/TrackingController";
import isFormatLiloBag from "@/app/infrastructures/misc/common-library/isFormatLiloBag";
import PopupDimensionPerKoli from "@/app/ui/views/cargo/booking-cargo/components/popup-dimension-per-koli.vue";
import { flags } from "@/feature-flags";
import DimensionPerKoli from "@/app/ui/views/cargo/booking-cargo/first-step/dimension-per-koli.vue";
import { FlagsPermissionCargo } from "@/feature-flags/flags-permission-cargo";
import { formatInputNoDecimal } from "@/app/infrastructures/misc/common-library/FormatInputNoDecimal";
import ScanFailedCard from "./scan-failed-card/index.vue";
import SectionUploadPhotoForWeightAdjusment from "./section-upload-photo-for-weight-adjustment/index.vue";
import { UploadMultiple } from "@/domain/entities/MainApp";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { DeleteHydraFileRequest, UploadHydraFileRequest } from "@/data/payload/api/BookingRequest";
import WeightSummaryStt from "@/app/ui/views/cargo/booking-cargo/first-step/weight-summary-stt.vue";
import WeightSummaryTimbangUlang from "@/app/ui/views/cargo/booking-cargo/first-step/weight-summary-timbang-ulang.vue";

@Options({
  components: {
    DetailLayout,
    OverlayPanel,
    Notification,
    InputDimension,
    InputAdornment,
    Print,
    PopupDimensionPerKoli,
    DimensionPerKoli,
    ScanFailedCard,
    SectionUploadPhotoForWeightAdjusment,
    WeightSummaryStt,
    WeightSummaryTimbangUlang,
  },
  watch: {
    // "detailData.cargoActualPiece": {
    //   handler: function(val: number) {
    //     this.calculationVolumeWeight(val)
    //   },
    //   deep: true
    // },
    "detailData.totalActualCargoGrossWeight": {
      handler(val: string) {
        if (
          !val ||
          this.showNewDimensionPerKoli ||
          !this.isValidationAdjustWeightProofPhotoEnable
        )
          return;
        const grossWeightDiff = +(
          Number(typeof val === "string" ? val.replace(",", ".") : val) -
          Number(
            typeof this.totalGrossWeight === "string"
              ? this.totalGrossWeight.replace(",", ".")
              : this.totalGrossWeight
          )
        ).toFixed(2);
        if (!this.isTempGrossWeightSet) {
          this.tempGrossWeight = val;
          this.isTempGrossWeightSet = true;
        }
        if (this.isFirstLanding) {
          this.isGrossWeightChanged =
            (Number(typeof val === "string" ? val.replace(",", ".") : val)  -
            Number(typeof this.tempGrossWeight === "string"
              ? this.tempGrossWeight.replace(",", ".")
              : this.tempGrossWeight)) !== 0
          if (this.isGrossWeightChanged) this.isFirstLanding = false;
          else return;
        }
        if (grossWeightDiff >= 1) {
          this.isGrossWeightDiff = true;
        } else {
          this.isGrossWeightDiff = false;
        }
      },
      immediate: true
    }
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.openSuccess && !this.isPartial) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.resetUploadPhotoCondition();
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      next();
      this.setOpenSuccess(false);
      this.resetUploadPhotoCondition();
    }
  }
}
)
export default class Edit extends mixins(OutGoingMixins) {
  pagination = {
    page: 1,
    limit: 50
  };
  editDimensionPerKoli = false;
  notificationTimeout?: NodeJS.Timeout = undefined;
  isGrossWeightDiff = false;
  openAdjustmentWeight = true;
  isFirstLanding = true;
  isGrossWeightChanged = false;
  photoProof: string[] = [];
  tempGrossWeight = 0;
  isTempGrossWeightSet = false;

  get isValidationAdjustWeightProofPhotoEnable() {
    return (
      FlagsPermissionCargo.validation_adjust_weight_proof_photo_enable.isEnabled() &&
      this.detailData.isAllowUseProof
    );
  }

  get originAirport() {
    return ellipsisString(
      `${this.detailData.airportOriginCityCode} - ${this.detailData.airportOriginCityName}`,
      11
    );
  }
  get destinationAirport() {
    return ellipsisString(
      `${this.detailData.airportDestinationCityCode} - ${this.detailData.airportDestinationCityName}`,
      11
    );
  }
  mounted() {
    CargoController.setIsDimensionSaved(false);
    CargoController.setIsSttUpdated(false);
    this.fetchDetailData();
    this.setCargoFailedScanFromStorage();
  }

  async fetchDetailData() {
    const isPrint = false;
    await CargoController.getDetailCargo({
      cargoNo: this.id,
      isPrint: isPrint
    });

    await this.$nextTick();
    this.mappingDimensionPerKoli();
    this.formEdit.cargoType = this.detailData.cargoType;
    CargoController.setOnChangeTotalActualGrossWeight(
      this.parseNumber(this.detailData.totalActualCargoGrossWeight).toFixed(2).replace(".", ",") as any
    );
    CargoController.setOnChangeTotalCargoVolumeWeight(this.detailData.totalActualCargoVolumeWeight);
    CargoController.setDimension({
      totalVolumeWeights: this.detailData.totalActualCargoVolumeWeight,
      totalSttPieces: CargoController.totalSttPieces
    });
    CargoController.setDimensionHeight({
      totalVolumeWeights: this.detailData.totalActualCargoVolumeWeight,
      totalSttPieces: CargoController.totalSttPieces
    });
    CargoController.setOnChangeTotalColi(this.detailData.cargoActualPiece);
    CargoController.setOnChangeDimension({
      height: this.detailData.actualDimension.height,
      length: this.detailData.actualDimension.length,
      width: this.detailData.actualDimension.width
    })
    // this.calculationVolumeWeight(this.detailData.cargoActualPiece)
  }

  get formEdit() {
    return CargoController.form;
  }

  async mappingActualCargoWeight() {
    await this.$nextTick();
    this.formEdit.actualTotalCargoGrossWeight = this.convertDecimal(
      this.totalNewCalculationGrossWeights
    ) as string;
    this.formEdit.actualTotalCargoVolumeWeight = this.convertDecimal(
      Math.round(this.totalNewCalculationVolumeWeights)
    ) as string;
    await this.$nextTick();
  }

  onEdit() {
    this.editDimensionPerKoli = true;
  }

  get isSttUpdated(): boolean {
    return CargoController.isSttUpdated;
  }

  get summary(): DimensionPerKoliData {
    return CargoController.dimensionPerKoliDataEdit;
  }

  get errorSummary(): string {
    if (this.summary.totalPieces > 15) {
      CargoController.setErrorMaxPieces(true);
      return "Total koli melebihi batas";
    }

    if (
      this.summary.actualGrossWeight > 400 ||
      this.summary.actualVolumeWeight > 400
    ) {
      CargoController.setErrorMaxGrossWeight(true);
      return "Total berat melebihi batas";
    }

    CargoController.setErrorMaxPieces(false);
    CargoController.setErrorMaxGrossWeight(false);
    return "";
  }

  get departureDate() {
    return new Date(this.detailData.departureDate);
  }

  get arrivalDate() {
    return new Date(this.detailData.arrivalDate);
  }

  get id(): any {
    return this.$route.params.id;
  }

  get isSttEmpty(): boolean {
    return !this.sttResultFinal?.length;
  }
  
  get isUploadPhotoAdjustWeightValid() {
    if (this.isEditFirstLanding) return true;
    const actualChargeableWeight = this.actualChargeableWeight;
    const chargeableWeight = this.chargeableWeight;
    const isError = actualChargeableWeight >= chargeableWeight + 1;
    return isError && this.isValidationAdjustWeightProofPhotoEnable
      ? this.photoProof.filter((photo) => photo).length > 0
      : true;
  }

  get isFormValid() {
    return (
      (
        this.parseNumber(this.formEdit.actualTotalCargoVolumeWeight) &&
        this.parseNumber(this.formEdit.actualTotalCargoGrossWeight) &&
        this.formEdit.actualTotalSTTPieces &&
        this.isDimension &&
        !this.isSttEmpty &&
        this.isUploadPhotoAdjustWeightValid
      ) || (this.isSttEmpty && this.sttResult?.length)
    );
  }

  get isDimension() {
    return (
      this.formEdit.actualDimension.height &&
      this.formEdit.actualDimension.width &&
      this.formEdit.actualDimension?.length &&
      this.isDimensionPerKoliValidation
    );
  }

  get isDimensionPerKoliValidation() {
    return this.showNewDimensionPerKoli ? (
      CargoController.dimensionPerKoliDataEdit?.actualVolumeWeight <= 400 &&
      CargoController.dimensionPerKoliDataEdit?.actualGrossWeight <= 400 
    ) : true
  }

  get detailData(): CargoData {
    return CargoController.cargoDetailData;
  }

  get cargoType() {
    return cargoTypeData(this.detailData.cargoType);
  }

  get sttResult(): CargoDetailStt[] {
    const sttResult: any = CargoController.cargoDetailData.detailStt;
    return sttResult;
  }

  get sttResultTable() {
    return this.sttResult.filter(item => item.action !== "remove");
  }

  get sttResultFinal() {
    const tempData: any = [];
    if (this.sttResultTable) {
      this.sttResultTable.forEach((e: any) => {
        const existingIdx = tempData.findIndex(
          (a: any) => a.baggingNumber === e.baggingNumber
        );
        if (e.baggingNumber) {
          if (existingIdx > -1) {
            tempData[existingIdx]["sttDetails"].push(e);
          } else {
            tempData.push({ ...e, sttDetails: [e] });
          }
          return;
        }
        tempData.push({ ...e, sttDetails: [e] });
      });
    }
    CargoController.setSTTResultFinal(tempData);
    return tempData;
  }

  // delete stt number
  sttNumberListTrash: Array<string> = [];
  showDeleteSttNumber = false;
  sttNumberToDelete = "";
  sttNumberSuccessDelete = "";
  errorSttNumberDelete = "";
  async onValidateDeleteSttNumber(val: any) {
    const splitVal = val.split("#");
    if (splitVal?.length > 0) this.sttNumberToDelete = splitVal[0];
    this.onDeleteSttNumber();
  }

  get isSttNo() {
    return /^\d/.test(this.sttNumberToDelete); // check if sttNo or bagNo
  }

  // find index no. stt
  get indexSttNumber() {
    return this.isSttNo
      ? this.sttResult.findIndex(data => {
          return (
            (data.sttNumber === this.sttNumberToDelete ||
              data.sttElexysNumber === this.sttNumberToDelete) &&
            data.action !== "remove"
          );
        })
      : -1;
  }

  // find index no. bag
  get indexBagNumber(): number[] {
    return this.isSttNo
      ? []
      : this.sttResult.reduce((a: number[], b, i) => {
          return a.concat(
            b.baggingNumber === this.sttNumberToDelete && b.action !== "remove"
              ? i
              : []
          );
        }, []);
  }

  onDeleteSttNumber() {
    if (this.sttNumberToDelete) {
      this.errorSttNumberDelete = "";
      this.sttNumberSuccessDelete = "";
      this.sttNumberToDelete = this.sttNumberToDelete.toUpperCase();

      const removeSttNo = (index: number) => {
        this.sttNumberListTrash.push(this.sttResult[index].sttNumber);
        if (this.sttResult[index].action !== "add")
          this.sttResult[index].action = "remove";
        else this.sttResult.splice(index, 1);

        this.sttNumberSuccessDelete = this.sttNumberToDelete;
        this.sttNumberToDelete = "";
      };

      // no. stt not found
      if (this.indexSttNumber < 0 && this.indexBagNumber?.length === 0) {
        this.errorSttNumberDelete =
          this.$t("No. STT/No. Bag tidak ditemukan atau sudah terhapus");
      } else {
        this.isSttNo
          ? removeSttNo(this.indexSttNumber)
          : this.indexBagNumber.forEach(() => {
              removeSttNo(this.indexBagNumber[0]);
            });
      }

      if (this.isSttEmpty) {
        this.detailData.actualDimension = new DimensionData({
          length: 30,
          width: 20,
          height: 10
        });
        this.detailData.totalActualCargoVolumeWeight = 0;
      }
      this.isDimensionChanged = false;
      CargoController.setDimension({
        totalVolumeWeights: CargoController.totalNewCalculationVolumeWeights,
        totalSttPieces: CargoController.totalSttPieces
      });
      CargoController.setOnChangeTotalColi(CargoController.totalSttPieces);
      CargoController.setOnChangeTotalCargoVolumeWeight(
        Math.round(this.totalNewCalculationVolumeWeights)
      );
      CargoController.setOnChangeTotalActualGrossWeight(
        this.totalNewCalculationGrossWeights
      );
    }
  }

  // get profile account
  get dataProfile() {
    return AccountController.accountData;
  }
  get detailDistrict() {
    return LocationController.districtDetail;
  }
  get typeUser() {
    return this.detailData.partnerType === "console"
      ? "Consolidator"
      : "Subconsolidator";
  }

  get sttDetail() {
    return TrackingController.trackingSttData.sttDetail;
  }

  // handle stt number
  errorSttNumber = "";
  isValidateScan = false;

  savedSttNo = "";
  savedCargoType = "";
  savedCargoNumber = "";

  onResetForm() {
    this.scanNumber = "";
    this.form.sttNumber = "";
    this.isErrorValidationScan = false;
    this.errorSttNumber = "";
    this.isErrorTyping = false;
    // re focus
    const inputStt: any = this.$refs.inputStt;
    inputStt?.focus();
  }

  //via scan
  isScan = false;
  addScanSttNumber(val: any) {
    if (!this.isDisableAddSttNumber) {
      const splitVal = val.split("#");
      this.form.sttNumber = `${splitVal[0]}`;
      this.isScan = true;
      this.form.sttNumber && this.addSttNumberToUpdate();
    }
  }

  addSttNumber() {
    if (!this.isDisableAddSttNumber) {
      this.isScan = false;
      const splitVal = this.scanNumber.split("#");
      this.form.sttNumber = `${splitVal[0]}`;
      this.form.sttNumber && this.addSttNumberToUpdate();
    }
  }

  checkSttorBagFormatNumber(value: string) {
    const sttPatern = /^\d{2}[a-z]{2}/; // check for stt number
    const bagPattern = /^[a-z]{3}-\d+$/; // check for bag number
    return sttPatern.test(value.toLocaleLowerCase()) || bagPattern.test(value.toLocaleLowerCase());
  }

  checkSttFromLilo(value: string) {
    return isFormatLiloBag(value)
  }

  scanNumber = "";
  get totalNewCalculationGrossWeights() {
    return CargoController.totalNewCalculationGrossWeights;
  }

  get totalNewCalculationVolumeWeights() {
    return CargoController.totalNewCalculationVolumeWeights;
  }
  get isScanStt() {
    return /^\d/.test(this.form.sttNumber);
  }
  async addSttNumberToUpdate() {
    const isCheckTrackingSttFirst = !this.checkSttorBagFormatNumber(
      this.form.sttNumber.trim()
    ); // this is for checking if it need to use tracking stt endpoint or not

    const isSttFromLilo = this.checkSttFromLilo(this.form.sttNumber.trim());

    const inputStt = this.form.sttNumber;
    let generatedStt = this.scanNumber.trim();

    if (isCheckTrackingSttFirst && !isSttFromLilo) {
      await TrackingController.trackStt({
        sttNo: this.form.sttNumber.trim(),
        isGetSla: false,
        isSecondCall: false,
        cache: true
      }).then(isSuccess => {
        if (isSuccess) {
          this.form.sttNumber = this.sttDetail.sttNo;
          generatedStt = this.sttDetail.sttNo;
        }
      })
    }

    let bagNumber = "";
    let sttNumber = "";

    if (!this.isScanStt) {
      bagNumber = this.form.sttNumber.trim();
    } else {
      sttNumber = this.form.sttNumber.trim();
    }
    let payload: any = {
      bagOrStt: new BagOrSttNumber(bagNumber, sttNumber),
      cargoProductType: this.detailData.cargoProductCode,
      cargoCommodity: this.detailData.cargoCommodityCode,
      cargoType: this.detailData.cargoType,
      callback: this.addStt,
      storageKey: CargoStorageKey.FailedListEdit
    };
    payload = this.isInternal
      ? { ...payload, partnerId: this.detailData.partnerId }
      : payload;
    await CargoController.appendBagOrSttNumber(payload).then(() => {
      if (isCheckTrackingSttFirst && !isSttFromLilo) {
        this.sttResult.forEach(item => {
          if (item.sttNumber.toLowerCase() == generatedStt.toLowerCase()) {
            item.sttNoRefExternal = inputStt.trim();
          }
          return item;
        });
      }
    });
    await this.$nextTick();
    this.isDimensionChanged = false;
    CargoController.setDimension({
      totalVolumeWeights: CargoController.totalNewCalculationVolumeWeights,
      totalSttPieces: CargoController.totalSttPieces
    });
    CargoController.setOnChangeTotalColi(CargoController.totalSttPieces);
    CargoController.setOnChangeTotalCargoVolumeWeight(
      Math.round(this.totalNewCalculationVolumeWeights)
    );
    CargoController.setOnChangeTotalActualGrossWeight(
      this.parseNumber(
        this.convertDecimal(this.totalNewCalculationGrossWeights) as string
      )
    );
  }

  addStt(fetchBagOrStt: any) {
    this.isErrorNotification = false;
    this.errorSttNumber = "";

    if (fetchBagOrStt) {
      const detailSTT = CargoController.bagSttDetail;
      const bagOrStt = detailSTT.bagOrStt || [];

      const checkErrorSttNeedAssessment = bagOrStt.find((item: any) =>
        ["waiting", "rejected"].includes(item.stt_assessment_status)
      );

      if (checkErrorSttNeedAssessment) {
        playNotification("error");
        this.errorSttNumber =
          "Gagal scan karena adjustment STT belum disetujui tim Lion Parcel, tunggu dihubungi CS.";
        this.messageErrorNotification =
          "Adjustment STT belum disetujui tim Lion Parcel, tunggu follow up dari CS.";

        for (const detail of detailSTT.bagOrStt) {
          this.onFailedAddStt(detail);
        }

        this.addToScanFailedList(
          new CargoScanFailed({
            sttNumber: this.form.sttNumber,
            lastStatus: detailSTT.lastStatus,
            failureReason: this.errorSttNumber
          })
        );

        clearTimeout(this.notificationTimeout as NodeJS.Timeout);
        this.notificationTimeout = setTimeout(() => {
          this.notification = false;
        }, 15000);
      } else if (detailSTT.isAllowUpdateStatus) {
        const isBagOrNot = detailSTT.bagOrStt?.find(
          (item: any) => item.bag_no !== ""
        );
        const isBaggingOnTable = this.sttResultFinal?.find(
          (item: any) =>
            item.baggingNumber === detailSTT.bagOrStt[0].bag_no && isBagOrNot
        );

        const accumulate = this.baggingAccumulate(isBagOrNot, detailSTT);
        const nextcount = accumulate + this.countPcs;
        const checkMax = nextcount > this.maxBagOrSttNumber;
        if (
          checkMax &&
          this.detailData.cargoType === CARGO_SPECIAL_TYPE &&
          !isBaggingOnTable
        ) {
          this.isMaxTotalBagOrSttForPlane = true;
        } else {
          this.isMaxTotalBagOrSttForPlane = false;
          this.onProcessCargoData(detailSTT);
        }
      } else {
        playNotification("error");
        this.errorSttNumber = this.$t(detailSTT.errorMessage);

        this.addToScanFailedList(
          new CargoScanFailed({
            sttNumber: this.form.sttNumber,
            lastStatus: detailSTT.lastStatus,
            failureReason: this.errorSttNumber
          })
        );
      }
    }
  }

  baggingAccumulate(isBagOrNot: any, detailSTT: ResponseBagSttDetail) {
    let accumulate = 0;
    if (isBagOrNot && this.detailData.cargoType === CARGO_SPECIAL_TYPE)
      accumulate = 1;
    else {
      accumulate = detailSTT.bagOrStt.reduce((acc: any, curr: any) => {
        return acc + curr.stt_total_piece;
      }, 0);
    }
    return accumulate;
  }

  onProcessCargoData(detailSTT: any) {
    for (const detail of detailSTT.bagOrStt) {
      const indexCurrentSttNumber = this.sttResult.findIndex(data => {
        return data.sttNumber === detail.stt_no;
      });

      if (indexCurrentSttNumber > -1) {
        this.addToScanFailedList(
          new CargoScanFailed({
          sttNumber: this.form.sttNumber,
          success: true
        }))

        if (this.sttResult[indexCurrentSttNumber].action === "remove") {
          this.sttResult[indexCurrentSttNumber].action = "";
        } else {
          playNotification("error");
          this.errorSttNumber = this.$t("No. STT sudah di input");
        }
        return;
      } else if (!detail.is_paid) {
        this.isUnpaid = true;
        this.isErrorNotification = true;
        this.messageErrorNotification =
          this.$t("Tunggu sampai customers selesai melunasi tagihan kurang bayar");
        this.errorSttNumber =
          this.$t("Terjadi kelebihan berat sehingga status tidak dapat diupdate ke Cargo.");
        playNotification("error");

        this.addToScanFailedList(
          new CargoScanFailed({
            sttNumber: this.form.sttNumber,
            lastStatus: detailSTT.lastStatus,
            failureReason: this.errorSttNumber
          })
        );
      } else {
        this.pushDataStt(detail);
        playNotification("success");

        this.addToScanFailedList(
          new CargoScanFailed({
          sttNumber: this.form.sttNumber,
          success: true
        }))
      }

      this.updateDimensionPerKoliData();
      CargoController.setIsSttUpdated(CargoController.isDimensionSaved);

      this.detailSttNotification = {
        sttNumber: detail.stt_no,
        sttElexysNumber: detail.stt_no_elexys,
        product: detail.product_type,
        commodity: detail.commodity_name,
        totalPieces: detail.stt_total_piece,
        destinationCity: `${this.detailData.destinationCityCode} - ${this.detailData.destinationCityName}`
      };
      // reset form
      this.savedSttNo = this.form.sttNumber;
      this.scanNumber = "";
      this.form.sttNumber = "";
      if (!this.isErrorValidationScan) {
        this.isValidateScan = false;
        this.onEditStt();
      }
      this.notification = true;
      // re focus
      const inputStt: any = this.$refs.inputStt;
      inputStt?.focus();

      // remove notification after 15 second
      if (!this.isUnpaid) {
        clearTimeout(this.notificationTimeout as NodeJS.Timeout)
        this.notificationTimeout = setTimeout(() => {
          this.notification = false;
        }, 15000);
      }      
    }
  }

  get scanFailedList(): CargoScanFailed[] {
    return CargoController.scanFailedList;
  }
  addToScanFailedList(data: CargoScanFailed) {
    CargoController.addScanFailedList(
      new CargoScanFailed({
        ...data,
        storageKey: CargoStorageKey.FailedListEdit
      })
    );
  }
  setCargoFailedScanFromStorage() {
    CargoController.setScanFailedListFromStorage(CargoStorageKey.FailedListEdit);
  }
  onResetCargoFailedScanFromStorage() {
    CargoController.resetScanFailedList();
  }


  updateDimensionPerKoliData() {
    // Extract total pieces and dimension pieces from CargoController
    const { dimensionPieces } = CargoController.dimensionPerKoliDataEdit;

    // Create a new data array by mapping over existing data
    const mappingKoliData = this.sttResultFinal.flatMap((item: any) =>
      item.baggingNumber && this.hasBagDimensions(item.bagData)
        ? [this.createBagDimensionDetail(item)]
        : this.createPieceDimensionDetails(item)
    );

    // Update dimension per koli details with existing and new data
    const updatedDimensionPerKoli: DimensionPerKoliDetail[] = mappingKoliData.filter(
      (newItem: DimensionPerKoliDetail) =>
        !dimensionPieces.some(
          (existing: DimensionPerKoliDetail) =>
            existing.sttOrBag === newItem.sttOrBag
        )
    );

    // Set the updated dimension per koli data to CargoController
    CargoController.setDimensionPerKoliDataEdit(
      new DimensionPerKoliData({
        dimensionPieces: [...dimensionPieces, ...updatedDimensionPerKoli]
      })
    );
  }

  getSttOrBagPieces(detail: any): string {
    return detail.bag_vendor_no || detail.bag_no || detail.stt_no;
  }

  mapSttPieces(detail: any, sttOrBagPieces: string): DimensionPerKoliDetail[] {
    return detail?.stt_pieces?.map((item: any) => 
          new DimensionPerKoliDetail({
            sttOrBag: sttOrBagPieces,
            totalPieces: item.length,
            sttPieceLength: item.stt_piece_length,
            sttPieceWidth: item.stt_piece_width,
            sttPieceHeight: item.stt_piece_height,
            sttPieceGrossWeight: item.stt_piece_gross_weight,
            sttPieceVolumeWeight: item.stt_piece_volume_weight
          })
        ) || [];
    }

  updateCargoDimensions(sttPieces: DimensionPerKoliDetail[]): void {
    const totalSttPieces = sttPieces.length;
    const sttDimension = [
      ...CargoController.dimensionPerKoliDataEdit.dimensionPieces, 
      ...sttPieces
    ];
    const sttActualGrossWeight = sttPieces.reduce(
      (total, item) =>
        total +
        (item.sttPieceGrossWeight
          ? commaDecimalToDecimal(item.sttPieceGrossWeight)
          : 0),
      0
    );
    const actualVolumeWeight = sttPieces.reduce(
      (total, item) =>
        total +
        (item.sttPieceVolumeWeight
          ? commaDecimalToDecimal(item.sttPieceVolumeWeight)
          : 0),
      0
    );

    CargoController.setDimensionPerKoliDataEdit(
      new DimensionPerKoliData({
        actualGrossWeight: sttActualGrossWeight,
        actualVolumeWeight: actualVolumeWeight,
        totalPieces: totalSttPieces,
        dimensionPieces: sttDimension
      })
    );
  }

  onFailedAddStt(detailSTT: any) {
    this.detailSttNotification = {
      sttNumber: detailSTT.stt_no,
      destinationCity: `${detailSTT.destination_city_code} - ${detailSTT.destination_city_name}`,
    };
    this.isErrorNotification = true;
    this.notification = true;
  }

  pushDataStt(detail: any) {
    this.sttResult.push(
      new CargoDetailStt({
        baggingNumber: detail.bag_no,
        baggingVendorNumber: detail.bag_vendor_no,
        sttNumber: detail.stt_no,
        totalPieces: detail.stt_total_piece,
        grossWeigth: detail.gross_weight,
        volumeWeight: detail.volume_weight,
        productType: detail.product_type,
        commodity: detail.commodity_name,
        action: "add",
        commodityGroupCode: detail.commodity_group_code,
        commodityGroupName: detail.commodity_group_name,
        bagData: this.createBagData(detail),
        sttPieces: detail?.stt_pieces?.map(
          (item: any) =>
              new CargoDetailSttPiece({
                sttPieceLength: item?.stt_piece_length,
                sttPieceWidth: item?.stt_piece_width,
                sttPieceHeight: item?.stt_piece_height,
                sttPieceGrossWeight: item?.stt_piece_gross_weight,
                sttPieceVolumeWeight: item?.stt_piece_volume_weight
              })
          ),
        isScanByBag: !this.isScanStt
      })
    );
  }

  createBagData(detail: any) {
    return new CargoDetailBagData({
      bagCustomGrossWeight: this.getBagCustom(detail),
      bagGrossWeight: this.getBagGross(detail),
      bagCustomLength: this.getBagLength(detail),
      bagCustomWidth: this.getBagWidth(detail),
      bagCustomHeight: this.getBagHeight(detail) 
    });
  }

  getBagCustom(detail: any) {
    return detail?.bag_data?.bag_custom_gross_weight;
  }

  getBagGross(detail: any) {
    return detail?.bag_data?.bag_gross_weight;
  }

  getBagLength(detail: any) {
    return detail?.bag_data?.bag_custom_length;
  }

  getBagWidth(detail: any) {
    return detail?.bag_data?.bag_custom_width;
  }

  getBagHeight(detail: any) {
    return detail?.bag_data?.bag_custom_height;
  }
  
  // change cargo actual piece and total actual gross weight when add or remove stt
  onEditStt() {
    this.detailData.cargoActualPiece = this.countPcs;
    this.detailData.totalActualCargoGrossWeight = this.totalGrossWeight;
    const actualCargoVolumeWeight = this.getActualCargoWeight(
      CargoController.dimensionPerKoliDataEdit.actualVolumeWeight,
      this.detailData.totalActualCargoVolumeWeight
    );
    this.detailData.totalActualCargoVolumeWeight = actualCargoVolumeWeight;
  }

  isDiffDestination = false;
  messageErrorNotification = "";
  onCloseNotification() {
    this.isUnpaid = false;
    this.isErrorNotification = false;
    this.isDiffDestination = false;
    this.errorSttNumber = "";
    this.notification = false;
  }

  get maxBagOrSttNumber() {
    return MAX_CARGO_FOR_PLANE;
  }

  maxTotalBagOrSttForPlane = false;
  get isMaxTotalBagOrSttForPlane() {
    return this.maxTotalBagOrSttForPlane;
  }

  set isMaxTotalBagOrSttForPlane(val: boolean) {
    this.maxTotalBagOrSttForPlane = val;
  }

  get totalStt() {
    return this.sttResultTable?.length;
  }

  get totalPieces() {
    return this.detailData.totalPiecesBagStt;
  }

  set totalPieces(newValue) {
    this.detailData.totalPiecesBagStt = newValue;
  }

  get totalGrossWeight() {
     const seen = new Map();
    const data: CargoDetailStt[] = [];

    for (const item of this.sttResultTable) {
      const { baggingNumber } = item;

      if (!baggingNumber) {
        data.push(item);
        continue;
      }

      if (!seen.has(baggingNumber)) {
        const entry = { ...item, sttDetails: [item] };
        data.push(entry);
        seen.set(baggingNumber, entry);
      } else {
        // Deep reference, so the existing entry will be updated in seen and data
        seen.get(baggingNumber).sttDetails.push(item);
      }
    }

    return data.reduce((a, b) => {
      return (
        a +
        (b.isScanByBag ? b.bagData.bagCustomGrossWeight : b.grossWeigth)
      );
    }, 0);
  }
  get totalVolumeWeight() {
    return this.sttResultTable.reduce((a, b) => {
      return a + b.volumeWeight;
    }, 0);
  }

  get shcValue() {
    return (
      `${this.detailData.shcCode} - ${this.detailData.shcDescription}` || "-"
    );
  }

  // alert popup
  isErrorTyping = false;
  isErrorValidationScan = false;
  isPartial = false;
  get sttFailedUpdate() {
    return CargoController.sttFailed;
  }
  setPartial(value: boolean) {
    this.isPartial = value;
  }
  get alertPopup() {
    // if success
    if (this.openSuccess)
      return {
        onClick: () => this.onCloseSuccess(),
        title: this.$t("cargo.titlePopupEditCargo"),
        message: this.$t("cargo.subtitlePopupEditCargo", {cargoNo: CargoController.cargoIdToGeneratePdf}),
        image: "image-modal-success"
      };
    // if success partially
    if (this.isPartial)
      return {
        onClick: () => this.onCloseSuccess(),
        onDownload: () => this.onDownloadCsvFailedStt(this.sttFailedUpdate),
        title: this.$t("cargo.titlePopupEditCargo"),
        message: this.$t("cargo.subtitlePartialEditCargo", {cargoNo: CargoController.cargoIdToGeneratePdf}),
        image: "image-modal-warning"
      };
    // default is failed
    return {
      onClick: () => this.setFailed(false),
      onDownload: () => this.onDownloadCsvFailedStt(this.sttFailedUpdate),
      title: this.$t("Perubahan Gagal !"),
      message: this.$t("Pengiriman kargo gagal diubah."),
      image: "image-modal-failed"
    };
  }

  onDownloadCsvFailedStt(data: any) {
    this.downloadCsvFailedStt({
      fileName: "cargo_stt_failed.csv",
      listStt: data
    });
  }

  isUnpaid = false;
  isErrorNotification = false;

  // form model
  form = {
    sttNumber: ""
  };

  get isDisableAddSttNumber() {
    return !this.scanNumber;
  }

  get countPcs() {
    // STTs with the same bagNo counted as one, STTs without bagNo counted per totalPieces
    const sttUniqByBag = uniqBy(
      this.sttResultTable.filter(item => item.baggingNumber),
      "baggingNumber"
    );
    const sttWithoutBag = this.sttResultTable.filter((item) => !item.baggingNumber);
    const result = [...sttUniqByBag, ...sttWithoutBag].reduce((a, b) => {
      return a + (b.baggingNumber ? 1 : b.totalPieces);
    }, 0);
    return result;
  }

  get minimumWeight() {
    return FlagsPermissionCargo.validation_3lc_cargo_minimum_weight.getValue();
  }
  get volumeWeightFlag() {
    return this.minimumWeight !== 0;
  }

  calculationVolumeWeight(countPcs: number) {
    // totalActualCargoVolumeWeight
    // flag !== 0 ? totalActualCargoVolumeWeight < flag ? totalActualCargoVolumeWeight = flag : totalActualCargoVolumeWeight
    const divider = getConfigDimensionDivider(this.detailData.cargoType);
    const total =
      ((this.detailData.actualDimension?.length *
        this.detailData.actualDimension.width *
        this.detailData.actualDimension.height) /
      divider) * countPcs;

    const volume = total < 1 && total > 0 ? "1" : Math.round(total).toString();
    const volumeWeightValue =
      this.volumeWeightFlag
      ? Number(volume) < Number(this.minimumWeight)
        ? this.minimumWeight
        : volume
      : volume;
    
    this.detailData.totalActualCargoVolumeWeight = volumeWeightValue.toString();
  }

  // convert value decimal
  convertDecimal(value: any): number | string {
    return convertDecimalWithComma(value, 2);
  }

  // panel pickup
  togglePanel(event: any) {
    const refs: any = this.$refs;
    refs.op?.toggle(event);
  }

  // notification handler
  notification = false;
  detailSttNotification: any = null;

  // table
  get columns() {
    return [
      {
        name: "No.",
        styleHead: "w-10 text-center whitespace-nowrap",
        styleCustom: "align-center",
        render: (_: any, index: number) => {
          return `<div class="text-black-lp-300">${index +
            1 +
            this.pagination.limit * (this.pagination.page - 1)}</div>`;
        }
      },
      {
        name: "No. Bag",
        styleHead: "w-40 text-left whitespace-nowrap",
        render: (item: CargoDetailStt) => {
          return `<div class="text-black-lp-300 whitespace-nowrap">
                  ${item.baggingVendorNumber || item.baggingNumber || "-"}
                </div>`;
        }
      },
      {
        name: "No. STT",
        styleHead: "w-40 text-left whitespace-no-wrap",
        render: (item: any) => {
          let html = `<div class="space-y-3">`;
          if (item.sttDetails) {
            for (const x in item.sttDetails) {
              html += `<div class="text-black-lp-300">${item.sttDetails[x].sttNumber}</div>`;
            }
            html += `</div>`;
            return html;
          }
          return `<div class="text-black-lp-300 whitespace-no-wrap">
                  ${item.sttNumber}
                </div>`;
        }
      },
      {
        name: this.$t("No. Referensi"),
        styleHead: "w-40 text-left whitespace-no-wrap",
        render: (item: any) => {
          let html = `<div class="space-y-3">`;
          if (item.sttDetails) {
            for (const x in item.sttDetails) {
              html += `<div class="text-black-lp-300">${item.sttDetails[x].sttNoRefExternal || "-"}</div>`;
            }
            html += `</div>`;
            return html;
          }
          return `<div class="text-black-lp-300 whitespace-no-wrap">
                  ${item.sttNoRefExternal || "-"}
                </div>`;
        }
      },
      {
        name: this.$t("Total Koli"),
        styleHead: "w-24 text-left whitespace-no-wrap",
        render: (item: any) => {
          let html = `<div class="space-y-3">`;
          if (item.sttDetails) {
            for (const x in item.sttDetails) {
              html += `<div class="text-black-lp-300">${item.sttDetails[x].totalPieces}</div>`;
            }
            html += `</div>`;
            return html;
          }
          return `<div class="text-black-lp-300 whitespace-no-wrap">
                  ${item.totalPieces}
                </div>`;
        }
      },
      {
        name: this.$t("Berat Kotor"),
        styleHead: "w-32 text-left whitespace-no-wrap",
        render: (item: any) => {
          let html = `<div class="space-y-3">`;
          if (item.sttDetails) {
            for (const x in item.sttDetails) {
              html += `<div class="text-black-lp-300">${convertDecimalWithComma(
                item.sttDetails[x].grossWeigth,
                2
              )} Kg</div>`;
            }
            html += `</div>`;
            return html;
          }
          return `<div class="text-black-lp-300 whitespace-no-wrap">
                  ${convertDecimalWithComma(item.grossWeigth, 2)} Kg
                </div>`;
        }
      },
      {
        name: this.$t("Berat volume"),
        styleHead: "w-32 text-left whitespace-no-wrap",
        render: (item: any) => {
          let html = `<div class="space-y-3">`;
          if (item.sttDetails) {
            for (const x in item.sttDetails) {
              html += `<div class="text-black-lp-300">${convertDecimalWithComma(
                item.sttDetails[x].volumeWeight,
                2
              )} Kg</div>`;
            }
            html += `</div>`;
            return html;
          }
          return `<div class="text-black-lp-300 whitespace-no-wrap">
                  ${convertDecimalWithComma(item.volumeWeight, 2)} Kg
                </div>`;
        }
      },
      {
        name: this.$t("Produk"),
        styleHead: "w-36 text-left whitespace-no-wrap",
        render: (item: any) => {
          let html = `<div class="space-y-3">`;
          if (item.sttDetails) {
            for (const x in item.sttDetails) {
              html += `<div class="text-black-lp-300">${item.sttDetails[x].productType}</div>`;
            }
            html += `</div>`;
            return html;
          }
          return `<div class="text-black-lp-300 whitespace-no-wrap">
                  ${item.productType}
                </div>`;
        }
      },
      {
        name: this.$t("Komoditas"),
        styleHead: " w-60 text-left whitespace-no-wrap break-all",
        render: (item: any) => {
          let html = `<div class="space-y-3">`;
          if (item.sttDetails) {
            for (const x in item.sttDetails) {
              html += `<div class="text-black-lp-300 break-all pr-6">${item.sttDetails[x].commodity}</div>`;
            }
            html += `</div>`;
            return html;
          }
          return `<div class="text-black-lp-300 whitespace-no-wrap break-all pr-6">
                  ${item.commodity}
                </div>`;
        }
      },
      {
        name: "Atur",
        key: "actionable_column",
        styleHead: "w-36 text-left whitespace-no-wrap",
        showButton: () => true
      }
    ];
  }

  isShowModalDeleteConfirmation = false;
  wordingDelete = "";
  itemToDelete: any = "";
  successModalDelete = false;

  get popUpDelete() {
    if (this.successModalDelete) {
      return {
        success: {
          action: () => {
            this.setSuccessModalDelete(false);
            this.onEditStt();
          },
          text: "OK"
        },
        title: this.$t("STT Berhasil Dihapus"),
        message: this.$t("Anda dapat menambahkan STT baru ke daftar pengiriman"),
        image: "image-modal-success"
      };
    }
    if (this.isShowModalDeleteConfirmation)
      return {
        success: {
          action: () => this.isDeleteCargoItem(),
          text: this.$t("Hapus")
        },
        cancel: {
          action: () => this.actionModalDelete(false),
          text: this.$t("Batal")
        },
        title: `${this.$t("Hapus")} STT?`,
        message: `${this.$t(this.wordingDelete)}`,
        image: "badge-confirmation-general"
      };
    return {
      success: {
        action: () => {
          this.setSuccessModalDelete(false);
        },
        text: "OK"
      },
      title: this.$t("STT Berhasil Dihapus"),
      message: this.$t("Anda dapat menambahkan STT baru ke daftar pengiriman"),
      image: "image-modal-success"
    };
  }

  // custom button
  customButton = {
    outline: true,
    iconLeft: "trash-red",
    title: this.isAccountForeign ? "Delete" : "Hapus",
    textColor: "red-lp-100",
    color: "red-lp-100",
    small: false,
    customClass: "whitespace-no-wrap",
    disabled: false,
    clickFunction: (item: any) => {
      if (!item.baggingNumber) {
        this.wordingDelete =
          "STT yang Anda hapus akan hilang dari daftar pengiriman";
      } else {
        this.wordingDelete =
          "Semua STT dari No. Bag yang sama akan terhapus dari daftar pengiriman";
      }
      this.itemToDelete = item;
      this.actionModalDelete(true);
    }
  };

  actionModalDelete(bool: boolean) {
    this.isShowModalDeleteConfirmation = bool;
    this.isUnpaid = false;
  }

  setSuccessModalDelete(bool: boolean) {
    this.successModalDelete = bool;
  }

  isDeleteCargoItem() {
    for (const sttDetail of this.itemToDelete.sttDetails) {
      this.sttNumberToDelete = sttDetail.sttNumber;
      this.onValidateDeleteSttNumber(sttDetail.sttNumber);
    }
    this.actionModalDelete(false);
    this.setSuccessModalDelete(true);
    this.isUnpaid = false;

    this.deleteDimensionPerKoliData();
  }

  // role account user
  get roleAccount() {
    return (
      (this.dataProfile.account_type === "partner"
        ? this.dataProfile.account_type_detail.type
        : this.dataProfile.account_type) || "internal"
    );
  }

  stringDecimalToDecimal(value: string | number) {
    return parseFloat(`${value}`.replace(",", "."));
  }

  get isInternal() {
    return this.dataProfile.account_type === "internal";
  }

  withPrint = false;
  withPrintLabel = false;
  countSuccess = 0;
  countFailed = 0;
  async onSave(): Promise<void> {
    this.handleConfirmationSave(false);
    let payload: any = {
      cargoNo: this.detailData.cargoNumber,
      actualTotalGrossWeight: this.actualCargoGrossWeightPayload,
      actualTotalVolumeWeight: this.actualCargoVolumeWeightPayload,
      bagOrStt: this.sttResult?.map(
        item =>
          new EditCargoBagOrStt(item.baggingNumber, item.sttNumber, item.action, item.isScanByBag)
      ),
      cargoActualPiece: Number(this.formEdit.actualTotalSTTPieces),
      actualDimension: this.formEdit.actualDimension,
      dimensions: this.mappingDetailPieces,
      photoProof: this.photoProof,
      cargoTotalEstimateGrossWeight: CargoController.totalNewCalculationGrossWeights,
      cargoTotalEstimateVolumeWeight: CargoController.totalNewCalculationVolumeWeights,
      cargoTotalChargeableWeight: this.totalSttChargeableWeight,
      cargoTotalCustomChargeableWeight: this.actualChargeableWeight,
      cargoTotalEstimateChargeableWeight: this.chargeableWeight,
      isNewCalculation:
        this.detailData.isUseNewCalculation ||
        flags.feature_hide_dimension_koli.isEnabled()
    };

    // set payload when stt is empty
    if(this.isSttEmpty) {
      Object.assign(payload, {
        actualTotalGrossWeight: 0,
        actualTotalVolumeWeight: 0,
        cargoActualPiece: 0,
        actualDimension: new DimensionData({
          length: 30,
          width: 20,
          height: 10
        })
      })
    }

    payload = this.isInternal
      ? { ...payload, partnerId: this.detailData.partnerId }
      : payload;
    const resp = await CargoController?.onEditCargo(payload);
    this.onEditResponse(resp);
    this.handleConfirmationSave(false);
  }
  onEditResponse(resp: any) {
    if (resp) {
      CargoController.resetScanFailedList();

      if (resp.totalSttFailed > 0 && resp.totalSttSuccess === 0) {
        this.countFailed = resp.totalSttFailed;
        this.setFailed(true);
        CargoController.setSttFailed(resp.listSttFailed);
      } else if (resp.totalSttFailed > 0 && resp.totalSttSuccess > 0) {
        this.countFailed = resp.totalSttFailed;
        this.countSuccess = resp.totalSttSuccess;
        this.isPartial = true;
        CargoController.setSttFailed(resp.listSttFailed);
        this.onPrint();
      } else {
        CargoController.setOpenSuccess(true);
        this.onPrint();
      }

      // this.sttResult.splice(0, this.sttResult?.length);
    }
  }
  onPrint() {
    const refs: any = this.$refs;

    if (this.withPrint) {
      refs.print.printManifestV2(CargoController.cargoIdToGeneratePdf);
    }
    if (this.withPrintLabel) {
      refs.print.printData(CargoController.cargoIdToGeneratePdf, "label");
    }
  }

  formatDate(date: any) {
    date = new Date(date);
    return formatDateWithoutTime(date);
  }

  formatTimeNumber(date: any) {
    date = new Date(date);
    return formatTimeNumber(date).substring(0, 5);
  }

  numberOnly(value: string) {
    return value
      .replace(/[^0-9,.]+/, "")
      .replace(/\.+/g, ",")
      .replace(/,(.+),/g, ",$1");
  }

  formatNoDecimal(value: string) {
    const valueNumberOnly = this.numberOnly(value);
    return formatInputNoDecimal(valueNumberOnly);
  }

  formatFloat(value: string) {
    return formatInputDecimalOnly2Digits(value);
  }

  formatDimension(value: string) {
    return formatInputNoDecimal(value);
  }

  formatValue(value: string, type: string) {
    if (checkValueOnBlurInput(value) === "withoutComma") {
      const newValue = Number(value).toFixed(2).replace(".", ",");
      if (type === "grossWeight") {
        this.detailData.totalActualCargoGrossWeight = newValue;
      } else {
        this.detailData.totalActualCargoVolumeWeight = newValue;
      }
    } else if (checkValueOnBlurInput(value) === "oneValueAfterComma") {
      if (type === "grossWeight") {
        this.detailData.totalActualCargoGrossWeight = value + "0";
      } else {
        this.detailData.totalActualCargoVolumeWeight = value + "0";
      }
    } else if (checkValueOnBlurInput(value) === "minimumValue") {
      const newValueMinimum = value.split(",")[0];
      if (type === "grossWeight") {
        this.detailData.totalActualCargoGrossWeight = newValueMinimum + ",10";
      } else {
        this.detailData.totalActualCargoVolumeWeight = newValueMinimum + ",10";
      }
    }
  }

  createAndPrint(withPrint: boolean, label = false) {
    const refs: any = this.$refs;
    refs.op?.hide();
    this.withPrint = withPrint;
    this.withPrintLabel = label;
    this.handleConfirmationSave(true);
  }

  // handle route leave and modal
  // navigation
  get openSuccess(): boolean {
    return CargoController.isOpenSuccess;
  }
  setOpenSuccess(value: boolean) {
    CargoController.setOpenSuccess(value);
  }

  // failed for create
  get isFailed(): boolean {
    return CargoController.isFailed;
  }
  setFailed(value: boolean) {
    CargoController.setFailed(value);
  }

  openConfirmationLeave = false;
  openConfirmationSave = false;
  answer = false;
  newPath = "";
  handleConfirmationLeave(value: boolean) {
    this.openConfirmationLeave = value;
  }
  handleConfirmationSave(value: boolean) {
    this.openConfirmationSave = value;
  }
  goBack() {
    this.$router.push(`${this.$route.matched[0].path}/${this.id}`);
  }
  onOpenClosePage(to: any) {
    this.handleConfirmationLeave(true);
    this.newPath = to.path;
  }
  handlerClose() {
    this.handleConfirmationLeave(false);
    this.answer = true;
    this.$router.push(this.newPath);
    CargoController.setDimensionPerKoliDataEdit(
      new DimensionPerKoliData({
        totalPieces: 0,
        dimensionPieces: []
      })
    );
    this.onResetCargoFailedScanFromStorage();
  }
  handlerCancelClose() {
    this.answer = false;
    this.handleConfirmationLeave(false);
  }
  onCloseSuccess() {
    this.setOpenSuccess(false);
    this.answer = true;
    this.goBack();
    CargoController.setDimensionPerKoliDataEdit(
      new DimensionPerKoliData({
        totalPieces: 0,
        dimensionPieces: []
      })
    );
    this.onResetCargoFailedScanFromStorage();
  }

  volumeWeightCalculate(dimension: {
    length: number;
    width: number;
    height: number;
  }): number {
    const divider = getConfigDimensionDivider(this.detailData.cargoType);
    const volumeWeight = convertDecimalWithComma(
      (dimension.length * dimension.width * dimension.height) /
        divider,
      2
    ).toString().replace(",", ".");
    return Number(volumeWeight !== 0 ? volumeWeight : 0);
  }


  get isAccountForeign() {
    return AccountController.accountData.accountIsForeign;
  }

  get dimensionDividerPlane() {
    return CargoController.dimensionDivider;
  }

  get showEditDimensiPerKoliV1() {
    return flags.feature_hide_dimension_koli.isEnabled();
  }

  get showNewDimensionPerKoli() {
    return (
      this.detailData.cargoType === "plane" &&
      this.detailData.isPlaneManual === false && 
      this.detailData.cargoDimensionCustom?.[0]?.sttOrBag
    );
  }

  get isHaveBeenSubmitDetailPieces() {
    return CargoController.isHaveBeenSubmitDetailPieces;
  }

  get formDetailPieces() {
    return CargoController.formDetailPieces;
  }

  mappingDimensionPerKoli() {
    const updatedDimensionPerKoli = this.detailData.cargoDimensionCustom.map(
      (item: any) =>
        new DimensionPerKoliDetail({
          sttOrBag: item.sttOrBag,
          sttPieceLength: item.length,
          sttPieceWidth: item.width,
          sttPieceHeight: item.height,
          sttPieceGrossWeight: item.grossWeight,
          sttPieceVolumeWeight: this.volumeWeightCalculate({
            length: item.length,
            width: item.width,
            height: item.height
          })
        })
    );

    // Set the updated dimension per koli data to CargoController
    CargoController.setDimensionPerKoliDataEdit(
      new DimensionPerKoliData({
        dimensionPieces: updatedDimensionPerKoli
      })
    );
  }

get mappingDetailPieces() {
    if (!this.showEditDimensiPerKoliV1 && this.showNewDimensionPerKoli) {
      return CargoController.dimensionPerKoliDataEdit.dimensionPieces.map(
        (item: DimensionPerKoliDetail) => ({
          // eslint-disable-next-line @typescript-eslint/camelcase
          stt_or_bag: item.sttOrBag,
          pieces: item.totalPieces,
          length: item.sttPieceLength,
          width: item.sttPieceWidth,
          height: item.sttPieceHeight,
          // eslint-disable-next-line @typescript-eslint/camelcase
          gross_weight: item.sttPieceGrossWeight,
          // eslint-disable-next-line @typescript-eslint/camelcase
          volume_weight: item.sttPieceVolumeWeight
        })
      );
    } else {
      return [{
        // eslint-disable-next-line @typescript-eslint/camelcase
        pieces: Number(this.detailData.cargoActualPiece),
        length: this.formEdit.actualDimension.length,
        width: this.formEdit.actualDimension.width,
        height: this.formEdit.actualDimension.height,
        // eslint-disable-next-line @typescript-eslint/camelcase
        gross_weight: this.actualCargoGrossWeightPayload,
        // eslint-disable-next-line @typescript-eslint/camelcase
        volume_weight: this.actualCargoVolumeWeightPayload
      }];
    }
  }

  
    hasBagDimensions(bag: any): boolean {
    return !!(
      bag?.bagCustomLength &&
      bag?.bagCustomWidth &&
      bag?.bagCustomHeight
    );
  }
  createBagDimensionDetail(item: any): DimensionPerKoliDetail {
    return new DimensionPerKoliDetail({
      sttOrBag: this.getSttOrBag(item),
      sttPieceGrossWeight: this.getGrossWeight(item),
      sttPieceVolumeWeight: this.getVolumeWeight(item),
      sttPieceLength: this.getLength(item),
      sttPieceWidth: this.getWidth(item),
      sttPieceHeight: this.getHeight(item)
    });
  }

  getSttOrBag(item: any): string {
    return item.baggingVendorNo || item.baggingNumber;
  }

  getGrossWeight(item: any): number {
    return item.bagData?.bagCustomGrossWeight;
  }

  getVolumeWeight(item: any): number {
    return this.calculateVolumeWeight(
      item.bagData?.bagCustomLength,
      item.bagData?.bagCustomWidth,
      item.bagData?.bagCustomHeight
    );
  }

  getLength(item: any): number {
    return item.bagData?.bagCustomLength;
  }

  getWidth(item: any): number {
    return item.bagData?.bagCustomWidth;
  }

  getHeight(item: any): number {
    return item.bagData?.bagCustomHeight;
  }
  createPieceDimensionDetails(item: any) {
    return item?.sttPieces?.length
      ? item.sttPieces.map(
          (piece: CargoDetailSttPiece, index: number) =>
            new DimensionPerKoliDetail({
              sttOrBag: `${item.sttNumber} #${index + 1}`,
              sttPieceGrossWeight: piece.sttPieceGrossWeight,
              sttPieceVolumeWeight: this.calculateVolumeWeight(
                piece.sttPieceLength,
                piece.sttPieceWidth,
                piece.sttPieceHeight
              ),
              sttPieceLength: piece.sttPieceLength,
              sttPieceWidth: piece.sttPieceWidth,
              sttPieceHeight: piece.sttPieceHeight
            })
        )
      : [];
  }
  calculateVolumeWeight(length: number, width: number, height: number): number {
    const divider = getConfigDimensionDivider(this.detailData.cargoType);
    return (
      (length * width * height) / divider
    );
  }

  get actualCargoVolumeWeightPayload() {
    return this.getActualCargoWeight(
      CargoController.dimensionPerKoliDataEdit.actualVolumeWeight,
      this.formEdit.actualTotalCargoVolumeWeight
    );
  }

  get actualCargoGrossWeightPayload() {
    return this.getActualCargoWeight(
      CargoController.dimensionPerKoliDataEdit.actualGrossWeight,
      this.formEdit.actualTotalCargoGrossWeight
    );
  }

  get isValidDimension(): boolean {
    return CargoController.dimensionPerKoliDataEdit.dimensionPieces.every(
      e => e.sttOrBag
    );
  }

  get isPlaneAuto() {
    return this.detailData.cargoType === "plane";
  }

  private getActualCargoWeight(dimensionWeight: number, totalWeight: string) {
    const dimensionsPlaneAuto =
      !flags.feature_hide_dimension_koli.isEnabled() &&
      this.isValidDimension &&
      this.isPlaneAuto;

    return dimensionsPlaneAuto
      ? dimensionWeight
      : commaDecimalToDecimal(totalWeight);
  }

  deleteDimensionPerKoliData() {
    CargoController.setIsSttUpdated(CargoController.isDimensionSaved);

    const {
      sttNumber,
      baggingNumber,
      baggingVendorNo,
      baggingVendorNumber
    } = this.itemToDelete;

    const newDimensionData = CargoController.dimensionPerKoliDataEdit.dimensionPieces.filter(
      (item) =>
        !(
          (sttNumber && item.sttOrBag.includes(sttNumber)) ||
          (baggingNumber && item.sttOrBag.includes(baggingNumber)) ||
          (baggingVendorNo && item.sttOrBag.includes(baggingVendorNo)) ||
          (baggingVendorNumber && item.sttOrBag.includes(baggingVendorNumber))
        )
    );

    CargoController.setDimensionPerKoliDataEdit(
      new DimensionPerKoliData({
        totalPieces: newDimensionData.length,
        dimensionPieces: newDimensionData
      })
    );
  }

  async onUploadAdjustmentWeight(params: UploadMultiple) {
    if (!params.file) return;

    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    try {
      const fileLink = await BookingController.uploadHydraFile(
        new UploadHydraFileRequest({
          attachFile: params.file,
          folderPath: "stt/"
        })
      );
      this.photoProof[params.index] = fileLink.data;
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, this.$t("bookingShipment.error.uploadPhoto"))
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  async onRemoveAdjustmentWeight(index: number) {
    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    try {
      const res = await BookingController.deleteHydraFile(
        new DeleteHydraFileRequest({
          attachFiles: [this.photoProof[index]]
        })
      );
      const statusDel = res.data[this.photoProof[index]];

      if (statusDel) {
        this.photoProof[index] = "";
      }
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, "Gagal menghapus Foto ke storage!")
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  resetUploadPhotoCondition() {
    this.isGrossWeightDiff = false;
    this.openAdjustmentWeight = true;
    this.isFirstLanding = true;
    this.isGrossWeightChanged = false;
    this.photoProof = [];
    this.tempGrossWeight = 0;
    this.isTempGrossWeightSet = false;
  }

  private parseNumber(value: string) {
    if (typeof value === "number") return value;
    return value ? Number(value.replace(",", ".")) : 0;
  }

  isDimensionChanged = false;
  isEditFirstLanding = true;

  get sttCalculation() {
    return {
      grossWeight: this.totalGrossWeight,
      volumeWeight: this.totalVolumeWeight
    };
  }
  get chargeableWeight() {
    return Math.max(
      1,
      CargoController.totalNewCalculationGrossWeights,
      CargoController.totalNewCalculationVolumeWeights
    );
  }
  get actualChargeableWeight() {
    return Math.max(
      1,
      this.parseNumber(this.formEdit.actualTotalCargoGrossWeight),
      Math.round(this.parseNumber(this.formEdit.actualTotalCargoVolumeWeight))
    );
  }
  get totalSttChargeableWeight() {
    return CargoController.totalSttChargeableWeight;
  }
  get isErrorChargeableWeight() {
    const isError = !this.isEditFirstLanding && this.actualChargeableWeight >= this.chargeableWeight + 1;
    if (!isError) this.photoProof = [];
    return isError;
  }

  get isShowUploadPhotoSection() {
    return this.isValidationAdjustWeightProofPhotoEnable && this.isErrorChargeableWeight;
  }
}
</script>
