<template>
  <DetailLayout
    :onBack="goBack"
    :title="$t('Buat Bagging')"
    :vertical-separator="false"
    fullPage
    is-floating-action
  >
    <template #top-right>
      <div class="flex items-center gap-5">
        <div
          v-if="isShowRTC"
          :class="labelToggleRTC.style"
          class="border border-1 flex items-center justify-center gap-2 py-2 px-3 rounded-full font-medium"
        >
          <div>
            {{ labelToggleRTC.text }}
          </div>
          <Toggle
            v-model="form.isRTC"
            :customLabel="true"
            styleActive="bg-green-lp-400"
          />
        </div>
  
        <div class="flex flex-col gap-x-4">
          <LpButton
            @click="(e) => !isDisableProcess && togglePanel(e)"
            :icon="chevron ? 'chevron-up-white' : 'chevron-down-white'"
            :title="$t('Process')"
            textColor="white"
            class="whitespace-no-wrap"
            :disabled="isDisableProcess"
            v-click-outside="() => (chevron = false)"
          />
          <OverlayPanel ref="op" appendTo="body" style="width: auto">
            <LpButton
              class="w-60"
              @click="createAndPrint(false)"
              flat
              dense
              iconLeft="bagging-list"
              :title="$t('Buat Bagging')"
            />
            <hr />
            <LpButton
              class="w-full"
              @click="createAndPrint(true)"
              flat
              dense
              iconLeft="printer"
              :title="$t('Buat Bagging & Print Label')"
            />
          </OverlayPanel>
        </div>
      </div>
    </template>
    <template #data>
      <div class="grid gap-6 grid-cols-6">
        <DataWrapper :label="$t('Kota Tujuan')" class="col-span-2">
          <SelectSearch
            class="my-2"
            @filter="fetchDestinationCity"
            @change="getRegionBaggingGrouping(form.destinationCity?.code)"
            :isLoading="isLoadingDestinationCity"
            :options="destinationCityList"
            keyName="name"
            keyValue="id"
            :placeholder="$t('Pilih kota tujuan')"
            v-model="form.destinationCity"
          />
        </DataWrapper>
      </div>
      <DataWrapper style="width:66%;" v-if="showRecommendationRegion">
        <div
          class="w-full flex flex-row justify-between items-center bg-aqua-lp-200 rounded-md border-2 border-dashed py-3 px-4"
          style="border-color: #47a1bc"
        >
          <Icons
            width="18"
            height="18"
            class="mr-2"
            name="warning-circle"
            color="#47a1bc"
          />
          <p class="text-gray-lp-300 text-14px">
            Anda bisa menggabungkan STT tujuan
            <strong>{{ form.destinationCity?.name }}</strong> ke BAGGING tujuan
            <strong
              >{{ regionBaggingGrouping.baggingRegionDestinationId }} -
              {{ regionBaggingGrouping.baggingRegionDestinationName }}</strong
            >
          </p>
          <Icons
            @click="() => (showNotesDestination = false)"
            width="12"
            height="12"
            name="icon-x"
            class="cursor-pointer ml-6"
            color="#A7A8AA"
          />
        </div>
      </DataWrapper>
      <div class="grid gap-6 grid-cols-3 items-end">
        <DataWrapper :label="$t('No. STT')">
          <LpInput
            ref="inputStt"
            :error="errorSttNumber !== '' || isUnpaid || isDiffDestination"
            @change="onCloseNotification"
            :isErrorIconInput="false"
            isErrorIconCaption
            :errorCaption="$t(errorSttNumber)"
            @enter="addScanSttNumber"
            sizeInput="24px"
            :labelStacked="$t('Contoh: 99LP1234567890123')"
            v-model="form.sttNumber"
            :placeholder="$t('Masukan No. STT/Shipment/Bag ')"
            :bold="!!form.sttNumber"
          />
        </DataWrapper>
        <LpButton
          @click="() => addSttNumber()"
          :customClass="`px-12 py-2.5 ${errorSttNumber !== '' || isUnpaid || isDiffDestination ? 'mb-8' : 'mb-4'}`"
          :title="$t('Tambah')"
          textColor="white"
          :disabled="isDisableAddSttNumber"
        />
        <ScanFailedCard v-if="scanFailedList.length" :data="scanFailedList" />
      </div>
      <template v-if="dataSttToBeCreate.length > 0 && !isFailed">
        <div class="py-3">
          <hr />
        </div>

        <!-- new section stt detail -->
        <div>
          <!-- flex items-start justify-between -->
          <div class="grid grid-cols-5 gap-5 py-3 px-5 bg-gray-lp-1000 border border-gray-lp-1400" style="border-radius: 20px 20px 0 0;">
            <div>
              <div class="text-gray-lp-300">
                {{ $t("Total STT (koli)") }}
              </div>
              <div class="font-semibold text-20px">
                {{ `${totalStt}` }}
                <span class="font-normal">
                  {{`(${totalPieces || 0})`}}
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
                {{ isValueDecimal(convertTotalKg(totalGrossWeight)) }} Kg
              </div>
            </div>
            <div>
              <div class="text-gray-lp-300">
                {{ $t("Total berat volume STT") }}
              </div>
              <div class="font-semibold text-20px">
                {{ isValueDecimal(convertTotalKg(totalVolumeWeight)) }} Kg
              </div>
            </div>
            <div>
              <div class="text-gray-lp-300">
                {{ $t("Total Chargeable weight STT") }}
              </div>
              <div class="font-semibold text-20px text-blue-lp-70 text-blue-lp-700">
                {{ sttChargeableWeight }} Kg
              </div>
            </div>
          </div>
          <div class="grid grid-cols-5 items-stretch gap-5 py-3 px-5 border border-gray-lp-1400" style="border-radius: 0 0 20px 20px;">
            <div>
              <div class="text-gray-lp-300">
                {{ $t("Berat Kotor Bag")
                }}<span class="text-red-lp-100">*</span>
              </div>
              <div style="margin-top: 1px;">
                <lp-input
                  @change="onChangeWeight"
                  :isErrorIconInput="false"
                  suffix="Kg"
                  v-model="form.weight"
                  :format="numberOnly"
                  :error="isErrorGrossWeight"
                  :errorCaption="$t('Berat kotor bag wajib diisi')"
                  @blur="onBlurGrossWeight"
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
              <div v-if="isDimensionChange" class="text-blue-lp-700 mt-2 flex items-center gap-1">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M7.43165 2.78909C8.12015 1.56509 9.88145 1.56509 10.5691 2.78909L15.5911 11.7171C16.2661 12.9177 15.3994 14.3991 14.0233 14.3991H3.97835C2.60135 14.3991 1.73465 12.9177 2.40965 11.7171L7.43165 2.78909ZM9.90035 11.7C9.90035 11.9387 9.80553 12.1676 9.63675 12.3364C9.46797 12.5052 9.23905 12.6 9.00035 12.6C8.76166 12.6 8.53274 12.5052 8.36396 12.3364C8.19517 12.1676 8.10035 11.9387 8.10035 11.7C8.10035 11.4613 8.19517 11.2324 8.36396 11.0636C8.53274 10.8948 8.76166 10.8 9.00035 10.8C9.23905 10.8 9.46797 10.8948 9.63675 11.0636C9.80553 11.2324 9.90035 11.4613 9.90035 11.7ZM9.00035 4.49999C8.76166 4.49999 8.53274 4.59482 8.36396 4.7636C8.19517 4.93238 8.10035 5.1613 8.10035 5.39999V8.09999C8.10035 8.33869 8.19517 8.56761 8.36396 8.73639C8.53274 8.90517 8.76166 8.99999 9.00035 8.99999C9.23905 8.99999 9.46797 8.90517 9.63675 8.73639C9.80553 8.56761 9.90035 8.33869 9.90035 8.09999V5.39999C9.90035 5.1613 9.80553 4.93238 9.63675 4.7636C9.46797 4.59482 9.23905 4.49999 9.00035 4.49999Z" fill="#2468F6"/>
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
                {{ isValueDecimal(Number(totalBagVolumeWeight)) }} Kg
              </div>
            </div>
            <div>
              <div class="text-gray-lp-300">
                {{ $t("Chargeable weight bag") }}
              </div>
              <div :class="`font-semibold text-20px mt-2 ${bagWeightOverSttWeight && isValidationPhotoProofHasPermission ? 'text-red-lp-100' : 'text-blue-lp-700'}`">
                  {{ bagChargeableWeight }} Kg
              </div>
              <div v-if="bagWeightOverSttWeight && isValidationPhotoProofHasPermission" class="text-red-lp-100">
                Berat bag melebihi berat STT.
              </div>
            </div>
          </div>
        </div>

        <!-- section upload photo weight adjustment -->
        <div v-if="isValidationAdjustWeightProofPhotoEnable && isValidationPhotoProofHasPermission">
          <SectionUploadPhotoForWeightAdjusment
            :marginBottom="false"
            :defaultOpened="true"
            v-model="photoProof"
            v-model:showViewAdjustment="openAdjustmentWeight"
            @onUploadImage="onUploadAdjustmentWeight"
            @onDeleteImage="onRemoveAdjustmentWeight"
            @showViewAdjustment="openAdjustmentWeight = !openAdjustmentWeight"
          />
        </div>
        <div class="relative">
          <TableV2
            :data="dataSttToBeCreate"
            :columns="columns"
            :deleteAction="true"
            isRightFreeze
            :totalColumnFreeze="1"
            @delete-item="onDeleteSttItem"
            :borderTop="false"
            :pagination="pagination"
            :is-hard-pagination="true"
            :is-quick-search="true"
            :is-sorting="true"
            pagination-style="v2"
          />
        </div>
      </template>
    </template>
  </DetailLayout>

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
    class="px-8 create-bagging"
    :customButton="isPartial ? 'px-10' : 'px-6'"
  >
    <template #custom>
      <div
        class="
          px-10
          flex-col
          grid
          col-gap-2
          grid-cols-8
          justify-center
          w-full
          mt-2
        "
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
              {{ countSuccess }} {{ $t("No. STT Sukses") }}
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

  <!-- Close when changed -->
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

  <!-- Save data -->
  <Modal
    v-show="openConfirmationSave"
    :onSubmit="onShowLoadingSave"
    :onClose="handleConfirmationSave"
    :title="
      `${
        form.isRTC
          ? 'Lanjutkan Proses Bagging?'
          : $t('bagging.baggingConfirmationTitle')
      }`
    "
    :message="
      `${
        form.isRTC
          ? 'Bagging akan masuk ke daftar Siap di Kargo'
          : $t('Pastikan kembali, seluruh detail STT sudah benar dan sesuai.')
      }`
    "
    image="are-you-sure"
    :textSuccess="$t('bagging.buttonProcessBagging')"
    :textCancel="$t('Batal')"
    class="px-8"
  />

  <!-- Notification -->
  <Notification
    :titleMessageError="
      isErrorBagging
        ? $t('No. STT tidak dapat di booking bagging')
        : $t('STT number cannot be updated')
    "
    :data="detailSttNotification"
    v-model="notification"
    :status="isErrorNotification ? 'error' : 'success'"
    @close="onCloseNotification"
    :messageError="messageErrorNotification"
  />

  <!-- Notification Commodity-->
  <NotificationCommodityGrouping
    :data="detailNotificationCommodityGrouping"
    v-model="notificationCommodityGrouping"
    @close="onCloseNotification"
    :message="detailNotificationCommodityGrouping?.message"
    customIcon="warning-triangle"
    iconColor="text-yellow-lp-500"
  />

  <!-- Remove Stt Pieces -->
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
            :error="errorSttNumberDelete !== ''"
            :errorCaption="errorSttNumberDelete"
            v-model="sttNumberToDelete"
            @enter="onDeleteSttNumber"
            ref="deleteStt"
          />
        </div>
        <div v-if="sttNumberListTrash.length > 0" class="space-y-2">
          <div class="text-gray-lp-600 text-12px xxl:text-14px">
            {{ $t("Terhapus") }}
          </div>
          <div
            class="flex flex-row"
            v-for="item of sttNumberListTrash"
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
/* eslint-disable @typescript-eslint/camelcase */
import { mixins, Options } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import OverlayPanel from "primevue/overlaypanel";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import InputDimension from "@/app/ui/components/input-dimension/index.vue";
import InputAdornment from "@/app/ui/components/input-adornment/index.vue";
import NotificationCommodityGrouping from "@/app/ui/components/notification-commodity-group/index.vue";
import debounce from "lodash/debounce";
import { BaggingController } from "@/app/ui/controllers/BaggingController";
import {
  BaggingData,
  PayloadCreateBagging,
  RegionBaggingGrouping,
  SttNumberDetail,
  BaggingScanFailed,
} from "@/domain/entities/Bagging";
import {
  storeDatatoLocalStorage,
  removeDataLocalStorage,
} from "@/app/infrastructures/misc/Utils";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import convertDecimal from "@/app/infrastructures/misc/common-library/ConvertDecimal";
import convertDecimalWithComma from "@/app/infrastructures/misc/common-library/ConvertDecimalWithComma";
import isMigrateFromElexys from "@/app/infrastructures/misc/common-library/IsMigrateFromElexys";
import Print from "../../modules/print.vue";
import OutGoingMixins from "@/app/ui/views/out-going-shipment/out-going-mixin";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import { playNotification } from "@/app/infrastructures/misc/UtilsAudio";
import Checkbox from "primevue/checkbox";
import { flags } from "@/feature-flags";
import { TrackingController } from "@/app/ui/controllers/TrackingController";
import {
  TrackingSttData,
  TrackingSttDetailData,
} from "@/domain/entities/TrackingStt";
import { formatPrice } from "@/app/infrastructures/misc/Utils";
import isFormatLiloBag from "@/app/infrastructures/misc/common-library/isFormatLiloBag";
import { formatInputNoDecimal } from "@/app/infrastructures/misc/common-library/FormatInputNoDecimal";
import ScanFailedCard from "../../component/scan-failed-card/index.vue";
import SectionUploadPhotoForWeightAdjusment from "../section-upload-photo-for-weight-adjustment/index.vue";
import { UploadMultiple } from "@/domain/entities/MainApp";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { UploadHydraFileRequest, DeleteHydraFileRequest } from "@/data/payload/api/BookingRequest";
import { FlagsPermissionBagging } from "@/feature-flags/flags-permission-bagging";

