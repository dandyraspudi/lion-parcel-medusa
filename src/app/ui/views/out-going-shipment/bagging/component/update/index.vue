<template>
  <DetailLayout
    :onBack="goBack"
    :title="$t('Ubah Bagging')"
    :vertical-separator="false"
    fullPage
    is-floating-action
  >
    <template #top-right>
      <div class="flex items-center gap-5">
        <div class="flex flex-col gap-x-4">
          <LpButton
            @click="(e) => !isFormValid && togglePanel(e)"
            :icon="
              $refs.op?.visible ? 'chevron-up-white' : 'chevron-down-white'
            "
            :title="$t('Process')"
            textColor="white"
            class="whitespace-no-wrap"
            :disabled="isFormValid"
          />
          <OverlayPanel ref="op" appendTo="body" style="width: auto">
            <LpButton
              class="w-60"
              @click="createAndPrint(false)"
              flat
              dense
              iconLeft="bagging"
              :title="$t('bagging.editBagging')"
            />
            <hr />
            <LpButton
              class="w-full"
              @click="createAndPrint(true)"
              flat
              dense
              iconLeft="printer"
              :title="$t('bagging.editBaggingAndPrint')"
            />
          </OverlayPanel>
        </div>
      </div>
    </template>
    <template #data>
      <div class="grid grid-cols-6 gap-6">
        <DataWrapper :label="$t('Kota Tujuan')" class="col-span-2">
          <lp-input
            v-model="detailData.destinationCity"
            placeholder="-"
            disabled
          />
        </DataWrapper>
      </div>
      <div class="grid gap-6 grid-cols-3 items-end">
        <DataWrapper :label="$t('No. STT')">
          <LpInput
            ref="inputStt"
            @change="isUnpaid = false"
            :isErrorIconInput="false"
            :isErrorIconCaption="false"
            @enter="addScanSttNumber"
            :error="errorSttNumber !== '' || isUnpaid"
            :errorCaption="
              isUnpaid
                ? $t(
                    'Terjadi kelebihan berat sehingga status tidak dapat diupdate ke Bagging.'
                  )
                : $t(errorSttNumber)
            "
            sizeInput="24px"
            :bold="!!form.sttNumber"
            :labelStacked="$t('Contoh: 99LP1234567890123')"
            v-model="form.sttNumber"
            :placeholder="$t('Masukan No. STT/Shipment/Bag')"
          />
        </DataWrapper>
        <LpButton
          @click="addSttNumber"
          :customClass="
            `px-12 py-2.5 ${
              errorSttNumber !== '' || isUnpaid ? 'mb-7' : 'mb-3'
            }`
          "
          :title="$t('Tambah')"
          textColor="white"
          :disabled="isDisableAddSttPieces"
        />
        <ScanFailedCard v-if="scanFailedList.length" :data="scanFailedList" />
      </div>
      <div class="py-3">
        <hr />
      </div>
      <!-- <div class="flex items-end justify-between">
        <div class="flex gap-x-16">
          <div class="space-y-2" style="width: 15%">
            <div class="font-semibold text-black-lp-300">
              {{ $t("Berat Kotor Bag") }}<span class="text-red-lp-100">*</span>
            </div>
            <div style="margin-top: 1px;">
              <lp-input
                @blur="onBlurWeight"
                :isErrorIconInput="false"
                suffix="Kg"
                v-model="form.weight"
                :format="numberOnly"
                :error="isErrorGrossWeight"
                :errorCaption="$t('Berat kotor bag wajib diisi')"
              />
            </div>
          </div>
          <div class="space-y-2 w-3/12">
            <div class="font-semibold text-black-lp-300">
              {{ $t("Dimensi Bag")
              }}<span class="text-gray-lp-600 opacity-50 ml-1">{{
                $t("(P x L x T)")
              }}</span
              ><span class="text-red-lp-100">*</span>
            </div>
            <InputDimension
              v-model:length="form.length"
              v-model:width="form.width"
              v-model:height="form.height"
              @change="onChangeDimension"
              :format="formatNoDecimal"
              :withIcon="false"
              :error="isErrorDimension"
              :errorCaption="$t('Dimensi wajib diisi')"
            />
          </div>
          <div class="space-y-2">
            <div class="font-semibold text-black-lp-300">
              {{ $t("Bag Volume Weight") }}
            </div>
            <div class="font-semibold text-20px text-red-lp-300 pt-2 xxl:pt-3">
              {{ isValueDecimal(Math.ceil(detailData.totalBagVolumeWeight)) }}
              Kg
            </div>
          </div>
          <div class="space-y-2">
            <div class="font-semibold text-black-lp-300">
              {{ $t("Bag Chargeable Weight") }}
            </div>
            <div class="font-semibold text-20px text-red-lp-300 pt-2 xxl:pt-3">
              {{
                isValueDecimal(
                  Math.ceil(
                    Number(
                      totalBagChargeableWeight.toString().replace(",", ".")
                    )
                  )
                )
              }}
              Kg
            </div>
          </div>
        </div>
      </div>

      <div class="py-3">
        <hr />
      </div>
      <div class="flex items-end justify-between">
        <div class="flex gap-x-16">
          <div class="space-y-2">
            <div class="font-semibold text-black-lp-300">
              {{ $t("Total STT") }}
            </div>
            <div class="font-semibold text-20px text-red-lp-300">
              {{ totalStt }}
            </div>
          </div>
          <div class="space-y-2">
            <div class="font-semibold text-black-lp-300">
              {{ $t("Total Koli") }}
            </div>
            <div class="font-semibold text-20px text-red-lp-300">
              {{ totalPieces }}
            </div>
          </div>
          <div class="space-y-2">
            <div class="font-semibold text-black-lp-300">
              {{ $t("Total Berat Kotor") }}
            </div>
            <div class="font-semibold text-20px text-red-lp-300">
              {{ isValueDecimal(Math.ceil(totalGrossWeight)) }} Kg
            </div>
          </div>
          <div class="space-y-2">
            <div class="font-semibold text-black-lp-300">
              {{ $t("Total Volume Weight") }}
            </div>
            <div class="font-semibold text-20px text-red-lp-300">
              {{ isValueDecimal(Math.ceil(totalVolumeWeight)) }} Kg
            </div>
          </div>
          <div class="space-y-2">
            <div class="font-semibold text-black-lp-300">
              Dangerous Goods
            </div>
            <div class="font-semibold text-20px text-red-lp-300">
              {{ totalDangerousGoods || 0 }}
            </div>
          </div>
        </div>
        <div class="flex gap-x-4">
          <LpButton
            outline
            iconLeft="delete"
            :title="$t('Hapus')"
            @click="onShowDelete"
            textColor="red-lp-300"
          />
        </div>
      </div> -->

      <!-- new section stt detail -->
      <div>
        <!-- flex items-start justify-between -->
        <div
          class="grid grid-cols-5 gap-5 py-3 px-5 bg-gray-lp-1000 border border-gray-lp-1400"
          style="border-radius: 20px 20px 0 0;"
        >
          <div>
            <div class="text-gray-lp-300">
              {{ $t("Total STT (koli)") }}
            </div>
            <div class="font-semibold text-20px">
              {{ `${totalStt}` }}
              <span class="font-normal">
                {{ `(${totalPieces || 0})` }}
              </span>
            </div>
          </div>
          <div>
            <div class="text-gray-lp-300">
              {{ $t("STT DG") }}
            </div>
            <div class="font-semibold text-20px">
              {{ totalDangerousGoods || 0 }}
            </div>
          </div>
          <div>
            <div class="text-gray-lp-300">
              {{ $t("Total berat kotor STT") }}
            </div>
            <div class="font-semibold text-20px">
                {{ isValueDecimal(convertTotalKg(detailData.sttResult.reduce((sum, item) => sum + item.sttGrossWeight, 0))) }} kg
            </div>
          </div>
          <div>
            <div class="text-gray-lp-300">
              {{ $t("Total berat volume STT") }}
            </div>
            <div class="font-semibold text-20px">
                  {{ isValueDecimal(convertTotalKg(detailData.sttResult.reduce((sum, item) => sum + item.sttVolumeWeight, 0))) }} kg
            </div>
          </div>
          <div>
            <div class="text-gray-lp-300">
              {{ $t("Total Chargeable weight STT") }}
            </div>
            <div
              class="font-semibold text-20px text-blue-lp-70 text-blue-lp-700"
            >
              {{ sttChargeableWeight }} kg
              
            </div>
          </div>
        </div>
        <div
          class="grid grid-cols-5 items-stretch gap-5 py-3 px-5 border border-gray-lp-1400"
          style="border-radius: 0 0 20px 20px;"
        >
          <div>
            <div class="text-gray-lp-300">
              {{ $t("Berat Kotor Bag") }}<span class="text-red-lp-100">*</span>
            </div>
            <div style="margin-top: 1px;">
              <lp-input
                @change="onBlurWeight"
                :isErrorIconInput="false"
                suffix="Kg"
                v-model="form.weight"
                :format="numberOnly"
                :error="isErrorGrossWeight"
                @blur="onBlurGrossWeight"
                :errorCaption="$t('Berat kotor bag wajib diisi')"
              />
            </div>
          </div>
          <div class="col-span-2">
            <div class="text-gray-lp-300 mb-2">
              {{ $t("Dimensi Bag") }}
              <span class="text-gray-lp-500 font-normal"
                >&nbsp;{{ $t("(P x L x T)") }}</span
              ><span class="text-red-lp-100">*</span>
            </div>
            <InputDimension
              v-model:length="form.length"
              v-model:width="form.width"
              v-model:height="form.height"
              :withIcon="false"
              :error="isErrorDimension"
              :errorCaption="$t('Dimensi wajib diisi')"
              :format="formatNoDecimal"
              @input="changeDimension"
            />
            <div
              v-if="isDimensionChange"
              class="text-blue-lp-700 mt-2 flex items-center gap-1"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M7.43165 2.78909C8.12015 1.56509 9.88145 1.56509 10.5691 2.78909L15.5911 11.7171C16.2661 12.9177 15.3994 14.3991 14.0233 14.3991H3.97835C2.60135 14.3991 1.73465 12.9177 2.40965 11.7171L7.43165 2.78909ZM9.90035 11.7C9.90035 11.9387 9.80553 12.1676 9.63675 12.3364C9.46797 12.5052 9.23905 12.6 9.00035 12.6C8.76166 12.6 8.53274 12.5052 8.36396 12.3364C8.19517 12.1676 8.10035 11.9387 8.10035 11.7C8.10035 11.4613 8.19517 11.2324 8.36396 11.0636C8.53274 10.8948 8.76166 10.8 9.00035 10.8C9.23905 10.8 9.46797 10.8948 9.63675 11.0636C9.80553 11.2324 9.90035 11.4613 9.90035 11.7ZM9.00035 4.49999C8.76166 4.49999 8.53274 4.59482 8.36396 4.7636C8.19517 4.93238 8.10035 5.1613 8.10035 5.39999V8.09999C8.10035 8.33869 8.19517 8.56761 8.36396 8.73639C8.53274 8.90517 8.76166 8.99999 9.00035 8.99999C9.23905 8.99999 9.46797 8.90517 9.63675 8.73639C9.80553 8.56761 9.90035 8.33869 9.90035 8.09999V5.39999C9.90035 5.1613 9.80553 4.93238 9.63675 4.7636C9.46797 4.59482 9.23905 4.49999 9.00035 4.49999Z"
                  fill="#2468F6"
                />
              </svg>
              <span>
                Edit jika dimensi berubah
              </span>
            </div>
          </div>
          <div>
            <div class="text-gray-lp-300">
              {{ $t("Berat volume bag") }}
            </div>
            <div class="font-semibold text-20px mt-2">
            {{ weightVolumeBag }} kg
            </div>
          </div>
          <div>
            <div class="text-gray-lp-300">
              {{ $t("Chargeable weight bag") }}
            </div>
            <div
              :class="
                `font-semibold text-20px mt-2 ${
                  bagWeightOverSttWeight &&
                  isValidationPhotoProofHasPermission &&
                  (!isFirstLanding ||
                    !isFirstLandingUploadPhotoAdjustWeightValid)
                    ? 'text-red-lp-100'
                    : 'text-blue-lp-700'
                }`
              "
            >
              {{
                totalBagChargeableWeight
              }}
              kg
            </div>
            <div v-if="bagWeightOverSttWeight && isValidationPhotoProofHasPermission && (!isFirstLanding || !isFirstLandingUploadPhotoAdjustWeightValid)" class="text-red-lp-100">
              Berat bag melebihi berat STT.
            </div>
          </div>
        </div>
      </div>

      <!-- section upload photo weight adjustment -->
      <div v-if="isValidationAdjustWeightProofPhotoEnable">
        <SectionUploadPhotoForWeightAdjusment
          :marginBottom="false"
          :defaultOpened="true"
          v-model="detailData.photoProof"
          v-model:showViewAdjustment="openAdjustmentWeight"
          @onUploadImage="onUploadAdjustmentWeight"
          @onDeleteImage="onRemoveAdjustmentWeight"
          @showViewAdjustment="openAdjustmentWeight = !openAdjustmentWeight"
        />
      </div>

      <div class="relative">
        <TableV2
          :data="detailData.sttResult"
          :columns="columns"
          isRightFreeze
          :totalColumnFreeze="1"
          :borderTop="false"
          :pagination="pagination"
          :is-hard-pagination="true"
          :is-quick-search="true"
          :is-sorting="true"
          pagination-style="v2"
        />
      </div>
    </template>
  </DetailLayout>

  <!-- Close Page -->
  <Modal
    v-show="openConfirmationLeave"
    :onSubmit="handlerClose"
    :onClose="handlerCancelClose"
    :title="$t('Yakin ingin keluar?')"
    :message="
      $t(
        'Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini.'
      )
    "
    image="are-you-sure"
    :textSuccess="$t('Keluar')"
    :textCancel="$t('Kembali')"
    class="px-8"
  />

  <!-- Save Data -->
  <Modal
    v-show="openConfirmationSave"
    :onSubmit="onShowLoadingSave"
    :onClose="handleConfirmationSave"
    :title="$t('bagging.baggingConfirmationEditTitle')"
    :message="
      $t('bagging.baggingConfirmationEditSub', {
        bagNo: detailData.bagVendorNo
          ? detailData.bagVendorNo
          : detailData.bagNumber
      })
    "
    image="are-you-sure"
    :textSuccess="$t('Simpan')"
    :textCancel="$t('Batal')"
    class="px-8"
  />

  <!-- Modal Popup Notification -->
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
        class="flex-col grid col-gap-2 grid-cols-10 justify-center w-full mt-2"
      >
        <div class="col-span-3"></div>
        <div class="col-span-4 space-y-1">
          <div v-show="isPartial" class="flex flex-row space-x-2 items-center">
            <img
              src="@/app/ui/assets/svg/check-circle.svg"
              class="w-5"
              alt="check-circle"
            />
            <div class="text-12px text-black-lp-300">
              {{ countSuccess }}{{ $t("No. STT Sukses") }}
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
              {{ countFailed }} {{ $t("No. STT Gagal") }}
            </div>
          </div>
        </div>
      </div>
    </template>
  </Modal>

  <!-- Notification -->
  <Notification
    :titleMessageError="
      isErrorBagging
        ? $t('No. STT tidak dapat di booking bagging')
        : $t('STT number cannot be updated')
    "
    :data="detailSttNotification"
    v-model="notification"
    :status="isAlertUnpaid ? 'error' : 'success'"
    :messageError="messageErrorNotification"
    @close="onCloseNotification"
  />

  <!-- Remove Stt No -->
  <Dialog
    v-model="showDeleteSttNumber"
    :persistent="true"
    :onReset="onCloseDelete"
  >
    <div class="flex flex-row">
      <img
        :src="
          require(`@/app/ui/assets/svg/${
            sttNumberSuccessDelete ? 'delete-success' : 'delete-confirm'
          }.svg`)
        "
        class="w-40 mr-12"
        alt="delete"
      />
      <div class="flex flex-col space-y-3">
        <div class="text-20px font-semibold text-black-lp-200">
          {{ $t("Hapus Barang") }}
        </div>
        <div class="space-y-1">
          <div
            class="text-12px xxl:text-14px text-gray-lp-600 pr-12"
            v-sanitize-html="
              $t(
                'Masukan No. STT atau Scan Barcode/QR Code untuk<br />barang yang ingin dihapus dari daftar Bagging.'
              )
            "
          />
          <LpInput
            ref="deleteStt"
            :error="errorSttNumberDelete !== ''"
            :errorCaption="errorSttNumberDelete"
            v-model="sttNumberToDelete"
            @enter="onDeleteSttNumber"
          />
        </div>
        <div v-if="sttNumberDeletedPresent.length > 0" class="space-y-2">
          <div class="text-gray-lp-600 text-12px xxl:text-14px">
            {{ $t("Terhapus") }}
          </div>
          <div
            class="flex flex-row"
            v-for="item of sttNumberDeletedPresent"
            :key="item"
          >
            <img
              src="@/app/ui/assets/svg/check-circle.svg"
              class="w-5 mr-2"
              alt="check-circle"
            />
            <div class="text-gray-lp-300 text-12px xxl:text-14px">
              {{ item }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="flex justify-end space-x-3">
      <LpButton
        @click="onCloseDelete"
        customClass="px-10 py-2"
        textColor="red-lp-100"
        outline
        :title="$t('Batal')"
        class="mt-10"
      />
      <LpButton
        :disabled="sttNumberToDelete === ''"
        @click="onDeleteSttNumber"
        customClass="px-10 py-2"
        textColor="white"
        :title="$t('Hapus')"
        class="mt-10"
      />
    </div>
  </Dialog>

  <!-- Dangerous Goods Popup -->
  <Dialog v-model="alertDangerousGoods" :header="false">
    <div class="flex flex-col items-center gap-4" style="width: 400px;">
      <div class="flex flex-col justify-center items-center gap-4">
        <img
          src="@/app/ui/assets/svg/sti-reverse-scan/icon-dangerous-goods.svg"
          width="140"
          alt="dangerous-goods-icon"
        />
        <img
          src="@/app/ui/assets/svg/sti-reverse-scan/icon-dangerous-goods-text.svg"
          alt="dangerous-goods-text"
        />
      </div>
      <div class="text-sm font-semibold text-gray-lp-300">
        Berhasil menambahkan no. STT!
      </div>
      <div class="w-full flex flex-col gap-2 text-sm text-gray-lp-300">
        <div class="flex flex-row justify-between">
          <div>No. STT</div>
          <div class="font-semibold">{{ detailSttNotification.sttNumber }}</div>
        </div>
        <div class="flex flex-row justify-between">
          <div>Kota tujuan</div>
          <div class="font-semibold">
            {{ detailSttNotification.cityId }} -
            {{ detailSttNotification.cityName }}
          </div>
        </div>
        <div class="flex flex-row justify-between">
          <div>Jenis pengiriman</div>
          <div class="font-semibold">{{ detailSttNotification.product }}</div>
        </div>
        <div class="flex flex-row justify-between">
          <div>Packing Kayu</div>
          <div class="font-semibold">
            {{ detailSttNotification.woodpacking ? "YA" : "Tidak" }}
          </div>
        </div>
        <div class="flex flex-row justify-between">
          <div>Komoditas</div>
          <div class="font-semibold">{{ detailSttNotification.commodity }}</div>
        </div>
        <div class="flex flex-row justify-between">
          <div>Total Koli</div>
          <div class="font-semibold">
            {{ detailSttNotification.totalPieces }}
          </div>
        </div>
        <div class="flex flex-row justify-between">
          <div>Biaya COD</div>
          <div class="font-semibold">
            {{
              detailSttNotification.codAmount
                ? formatPrice(detailSttNotification.codAmount)
                : "-"
            }}
          </div>
        </div>
      </div>
      <div class="w-full flex flex-row pb-3">
        <LpButton
          title="Oke"
          textColor="white"
          isWidthFull
          @click="onConfirmDangerousGoods"
          @enter="onConfirmDangerousGoods"
        />
      </div>
    </div>
  </Dialog>

  <!-- Buat Logo -->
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
import OverlayPanel from "primevue/overlaypanel";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { capitalize } from "vue";
import InputDimension from "@/app/ui/components/input-dimension/index.vue";
import InputAdornment from "@/app/ui/components/input-adornment/index.vue";
import debounce from "lodash/debounce";
import { AccountEntities } from "@/domain/entities/Account";
import { BaggingController } from "@/app/ui/controllers/BaggingController";
import {
  convertDecimal,
  convertDecimalWithComma,
  formatPrice
} from "@/app/infrastructures/misc/Utils";
import Print from "../../modules/print.vue";
import {
  BaggingData,
  SttResult,
  ResponseUpdate,
  SttNumberDetail,
  BaggingScanFailed
} from "@/domain/entities/Bagging";
import { LocationController } from "@/app/ui/controllers/LocationController";
import DownloadCsv from "@/app/ui/views/out-going-shipment/out-going-mixin";
import { playNotification } from "@/app/infrastructures/misc/UtilsAudio";
import { TrackingController } from "@/app/ui/controllers/TrackingController";
import isFormatLiloBag from "@/app/infrastructures/misc/common-library/isFormatLiloBag";
import { formatInputNoDecimal } from "@/app/infrastructures/misc/common-library/FormatInputNoDecimal";
import ScanFailedCard from "../../component/scan-failed-card/index.vue";
import SectionUploadPhotoForWeightAdjusment from "../section-upload-photo-for-weight-adjustment/index.vue";
import { UploadMultiple } from "@/domain/entities/MainApp";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { DeleteHydraFileRequest, UploadHydraFileRequest } from "@/data/payload/api/BookingRequest";
import { flags } from "@/feature-flags";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { FlagsPermissionBagging } from "@/feature-flags/flags-permission-bagging";

@Options({
  components: {
    DetailLayout,
    OverlayPanel,
    InputDimension,
    InputAdornment,
    Print,
    ScanFailedCard,
    SectionUploadPhotoForWeightAdjusment
  },
  watch: {
    'form.weight'(newVal: string) {
      const weight = Number(newVal?.replace(",", "."));
      const length = Number(this.form.length);
      const width = Number(this.form.width);

      if (isNaN(weight) || isNaN(length) || isNaN(width) || length === 0 || width === 0) {
        this.form.height = 0;
        return;
      }

      const result = (weight * this.dimensionDivider) / (length * width);
      const decimalPart = result - Math.floor(result);

      let finalHeight;

      if (decimalPart > 0) {
        finalHeight = Math.floor(result);
        if (finalHeight === 0) finalHeight = 1;
      } else {
        finalHeight = result;
      }

      if (!this.isFirstLanding) {
      this.form.height = finalHeight;
      }
      this.recalculateHeight();
    this.updateTotalBagVolumeWeight();
    },
    'form.length'() {
    this.updateTotalBagVolumeWeight();
  },
  'form.width'() {
    this.updateTotalBagVolumeWeight();
  },
  'form.height'() {
    this.updateTotalBagVolumeWeight();
  },
  },

  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.openSuccess && !this.isPartial) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      this.setPartial(false);
      this.setFailed(false);
      this.setOpenSuccess(false);
      next();
    }
  }
})
export default class UpdateFormBaggingManifest extends mixins(DownloadCsv) {
  alertDangerousGoods = false;
  formatPrice = formatPrice;
  pagination = {
    page: 1,
    limit: 50
  };
  refs: any = this.$refs;
  isErrorBagging = false;
  messageErrorNotification = "";
  notificationTimeout?: NodeJS.Timeout = undefined;
  isGrossWeightDiff = false;
  openAdjustmentWeight = true;
  isDimensionChange = true;
  isFirstLanding = true;
  weightVolumeBagData = 0;