@Options({
  components: {
    DetailLayout,
    OverlayPanel,
    InputDimension,
    InputAdornment,
    Print,
    NotificationCommodityGrouping,
    Checkbox,
    ScanFailedCard,
    SectionUploadPhotoForWeightAdjusment
  },
   watch: {
    'form.weight'(newVal: string) {
     const weight = Number(String(newVal).replace(",", "."));
      const length = Number(this.form.length);
      const width = Number(this.form.width);

      if (!this.isValidationAdjustWeightProofPhotoEnable && this.isValidationPhotoProofHasPermission) {
        this.form.photoProof = [];
      }

      if (isNaN(weight) || isNaN(length) || isNaN(width) || length === 0 || width === 0 || weight === 0) {
        this.form.height = 0;
        return;
      }

      const result =
        (Number(this.isValueDecimal(Number(this.weightRoundUpCustom))) * this.dimensionDivider) /
        (length * width);
      const decimalPart = result - Math.floor(result);

      let finalHeight;
      if (decimalPart > 0) {
        finalHeight = Math.floor(result);
        if (finalHeight === 0) finalHeight = 1;
      } else {
        finalHeight = result;
      }

      this.form.height = finalHeight;
    },
    //   'form.length'() {
    //      this.recalculateHeight();
    // },

    // 'form.width'() {
    //    this.recalculateHeight();
    // },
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
      this.setOpenSuccess(false);
      this.isPartial = false;
      next();
    }
  },
  directives: {
    "click-outside": {
      beforeMount: function(el, binding) {
        const ourClickEventHandler = (event: any) => {
          if (!el.contains(event.target) && el !== event.target) {
            binding.value(event);
          }
        };
        el.__vueClickEventHandler__ = ourClickEventHandler;
        document.addEventListener("click", ourClickEventHandler);
      },
      unmounted: function(el) {
        document.removeEventListener("click", el.__vueClickEventHandler__);
      },
    },
  },
})
export default class CreateFormBaggingManifest extends mixins(OutGoingMixins) {
  alertDangerousGoods = false;
  formatPrice = formatPrice;
  isErrorBagging = false;
  notificationTimeout?: NodeJS.Timeout = undefined;
  isGrossWeightDiff = false;
  openAdjustmentWeight = true;
  isDimensionChange = true;
  isFirstLanding = true;

   detailData = {
    totalBagVolumeWeight: 0,
  };

  get isValidationAdjustWeightProofPhotoEnable() {
    return this.bagWeightOverSttWeight;
  }

  get isShowRTC() {
    return flags.feature_rtc_bagging_enabled.isEnabled();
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


   get bagChargeableWeight() {
    if (this.isFirstLanding) {
      return this.form.weight;
    } else {
      const weight = Number((`${this.form.weight}`).replace(",", "."));
      return Number(weight) > Number(`${this.totalBagVolumeWeight}`.replace(",", "."))
        ? this.isValueDecimal(Number(weight))
        : this.isValueDecimal(Number(this.totalBagVolumeWeight));
    }
  }

  get sttChargeableWeight() {
    const grossWeight = Number((`${this.totalGrossWeight}`).replace(",", "."))
    return grossWeight > Number(`${(this.convertTotalKg(this.totalVolumeWeight))}`.replace(",", "."))
      ? this.isValueDecimal(this.convertTotalKg(this.totalGrossWeight))
      : this.isValueDecimal(this.convertTotalKg(this.totalVolumeWeight));
  }

  get labelToggleRTC() {
    return {
      text: this.form.isRTC ? "Siap dikargo" : "Belum siap dikargo",
      style: this.form.isRTC
        ? "bg-green-lp-300 border border-green-lp-600"
        : "bg-gray-lp-1000",
    };
  }

  get bagWeightOverSttWeight() {
    const chargeableWeightStt = Number((`${this.sttChargeableWeight}`).replace(",", "."))
    const chargeableWeightBag = Number((`${this.bagChargeableWeight}`).replace(",", "."))

    if (chargeableWeightBag >= (chargeableWeightStt + 1)) {
      return true;
    }

    this.form.photoProof = [];
    return false;
  }


  get isValidationPhotoProofHasPermission() {
    return FlagsPermissionBagging.validation_adjust_weight_proof_photo_enable.isEnabled();
  }

  pagination = {
    page: 1,
    limit: 50,
  };
  mounted() {
    this.fetchDestinationCity("");
    AccountController.checkAccountLocation();
    BaggingController.setResetCreateBagging();
    this.refs = this.$refs;
    if (this.dataSttToBeCreate.length)
      this.autoFillDestination(this.dataSttToBeCreate[0]);
    BaggingController.setScanFailedListKey("bagging-scan-failed");
    this.form.photoProof = []
  }
  refs: any = "";

  // delete stt pieces
  showDeleteSttNumber = false;
  sttNumberToDelete = "";
  sttNumberSuccessDelete = "";
  errorSttNumberDelete = "";
  sttNumberListTrash: string[] = [];
  onDeleteSttNumber() {
    if (this.sttNumberToDelete) {
      this.sttNumberToDelete = this.sttNumberToDelete.split("#")[0];
      this.errorSttNumberDelete = "";
      this.sttNumberSuccessDelete = "";
      this.sttNumberToDelete = this.sttNumberToDelete.toUpperCase();

      // find index no. stt
      const indexSttNumber = this.dataSttToBeCreate.findIndex((data: any) => {
        return (
          data.sttNo === this.sttNumberToDelete ||
          data.sttNumberElexys === this.sttNumberToDelete
        );
      });

      // no. stt not found
      if (indexSttNumber < 0) {
        this.errorSttNumberDelete = this.$t(
          "No. STT tidak ditemukan/sudah terhapus"
        );
      } else {
        if (this.dataSttToBeCreate.length === 1) {
          this.form.destinationCity = "";
        }
        this.dataSttToBeCreate.splice(indexSttNumber, 1);
        this.sttNumberListTrash.push(this.sttNumberToDelete);
        this.sttNumberSuccessDelete = this.sttNumberToDelete;
        this.sttNumberToDelete = "";
        dataLayer(
          "bagging_delete_STT",
          {
            success_message: "STT berhasil dihapus",
          },
          []
        );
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
    this.sttNumberListTrash = [];
    this.isUnpaid = false;
  }

  changeWeight(val: any) {
    if (val) {
      this.isFirstLanding=false;
    }
  }

  changeDimension(val: any) {
    if (val) {
      this.isDimensionChange = false;
      this.isFirstLanding = false;
      this.isChangeWeight = false;
    }
  }

  isChangeWeight = false;
  get totalBagVolumeWeight() {
    const weight = Number((`${this.form.weight}`).replace(",", "."));
    const length = Number(this.form.length);
    const width = Number(this.form.width);
    const height = Number(this.form.height);

    if (this.isFirstLanding) return isNaN(weight) ? 0 : weight;

    // if weight exists but length, width, height are 0, return weight
    if (weight && !length && !width && !height) return weight;
    if (this.isChangeWeight) {
      const roundWeight = Number(this.form.weight.toString().replace(",", "."));

      let rounded;
      if (roundWeight < 1) {
        rounded = 1; // anything below 1 becomes 1
      } else {
        rounded = Math.round(roundWeight); // otherwise normal rounding
      }

      return rounded.toString().replace(".", ",");
    }

  

    const total = (length * width * height) / this.dimensionDivider;
    let totalRounded;
      if (total < 1) {
        totalRounded = 1; // anything below 1 becomes 1
      } else {
        totalRounded = Math.round(total); // otherwise normal rounding
      }
    return this.isChangeWeight ? weight : totalRounded.toString().replace(".", ",");;
  }

   recalculateHeight() {
    const weight = Number(this.form.weight);
    const length = Number(this.form.length);
    const width = Number(this.form.width);

    if (length === 0 || width === 0 || Number(this.weightRoundUpCustom.toString().replace(",", ".")) === 0) {
      this.form.height = 0;
      return;
    }

 
  
    const result = (Number(this.weightRoundUpCustom.toString().replace(",", ".")) * this.dimensionDivider) / (Number(length) * Number(width));
    if (!this.isFirstLanding) {
    this.form.height = Math.floor(result);
    }
  }





  async onUploadAdjustmentWeight(params: UploadMultiple) {
    if (!params.file) return;

    try {
      const fileLink = await BookingController.uploadHydraFile(
        new UploadHydraFileRequest({
          attachFile: params.file,
          folderPath: "stt/"
        })
      );
      this.form.photoProof[params.index] = fileLink.data;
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
          attachFiles: [this.form.photoProof[index]]
        })
      );
      const statusDel = res.data[this.form.photoProof[index]];

      if (statusDel) {
        this.form.photoProof[index] = "";
      }
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, "Gagal menghapus Foto ke storage!")
      );
    } finally {
      MainAppController.closeLoading();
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
    return this.dataProfile.account_type_detail.type === "console"
      ? "Consolidator"
      : "Sub-Consolidator";
  }
  get baggingDate() {
    return new Date();
  }

  // handle stt pieces
  errorSttNumber = "";
  isErrorTyping = false;
  isPartial = false;
  countFailed = 0;
  countSuccess = 0;
  isScan = false;

  addScanSttNumber() {
    if (!this.isDisableAddSttNumber) {
      this.isScan = true;

      this.addSttToCreate();
    }
  }

  async addSttNumber() {
    if (!this.isDisableAddSttNumber) {
      this.isScan = false;
      await this.addSttToCreate();
    }
  }

  checkIsSTTOrBag(val: string) {
    return (
      !!val.trim().match(/^\d{1,2}LP\w+$/g) ||
      !!val.trim().match(/^\w{1,3}-\w+$/g)
    );
  }

  async handleScanOthers(str: string) {
    MainAppController.showLoading();
    try {
      const resp = await TrackingController.trackStt({
        sttNo: str,
        isGetSla: false,
        isSecondCall: false,
        cache: true,
      });
      if (resp) {
        return {
          sttNo: TrackingController.trackingSttData.sttDetail.sttNo,
          noRefExternal: str,
        };
      } else {
        playNotification("error");
        this.errorSttNumber = this.$t("bagging.tableTitle.notFoundSTTBagging");
        this.isErrorTyping = true;
      }
    } finally {
      TrackingController.setTrackingSttData(
        new TrackingSttData(new TrackingSttDetailData(), [])
      );
      MainAppController.closeLoading();
    }
  }

  async handleValidationSTTOthers(): Promise<{
    sttNo: string;
    noRefExternal: string;
  }> {
    let sttNoOthers: any = { sttNo: "", noRefExternal: "" };
    const isSTT = this.checkIsSTTOrBag(this.form.sttNumber);
    if (!isSTT) {
      sttNoOthers = await this.handleScanOthers(this.form.sttNumber);
    }
    return sttNoOthers;
  }

  onReset() {
    BaggingController.resetScanFailedList(
      new BaggingScanFailed({
        storageKey: "bagging-scan-failed",
      })
    );
  }

  get scanFailedList(): BaggingScanFailed[] {
    return BaggingController.scanFailedList;
  }
  addToScanFailedList(data: BaggingScanFailed) {
    BaggingController.addScanFailedList({
      ...data,
      storageKey: "bagging-scan-failed",
    });
  }

  async addSttToCreate() {
    this.isErrorBagging = false;
    this.errorSttNumber = "";
    const sttNoOthers = await this.handleValidationSTTOthers();
    await BaggingController.getDetailSttNumber({
      sttNumber: !this.checkIsSTTOrBag(this.form.sttNumber)
        ? sttNoOthers?.sttNo ?? ""
        : this.form.sttNumber,
      callback: this.addStt,
      noRef: sttNoOthers?.noRefExternal ?? "",
      storageKey: "bagging-scan-failed",
    });

    const checkError =
      !this.checkIsSTTOrBag(this.form.sttNumber) && !sttNoOthers;
    if (checkError) {
      this.addToScanFailedList(
        new BaggingScanFailed({
          sttNumber: this.form.sttNumber,
          failureReason: this.errorSttNumber,
          lastStatus: "",
        })
      );
    }

    this.form.sttNumber = this.form.sttNumber.split("#")[0];
  }
  addStt(responseDetailStt: any, noRefExternal: string) {
    this.notification = false;
    const checkErrorUpdate = responseDetailStt.find(
      (item: any) => item.isAllowUpdateStatus === false
    );
    const checkEligibleUpdate = responseDetailStt.map(
      (item: any) => item.isAllowUpdateStatus !== false
    );
    const checkErrorSttNeedAssessment = responseDetailStt.find(
      (item: any) =>
        item.stt.sttAssessmentStatus === "waiting" ||
        item.stt.sttAssessmentStatus === "rejected"
    );
    this.isErrorNotification = false;
    const isNotEligible = (val: any) => val === false;
    const detailSttBagging = BaggingController.detailSttno.data[0];
    if (checkErrorSttNeedAssessment) {
      this.isErrorBagging = true;
      playNotification("error");
      this.isErrorNotification = true;
      this.errorSttNumber =
        "Gagal scan karena adjustment STT belum disetujui tim Lion Parcel, tunggu dihubungi CS.";
      this.messageErrorNotification =
        "Silahkan menunggu CS follow up untuk konfirmasi adjust ulang STT. ";
      for (const detailSTT of responseDetailStt) {
        this.onFailedSttResults(detailSTT);
      }

      clearTimeout(this.notificationTimeout as NodeJS.Timeout);
      this.notificationTimeout = setTimeout(() => {
        this.notification = false;
      }, 15000);

      this.addToScanFailedList(
        new BaggingScanFailed({
          sttNumber: this.form.sttNumber,
          lastStatus: detailSttBagging.lastStatus,
          failureReason: this.errorSttNumber,
        })
      );
    } else if (checkEligibleUpdate.every(isNotEligible)) {
      playNotification("error");
      this.isErrorTyping = true;
      this.errorSttNumber = checkErrorUpdate.errorMessage;

      this.addToScanFailedList(
        new BaggingScanFailed({
          sttNumber: this.form.sttNumber,
          failureReason: this.errorSttNumber,
          lastStatus: detailSttBagging.lastStatus,
        })
      );
    } else {
      for (const detailSTT of responseDetailStt) {
        this.onValidateSttResults(detailSTT, noRefExternal);
      }
      // re focus
      const inputStt: any = this.$refs.inputStt;
      inputStt.focus();

      // remove notification after 15 second
      if (!this.isUnpaid) {
        clearTimeout(this.notificationTimeout as NodeJS.Timeout);
        this.notificationTimeout = setTimeout(() => {
          this.notification = false;
          this.notificationCommodityGrouping = false;
        }, 15000);
      }
    }
  }
  onValidateSttResults(detailSTT: any, noRefExternal: string) {
    const indexCurrentSttNumber = this.dataSttToBeCreate.findIndex(
      (data: any) => {
        return data.sttNo === detailSTT.stt.sttNo;
      }
    );
    if (indexCurrentSttNumber > -1) {
      playNotification("error");
      this.errorSttNumber = this.$t("No. STT sudah di input");
      this.isErrorTyping = true;
      this.addToScanFailedList(
        new BaggingScanFailed({
          sttNumber: this.form.sttNumber,
          failureReason: this.errorSttNumber,
          lastStatus: detailSTT.lastStatus,
          success: true,
        })
      );
      return;
    } else if (!detailSTT.isPaid) {
      this.isUnpaid = true;
      this.isErrorNotification = true;
      this.messageErrorNotification = this.$t(
        "Tunggu sampai customers selesai melunasi tagihan kurang bayar"
      );
      this.errorSttNumber = this.$t(
        "Terjadi kelebihan berat sehingga status tidak dapat diupdate ke Bagging."
      );
      playNotification("error");
      dataLayer(
        "input_STT/bagging_failed",
        {
          error_message: this.isScan
            ? "Scan No. STT Gagal"
            : "Tambah No. STT Gagal",
        },
        []
      );
      this.addToScanFailedList(
        new BaggingScanFailed({
          sttNumber: this.form.sttNumber,
          failureReason: this.errorSttNumber,
          lastStatus: detailSTT.lastStatus,
        })
      );
    } else if (
      this.form.destinationCity?.code &&
      this.form.destinationCity?.code !== detailSTT.stt.sttDestinationCityId &&
      this.validationIntraRegion(detailSTT)
    ) {
      this.errorSttNumber = this.$t(
        "No. STT tidak sesuai dengan kota tujuan yang dipilih"
      );
      this.isErrorNotification = true;
      this.isDiffDestination = true;
      this.messageErrorNotification = this.$t(
        "STT tidak sesuai dengan kota tujuan yang dipilih"
      );
      playNotification("error");
      this.addToScanFailedList(
        new BaggingScanFailed({
          sttNumber: this.form.sttNumber,
          failureReason: this.errorSttNumber,
          lastStatus: detailSTT.lastStatus,
        })
      );
      return;
    } else {
      if (detailSTT.isAllowUpdateStatus) {
        detailSTT.stt.sttNoRefExternal = noRefExternal;
        this.dataSttToBeCreate.push({
          ...detailSTT.stt,
          regionBaggingGrouping: detailSTT.regionBaggingGrouping,
        });
        if (
          detailSTT.regionBaggingGrouping.baggingRegionOriginId &&
          detailSTT.regionBaggingGrouping.baggingRegionDestinationId
        ) {
          this.autoFillDestination(detailSTT);
        }
        playNotification("success");
        dataLayer(
          "input_STT/bagging_success",
          {
            success_message: "STT berhasil di input",
          },
          []
        );

        this.addToScanFailedList(
          new BaggingScanFailed({
            sttNumber: this.form.sttNumber,
            success: true,
          })
        );
      }
    }
    this.onSuccessSttResults(detailSTT);
  }
  onSuccessSttResults(detailSTT: any) {
    const destinationCity: any = this.form.destinationCity;
    this.detailSttNotification = {
      sttNumber: detailSTT.stt.sttNo,
      destinationCity: destinationCity.name,
      product: detailSTT.stt.sttProductType,
      woodpacking: detailSTT.stt.sttWoodPacking === "Yes",
      commodity: detailSTT.stt.sttCommodityName,
      totalPieces: detailSTT.stt.sttTotalPiece,
      codAmount: detailSTT.stt.sttCodAmount,
      sttNumberElexys: detailSTT.stt.sttNumberElexys,
      isDangerousGoods: detailSTT.stt.isDangerousGoods,
      cityId: detailSTT.stt.sttDestinationCityId,
      cityName: detailSTT.stt.sttDestinationCityName,
    };
    this.form.sttNumber = "";
    this.form.cacheDestinationCity = this.form.destinationCity;

    if (detailSTT.stt.isDangerousGoods) {
      this.alertDangerousGoods = true;
    } else {
      this.notification = true;
    }

    if (this.dataSttToBeCreate.length > 1 && !this.isErrorNotification) {
      if (
        this.dataSttToBeCreate[0].sttCommodityGroupCode !==
        detailSTT.stt.sttCommodityGroupCode
      ) {
        this.detailNotificationCommodityGrouping = {
          sttCommodityGroupName: this.dataSttToBeCreate[0]
            .sttCommodityGroupName,
          message: this.$t("Komoditas group tidak sama"),
        };
        this.notificationCommodityGrouping = true;
      } else {
        this.notificationCommodityGrouping = false;
      }
    }
  }

  onFailedSttResults(detailSTT: any) {
    this.detailSttNotification = {
      sttNumber: detailSTT.stt.sttNo,
      destinationCity: `${detailSTT.stt.sttDestinationCityId} - ${detailSTT.stt.sttDestinationCityName}`,
    };

    this.notification = true;
  }

  async autoFillDestination(detailSTT: any) {
    if (!this.form.destinationCity?.code) {
      await LocationController.getCityList({
        search:
          this.dataProfile.account_location.city_code ===
            detailSTT.regionBaggingGrouping.baggingRegionDestinationId ||
          detailSTT.regionBaggingGrouping.baggingRegionOriginId ===
            detailSTT.regionBaggingGrouping.baggingRegionDestinationId
            ? detailSTT.sttDestinationCityId ||
              detailSTT.stt.sttDestinationCityId
            : detailSTT.regionBaggingGrouping.baggingRegionDestinationId,
        status: "",
        page: 1,
        limit: 10,
      });
      this.form.destinationCity = this.destinationCityList[0];
      if (!this.regionBaggingGrouping.baggingRegionDestinationId) {
        this.getRegionBaggingGrouping(this.form.destinationCity?.code);
      }
    }
  }

  validationIntraRegion(detailSTT: any) {
    return detailSTT.regionBaggingGrouping.baggingRegionOriginId ===
      detailSTT.regionBaggingGrouping.baggingRegionDestinationId
      ? true
      : this.regionBaggingGrouping.baggingRegionDestinationId !==
          detailSTT.regionBaggingGrouping.baggingRegionDestinationId;
  }

  onCloseNotification() {
    this.isUnpaid = false;
    this.isDiffDestination = false;
    this.errorSttNumber = "";
  }

  messageErrorNotification = "";
  get totalStt() {
    return this.dataSttToBeCreate.length;
  }
  get totalPieces() {
    return this.dataSttToBeCreate.reduce((a: any, b: any) => {
      return a + b.piece.length;
    }, 0);
  }
  get totalGrossWeight() {
    return this.dataSttToBeCreate.reduce((a: any, b: any) => {
      return (
        a +
        b.piece.reduce((c: any, d: any) => {
          return c + d.sttPieceGrossWeight;
        }, 0)
      );
    }, 0);
  }
  get totalVolumeWeight() {
    const weightVolumeStt = this.isValueDecimal(this.convertTotalKg(this.dataSttToBeCreate.reduce((sum: any, item: any) => sum + item.sttVolumeWeight, 0)));
    return Number((weightVolumeStt as string).replace(",", "."));
    // return this.isValueDecimal(this.convertTotalKg(this.dataSttToBeCreate.reduce((sum: any, item: any) => sum + item.sttVolumeWeight, 0)))
    // return this.dataSttToBeCreate.reduce((a: any, b: any) => {
    //   return (
    //     a +
    //     b.piece.reduce((c: any, d: any) => {
    //       return c + d.sttPieceVolumeWeight;
    //     }, 0)
    //   );
    // }, 0);
  }

  get totalDangerousGoods() {
    return this.dataSttToBeCreate.filter((stt: any) => stt.isDangerousGoods)
      .length;
  }

 


  // form model
  form = {
    driverName: "",
    licensePlate: "",
    destinationCity: "" as any,
    cacheDestinationCity: "",
    pickupDate: new Date(),
    sttNumber: "",
    weight: 0,
    length: 0,
    width: 0,
    height: 0,
    isRTC: false,
    photoProof: [] as string[]
  };

   photoProof: string[] = [];

  isUnpaid = false;
  isErrorNotification = false;

  get isDisableAddSttNumber() {
    return !this.form.sttNumber;
  }

  // Origin City
  get originCity() {
    return `${this.dataProfile.account_location.city_code} - ${this.dataProfile.account_location.city_name}`;
  }

  // Destination City
  fetchDestinationCity = debounce((search: string) => {
    if (search.length > 2 || !search) {
      LocationController.getCityList({
        search: search,
        status: "",
        page: 1,
        limit: 10,
      });
    }
  }, 250);
  get destinationCityList() {
    return LocationController.cityData.cityData.map((e) => ({
      id: e.id,
      name: `${e.code} - ${e.name}`,
      transit: e.originTransit
        ? `${e.destinationCodeTransit} - ${e.destinationTransit}`
        : "-",
      code: e.code,
    }));
  }
  get isLoadingDestinationCity() {
    return LocationController.isLoadingDistrict;
  }

  regionBaggingGrouping = new RegionBaggingGrouping();
  loadingRegion = false;

  get showRecommendationRegion() {
    return (
      this.form.destinationCity?.code &&
      !this.loadingRegion &&
      this.showNotesDestination &&
      this.regionBaggingGrouping.baggingRegionDestinationId &&
      this.regionBaggingGrouping.baggingRegionDestinationName &&
      this.form.destinationCity?.code !==
        this.regionBaggingGrouping.baggingRegionDestinationId &&
      this.dataProfile.account_location.city_code !==
        this.regionBaggingGrouping.baggingRegionDestinationId &&
      this.regionBaggingGrouping.baggingRegionOriginId !==
        this.regionBaggingGrouping.baggingRegionDestinationId
    );
  }

  async getRegionBaggingGrouping(code: string) {
    if (code) {
      try {
        this.loadingRegion = true;
        MainAppController.closeErrorMessage();
        this.regionBaggingGrouping = await BaggingController.getRegionBaggingGrouping(
          code
        );
        this.showNotesDestination = true;
      } catch (error) {
        MainAppController.showErrorMessage(
          parsingErrorResponse(
            error,
            "Gagal Mendapatkan Region Bagging Grouping",
            () => this.getRegionBaggingGrouping(code)
          )
        );
        this.showNotesDestination = false;
      } finally {
        this.loadingRegion = false;
      }
    }
  }

  // convert value decimal
  isValueDecimal(value: number): number | string {
    return convertDecimal(value);
  }

  // format total kg
  convertTotalKg(value: number) {
    return convertDecimalWithComma(value, 2);
  }

  // panel pickup
  chevron = false;
  togglePanel(event: any) {
    const refs: any = this.$refs;
    refs.op?.toggle(event);
    this.chevron = !this.chevron;
  }

  // notification handler
  notification = false;
  detailSttNotification: any = null;
  notificationCommodityGrouping = false;
  detailNotificationCommodityGrouping: any = null;

  // table
  sourceSttFromLocalStorage: any = JSON.parse(
    localStorage.getItem("bagging") || "[]"
  );
  get dataSttToBeCreate() {
    storeDatatoLocalStorage("bagging", this.sourceSttFromLocalStorage);
    return this.sourceSttFromLocalStorage;
  }
  get columns() {
    return [
      {
        name: "No.",
        styleHead: "w-24 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail, index: number) => {
          return `<div class="text-black-lp-300">${index + 1}</div>`;
        },
      },
      {
        name: `No. STT`,
        styleHead: "w-48 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail) => {
          return `<div class="text-black-lp-300">${item.sttNo}</div>`;
        },
      },
      {
        name: this.$t("No. Referensi"),
        styleHead: "w-48 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail) => {
          return `<div class="text-black-lp-300 break-all">${
            isFormatLiloBag(item.sttNoRefExternal)
              ? "-"
              : item.sttNoRefExternal || "-"
          }</div>`;
        },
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
        },
      },
      {
        name: this.$t("Berat Volume"),
        styleHead: "w-28 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail) => {
          return `<div class="text-black-lp-300">${convertDecimalWithComma(
            item.sttVolumeWeight,
            2
          )} kg</div>`;
        },
      },
      {
        name: this.$t("Koli"),
        styleHead: "w-24 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail) => {
          return `<div class="text-black-lp-300">${item.sttTotalPiece}</div>`;
        },
      },
      {
        name: this.$t("Jenis pengiriman"),
        styleHead: "w-50 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail) => {
          return `<div class="text-black-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                    ${item.sttProductType}
                  </div>
                </div>`;
        },
      },
      {
        name: this.$t("Komoditas"),
        styleHead: "w-50 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail) => {
          return `<div class="text-black-lp-300 break-all">${item.sttCommodityName}</div>`;
        },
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
        },
      },
      {
        name: "Dangerous Goods",
        styleHead: "w-50 text-left whitespace-no-wrap",
        render: (item: SttNumberDetail) => {
          return `<div class="text-black-lp-300">${item.isDangerousGoods ? 'Ya' : 'Tidak'}</div>`;
        },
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
  }

  // role account user
  get roleAccount() {
    return (
      (this.dataProfile.account_type === "partner"
        ? this.dataProfile.account_type_detail.type
        : this.dataProfile.account_type) || "internal"
    );
  }

  get listSttPieces() {
    return this.dataSttToBeCreate.map((e: any) => {
      return e.sttNo;
    });
  }

  withPrint = false;

  onDelaySave = debounce(() => {
    this.onSave();
  }, 250);

  onShowLoadingSave() {
    this.handleConfirmationSave(false);
    MainAppController.showLoading();
    this.onSave();
  }

  async onSave() {
    const destination: any = this.form.destinationCity;
    const payload = new PayloadCreateBagging({
      destinationCityCode: destination.code,
      customGrossWeight: this.form.weight,
      customLength: this.form.length,
      customWidth: this.form.width,
      customHeight: this.form.height,
      productType: this.filterDominanProductAndCommodity(
        this.listSttProduct,
        this.listSttCommodityGroup
      ).product,
      commodityGroupCode: this.filterDominanProductAndCommodity(
        this.listSttProduct,
        this.listSttCommodityGroup
      ).commodity,
      isRtc: this.form.isRTC,
      bagStt: this.listSttPieces,
      totalBagChargeableWeight: Number((this.bagChargeableWeight as string).replace(",", ".")),
      totalSttDgCount: this.totalDangerousGoods,
      totalPieceSttDgCount: this.totalDangerousGoods,
      totalSttGrossWeight: this.totalGrossWeight,
      totalSttVolumeWeight: this.totalVolumeWeight,
      totalSttChargeableWeight: Number((this.sttChargeableWeight as string).replace(",", ".")),
      isUseNewCalculation: true,
      photoProof: this.form.photoProof,
      customVolumeWeight: Number(this.totalBagVolumeWeight)
    });
    const respCreateBagging = await BaggingController.onGenerate(payload);
    if (respCreateBagging.data) {
      if (
        respCreateBagging.data.totalSttFailed > 0 &&
        respCreateBagging.data.totalSttSuccess === 0
      ) {
        this.countFailed = respCreateBagging.data.totalSttFailed;
        this.setFailed(true);
        BaggingController.setSttFailedUpdate(respCreateBagging.data.sttFailed);
        dataLayer(
          "create_bagging_failed",
          { error_message: "bagging gagal dibuat" },
          []
        );
      } else if (
        respCreateBagging.data.totalSttFailed > 0 &&
        respCreateBagging.data.totalSttSuccess > 0
      ) {
        this.countFailed = respCreateBagging.data.totalSttFailed;
        this.countSuccess = respCreateBagging.data.totalSttSuccess;
        BaggingController.setSttFailedUpdate(respCreateBagging.data.sttFailed);
        this.isPartial = true;
      } else {
        this.setOpenSuccess(true);
        this.onReset();
        dataLayer(
          "create_bagging_success",
          {
            bagging_number: respCreateBagging.data.bagCode,
            total_stt: this.totalStt,
            total_koli: this.totalPieces,
          },
          []
        );
        if (this.withPrint) {
          MainAppController.showLoading();
          const printLabel = await BaggingController.getDetailBagging(
            respCreateBagging.data.bagId
          );
          if (printLabel) {
            const detailData = BaggingController.baggingDetail;
            const labelData = new BaggingData({
              bagId: BaggingController.responseCreate.data.bagId,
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
              bagTotalStt: detailData.totalStt,
              bagTotalGrossWeight: detailData.totalGrossWeight,
              bagTotalVolumeWeight: detailData.totalVolumeWeight,
              bagTotalChargeableWeight: detailData.totalBagChargeableWeight,
              bagTotalPiece: detailData.totalPiece,
              bagCreatedAt: new Date(detailData.baggingDate).toISOString(),
              bagCreatedBy: 0,
              bagCreatedName: "",
              bagCustomGrossWeight: detailData.totalBagGrossWeight,
              bagCustomVolumeWeight: detailData.totalBagVolumeWeight,
              userType: "",
            });
            this.refs.print.printLabel(labelData);
            dataLayer(
              "create_bagging_success_label",
              {
                bagging_number: respCreateBagging.data.bagCode,
                total_stt: this.totalStt,
                total_koli: this.totalPieces,
              },
              []
            );
          }
          MainAppController.closeLoading();
        }
      }
      this.sourceSttFromLocalStorage = [];
    }
  }

  createAndPrint(withPrint: boolean) {
    const refs: any = this.$refs;
    refs.op?.hide();
    this.withPrint = withPrint;
    this.handleConfirmationSave(true);
  }

  // handle route leave and modal
  // navigation
  get openSuccess(): boolean {
    return BaggingController.isOpenSuccess;
  }
  setOpenSuccess(value: boolean) {
    BaggingController.setOpenSuccess(value);
  }

  // failed for create
  get isFailed(): boolean {
    return BaggingController.isFailed;
  }
  setFailed(value: boolean) {
    BaggingController.setFailed(value);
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
    this.$router.push("/bagging");
  }
  onOpenClosePage(to: any) {
    this.handleConfirmationLeave(true);
    this.newPath = to.path;
  }
  handlerClose() {
    removeDataLocalStorage("bagging");
    removeDataLocalStorage("baggingGrossWeight");
    this.onReset();
    this.handleConfirmationLeave(false);
    this.answer = true;
    this.$router.push(this.newPath);
  }
  handlerCancelClose() {
    this.answer = false;
    this.handleConfirmationLeave(false);
  }
  onCloseSuccess() {
    this.goBack();
  }

  // error message
  onResetIsAlreadyExist() {
    this.form.sttNumber = "";
    this.errorSttNumber = "";
    this.isErrorTyping = false;
    // re focus
    const inputStt: any = this.$refs.inputStt;
    inputStt.focus();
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

  onBlurGrossWeight() {
    const convertWeight = Number((this.form.weight as unknown as string).replace(",", "."));
    this.form.weight = convertWeight <= 0.09 ? 0.10 : convertWeight
  }

  onChangeWeight(value: any) {
    this.isChangeWeight = true;
     this.form.length = 90;
     this.form.width = 60;
    if (this.isFirstLanding) {
     this.isFirstLanding = false;
    }

    let newValue = Number.parseFloat(value.replace(",", "."));
    if (isNaN(newValue)) {
      newValue = 0;
    }

    // 🔹 Logic pembulatan sesuai aturan
    const decimalPart = newValue - Math.floor(newValue);
    if (decimalPart > 0) {
      newValue = Math.floor(newValue);
      if (newValue === 0) newValue = 1;
    }

    if (value === "0") {
      newValue = 0;
    }

    // 🔹 Hitung height (manual trigger on blur)
    if (!this.isFirstLanding && this.form.length && this.form.width) {
       const result = 
        (Number(this.isValueDecimal(Number(this.totalBagVolumeWeight))) * this.dimensionDivider) /
        (this.form.length * this.form.width);
       
      const decimalPartResult = result - Math.floor(result);

      let finalHeight;
      if (decimalPartResult > 0) {
        finalHeight = Math.floor(result);
        if (finalHeight === 0) finalHeight = 1;
      } else {
        finalHeight = result;
      }

      this.form.height = finalHeight;
    }

    this.form.weight = Number(newValue.toFixed(2).replace(",", "."));
    
  }


  get alertPopup() {
    const onDownload = () =>
      this.downloadCsvFailedStt({
        fileName: "bagging_stt_failed.csv",
        listStt: this.sttFailedUpdate,
      });
    // if success
    if (this.openSuccess)
      return {
        onClick: () => this.onCloseSuccess(),
        title: this.form.isRTC
          ? "Pembuatan Bagging Siap di Kargo Berhasil"
          : this.$t("Pembuatan Bagging Berhasil !"),
        message: this.form.isRTC
          ? "Bagging berhasil dibuat dan akan terupdate di Siap di Kargo"
          : this.$t("Bagging berhasil dibuat."),
        image: "image-modal-success",
      };
    // if error typing not found
    if (this.isErrorTyping) {
      dataLayer(
        "input_STT/bagging_failed",
        {
          error_message: this.isScan
            ? "Scan No. STT Gagal"
            : "Tambah No. STT Gagal",
        },
        []
      );
      return {
        onClick: () => this.onResetIsAlreadyExist(),
        title: this.isScan
          ? this.$t("Scan No. STT Gagal")
          : this.$t("Tambah No. STT Gagal"),
        message: this.$t(this.errorSttNumber),
        image: "image-modal-failed",
      };
    }
    // if error typing not found
    if (this.isPartial)
      return {
        onClick: () => this.onCloseSuccess(),
        onDownload: onDownload,
        title: this.$t("Pembuatan Bagging Berhasil !"),
        message: this.$t(
          "Beberapa No. STT berhasil dibuat menjadi Bagging, namun terdapat kegagalan pada beberapa STT.<br />Silahkan download untuk mengetahui kesalahan."
        ),
        image: "image-modal-warning",
      };
    // default is failed
    return {
      onClick: () => this.setFailed(false),
      onDownload: onDownload,
      title: this.$t("Pembuatan Bagging Gagal !"),
      message: this.$t("Bagging gagal dibuat."),
      image: "image-modal-failed",
    };
  }

  get isErrorGrossWeight() {
      return !Number(`${this.form.weight}`.replace(",", "."));
  }
  get isErrorDimension() {
    return (
      !this.totalBagVolumeWeight ||
      !this.form.width ||
      !this.form.length ||
      !this.form.height
    );
  }

  get isDisableProcess() {
    return (
      this.form.weight === 0 ||
      this.totalBagVolumeWeight === 0 ||
      this.form.width === 0 ||
      this.form.length === 0 ||
      this.form.height === 0 ||
      (this.bagWeightOverSttWeight && !this.isUploadPhotoAdjustWeightValid && this.isValidationPhotoProofHasPermission)
    );
  }

  get isUploadPhotoAdjustWeightValid() {
    return  this.form.photoProof.filter((photo) => photo).length > 0
  }

  get sttFailedUpdate() {
    return BaggingController.sttFailedUpdate;
  }

  // migrate from elexys
  get isMigrateFromElexys() {
    return isMigrateFromElexys();
  }
  get sttNumberGenesisTitle() {
    return `No. STT ${this.isMigrateFromElexys ? "Genesis" : ""}`;
  }

  get listSttProduct() {
    return this.dataSttToBeCreate.map((e: any) => {
      return e.sttProductType;
    });
  }

  get listSttCommodityGroup() {
    return this.dataSttToBeCreate.map((e: any) => {
      return e.sttCommodityGroupCode;
    });
  }

  filterDominanProductAndCommodity(products: [], commodities: []) {
    const product = this.countPopularityItems(products);
    const commodity = this.countPopularityItems(commodities);
    return {
      product: this.findMaxItems(product),
      commodity: this.findMaxItems(commodity),
    };
  }

  countPopularityItems(arr: any) {
    const data = arr.reduce((accumulator: any, item: any) => {
      return (accumulator[item] = (accumulator[item] || 0) + 1), accumulator;
    }, {});
    return Object.entries(data).map((item: any[]) => ({
      name: item[0],
      total: item[1],
    }));
  }

  findMaxItems(totalDataByItem: any) {
    const findMax = totalDataByItem.reduce((prev: any, current: any) =>
      prev.total > current.total ? prev : current
    );
    const maxIndexLocation = totalDataByItem.reduce(
      (accumulator: any, currentValue: any, currentIndex: any) =>
        currentValue.total === findMax.total
          ? accumulator.concat(currentIndex)
          : accumulator,
      []
    );
    const result: any = [];
    maxIndexLocation.forEach((key: any) => {
      result.push(totalDataByItem[key].name);
    });
    return result.toString();
  }

  showNotesDestination = false;
  isDiffDestination = false;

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

  onDeleteSttItem(item: SttNumberDetail) {
    this.sttNumberToDelete = item.sttNo;
    this.onDeleteSttNumber()
  }

  get dimensionDivider() {
    return FlagsPermissionBagging.config_dimension_divider.getValue();
  }
}
</script>

<style scoped>
.create-bagging .popup-message {
  padding-left: 0px;
  padding-right: 0px;
}
.lp-checkbox ::v-deep(.p-checkbox .p-checkbox-box.p-highlight) {
  background-color: #b82025 !important;
  border-color: #b82025 !important;
}
.lp-checkbox ::v-deep(.p-checkbox .p-checkbox-box:not(.p-disabled).p-focus) {
  box-shadow: 0 0 0 0.2rem rgba(0, 0, 0, 0);
  border-color: #d4d5d8;
}
.lp-checkbox
  ::v-deep(.p-checkbox
    .p-checkbox-box:not(.p-disabled):not(.p-highlight):hover) {
  border-color: #b82025 !important;
}
</style>