  get isValidationPhotoProofHasPermission() {
    return FlagsPermissionBagging.validation_adjust_weight_proof_photo_enable.isEnabled();
  }

   get isValidationAdjustWeightProofPhotoEnable() {
    return this.bagWeightOverSttWeight && this.isValidationPhotoProofHasPermission && !this.isFirstLanding;
  }

  get isShowRTC() {
    return flags.feature_rtc_bagging_enabled.isEnabled();
  }

  

  
    get grossWeight() {
      return this.detailData.sttResult.reduce((sum, item) => sum + item.sttGrossWeight, 0)
    }
    get volumeWeight() {
        return this.detailData.sttResult.reduce((sum, item) => sum + item.sttVolumeWeight, 0)
    }
    
    get sttChargeableWeight() {
      const grossWeight = this.grossWeight
      return grossWeight > this.volumeWeight
        ? this.isValueDecimal(this.convertTotalKg(grossWeight))
        : this.isValueDecimal(this.convertTotalKg(this.volumeWeight))
    }
    
    get bagWeightOverSttWeight() {
    const chargeableWeightStt = Number((`${this.sttChargeableWeight}`).replace(",", "."))
    const chargeableWeightBag = Number((`${this.totalBagChargeableWeight}`).replace(",", "."))
    return chargeableWeightBag >= (chargeableWeightStt + 1)
  }

  get totalBagVolumeWeight() {
    if (this.isFirstLanding) {
      return this.detailData.totalBagChargeableWeight
    } else {
     const weight = Number((this.form.weight as string).replace(",", "."));
      return weight
    }
  }
   isChangeWeight = false;
  get weightVolumeBag() {
    if (this.isChangeWeight) {
      const weight = Number(this.form.weight.toString().replace(",", "."));

      let rounded;
      if (weight < 1) {
        rounded = 1; // anything below 1 becomes 1
      } else {
        rounded = Math.round(weight); // otherwise normal rounding
      }

      return rounded.toString().replace(".", ",");
    }

    if (this.isFirstLanding) {
      const weight =  this.detailData.totalBagVolumeWeight;
      this.weightVolumeBagData = Number(weight);
      if (this.isChangeWeight) return weight;
      return weight;
    }
    this.weightVolumeBagData = this.detailData.totalBagChargeableWeight;
    const val = this.detailData.totalBagChargeableWeight;
    return isNaN(val) || val === 0 ? "1" : this.isValueDecimal(val);
  }

  // format total kg
  convertTotalKg(value: number) {
    return convertDecimalWithComma(value, 2);
  }
  
   recalculateHeight() {
    const weight = Number(String(this.form.weight).replace(",", "."));
    const length = Number(this.form.length);
    const width = Number(this.form.width);

    if (isNaN(weight) || isNaN(length) || isNaN(width) || length === 0 || width === 0) {
      this.form.height = 0;
      return;
    }

    const result = (Number(this.weightRoundUpCustom.toString().replace(",", ".")) * this.dimensionDivider) / (Number(length) * Number(width));
    if (!this.isFirstLanding) {
    this.form.height = Math.floor(result);
    }
  }

  // hitung total bag volume weight
  updateTotalBagVolumeWeight() {
    const length = Number(this.form.length);
    const width = Number(this.form.width);
    const height = Number(this.form.height);

    if (!length || !width || !height) {
      this.detailData.totalBagChargeableWeight = 0;
      return;
    }

    const total = (length * width * height) / this.dimensionDivider;
    if (!this.isFirstLanding) {
    this.detailData.totalBagChargeableWeight = total ? Math.round(total) : 0 ;
    }
  }

  changeDimension(val: any) {
    if (val) {
      this.isDimensionChange = false;
      this.isFirstLanding = false;
      // this.recalculateHeight();
      this.updateTotalBagVolumeWeight();
      this.isChangeWeight = false;
    }
  }

  changeWeight(val: any) {
    if (val) {
      this.isFirstLanding = false;
    }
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
  
  mounted() {
    AccountController.checkAccountLocation();
    this.getDataDetail().then(() => {
      this.form.length = this.detailData.bagCustomLength,
      this.form.width = this.detailData.bagCustomWidth,
      this.form.height = this.detailData.bagCustomHeight,
      this.form.weight = String(this.detailData.totalBagGrossWeight).replace(".", ",");
    });
    this.refs = this.$refs;

    BaggingController.setScanFailedListKey("update-bagging-scan-failed");
  }

  unmounted() {
    this.setPartial(false);
    this.setFailed(false);
    this.setOpenSuccess(false);
  }

  onDeleteSttItem(item: SttNumberDetail) {
    this.sttNumberToDelete = item.sttNo;
    this.onDeleteSttNumber();
  }

  // fecth data for edit
  get id(): number {
    return Number(this.$route.params.id);
  }

  async getDataDetail() {
    return await BaggingController.getDetailBagging(this.id);
  }

  get detailData() {
    return BaggingController.baggingDetail;
  }

  get isLoading() {
    return BaggingController.isLoadingDetail;
  }
  get isError() {
    return BaggingController.isError;
  }
  get errorCause() {
    return BaggingController.errorCause;
  }

  closeModalErrorLoadBagging() {
    BaggingController.setError(false);
  }

  // get profile account
  get dataProfile(): AccountEntities {
    return AccountController.accountData;
  }

  get roleAccount() {
    return (
      (this.dataProfile.account_type === "partner"
        ? this.dataProfile.account_type_detail.type
        : this.dataProfile.account_type) || "internal"
    );
  }

  // define bagging date
  get baggingDate() {
    return new Date(this.detailData.baggingDate);
  }

  // destination city
  fetchDestinationCity = debounce((search: string) => {
    LocationController.getCityList({
      search: search,
      status: "",
      page: 1,
      limit: 10
    });
  }, 250);

  get originCity() {
    const cityName = this.dataProfile.account_location.city_name;

    return `${this.dataProfile.account_location.city_code} - ${capitalize(
      cityName ? cityName.toLowerCase() : ""
    )}`;
  }

  get isInternal() {
    return this.dataProfile.account_type === "internal";
  }

  // add stt no
  errorSttNumber: any = "";
  errorSttPieces = "";

  isScan = false;
  sttNumberListAdded: Array<any> = [];
  addScanSttNumber() {
    this.isScan = true;
    this.isFirstLanding = false;
    this.addSttToUpdate();
  }

  async addSttNumber() {
    this.isScan = false;
    this.addSttToUpdate();
  }

  onReset() {
    BaggingController.resetScanFailedList(
      new BaggingScanFailed({
        storageKey: "update-bagging-scan-failed"
      })
    );
  }

  get scanFailedList(): BaggingScanFailed[] {
    return BaggingController.scanFailedList;
  }
  addToScanFailedList(data: BaggingScanFailed) {
    BaggingController.addScanFailedList({
      ...data,
      storageKey: "update-bagging-scan-failed"
    });
  }

  async addSttToUpdate() {
    this.isFirstLanding = false;
    this.isErrorBagging = false;
    this.isAlertUnpaid = false;
    this.errorSttNumber = "";
    let payload: any = {
      sttNumber: this.form.sttNumber,
      callback: this.addStt,
      storageKey: "update-bagging-scan-failed"
    };
    const isCheckTrackingSttFirst = this.checkSttorBagFormatNumber(
      this.form.sttNumber.trim()
    ); // this is for checking if it need to use tracking stt endpoint or not
    const isSttFromLilo = this.checkSttFromLilo(this.form.sttNumber.trim());

    payload = this.isInternal
      ? { ...payload, partnerId: this.detailData.partnerId }
      : payload;

    await this.checkTrackingSttFirst(
      isCheckTrackingSttFirst,
      payload,
      isSttFromLilo
    );
  }

  async checkTrackingSttFirst(
    isCheckTrackingSttFirst: any,
    payload: any,
    isSttFromLilo: any
  ) {
    if (!isCheckTrackingSttFirst) {
      const numberExceptSttorBag = this.form.sttNumber;
      await TrackingController.trackStt({
        sttNo: this.form.sttNumber.trim(),
        isGetSla: false,
        isSecondCall: false,
        cache: true
      }).then(async (isSuccess) => {
        if (isSuccess) {
          payload.sttNumber = this.sttDetail.sttNo;
        }
        await BaggingController.getDetailSttNumber(payload).then(() => {
          if (!isSttFromLilo && isSuccess) {
            this.detailData.sttResult.map((value) => {
              if (
                value.sttNo.toLowerCase() ==
                this.sttDetail.sttNo.toLocaleLowerCase()
              ) {
                value.sttNoRefExternal = numberExceptSttorBag; // this for put no refrence on table if scan except stt or bag
              }
              return value;
            });
          }
          return;
        });
      });
      return;
    }
    await BaggingController.getDetailSttNumber(payload);
  }

  checkSttorBagFormatNumber(value: string) {
    const sttPatern = /^\d{2}[a-z]{2}/; // check for stt number
    const bagPattern = /^[a-z]{3}-\d+$/; // check for bag number
    return (
      sttPatern.test(value.toLocaleLowerCase()) ||
      bagPattern.test(value.toLocaleLowerCase())
    );
  }

  checkSttFromLilo(value: string) {
    return isFormatLiloBag(value);
  }

  addStt(isGetSuccess: any) {
    if (isGetSuccess) {
      const checkErrorUpdate = isGetSuccess.find(
        (item: any) => item.isAllowUpdateStatus === false
      );
      const checkEligibleUpdate = isGetSuccess.map(
        (item: any) => item.isAllowUpdateStatus !== false
      );
      const checkErrorSttNeedAssessment = isGetSuccess.find(
        (item: any) =>
          item.stt.sttAssessmentStatus === "waiting" ||
          item.stt.sttAssessmentStatus === "rejected"
      );
      const isNotEligible = (val: any) => val === false;
      const detailSttBagging = BaggingController.detailSttno.data[0];
      if (checkErrorSttNeedAssessment) {
        this.isErrorBagging = true;
        playNotification("error");
        this.isAlertUnpaid = true;
        this.errorSttNumber =
          "Gagal scan karena adjustment STT belum disetujui tim Lion Parcel, tunggu dihubungi CS.";
        this.messageErrorNotification =
          "Silahkan menunggu CS follow up untuk konfirmasi adjust ulang STT. ";

        clearTimeout(this.notificationTimeout as NodeJS.Timeout);
        this.notificationTimeout = setTimeout(() => {
          this.notification = false;
        }, 15000);
        for (const detailSTT of isGetSuccess) {
          this.onFailedSttResults(detailSTT);
        }

        this.addToScanFailedList(
          new BaggingScanFailed({
            sttNumber: this.form.sttNumber,
            lastStatus: detailSttBagging.lastStatus,
            failureReason: this.errorSttNumber
          })
        );
      } else if (checkEligibleUpdate.every(isNotEligible)) {
        playNotification("error");
        this.isErrorTyping = true;
        this.errorSttNumber = checkErrorUpdate.errorMessage;
        this.addToScanFailedList(
          new BaggingScanFailed({
            sttNumber: this.form.sttNumber,
            lastStatus: detailSttBagging.lastStatus,
            failureReason: this.errorSttNumber
          })
        );
      } else {
        for (const detailSTT of isGetSuccess) {
          this.onValidateSttResults(detailSTT);
        }
      }
    }
  }

  onValidateSttResults(detailSTT: any) {
    const indexCurrentSttNumber = this.detailData.sttResult.findIndex(
      (data) => data.sttNo === detailSTT.stt.sttNo
    );
    if (indexCurrentSttNumber > -1) {
      playNotification("error");
      this.errorSttNumber = this.$t("No. STT sudah di input");
      this.isErrorTyping = true;

      this.addToScanFailedList(
        new BaggingScanFailed({
          sttNumber: this.form.sttNumber,
          lastStatus: detailSTT.lastStatus,
          failureReason: this.errorSttNumber,
          success: true
        })
      );
      return;
    } else if (!detailSTT.isPaid) {
      this.isUnpaid = true;
      this.isAlertUnpaid = true;
      playNotification("error");

      this.addToScanFailedList(
        new BaggingScanFailed({
          sttNumber: this.form.sttNumber,
          lastStatus: detailSTT.lastStatus,
          failureReason: this.errorSttNumber
        })
      );
    } else {
      const newSttNo = new SttResult({
        sttId: detailSTT.stt.sttId,
        sttNo: detailSTT.stt.sttNo,
        sttProductType: detailSTT.stt.sttProductType,
        sttTotalPiece: detailSTT.stt.sttTotalPiece,
        sttDestinationCityId: detailSTT.stt.sttDestinationCityId,
        sttOriginCityId: detailSTT.stt.sttOriginCityId || "",
        sttDestinationCityName: detailSTT.stt.sttDestinationCityName,
        sttWoodPacking: detailSTT.stt.sttWoodPacking,
        sttCommodityCode: detailSTT.stt.sttCommodityCode,
        sttCommodityName: detailSTT.stt.sttCommodityName,
        sttGrossWeight: detailSTT.stt.sttGrossWeight,
        sttVolumeWeight: detailSTT.stt.sttVolumeWeight,
        sttChargeableWeight: detailSTT.stt.sttChargeableWeight,
        sttCodAmount: detailSTT.stt.sttCodAmount,
        sttLastStatusId: detailSTT.stt.sttLastStatusId,
        bookedAt: detailSTT.stt.bookedAt,
        sttPiece: detailSTT.stt.piece,
        sttNumberElexys: detailSTT.stt.sttNumberElexys,
        isDangerousGoods: detailSTT.stt.isDangerousGoods
      });
      this.detailData.sttResult.push(newSttNo);
      this.sttNumberListAdded.push({
        // eslint-disable-next-line @typescript-eslint/camelcase
        stt_no: detailSTT.stt.sttNo,
        action: "add"
      });
      playNotification("success");
      this.addToScanFailedList(
        new BaggingScanFailed({
          sttNumber: this.form.sttNumber,
          success: true
        })
      );
    }
    this.detailSttNotification = {
      sttNumber: detailSTT.stt.sttNo,
      destinationCity: detailSTT.stt.sttDestinationCityName,
      product: detailSTT.stt.sttProductType,
      woodpacking: detailSTT.stt.sttWoodPacking === "Yes",
      commodity: detailSTT.stt.sttCommodityName,
      totalPieces: detailSTT.stt.sttTotalPiece,
      codAmount: detailSTT.stt.sttCodAmount,
      sttNumberElexys: detailSTT.stt.sttNumberElexys,
      isDangerousGoods: detailSTT.stt.isDangerousGoods,
      cityId: detailSTT.stt.sttDestinationCityId,
      cityName: detailSTT.stt.sttDestinationCityName
    };
    this.form.sttNumber = "";
    this.form.cacheDestinationCity = this.form.destinationCity;
    this.fetchDestinationCity("");

    if (detailSTT.stt.isDangerousGoods) {
      this.alertDangerousGoods = true;
    } else {
      this.notification = true;
    }

    // re focus
    const inputStt: any = this.$refs.inputStt;
    inputStt.focus();

    if (!this.isUnpaid) {
      clearTimeout(this.notificationTimeout as NodeJS.Timeout);
      this.notificationTimeout = setTimeout(() => {
        this.notification = false;
      }, 15000);
    }
  }

  onFailedSttResults(detailSTT: any) {
    this.detailSttNotification = {
      sttNumber: detailSTT.stt.sttNo,
      destinationCity: `${detailSTT.stt.sttDestinationCityId} - ${detailSTT.stt.sttDestinationCityName}`
    };

    this.notification = true;
  }

  onCloseNotification() {
    this.isUnpaid = false;
    this.isAlertUnpaid = false;
    this.errorSttNumber = "";
  }

  get sttDetail() {
    return TrackingController.trackingSttData.sttDetail;
  }

  get isErrorAddSttNo() {
    return BaggingController.errorDetailSttNo;
  }

  get errorCauseAddSttNo() {
    return BaggingController.errorCauseDetailSttNo;
  }

  closModalErrorAddsttNo() {
    BaggingController.setErrorDetailSttNo(false);
  }

  // delete stt no
  showDeleteSttNumber = false;
  sttNumberToDelete = "";
  sttNumberSuccessDelete = "";
  errorSttNumberDelete = "";
  sttNumberListTrash: Array<any> = [];
  sttNumberDeletedPresent: Array<any> = [];
  onDeleteSttNumber() {
    this.sttNumberToDelete = this.sttNumberToDelete.split("#")[0];
    if (this.sttNumberToDelete) {
      this.isFirstLanding = false;
      this.errorSttNumberDelete = "";
      this.sttNumberSuccessDelete = "";
      this.sttNumberToDelete = this.sttNumberToDelete.toUpperCase();

      const indexSttNumber = this.detailData.sttResult.findIndex(
        (data: any) => {
          return (
            data.sttNo === this.sttNumberToDelete ||
            data.sttNumberElexys === this.sttNumberToDelete
          );
        }
      );

      if (indexSttNumber < 0) {
        this.errorSttNumberDelete = this.$t(
          "No. STT tidak ditemukan/sudah terhapus"
        );
      } else if (this.detailData.sttResult.length <= 1) {
        this.errorSttNumberDelete = this.$t(
          "No. STT tidak dapat dihapus. Minimal barang pengiriman bagging adalah 1 STT."
        );
        return;
      } else {
        const indexSttNumberAdded = this.sttNumberListAdded.findIndex(
          (item: any) => {
            return item.stt_no === this.sttNumberToDelete;
          }
        );
        if (indexSttNumberAdded >= 0) {
          this.sttNumberListAdded.splice(indexSttNumberAdded, 1);
        } else {
          this.sttNumberListTrash.push({
            // eslint-disable-next-line @typescript-eslint/camelcase
            stt_no: this.detailData.sttResult[indexSttNumber].sttNo,
            action: "remove"
          });
        }
        this.detailData.sttResult.splice(indexSttNumber, 1);
        this.sttNumberDeletedPresent.push(this.sttNumberToDelete);
        this.sttNumberSuccessDelete = this.sttNumberToDelete;
        this.sttNumberToDelete = "";
      }
    }
    this.isUnpaid = false;
    const deleteStt: any = this.$refs.deleteStt;
    deleteStt?.focus();
  }
  onShowDelete() {
    this.errorSttNumberDelete = "";
    this.showDeleteSttNumber = true;
    this.sttNumberToDelete = "";
    this.sttNumberSuccessDelete = "";
  }
  onCloseDelete() {
    this.showDeleteSttNumber = false;
    this.sttNumberDeletedPresent = [];
    this.isUnpaid = false;
  }

  autoCalculateBagGrossWeight() {
    this.totalBagGrossWeight = this.detailData.sttResult.reduce(
      (total, item: SttResult) => {
        return total + item.sttGrossWeight;
      },
      0
    );
    if (!this.isFirstLanding) {
      this.detailData.totalBagChargeableWeight = Number(this.form.weight.replace(",", "."));
    }
  }

  numberOnly(value: any) {
    return value
      .replace(/[^0-9,.]+/g, "")
      .replace(/\.+/g, ",")
      .replace(
        /^([^,]*)(,?)([^,]*)?.*$/,
        (match: any, intPart: any, comma: any, decimalPart: any) => {
          let result = intPart;
          if (comma) {
            result += ",";
            if (decimalPart) {
              result += decimalPart.slice(0, 2); // Keep only 2 digits after comma
            }
          }
          return result;
        }
      );
  }

  onBlurWeight(value: any) {
    this.form.length = 90,
    this.form.width = 60,
    this.isChangeWeight = true;
    this.isFirstLanding = false;
    let newValue = Number.parseFloat(value.replace(",", ".")).toFixed(2);
    const decimalDigit = Number(newValue.toString().split(".")[1]) * 10;
    if (decimalDigit < 100 && decimalDigit != 0) {
      // check if decimal need te round up, hint: value need to less than 0.10 ex: 0.09
      const roundUpValue = Math.round(Number(newValue)) + 0.1;
      newValue = roundUpValue.toFixed(2);
    }

    if (value === "0") {
      // no need to round up if value equal 0
      newValue = value;
    }
    if (!this.isFirstLanding) {
      this.form.height = Math.ceil(
        Number(
          this.isValueDecimal(
             (Number(value.replace(",", ".")) * this.dimensionDivider) / (Number(this.form.length) * Number(this.form.width))
          ).toString().replace(",", ".")
        )
      );
    }
    if (this.isChangeWeight) {
    this.form.weight = newValue.replace(".", ",");
    }
  }

  get totalStt() {
    return this.detailData.sttResult.length;
  }
  get totalPieces() {
    return this.detailData.sttResult.reduce((a: any, b: any) => {
      return a + b.sttPiece.length;
    }, 0);
  }
  get totalGrossWeight() {
    return this.detailData.totalGrossWeight;
  }
  get totalVolumeWeight() {
    return this.detailData.totalVolumeWeight;
  }
  get totalBagGrossWeight() {
    return this.detailData.totalBagGrossWeight;
  }
  set totalBagGrossWeight(newValue) {
    this.detailData.totalBagGrossWeight = newValue;
  }

   get weightRoundUpCustom() {
    const weight = Number(this.form.weight.toString().replace(",", "."));

      let rounded;
      if (weight < 1) {
        rounded = 1; // anything below 1 becomes 1
      } else {
        rounded = Math.round(weight); // otherwise normal rounding
      }

      return rounded.toString().replace(".", ",");
   }

get totalBagChargeableWeight() {
  if (this.isFirstLanding) {
    return this.detailData.totalBagChargeableWeight;
  }

  const rawWeight = String(this.form.weight).replace(',', '.');
  const rawVolume = String(this.weightVolumeBag).replace(',', '.');

  const weight = Number(rawWeight) || 0;
  const volume = Number(rawVolume) || 0;



  return weight > volume
    ? this.isValueDecimal(weight)
    : this.isValueDecimal(volume);
}


  get compareChargeable() {
    const weight = Number((this.form.weight as string).replace(",", "."));
    return weight > this.detailData.totalBagChargeableWeight
      ? this.isValueDecimal(weight)
      : this.isValueDecimal(+this.detailData.totalBagChargeableWeight);
  }

  get totalDangerousGoods() {
    return this.detailData.sttResult.filter((stt) => stt.isDangerousGoods)
      .length;
  }

  get isErrorGrossWeight() {
    return !Number((this.form.weight as string).replace(",", "."));
  }
  get isErrorDimension() {
    return !this.form.width || !this.form.length || !this.form.height;
  }
  get isFormValid() {
    return (
      this.form.weight === "0" ||
      this.totalBagVolumeWeight === 0 ||
      this.form.width === 0 ||
      this.form.length === 0 ||
      this.form.height === 0 ||
      (this.bagWeightOverSttWeight && !this.isUploadPhotoAdjustWeightValid && this.isValidationPhotoProofHasPermission && !this.isFirstLanding)
    );
  }

   get isUploadPhotoAdjustWeightValid() {
    return  this.photoProof.filter((photo) => photo).length > 0
  }

   get isFirstLandingUploadPhotoAdjustWeightValid() {
    return  this.detailData.photoProof.filter((photo) => photo).length > 0
  }

  // gross volume weight


  // form model
  form = {
    destinationCity: "",
    cacheDestinationCity: "",
    sttNumber: "",
    length: this.detailData.bagCustomLength,
    width: this.detailData.bagCustomWidth,
    height: this.detailData.bagCustomHeight,
    weight: "0",
  };

   photoProof: string[] = [];

  isUnpaid = false;
  isAlertUnpaid = false;
  get isDisableAddSttPieces() {
    return !this.form.sttNumber;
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
    const column = [
      {
        name: "No.",
        styleHead: "w-24 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail, index: number) => {
          return `<div class="text-black-lp-300">${index + 1}</div>`;
        }
      },
      {
        name: `No. STT`,
        styleHead: "w-48 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail) => {
          return `<div class="text-black-lp-300">${item.sttNo}</div>`;
        }
      },
      {
        name: this.$t("No. Referensi"),
        styleHead: "w-48 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail) => {
          return `<div class="text-black-lp-300 break-all">${item.sttNoRefExternal}</div>`;
        }
      },
      {
        name: this.$t("Chargeable weight"),
        styleHead: "w-56 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail) => {
          return `<div class="text-black-lp-300">${convertDecimalWithComma(
            item.sttChargeableWeight,
            2
          )} kg</div>`;
        }
      },
      {
        name: this.$t("Berat Kotor"),
        styleHead: "w-28 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail) => {
          return `<div class="text-black-lp-300">${convertDecimalWithComma(
            item.sttGrossWeight,
            2
          )} kg</div>`;
        }
      },
      {
        name: this.$t("Berat Volume"),
        styleHead: "w-28 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail) => {
          return `<div class="text-black-lp-300">${convertDecimalWithComma(
            item.sttVolumeWeight,
            2
          )} kg</div>`;
        }
      },
      {
        name: this.$t("Koli"),
        styleHead: "w-24 text-left whitespace-no-wrap",
        render: (item: SttResult) => {
          return `<div class="text-black-lp-300">${item.sttTotalPiece}</div>`;
        }
      },
      {
        name: this.$t("Jenis Pengiriman"),
        styleHead: "w-50 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail) => {
          return `<div class="text-black-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                    ${item.sttProductType}
                  </div>
                </div>`;
        }
      },
      {
        name: this.$t("Komoditas"),
        styleHead: "w-50 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail) => {
          return `<div class="text-black-lp-300 break-all">${item.sttCommodityName}</div>`;
        }
      },
      {
        name: "Kota tujuan",
        styleHead: "w-50 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail) => {
          return `<div class="text-black-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                      ${item.sttDestinationCityId}
                  </div>
                </div>`;
        }
      },
      {
        name: "Dangerous Goods",
        styleHead: "w-50 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail) => {
          return `<div class="text-black-lp-300">${item.isDangerousGoods ? 'Ya' : 'Tidak'}</div>`;
        }
      },
      {
        name: "Atur",
        key: "button_column",
        styleHead: "w-40 text-center",
        styleButton: (item: SttNumberDetail) => {
          return {
            outline: true,
            title: "Hapus",
            textColor: "red-lp-700",
            color: "red-lp-700",
            customClass: "text-center w-full font-semibold px-2.5 py-2",
            small: false,
            iconLeft: "trash-red",
            compact: true,
            clickFunction: () => {this.onDeleteSttItem(item)}
          };
        },
      }
    ];

    if (!this.detailData.isPaid) {
      column.push({
        name: this.$t("Pembayaran"),
        styleHead: "w-48 text-left text-black-lp-300 whitespace-no-wrap",
        render: (item: SttNumberDetail) => {
          return `<div class='text-left ${
            item?.paymentStatus === "unpaid"
              ? "bg-yellow-lp-500"
              : "bg-green-lp-700"
          } text-white font-medium font-montserrat rounded-md px-3 py-1 whitespace-no-wrap text-12px xxl:text-14px'>${
            item?.paymentStatus === "unpaid"
              ? this.$t("Kurang Bayar")
              : this.$t("Sudah Lunas")
          }</div>`;
        }
      });
    }
    return column;
  }

  // error handling
  isErrorTyping = false;
  isPartial = false;
  isFailed = false;

  setPartial(value: boolean) {
    this.isPartial = value;
  }

  setFailed(value: boolean) {
    this.isFailed = value;
  }

  setOpenSuccess(value: boolean) {
    this.openSuccess = value;
  }

  onClosePartial() {
    this.isPartial = false;
  }

  onResetIsAlreadyExist() {
    this.form.sttNumber = "";
    this.errorSttNumber = "";
    this.isErrorTyping = false;
    // re focus
    const inputStt: any = this.$refs.inputStt;
    inputStt.focus();
  }

  get alertPopup() {
    const onDownload = () =>
      this.downloadCsvFailedStt({
        fileName: "bagging_update_stt_failed.csv",
        listStt: this.sttFailedList
      });
    // if success
    if (this.openSuccess) {
      return {
        onClick: () => this.onCloseSuccess(),
        title: this.$t("Perubahan Berhasil Disimpan !"),
        message: this.$t("bagging.successEditBagTitle", {
          bagNo: this.detailData.bagVendorNo
            ? this.detailData.bagVendorNo
            : this.detailData.bagNumber
        }),
        image: "image-modal-success"
      };
    }

    // // if error typing not found
    if (this.isErrorTyping) {
      return {
        onClick: () => this.onResetIsAlreadyExist(),
        title: this.$t("Tambah No. STT Gagal"),
        message: this.$t(this.errorSttNumber),
        image: "image-modal-failed"
      };
    }

    // if error typing not found
    if (this.isPartial) {
      return {
        onClick: () => this.onClosePartial(),
        onDownload: onDownload,
        title: this.$t("Perubahan Status Berhasil !"),
        message: this.$t(
          "Beberapa status STT berhasil diupdate menjadi Bagging, namun terdapat kegagalan pada beberapa STT. Silahkan download untuk mengetahui kesalahan."
        ),
        image: "image-modal-warning"
      };
    }
    

    // default is failed
    return {
      onClick: () => this.setFailed(false),
      onDownload: onDownload,
      title: this.$t("Perubahan Status Gagal !"),
      message: this.$t("Perubahan status Bagging gagal dibuat."),
      image: "image-modal-failed"
    };
  }

  withPrint = false;
  countSuccess = 0;
  countFailed = 0;
  sttFailedList: Array<string> = [];

  onDelaySave = debounce((id: number) => {
    this.onSave(id);
  }, 250);

  onShowLoadingSave() {
    // this.handleConfirmationSave(false);
    // MainAppController.showLoading();
    this.onSave(this.id);
  }

  async onSave(id: number) {
    const sttNos: Array<any> = this.sttNumberListAdded.concat(
      this.sttNumberListTrash
    );
    let payload: any = {
      bagId: id,
      customGrossWeight: Number((this.form.weight as string).replace(",", ".")),
      customLength: this.form.length,
      customWidth: this.form.width,
      customHeight: this.form.height,
      bagSttNo: sttNos,
      onRetry: this.onSave,
      totalBagChargeableWeight: Number(String(this.totalBagChargeableWeight).replace(",", ".")),
      totalSttDgCount: this.totalDangerousGoods,
      totalPieceSttDgCount: this.totalDangerousGoods,
      totalSttGrossWeight: this.grossWeight,
      totalSttVolumeWeight: this.volumeWeight,
      totalSttChargeableWeight: Number((this.sttChargeableWeight as string).replace(",", ".")),
      isUseNewCalculation: true,
      photoProof: this.photoProof,
      customVolumeWeight: Number(this.weightVolumeBag)
    };
    payload = this.isInternal
      ? { ...payload, partnerId: this.detailData.partnerId }
      : payload;
    const update: ResponseUpdate = await BaggingController.updateBagging(
      payload
    );
    if (update) {
      if (this.withPrint) {
        MainAppController.showLoading();
        const printLabel = await BaggingController.getDetailBagging(
          BaggingController.baggingId
        );
        if (printLabel) {
          const detailData = BaggingController.baggingDetail;
          const labelData = new BaggingData({
            bagId: BaggingController.baggingId,
            bagCode: detailData.bagNumber,
            bagPartnerId: 0,
            bagPartnerCode: "",
            bagPartnerName: detailData.partnerName,
            bagOriginCityCode: detailData.originCity.slice(0, 3),
            bagOriginCityName: detailData.originCity.substring(
              6,
              detailData.originCity.length
            ),
            bagOriginTransitCityCode: "",
            bagOriginTransitCityName: "",
            bagDestinationCityCode: detailData.destinationCity.slice(0, 3),
            bagDestinationCityName: detailData.destinationCity.substring(
              6,
              detailData.destinationCity.length
            ),
            bagTotalStt: this.totalStt,
            bagTotalGrossWeight: this.totalGrossWeight,
            bagTotalVolumeWeight: this.totalVolumeWeight,
            bagTotalChargeableWeight: this.detailData.totalBagChargeableWeight,
            bagTotalPiece: this.totalPieces,
            bagCreatedAt: new Date(detailData.baggingDate).toISOString(),
            bagCreatedBy: 0,
            bagCreatedName: "",
            bagCustomGrossWeight: this.totalBagGrossWeight,
            bagCustomVolumeWeight: this.detailData.totalBagChargeableWeight,
            userType: ""
          });
          this.refs.print.printLabel(labelData, detailData.bagVendorNo);
        }
        MainAppController.closeLoading();
      }

      if (update.totalSttSuccess > 0 && update.totalSttFailed > 0) {
        this.countFailed = update.totalSttSuccess;
        this.countSuccess = update.totalSttFailed;
        this.isPartial = true;
      } else if (update.totalSttFailed > 0) {
        this.sttFailedList = update.sttFailed;
        this.countFailed = update.totalSttFailed;
        this.isFailed = true;
      } else {
        this.onReset();
        this.openSuccess = true;
      }
    } else {
      this.closeModalErrorUpdate();
    }
  }

  closeModalErrorUpdate() {
    this.openConfirmationSave = false;
    BaggingController.setErrorUpdate(false);
  }

  createAndPrint(withPrint: boolean) {
    const refs: any = this.$refs;
    refs.op?.hide();
    this.withPrint = withPrint;
    this.handleConfirmationSave(true);
  }

  // convert value decimal
  isValueDecimal(value: number): number | string {
    return convertDecimal(value);
  }

  // handle route leave and modal
  // navigation
  openSuccess = false;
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
    this.onReset();
  }
  handlerCancelClose() {
    this.answer = false;
    this.handleConfirmationLeave(false);
  }
  onCloseSuccess() {
    this.goBack();
  }

  onConfirmDangerousGoods() {
    this.alertDangerousGoods = false;
    this.notification = true;

    // re focus
    const inputStt: any = this.refs.inputStt;
    inputStt.focus();
  }

  formatNoDecimal(value: string) {
    const valueNumberOnly = this.numberOnly(value);
    return formatInputNoDecimal(valueNumberOnly);
  }
  
  onBlurGrossWeight() {
    const convertWeight = Number((this.form.weight as unknown as string).replace(",", "."));
    this.form.weight = convertWeight <= 0.09 ? '0.1' : convertWeight.toString()
  }

  get dimensionDivider() {
    return FlagsPermissionBagging.config_dimension_divider.getValue();
  }
}
</script>
