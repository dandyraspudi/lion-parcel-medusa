<template>
  <PageDetailLazyLoad v-if="isLoadingDetail" />
  <template v-else>
    <div
      class="flex flex-row justify-between items-center border-b border-gray-lp-400 z-20"
    >
      <div class="flex flex-row my-4">
        <img
          src="@/app/ui/assets/svg/arrow-left.svg"
          @click="goBack"
          class="w-5 mr-3 cursor-pointer"
          alt="back"
        />
        <div
          class="font-semibold text-20px mr-4 text-black-lp-200 title-layout"
        >
          {{ getTitle }}
        </div>
      </div>
    </div>
    <div
      class="flex flex-col px-4 text-12px xxl:text-14px gap-y-4 overflow-y-auto pb-20 mt-6 w-10/12"
      :key="reRenderManualBooking"
    >
      <div>
        <!-- STT Manual & No Reference -->
        <SectionSTTManualReference
          ref="sttManualReference"
          v-model="manualBooking"
          v-model:error="error"
          :formType="formType"
          :disabledRefExt="true"
          :isSttRetail="isSttRetail"
          :checkoutPaymentMethod="checkoutPaymentMethod"
          :isSttForeign="isSttForeign"
        />
        <div class="mt-4">
          <!-- Section Sender Detail -->
          <SectionSenderDetail
            ref="senderDetail"
            v-model="manualBooking"
            v-model:error="error"
            :accountIsNonForeign="!isSttForeign"
            :disableSaveSender="disableSaveSender"
            :isDisableDeliverySender="isDisableDeliverySender"
            :existCustomerSender="existCustomerSender.existSender"
            :isDisabledCommodity="isDisabledCommodity"
            @checkFocus="focusedText = true"
            @autofillCommodity="autofillCommodity"
            @autofillCommodityNotFound="autofillCommodityNotFound"
          />
        </div>

        <div class="my-4">
          <SectionRecipientDetail
            ref="recipientDetail"
            v-model="manualBooking"
            :error="error"
            :accountIsNonForeign="!isSttForeign"
            :listKGs="listKGs"
            :disableSaveReceiver="disableSaveReceiver"
            :postalCodeDestinationOptions="postalCodeDestinationOptions"
            :isDisableDeliveryReceiver="isDisableDeliveryReceiver"
            @onSearchZipCode="setPostalCode"
            @onChangeDistrict="setDestination"
            :existCustomerReceiver="existCustomerReceiver.existReceiver"
            errorMessageDestinationCity=""
            :deliveryFeeType="deliveryFeeType"
            @onSelectAddressType="onSelectAddressType"
            @onFocusedText="focusedText = true"
            @checkFocus="focusedText = true"
            :form="manualBooking"
          />
        </div>
        <!-- Detail Barang & Jenis Pengiriman -->
        <div class="p-6 rounded-xl border border-gray-lp-1300 flex flex-col">
          <div class="flex flex-row items-center gap-x-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M9 12C9 12.55 9.45 13 10 13H14C14.55 13 15 12.55 15 12C15 11.45 14.55 11 14 11H10C9.45 11 9 11.45 9 12Z"
                fill="#A7A8AA"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M17.0002 3H7.00018C6.69018 3 6.39019 3.15 6.20019 3.4L3.20019 7.4C3.19368 7.40918 3.18733 7.41843 3.18113 7.42776C3.06709 7.59016 3 7.78763 3 8V20C3 20.55 3.45 21 4 21H20C20.55 21 21 20.55 21 20V8C21 7.93796 20.9943 7.8772 20.9833 7.81821C20.9568 7.66842 20.8958 7.52471 20.8002 7.4L17.8002 3.4C17.6102 3.15 17.3102 3 17.0002 3ZM18.0002 7L16.5002 5H13V7H18.0002ZM11 7V5H7.50018L6.00018 7H11ZM5 9H19V19H5V9Z"
                fill="#A7A8AA"
              />
            </svg>
            <Title
              fontColor="text-black"
              :fontSize="20"
              label="Detail Barang & Jenis Pengiriman"
            />
          </div>

          <div class="flex mt-4 flex-col">
            <!-- PACKAGE DETAIL -->
            <SectionPackageDetail
              ref="packageDetail"
              v-model="manualBooking"
              :error="error"
              :deliveryFeeType="deliveryFeeType"
              :errorEmbargo="errorEmbargo"
              v-model:errorEstimationPrice="errorEstimationPrice"
              :formType="formType"
              @onChangeCommodities="onChangeCommodities"
              :isDisabledCommodity="isDisabledCommodity"
              :isCodAmount="showCodSection"
              @checkFocus="focusedText = true"
              :showGoodsCategory="enabledCommodityT1B1B2TKP01"
              :goodsNames="manualBooking.goodsNames"
              :estimationPrice="manualBooking.sttGoodsEstimatePrice"
              :isShowBanner="false"
            >
              <template #woodpacking>
                <Woodpacking
                  ref="woodpacking"
                  v-model:modelValue="manualBooking.sttIsWoodPacking"
                  :city="manualBooking.sttOriginCityId"
                  :isDisabled="
                    manualBooking.sttIsWoodPackingKeeped ||
                      (isBookingShipment &&
                        (manualBooking.sttLastStatus === 'BKD' ||
                          manualBooking.sttLastStatus === 'STT ADJUSTED'))
                  "
                  :eligibleAccess="eligibleToWoodpacking"
                  :eligibleAccessForShipment="woodpackingForshipment"
                  version="v2"
                  @setFocus="checkFocus"
                />
              </template>
            </SectionPackageDetail>
            <!-- PACKAGE DETAIL -->
          </div>
          <!-- FTZ BATAM -->
          <div class="flex flex-col" v-if="isFtzAccount">
            <div class="border-t my-6 border-gray-lp-400" />
            <Title
              :fontSize="16"
              :label="$t('bookingShipment.column.crossBorderInformation')"
              fontColor="text-gray-lp-300"
              :hint="accountIsForeign ? '' : '(Khusus area BATAM)'"
            />
            <div class="flex flex-row mt-4">
              <div class="w-full mr-2">
                <div class="font-semibold text-black-lp-300 flex flex-row">
                  <p class="text-14px xxl:text-14px">
                    {{ $t("bookingShipment.column.taxIdentificationNumber") }}
                  </p>
                  <div class="ml-1 relative">
                    <img
                      @mouseenter="isOpenTooltipTax = true"
                      @mouseleave="isOpenTooltipTax = false"
                      :src="
                        isOpenTooltipTax
                          ? require('@/app/ui/assets/svg/info-red.svg')
                          : require('@/app/ui/assets/svg/info.svg')
                      "
                      alt=""
                    />
                    <Tooltip
                      v-show="isOpenTooltipTax"
                      :title="$t('bookingShipment.tooltip.tax')"
                      :message="$t('bookingShipment.tooltip.taxMsg')"
                      footer=""
                      class="w-200px ml-8"
                      style="margin-top: -2.8em"
                    />
                  </div>
                </div>
                <lp-input
                  v-if="!isSttForeign"
                  v-model="manualBooking.sttTaxNumber"
                  :format="formatted"
                  @change="validateTaxNumber"
                  errorCaption="Masukan No. NPWP dengan benar"
                  :error="error.taxNumber"
                  :placeholder="
                    $t('bookingShipment.placeholder.taxIdentificationNumber')
                  "
                  maxLength="20"
                  :disabled="isDisableTax"
                  :disableBackground="isDisableTax"
                  show-max-length
                />
                <lp-input
                  v-else
                  v-model="manualBooking.sttTaxNumber"
                  :placeholder="
                    $t('bookingShipment.placeholder.taxIdentificationNumber')
                  "
                  :maxLength="20"
                  show-max-length
                  :disabled="isDisableTax"
                  :disableBackground="isDisableTax"
                  @change="checkFocus"
                />
              </div>
              <div class="w-full ml-2">
                <div class="font-semibold text-black-lp-300 flex flex-row">
                  <p class="text-14px xxl:text-14px">
                    {{ $t("bookingShipment.column.shipmentStatus") }}
                  </p>
                  <div class="ml-1 relative">
                    <img
                      @mouseenter="isOpenTooltipStatusGoods = true"
                      @mouseleave="isOpenTooltipStatusGoods = false"
                      :src="
                        isOpenTooltipStatusGoods
                          ? require('@/app/ui/assets/svg/info-red.svg')
                          : require('@/app/ui/assets/svg/info.svg')
                      "
                      alt=""
                    />
                    <Tooltip
                      v-show="isOpenTooltipStatusGoods"
                      :title="$t('bookingShipment.tooltip.shipmentStatus')"
                      :message="$t('bookingShipment.tooltip.shipmentStatusMsg')"
                      footer=""
                      style="width: 250px; margin-left: 2.6em; margin-top: -2.8em"
                    />
                  </div>
                </div>
                <Select
                  :onOpenSelect="
                    () => {
                      checkFocus();
                      onOpenSelect();
                      setFieldIndex(12);
                    }
                  "
                  :onCloseSelect="onCloseSelect"
                  :isOpenMenu="isStatusGoods"
                  :value="manualBooking.sttSenderStatus"
                  :onChooseSelect="onSelectStatus"
                  :dataSelect="
                    !accountIsForeign
                      ? listStatusGoodsForIndonesian
                      : listStatusGoodsForEnglish
                  "
                  class="w-full whitespace-no-wrap my-1.5 z-10"
                  :isError="!isSttForeign ? errorMandatory[12] : false"
                  :isDisabled="isDisableDeliveryStatus"
                  :disabledBackground="isDisableDeliveryStatus"
                />
                <div
                  v-if="!isSttForeign && errorMandatory[12]"
                  class="text-red-lp-100 text-14px xxl:text-14px flex pl-1 gap-x-2"
                >
                  <img
                    src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                    class="w-4.5 max-w-none"
                    alt="warning"
                  />
                  {{ $t("bookingShipment.error.shipmentStatus") }}
                </div>
              </div>
            </div>
            <div class="flex flex-row mt-4">
              <div class="w-full mr-2" v-if="!isSttForeign">
                <div class="font-semibold text-black-lp-300 flex flex-row">
                  <p>{{ $t("bookingShipment.column.piecePerPack") }}</p>
                  <div class="ml-1 relative">
                    <img
                      @mouseenter="isOpenTooltipPiecePerPack = true"
                      @mouseleave="isOpenTooltipPiecePerPack = false"
                      :src="
                        isOpenTooltipPiecePerPack
                          ? require('@/app/ui/assets/svg/info-red.svg')
                          : require('@/app/ui/assets/svg/info.svg')
                      "
                      alt=""
                    />
                    <Tooltip
                      v-show="isOpenTooltipPiecePerPack"
                      title="Piece Per Pack"
                      message="Piece per pack adalah jumlah barang yang ada dalam satu koli."
                      footer=""
                      style="width: 250px; margin-left: 2.6em; margin-top: -2.8em"
                    />
                  </div>
                </div>
                <lp-input
                  v-model="manualBooking.sttPiecePerPack"
                  :format="formatPiecePerPack"
                  @change="checkFocus"
                  placeholder="Masukkan total koli per kemasan"
                  :error="errorMandatory[13]"
                  :errorCaption="
                    errorMandatory[13]
                      ? 'Total koli per kemasan wajib diisi'
                      : ''
                  "
                  :disabled="isDisableSTTPiecePerPack"
                  :disableBackground="isDisableSTTPiecePerPack"
                />
              </div>
              <div class="w-full ml-2" v-if="!isSttForeign">
                <div class="font-semibold text-black-lp-300 flex flex-row">
                  <p>Komoditas Selanjutnya</p>
                  <div class="ml-1 relative">
                    <img
                      @mouseenter="isOpenTooltipNextCommodity = true"
                      @mouseleave="isOpenTooltipNextCommodity = false"
                      :src="
                        isOpenTooltipNextCommodity
                          ? require('@/app/ui/assets/svg/info-red.svg')
                          : require('@/app/ui/assets/svg/info.svg')
                      "
                      alt=""
                    />
                    <Tooltip
                      v-show="isOpenTooltipNextCommodity"
                      title="Komoditas Selanjutnya"
                      message="Isi dengan komoditas barang yang ada dalam satu koli."
                      footer=""
                      style="width: 250px; margin-left: 2.6em; margin-top: -2.8em"
                    />
                  </div>
                </div>
                <lp-input
                  v-model="manualBooking.sttNextCommodity"
                  placeholder="Masukan komoditas selanjutnya"
                  @change="validateNextCommodity"
                  :error="errorMandatory[14] || error.nextCommodity"
                  errorCaption="Komoditas selanjutnya wajib diisi"
                  @focus="setFieldIndex(14)"
                  :disabled="isDisableNextCommodity"
                  :disableBackground="isDisableNextCommodity"
                />
              </div>
            </div>
          </div>
          <!-- ADDITIONAL INFO -->

          <hr
            class="mb-8 mt-4"
            v-if="isProductInterpack && eligibleAdditionalInfo"
          />
          <div
            v-if="isProductInterpack && eligibleAdditionalInfo"
            class="flex flex-col"
          >
            <SectionAdditionalInfoInterpack
              v-model="manualBooking"
              v-model:error="errAditionalInfo"
              :photos="getAdditionalInfoPhotos"
              @update:modelValue="setAdditionalInfo"
            />
          </div>
          <hr class="my-4" />
          <div class="flex flex-col">
            <Title class="flex pb-6" label="Berat barang" :fontSize="16" />
            <div
              class="
                w-full
              "
            >
              <div class="flex w-full flex-row gap-x-6 pt-6">
                <div
                  class="w-1/12 font-semibold text-12px xxl:text-14px text-center text-gray-lp-300"
                >
                  No
                </div>
                <div
                  class="w-40 font-semibold text-12px xxl:text-14px flex flex-row text-gray-lp-300"
                >
                  {{ $t("bookingShipment.column.grossWeight") }}
                  <span class="font-normal text-gray-lp-500">&nbsp;(kg)</span>
                  <div class="relative">
                    <img
                      @mouseenter="isOpenTooltipWeight = true"
                      @mouseleave="isOpenTooltipWeight = false"
                      :src="
                        isOpenTooltipWeight
                          ? require('@/app/ui/assets/svg/info-red.svg')
                          : require('@/app/ui/assets/svg/info.svg')
                      "
                      alt=""
                      class="ml-2"
                    />
                    <Tooltip
                      v-show="isOpenTooltipWeight"
                      :title="$t('bookingShipment.tooltip.weight')"
                      :message="$t('bookingShipment.tooltip.weightMsg')"
                      footer=""
                      style="width: 280px; margin-left: 2.6em; margin-top: -2.6em"
                    />
                  </div>
                </div>
                <div
                  class="w-4/12 font-semibold text-12px xxl:text-14px text-gray-lp-300"
                >
                  {{ $t("bookingShipment.column.dimensionsPackage") }}
                  <span class="font-normal text-gray-lp-500"
                    >&nbsp;({{
                      $t("bookingShipment.placeholder.dimensionsPackage")
                    }})</span
                  >
                </div>
                <div
                  class="w-36 font-semibold text-14p text-center text-gray-lp-300"
                >
                  {{ $t("bookingShipment.column.dimensionWeight") }}
                </div>
              </div>
              <div class="w-full">
                <div class="border-t mt-4"></div>
                <div
                  v-for="(key, index) in listKGs"
                  :key="index"
                  class="flex flex-col py-6 border-b"
                >
                  <div class="flex flex-row items-center gap-x-6">
                    <div
                      class="w-1/12 text-12px xxl:text-14px font-montserrat text-center"
                    >
                      {{ index + 1 }}
                    </div>
                    <div class="w-40">
                      <lp-input
                        v-model="key.grossWeight"
                        :format="formatFloat"
                        @change="checkFocus"
                        placeholder="e.g 20"
                        :maxLength="isMaxLengthGrossWeight"
                        :error="
                          errorEmbargo.weightStatus ||
                            validateFullFilledWeight(key.grossWeight) ||
                            validateEditWeightLoss('grossWeight')
                        "
                        :errorCaption="
                          validateEditWeightLoss('grossWeight')
                            ? 'Perubahan penurunan berat tidak diijinkan'
                            : `Berat wajib diisi`
                        "
                        :isErrorIconCaption="false"
                        :errorIcon="false"
                        @focus="setFieldIndex(17)"
                        @update:modelValue="
                          setOnValidationHws(key.grossWeight, index)
                        "
                        @onClickViewDisabledInput="onClickWeightAdjustment"
                        :disabled="
                          isDisablePieceDetail || disabledWeightAdjustment
                        "
                        :showViewDisabledInput="disabledWeightAdjustment"
                      />
                    </div>
                    <div class="w-4/12 bg-white">
                      <InputDimension
                        v-model:length="key.dimension.length"
                        v-model:width="key.dimension.width"
                        v-model:height="key.dimension.height"
                        @input="calculationVolumeWeight(index)"
                        @change="checkFocus"
                        :error="
                          errorEmbargo.lengthStatus ||
                            validateFullFilledVolume(key.volumeWeight) ||
                            validateEditWeightLoss('volumeWeight')
                        "
                        :errorCaption="
                          validateEditWeightLoss('volumeWeight')
                            ? 'Perubahan penurunan berat tidak diijinkan'
                            : validateFullFilledVolume(key.volumeWeight)
                            ? 'Dimensi/paket wajib diisi'
                            : ''
                        "
                        :withIcon="false"
                        @onClickViewDisabledInput="onClickWeightAdjustment"
                        :disabled="
                          isDisablePieceDetail ||
                            key.isDimensionDisabled ||
                            disabledWeightAdjustment
                        "
                        :showViewDisabledInput="disabledWeightAdjustment"
                      />
                    </div>
                    <div
                      class="w-36 text-12px xxl:text-14px font-montserrat text-center"
                    >
                      {{ volumeWeight(key.volumeWeight) }}
                      Kg
                    </div>
                    <div v-if="configRuleAdjustStt.config.adjustPieceRemove.rule == 'EDITABLE' || ableToAddKgsByWhiteList" class="w-20">
                      <div
                        @click="removeKGs(index)"
                        v-show="listKGsDefault.length < listKGs.length"
                        class="self-center cursor-pointer ml-3 relative"
                      >
                        <div
                          class="img-close-icon"
                          @mouseenter="isHoverEnter(index)"
                          @mouseleave="isHoverDelete = false"
                        >
                          <Tooltip
                            v-show="isHoverDelete && index === cacheIndex"
                            message="Hapus Barang"
                            title=""
                            footer=""
                            style="width: 135px; margin-left: 1.5em; margin-top: -1.3em"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div v-if="key.errorHws" class="flex flex-row pl-5 pt-1">
                    <div class="w-1/12" />
                    <img
                      src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                      class="w-4.5 max-w-none"
                      alt="exclamation tiangle red"
                    />
                    <p
                      class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2"
                    >
                      Berat mulai
                      {{ configHeavyWeightMinimum.heavyWeightMinimum }} kg hanya
                      1 koli. Ubah berat atau booking baru.
                    </p>
                  </div>
                </div>
                <!-- section warning -->
                <div
                  v-if="showWarningHws"
                  class="flex flex-row justify-start gap-x-6 mb-6`"
                >
                  <div class="w-1/12" />
                  <div
                    class="flex flex-row px-4 pt-2 pb-3 rounded-md mt-4 w-max bg-warning-hws"
                  >
                    <Icons
                      width="16"
                      height="16"
                      name="announce"
                      class="mr-2"
                    />
                    <p class="text-gray-lp-300 text-12px"></p>
                    Berat diatas
                    {{ configHeavyWeightMinimum.heavyWeightMinimum }} kg akan
                    dikenakan biaya tambahan & Anda tidak dapat menambah koli
                    lagi.
                  </div>
                </div>
                <!-- section warning -->
              </div>
            </div>
            <div
              v-if="errorMessageChWeight"
              class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2 pt-2 pb-4"
            >
              <img
                src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                class="w-4.5 max-w-none"
                alt="exclamation tiangle red"
              />
              <span
                v-if="isErrorMaxChWeightGoods || isErrorMaxChWeightDimension"
              >
                Total berat melebihi batas maksimum. Cek & atur ulang berat.
              </span>
              <span v-else>
                Berat kotor sudah melebihi batas berat, Anda tidak bisa ubah
                berat lagi.
              </span>
            </div>
            <div
              v-if="(configRuleAdjustStt.config.adjustPieceAdd.rule === 'EDITABLE') || (isMaxAddKgs || ableToAddKgsByWhiteList) "
              class="flex flex-row justify-between text-12px xxl:text-14px px-6 my-6"
            >
              <div v-if="(isMaxAddKgs || configRuleAdjustStt.config.adjustPieceAdd.rule === 'EDITABLE') || ableToAddKgsByWhiteList"
                @click="
                  validateTotalGrossWeight || validateTotalVolumeWeight || disabledWeightAdjustment || isMaxAddKgs || (isErrorHws || showWarningHws)
                    ? null
                    : addKGs()
                "
                :class="
                  `flex gap-3 ${
                    validateTotalGrossWeight || validateTotalVolumeWeight || disabledWeightAdjustment || isMaxAddKgs || (isErrorHws || showWarningHws)
                      ? 'text-gray-lp-600 cursor-not-allowed'
                      : 'text-red-lp-300 cursor-pointer'
                  }`
                "
              >
                <Icons
                  name="plus-circle"
                  :class="`${
                    validateTotalGrossWeight || validateTotalVolumeWeight || disabledWeightAdjustment || isMaxAddKgs || (isErrorHws || showWarningHws)
                      ? 'text-gray-lp-600'
                      : 'text-red-lp-300'
                  }`"
                />
                Tambah Barang
              </div>
              <div v-else
                @click="validateTotalGrossWeight || validateTotalVolumeWeight || disabledWeightAdjustment || isMaxAddKgs || (isErrorHws || showWarningHws)
                      ? null : addKGs()"
                :class="
                  `flex gap-3 ${
                    validateTotalGrossWeight || validateTotalVolumeWeight || disabledWeightAdjustment || isMaxAddKgs || (isErrorHws || showWarningHws)
                      ? 'text-gray-lp-600 cursor-not-allowed'
                      : 'text-red-lp-300 cursor-pointer'
                  }`
                "
              >
                <Icons
                  name="plus-circle"
                  :class="
                    `${
                      validateTotalGrossWeight || validateTotalVolumeWeight || disabledWeightAdjustment || isMaxAddKgs || (isErrorHws || showWarningHws)
                        ? 'text-gray-lp-600'
                        : 'text-red-lp-300'
                    }`
                  "
                />
                Tambah Barang
              </div>
            </div>
            <SectionUploadPhotoForWeightAdjustment
              v-if="
                onShowSectionAdjustmentWeight(
                  manualBooking.sttShipmentId,
                  manualBooking.sttNo
                )
              "
              class="mt-4"
              ref="section-weight-adjustment"
              v-model:showViewAdjustment="showViewAdjustment"
              title="Upload bukti foto untuk ubah berat"
              :watermark="manualBooking.sttNo"
              :modelValue="manualBooking.sttWeightAttachFiles"
              @onUploadImage="upload"
              @onDeleteImage="remove"
            />
            <div class="">
              <DataWrapper
                :fontSize="14"
                :label="$t('bookingShipment.column.selectServiceType')"
                class="w-full mr-4 mt-2"
              >
                <BannerProductType class="mt-3 mb-4" v-if="!isSttForeign" />
                <product-poster
                  ref="renderPoster"
                  :productType="
                    manualBooking.sttProductTypeName.toLowerCase() ===
                    'jumbopackh2h'
                      ? 'jumbopack'
                      : manualBooking.sttProductTypeName.toLowerCase()
                  "
                  @choseeProduct="onSelectProduct"
                  @setErrorTriggered="setErrorDestintaionProductUpselling"
                  :isOnePack="isOnePack"
                  :isJumboPack="!!manualBooking.sttShipmentId"
                  :isSameday="showSameDay"
                  :isFormForeign="isSttForeign"
                  version="v2"
                  isEdit
                  hideKgs
                  :isDisabledProduct="isDisabledProduct"
                  :booking-type="formType"
                />
              </DataWrapper>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="w-10/12">
      <SectionFooterBooking
        :showCurrency="visiblePrice || shipmentC1Cod"
        :isDisabled="getIsDisableButton"
        :payload="payload"
        :formType="bookingType"
        :isCodRetailApplied="isCodRetailApplied"
        :isVolumeWeight="isVolumeWeight"
        :isGrossWeight="isGrossWeight"
        :totalItem="listKGs.length"
        :totalGrossWeight="totalGrossWeight"
        :totalDimensionWeight="totalVolumeWeight"
        :chargeableWeight="
          isCampaign
            ? totalCampaignChargeableWeight.toString().replace('.', ',')
            : totalChargeableWeight
        "
        @updateStatusErrorEmbargo="updateStatusErrorEmbargo"
        @setDiscount="setDiscount"
        :isCampaign="isCampaign"
        :goodsValue="manualBooking.sttGoodsEstimatePrice"
        :isSttForeign="isSttForeign"
      />
    </div>
    <Modal
      v-show="isErrorAdd && isErrorSpesificRate"
      :onSubmit="closeModalError"
      :title="titleErrorspesification"
      :message="errorCause"
      image="image-modal-warning"
      textSuccess="OK"
      class="px-8"
    />
    <ErrorMessage
      v-if="isErrorAdd && !isErrorSpesificRate"
      :errorType="errorCause"
      :onCancel="closeModalError"
      :onTryAgain="booking"
      modal
    />
    <Modal
      v-show="openSuccess"
      :onSubmit="onCloseSuccess"
      :title="$t('Perubahan Booking Berhasil !')"
      :message="
        `Detail STT “${manualBooking.sttNo}” ${$t(
          'bookingShipment.message.updated'
        )}.`
      "
      image="image-modal-success"
      textSuccess="OK"
      class="px-8"
    >
      <template #custom>
        <card v-if="discount.isDiscount" :isShadow="false" class="mt-3">
          <h2 class="text-14px pt-5 text-black-lp-300 font-bold">
            {{ $t("bookingShipment.error.totalPayment") }}
          </h2>
          <div class="flex items-center justify-center py-3">
            <div class="text-gray-lp-600 line-through text-14px mr-3">
              {{ formatPrice(discount.totalBeforeDiscount) }}
            </div>
            <div class="text-red-lp-100 font-bold text-18px">
              {{ formatPrice(discount.totalAfterDiscount) }}
            </div>
          </div>
        </card>
      </template>
    </Modal>
    <Modal
      v-show="isEditTerminated"
      :onSubmit="handlerClose"
      :onClose="handlerCancelClose"
      :title="$t('Yakin Keluar Halaman?')"
      :message="
        $t(
          'Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar dari halaman ini.'
        )
      "
      image="badge-confirmation-general"
      :textSuccess="$t('bookingShipment.action.buttonQuit')"
      :textCancel="$t('bookingShipment.action.buttonStay')"
      class="px-8"
    />
    <ModalErrorNotAllowEdit
      :custom-path="customPath"
      :show="isModalNotAllowEdit"
    />
  </template>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import InputDimension from "@/app/ui/components/input-dimension/index.vue";
import Checkbox from "primevue/checkbox";
import formatInputMoney from "@/app/infrastructures/misc/common-library/FormatInputMoney";
import isUrlUpdateVersion from "@/app/infrastructures/misc/common-library/IsUrlUpdateVersion";
import maxLengthPhoneNumber from "@/app/infrastructures/misc/common-library/MaxLengthPhoneNumber";
import prefixAlgoEstimationShow from "@/app/infrastructures/misc/common-library/PrefixAlgoEstimationShow";
import removeNewLineWhitespace from "@/app/infrastructures/misc/common-library/RemoveNewLineWhitespace";
// import Calculation from "./edit-payment-detail/calculation.vue";
// import Uncalculation from "./edit-payment-detail/uncalculation.vue";
import { BookingController } from "@/app/ui/controllers/BookingController";
import debounce from "lodash/debounce";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import ModalErrorNotAllowEdit from "@/app/ui/views/shipment/booking/component/modal-error-not-allow-edit.vue";
import { maxLengthWeight } from "../component/modules";
import ErrorMessageBooking from "../component/error-message/destination-vendor-ninja.vue";
import LpInputSearch from "@/app/ui/components/lp-input-search/index.vue";
import WarningSttCod from "@/app/ui/views/shipment/booking/component/error-message/warning-stt-cod.vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import SelectPhoneCountry from "../component/select-phone-country.vue";
import SectionSTTManualReference from "./components/section-stt-manual-reference.vue";
import SectionSenderDetail from "./components/section-sender-detail.vue";
import SectionRecipientDetail from "./components/section-recipient-detail.vue";
import SectionPackageDetail from "./components/section-package-detail.vue";
import SectionAdditionalInfoInterpack from "./components/section-additional-info-interpack.vue";
import SectionFooterBooking from "./components/footer-booking/index.vue";

import {
  codePhoneCountry,
  maxKg,
  totalGrossWeightSikat,
  totalGrossWeightNonSikat,
  promoPrefix,
  volumeWeightForProduct,
  prefixDisableDimensionC1,
  gapValidationCHWeightTokped
} from "@/app/ui/views/shipment/booking/booking-utils";
import { ProductConfigurationRuleList } from "@/domain/entities/Product";
import { ProductController } from "@/app/ui/controllers/ProductController";
import { ProductConfigurationRuleRequestParams } from "@/data/payload/api/ProductApiRequest";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import BannerProductType from "@/app/ui/views/shipment/booking/component/banner-product-type.vue";
import ProductPoster from "../component/product-poster/index.vue";
import { FlagsFeatureShipmentC1 } from "@/feature-flags/flags-shipment-c1";
import AdditionalInfo from "../component/additional-info/index.vue";
import RadioButton from "primevue/radiobutton";
import {
  DeleteHydraFileRequest,
  EditBooking,
  UploadHydraFileRequest
} from "@/data/payload/api/BookingRequest";
import formatPriceRP from "@/app/infrastructures/misc/common-library/FormatPriceRP";
import formatPriceRM from "@/app/infrastructures/misc/common-library/FormatPriceRM";
import {
  formatPriceWithoutCurrency,
  parsingErrorResponse,
  storeDatatoLocalStorage,
  getDataLocalStorage
} from "@/app/infrastructures/misc/Utils";
import Woodpacking from "../component/woodpacking/index.vue";
import SectionUploadPhotoForWeightAdjustment from "../component/section-upload-photo-for-weight-adjusment/index.vue";
import { UploadMultiple } from "@/domain/entities/MainApp";
import { HeavyWeightSurchargeController } from "@/app/ui/controllers/HeavyWeightSurchargeController";
import { DistrictData } from "@/domain/entities/Location";
import { ShipmentBookingDetail, SttPieces } from "@/domain/entities/ShipmentBooking";
import { FlagsPermissionBooking } from "@/feature-flags/flag-booking";
import { InternationalDocumentController } from "@/app/ui/controllers/InternationalDocumentController";
import { RequestInternationalDocumentDetail } from "@/domain/entities/InternationalDocument";
import { CommodityController } from "@/app/ui/controllers/CommodityController";
import { isEligibleForMaxVolumeWeightDiscount } from "@/app/infrastructures/misc/common-library/IsEligibleForMaxVolumeWeightDiscount";
import { SttReferenceAdjustment, SttAdjustment } from "@/domain/entities/ShipmentBooking";
import { getRoundedChargeableWeightByRules } from '@/app/infrastructures/misc/common-library/getRoundedChargeableWeightByRules';

interface Diskon {
  isDiscount: boolean;
  totalTariff: number;
  totalAfterDiscount: number;
  totalBeforeDiscount: number;
}

@Options({
  components: {
    WarningSttCod,
    Title,
    Tooltip,
    InputDimension,
    Checkbox,
    // Calculation,
    // Uncalculation,
    ModalErrorNotAllowEdit,
    ErrorMessageBooking,
    LpInputSearch,
    SelectPhoneCountry,
    BannerProductType,
    ProductPoster,
    AdditionalInfo,
    RadioButton,
    Woodpacking,
    SectionUploadPhotoForWeightAdjustment,
    SectionSTTManualReference,
    SectionSenderDetail,
    SectionRecipientDetail,
    SectionPackageDetail,
    SectionAdditionalInfoInterpack,
    SectionFooterBooking
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (
      !this.openSuccess &&
      !this.isModalNotAllowEdit &&
      !this.NotAllowEditC1Shipment
    ) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      BookingController.setShowModalSuccess(false);
      next();
    }
  },
  computed: {
    getTitle() {
      return this.$route.meta.name;
    }
  },
  watch: {
    manualBooking: {
      handler(newVal) {
        if (JSON.stringify(newVal) !== JSON.stringify(this.originalManualBooking)) {
          BookingController.setDirty(true);
        }
      },
      deep: true
    },
    listKGs: {
      handler(newVal) {
        if (JSON.stringify(newVal) !== JSON.stringify(this.originalListKgs)) {
          BookingController.setDirty(true);
        }
      },
      deep: true
    }
  }
})
export default class Edit extends Vue {
  get isEnableCodBooking() {
    return FlagsMedusa.config_new_cod_booking_enable.isEnabled();
  }

  get isCodRetailApplied() {
    return this.manualBooking.sttIsCod || this.manualBooking.sttIsDfod;
  }

  get maxAddressLength() {
    return FlagsMedusa.config_max_address.getValue();
  }
    configRuleAdjustStt = new SttReferenceAdjustment({
    config: new SttAdjustment()
  })

  //action
  openSave() {
    return BookingController.showModalManualBooking;
  }

  closeModalBooking() {
    BookingController.setShowModalManualBooking(false);
  }

  get titleErrorspesification() {
    return BookingController.titleErrorspesification;
  }

  booking() {
    this.isSubmit = true;
    BookingController.editBooking(
      new EditBooking({
        id: this.payload.id,
        isMixpack: this.payload.isMixpack,
        sttNoRefExternal: this.payload.sttNoRefExternal,
        sttTaxNumber: this.payload.sttTaxNumber,
        sttGoodsEstimatePrice: this.payload.sttGoodsEstimatePrice,
        sttGoodsStatus: this.payload.sttGoodsStatus,
        sttOriginCityId: this.payload.sttOriginCityId,
        sttOriginDistrictId: this.payload.sttOriginDistrictId,
        sttDestinationCityId: this.payload.sttDestinationCityId,
        sttDestinationDistrictId: this.payload.sttDestinationDistrictId,
        sttSenderName: this.payload.sttSenderName,
        sttSenderPhone: this.payload.sttSenderPhone,
        sttSenderAddress: this.payload.sttSenderAddress,
        sttIsSaveSender: this.payload.sttIsSaveSender,
        sttRecipientName: this.payload.sttRecipientName,
        sttRecipientAddress: this.payload.sttRecipientAddress,
        sttRecipientAddressType: this.payload.sttRecipientAddressType,
        sttRecipientPhone: this.payload.sttRecipientPhone,
        sttIsSaveRecipient: this.payload.sttIsSaveRecipient,
        sttInsuranceType: this.payload.sttInsuranceType,
        sttProductType: this.payload.sttProductType,
        sttCommodityCode: this.payload.sttCommodityCode,
        sttClientSttId: this.payload.sttClientSttId,
        sttVendorSttId: this.payload.sttVendorSttId,
        sttIsCod: this.payload.sttIsCod,
        sttIsDfod: this.payload.sttIsDfod,
        sttWeightAttachFiles: this.payload.sttWeightAttachFiles,
        sttAttachFiles: this.payload.sttAttachFiles,
        sttCommodityDetail: this.payload.sttCommodityDetail,
        codHandling: this.payload.codHandling,
        sttIsDo: this.payload.sttIsDo,
        sttIsWoodpacking: this.payload.sttIsWoodpacking,
        sttPieces: this.payload.sttPieces,
        sttPiecePerPack: this.payload.sttPiecePerPack,
        sttNextCommodity: this.payload.sttNextCommodity,
        sttCodAmount: this.payload.sttCodAmount,
        postalCodeDestination: this.payload.postalCodeDestination,
        sttIsPad: this.payload.sttIsPad,
        sttRecipientEmail: this.payload.sttRecipientEmail,
        sttKtpImage: this.payload.sttKtpImage,
        sttTaxImage: this.payload.sttTaxImage,
        sttIdentityNumber: this.payload.sttIdentityNumber,
        sttInterTaxNumber: this.payload.sttInterTaxNumber
      })
    );
  }

  get isErrorSpesificRate() {
    return BookingController.errorSpesificByRate;
  }

  get isErrorAdd() {
    return BookingController.isErrorEditBooking;
  }

  get errorCause() {
    return BookingController.isErrorCauseEditBooking;
  }

  closeModalError() {
    BookingController.setErrorEditBooking(false);
    if (this.isErrorEmbargo) {
      this.updateStatusErrorEmbargo(true);
    }
  }

  get openSuccess() {
    return BookingController.showModalSuccess;
  }

  get isModalNotAllowEdit() {
    return !this.manualBooking.sttIsAllowEdit;
  }

  get isShipmentC1() {
    return this.manualBooking.sttShipmentId.match(/^C1|^C2/gi);
  }

  get NotAllowEditC1Shipment() {
    if (AccountController.accountData.isPosAccount) {
      return (
        this.isShipmentC1 &&
        !prefixDisableDimensionC1(
          String(AccountController.accountData.account_id)
        )
      );
    }

    if (AccountController.accountData.isConsoleAccount && this.isShipmentC1) {
      return true;
    }

    return this.isModalNotAllowEdit;
  }

  onCloseSuccess() {
    this.goBack();
    BookingController.setShowModalSuccess(false);
  }

  get messageSuccess() {
    return BookingController.messageSuccess;
  }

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

  goBack() {
    this.$router.push(`${this.customPath}`);
  }

  get customPath() {
    return this.$route.meta.customPath
      ? `/shipment/${this.$route.meta.customPath}`
      : `${this.$route?.meta?.bookingPath}`;
  }

  get reRenderManualBooking() {
    return BookingController.reRenderManualBooking;
  }

  // tooltip
  isOpenTooltipManualSTT = false;
  isOpenTooltipShipmentID = false;
  isOpenTooltipStatusGoods = false;
  isOpenTooltipInsurance = false;
  isOpenTooltipTax = false;
  isOpenTooltipWeight = false;
  isOpenTooltipPiecePerPack = false;
  isOpenTooltipNextCommodity = false;

  error = {
    sttManual: false,
    productName: false,
    taxNumber: false,
    sender: false,
    sttSenderPhoneCode: false,
    phoneSender: false,
    phoneCodeSender: false,
    phoneCharMinimalSender: false,
    receiver: false,
    sttRecipientPhoneCode: false,
    phoneReceiver: false,
    phoneCodeReceiver: false,
    phoneCharMinimalReceiver: false,
    estimationPrice: false,
    grossWeight: false,
    maxPerPieces: false,
    maxTotalGrossWeight: false,
    product: false,
    insurance: false,
    addressSender: false,
    addressReceiver: false,
    nextCommodity: false,
    senderPhoneLimited: "",
    senderPhoneIsBlacklist: ""
  };
  
  // disable FTZ
  isDisableTax = false;
  isDisableDeliveryStatus = false;
  isDisableSTTPiecePerPack = false;
  isDisableNextCommodity = false;

  checkEditableFtzForm() {
    this.isDisableTax = !!this.manualBooking.sttTaxNumber;
    this.isDisableDeliveryStatus = !!this.manualBooking.sttSenderStatus;
    this.isDisableSTTPiecePerPack = !!this.manualBooking.sttPiecePerPack;
    this.isDisableNextCommodity = !!this.manualBooking.sttNextCommodity;
  }

  async mounted() {
    this.getInsurancesTypeDelivery();
    await this.getDetail();
    await AccountController.checkAccountLocation();
    await this.fetchProductConfigurableRule();
    await this.getAdjustmentStt();
    this.fetchDestinationCity("");
    this.filterProductsDelivery("");
    this.setVendorNinja();
    this.processErrorEstimationPrice(
      this.manualBooking.sttGoodsEstimatePrice,
      this.manualBooking.sttProductTypeName === "OTOPACK150" ||
        this.manualBooking.sttProductTypeName === "OTOPACK250"
    );
    this.mountedProductUpsellingDefault();
    ShipmentBookingController.setWeightAttachFileInitialEdit();
    HeavyWeightSurchargeController.setMinimumHeavyWeightSurcharge({
      value: 0,
      existMinimum: false
    });
    this.showWarningHws = false;
    await this.getConfigHws(
      this.manualBooking.sttProductTypeName,
      this.manualBooking.sttCommodityCode
    );
    this.onSetErrorHws();
    storeDatatoLocalStorage(
      "list-kg",
      ShipmentBookingController.shipmentBookingDetail.SttPieces
    );
    this.onCheckDisableWeightAdjustment();
    this.totalChargeableWeightKeeped = this.isCampaign
      ? this.totalCampaignChargeableWeight
      : this.totalChargeableWeight;
    // this.loadPostalCode(this.manualBooking.sttDestinationAddress.id, true);
    if (this.manualBooking.postalCodeDestination) {
      this.manualBooking.postalCodeDestination = {
        id: this.manualBooking.postalCodeDestination,
        name: this.manualBooking.postalCodeDestination,
      };
    }
    this.checkEditableFtzForm();
    this.listKGsDefault = JSON.parse(
      getDataLocalStorage("list-kg") || "[]"
    );
    this.originalManualBooking = JSON.parse(JSON.stringify(this.manualBooking));
    this.originalListKgs = JSON.parse(JSON.stringify(this.listKGs));
    BookingController.setDirty(false);
    this.loadingBeforeDirty = false;
  }
  listKGsDefault = []
  created() {
    window.addEventListener("keydown", this.onEnterBooking);
  }

  unmounted() {
    ShipmentBookingController.resetDetail();
    window.removeEventListener("keydown", this.onEnterBooking);
  }

  // exist customer
  get existCustomerSender(): any {
    return BookingController.existSender;
  }

  get existCustomerReceiver(): any {
    return BookingController.existReceiver;
  }

  // check input focused
  focusedText = false;

  checkFocus(value = "") {
    this.focusedText = true;
    if (this.isErrorEmbargo) {
      this.updateStatusErrorEmbargo(false);
    }

    this.isErrorMaxChWeightDimension =
      typeof value === "object" && this.isShipmentMp;
    this.isErrorMaxChWeightGoods =
      typeof value === "string" && this.isShipmentMp;
  }

  get defaultDimension() {
    return ShipmentBookingController.shipmentBookingDetail.defaultDimensions;
  }

  get disabledInput() {
    return this.manualBooking.sttColumnDisabled;
  }

  loadingBeforeDirty = true;
  originalManualBooking = new ShipmentBookingDetail();
  get manualBooking(): any {
    return ShipmentBookingController.shipmentBookingDetail;
  }

  get isLastStatusProofOfDelivery() {
    return this.manualBooking.sttLastStatus.toLowerCase() === "pod";
  }

  get disableStatusProofOfDelivery() {
    return (
      (this.formType === "client" &&
        this.getAccount.accountType !== "internal") ||
      !this.isLastStatusProofOfDelivery
    );
  }

  get id(): number {
    return Number(0);
  }

  get sttNumber(): string {
    return String(this.$route.params.id)
  }

  get isAuth(): any {
    return this.$route.meta.isAuth;
  }

  async getDetail() {
    await ShipmentBookingController.getEditBookingDetail({
      id: this.id,
      sttNo: this.sttNumber,
      isAuth: this.isAuth,
      pageType: "adjustment"
    });
  }

  get isLoadingDetail() {
    return ShipmentBookingController.isLoadingDetail;
  }

  // weight & dimension
  originalListKgs: SttPieces[] = []
  get listKGs() {
    return ShipmentBookingController.shipmentBookingDetail.SttPieces;
  }

   get isMaxAddKgs() {
    return this.listKGs.length > 14;
   }
  addKGs() {
    if (this.configRuleAdjustStt?.config?.adjustPieceAdd?.rule !== 'EDITABLE') {
        return;
      }
   if (this.disabledWeightAdjustment) {
        this.onClickWeightAdjustment();
        return;
      }
    const volume = volumeWeightForProduct(
      this.manualBooking.sttProductTypeName
    );
    const weight = (10 * 10 * 10) / volume;
    const splitVolumeWeight = weight
      .toString()
      .replace(".", ",")
      .split(",");
    const front = splitVolumeWeight[0];
    const behind = splitVolumeWeight[1]
      ? "," + splitVolumeWeight[1].slice(0, 3)
      : "";
    if (this.listKGs.length > 14) {
      return;
    }
    this.listKGs.push(
      new SttPieces(
        0,
        0,
        {
          length: 10,
          width: 10,
          height: 10
        },
        weight,
        front + behind,
        false,
        false
      )
    );
  }

  isMaxLengthGrossWeight: any = null;

  formatFloat(value: string) {
    const regex = value
      .replace(/[^0-9.,]/, "")
      .replace(/\./g, ",")
      .replace(/,,/g, ",")
      .replace(/,\./g, ",")
      .replace(/,(\d+),/g, ",$1");

    this.isMaxLengthGrossWeight = maxLengthWeight(regex) + 1;
    return regex;
  }

  isCountGrossWeigth = false;

  validateGrossWeightPerKoli(value: number): boolean {
    if (value > maxKg) {
      this.isCountGrossWeigth = true;
      return true;
    }
    this.isCountGrossWeigth = false;
    return false;
  }

  calculationVolumeWeight(index: number) {
    const volume = volumeWeightForProduct(
      this.manualBooking.sttProductTypeName
    );
    const dividerVolumeByProduct = volume;

    this.listKGs[index].volumeWeight =
      (this.listKGs[index].dimension.length *
        this.listKGs[index].dimension.width *
        this.listKGs[index].dimension.height) /
      dividerVolumeByProduct;

    const split = this.listKGs[index].volumeWeight
      .toString()
      .replace(".", ",")
      .split(",");
    const front = split[0];
    const behind = split[1] ? "," + split[1].slice(0, 3) : "";
    this.listKGs[index].convertVolumeWeight = front + behind;
  }

  get validateTotalGrossWeight(): boolean {
    const total = Number(this.totalGrossWeight.replace(",", "."));
    return total > maxKg;
  }

  get validateTotalVolumeWeight(): boolean {
    let total = 0;
    this.listKGs.forEach((e: any) => (total += Number(e.volumeWeight)));
    return total > maxKg;
  }

  get arrGrossWeight() {
    let res = [];
    res = this.listKGs.map((key: any) => {
      return Number(key.grossWeight.toString().replace(/,/g, "."));
    });
    return res;
  }

  get totalGrossWeight() {
    return this.arrGrossWeight
      .reduce((a, b) => {
        return a + b;
      }, 0)
      .toLocaleString("id");
  }

  get arrVolumeWeight() {
    let res = [];
    res = this.listKGs.map((key: any) => {
      key.volumeWeight = Number(key.volumeWeight.toString().replace(/,/g, "."));
      return key.volumeWeight;
    });
    return res;
  }

  get totalVolumeWeight() {
    return this.arrVolumeWeight
      .reduce((a, b) => {
        return a + b;
      }, 0)
      .toLocaleString("id");
  }

  volumeWeight(value: any) {
    const split = value
      .toString()
      .replace(".", ",")
      .split(",");
    const front = split[0];
    const behind = split[1] ? "," + split[1].slice(0, 3) : "";
    return front + behind;
  }

  get productConfigRuleActive() {
    const isRetail = !this.manualBooking.sttClient.clientId;
    const clientId = this.isReverseJourneyPrefix
      ? this.manualBooking.sttBookedForId
      : this.manualBooking.sttClient.clientId;

    return this.productConfigurationRuleList.findProductConfigRule(
      this.manualBooking.sttProductTypeName,
      clientId,
      isRetail
    );
  }

  get isCampaign() {
    return this.productConfigRuleActive.isCampaign;
  }

  get isGrossWeight() {
    const x = Number(this.totalGrossWeight.replace(",", "."));
    const y = Number(this.totalVolumeWeight.replace(",", "."));
    return x > y;
  }

  get isVolumeWeight() {
    const x = Number(this.totalGrossWeight.replace(",", "."));
    const y = Number(this.totalVolumeWeight.replace(",", "."));
    return x < y;
  }

  get totalCampaignChargeableWeight() {
    let total: any = 0;
    const x = Number(this.totalGrossWeight.replace(",", "."));
    const y = Number(this.totalVolumeWeight.replace(",", "."));
    if (this.totalGrossWeight || this.totalVolumeWeight) {
      total = totalGrossWeightSikat(
        this.isCampaign,
        x,
        y,
        this.totalGrossWeight,
        this.totalVolumeWeight
      );
    } else {
      total = totalGrossWeightNonSikat(this.isCampaign, x, y);
    }
    return total;
  }

  get totalChargeableWeight() {
    // let total: any = 0;
    // const x = Number(this.totalGrossWeight.replace(",", "."));
    // const y = Number(this.totalVolumeWeight.replace(",", "."));
    // if (
    //   this.totalGrossWeight.includes(",") ||
    //   this.totalVolumeWeight.includes(",")
    // ) {
    //   total = this.compareTotalGrossAndVolume(x, y);
    // } else {
    //   total = `${x > y ? x : y}`;
    // }
    //
    // const isEligible = isEligibleForMaxVolumeWeightDiscount({
    //   productType: this.manualBooking.sttProductTypeName,
    //   volumeWeight: this.totalVolumeWeight,
    //   shipmentType: this.manualBooking.sttShipmentId
    // });
    // if (isEligible && this.formType !== "client") {
    //   return getRoundedChargeableWeightByRules({
    //     productType: this.manualBooking.sttProductTypeName,
    //     rule: this.productConfigRuleActive.parameter,
    //     chargeableWeight: x
    //   });
    // }
    // return getRoundedChargeableWeightByRules({
    //   productType: this.manualBooking.sttProductTypeName,
    //   rule: this.productConfigRuleActive.parameter,
    //   chargeableWeight: total
    // });

    return BookingController.estimationPrice.chargeableWeight;
  }

  validateEditWeightLoss(type: string) {
    // Return true to show validation if internal account or validatePrefix is false
    if (this.getAccount.accountType !== "internal") {
      if (this.validatePrefixs) return false;

      const currentChargeableWeight = this.isCampaign
        ? this.totalCampaignChargeableWeight 
        : this.totalChargeableWeight;
      const isCurrentChargeableBelowFromPreviousChargeableWeight =
        currentChargeableWeight < this.manualBooking.sttTotalChargeAbleWeight;

      const grossWeight = Number(this.totalGrossWeight.replace(",", "."));
      const totalGrossWeight = Number(
        this.totalGrossWeightForValidation.replace(",", ".")
      );
      if (type === "grossWeight") {
        return grossWeight < totalGrossWeight;
      }

      const volumeWeight = Number(this.totalVolumeWeight.replace(",", "."));
      const totalVolumeWeight = Number(
        this.totalVolumeWeightForValidation.replace(",", ".")
      );
      if (type === "volumeWeight") {
        return (
          isCurrentChargeableBelowFromPreviousChargeableWeight &&
          volumeWeight < totalVolumeWeight
        );
      }
      return isCurrentChargeableBelowFromPreviousChargeableWeight;
    }
    return false;
}

  validateEditOverWeightMp() {
    const currentChargeableWeight = this.isCampaign
      ? this.totalCampaignChargeableWeight
      : this.totalChargeableWeight;
    if (this.isShipmentMp) return currentChargeableWeight >= 5;
    return false;
  }

  get validatePrefixs() {
    const shipmentId = this.manualBooking.sttShipmentId;

    return (
      this.validatePrefixManual &&
      this.validatePrefixFavorite &&
      !shipmentId.startsWith("AG") &&
      !shipmentId.startsWith("AD") &&
      !shipmentId.startsWith("AO") &&
      !shipmentId.startsWith("ACA") &&
      !shipmentId.startsWith("ACB") &&
      !shipmentId.startsWith("AI")
    );
  }

  get validatePrefixManual() {
    const sttNo = this.manualBooking.sttNo;
    return !sttNo.startsWith("11") && !sttNo.startsWith("10");
  }

  get validatePrefixFavorite() {
    const shipmentId = this.manualBooking.sttShipmentId;
    return !shipmentId.startsWith("AP") && !shipmentId.startsWith("AS");
  }
  get errorMaxChWeight() {
    const currentChargeableWeight = this.isCampaign
      ? this.totalCampaignChargeableWeight
      : this.totalChargeableWeight;

    return gapValidationCHWeightTokped(
      this.totalChargeableWeightKeeped,
      currentChargeableWeight
    );
  }
  isErrorMaxChWeightDimension = false;
  isErrorMaxChWeightGoods = false;
  get errorAfterEditChWeight(): boolean {
    return (
      this.errorMaxChWeight &&
      (this.isErrorMaxChWeightGoods || this.isErrorMaxChWeightDimension)
    );
  }
  get errorMessageChWeight(): boolean {
    const first =
      this.onShowSectionAdjustmentWeight(
        this.manualBooking.sttShipmentId,
        this.manualBooking.sttNo
      ) &&
      this.isShipmentMp &&
      this.errorMaxChWeight;

    return first || this.errorAfterEditChWeight;
  }
  get disabledButtonErrorTokpedWeight() {
    return (
      this.errorMaxChWeight &&
      (this.isErrorMaxChWeightDimension || this.isErrorMaxChWeightGoods)
    );
  }
  get isShipmentMp() {
    const shipmentId =
      this.manualBooking.sttShipmentId || this.manualBooking.sttNoRefExternal;
    return (
      shipmentId.startsWith("T1") ||
      shipmentId.startsWith("TKLP") ||
      shipmentId.startsWith("TKP")
    );
  }
  totalChargeableWeightKeeped = 0;

  compareTotalGrossAndVolume(x: number, y: number) {
    let total = 0;
    if (x > y) {
      total = x;
    } else {
      total = y;
    }
    return total;
  }

  get enabledCommodityT1B1B2TKP01() {
    const prefix =
      this.manualBooking.sttShipmentId || this.manualBooking.sttNoRefExternal;
    return (
      prefix.startsWith("T1") ||
      prefix.startsWith("B1") ||
      prefix.startsWith("B2") ||
      prefix.startsWith("TKP")
    );
  }

  get convertedArr() {
    /* eslint-disable @typescript-eslint/camelcase */
    let rebuildArr = [];
    rebuildArr = this.listKGs.map((key: any) => ({
      stt_piece_id: key.pieceId,
      stt_piece_length: key.dimension.length,
      stt_piece_width: key.dimension.width,
      stt_piece_height: key.dimension.height,
      stt_piece_gross_weight: parseFloat(
        Number(key.grossWeight.toString().replace(",", ".")).toString()
      ),
      stt_piece_volume_weight: parseFloat(Number(key.volumeWeight).toFixed(3))
    }));
    return rebuildArr;
  }

  checkIntersection() {
    const result = true;
    for (const el of this.convertedArr) {
      if (
        this.piecesAreZero(
          el.stt_piece_gross_weight,
          el.stt_piece_width,
          el.stt_piece_length,
          el.stt_piece_height
        )
      ) {
        return false;
      }
    }
    return result;
  }

  piecesAreZero(weight: number, width: number, length: number, height: number) {
    return weight === 0 || width === 0 || length === 0 || height === 0;
  }

  // tax number
  formatted(value: string) {
    const newValue = value.replace(/[^0-9.-]/g, "");
    return newValue;
  }

  validateTaxNumber(value: string) {
    this.focusedText = true;
    if (value.length !== 0 && value.length < 20) {
      this.error.taxNumber = !/[0-9-.]+/.test(value);
      this.error.taxNumber = true;
    } else {
      this.error.taxNumber = false;
    }
  }

  formatEstimationPrice(value: string) {
    return this.isSttForeign
      ? this.formatRinggit(value)
      : this.formatRupiah(value);
  }

  formatRupiah(value: string) {
    return formatInputMoney(value.replace(/[\D]+/g, ""));
  }

  formatRinggit(value: any) {
    return formatPriceWithoutCurrency(Number(value), "MYR");
  }

  formatPiecePerPack(value: string) {
    return value.replace(/[\D]+/g, "").replace(/\D|^0+/g, "");
  }

  // address type types
  isOpenSelectAddressType = false;

  get listAddressType() {
    const defaultChoices: any = [
      {
        name: this.$t("bookingShipment.column.office"),
        value: "office"
      },
      {
        name: this.$t("bookingShipment.column.home"),
        value: "home"
      }
    ];

    return defaultChoices;
  }

  onOpenSelectAddressType() {
    this.isOpenSelectAddressType = true;
  }

  onCloseSelectAddressType() {
    this.isOpenSelectAddressType = false;
  }

  onSelectAddressType() {
    this.focusedText = true;
  }

  // insurance
  insurance: any = {
    "Insurance Free": "free",
    "Insurance Basic": "basic",
    "Insurance Premium": "premium",
    free: "free",
    basic: "basic",
    premium: "premium"
  };

  get getInsuranceName() {
    return this.insurance[this.manualBooking.sttInsuranceName];
  }

  set setInsuranceName(value: string) {
    this.insurance[value] = value;
  }

  get setInsuranceName() {
    return this.insurance;
  }

  isOpenSelectInsurance = false;

  onOpenSelectInsurance() {
    this.isOpenSelectInsurance = true;
  }

  onCloseSelectInsurance() {
    this.isOpenSelectInsurance = false;
  }

  onSelectStatusInsurance(name: string, value: string) {
    this.manualBooking.sttInsuranceName = value;
    this.setInsuranceName = value;
    this.focusedText = true;

    const insurance = this.listInsurance.find(
      (item: any) => item.value == value
    );
    this.error.insurance = insurance?.status === "Inactive";
  }

  // status good
  listStatusGoods = [
    { name: "Pilih status pengiriman yang akan dikirim", value: "" },
    { name: "Ecommerce", value: "ecommerce" },
    { name: "Produk lokal / Batam", value: "batam" },
    { name: "Eks luar Batam / transit", value: "transit" },
    { name: "Salah kirim / return", value: "return" },
    { name: "Personal effect", value: "personal-effect" }
  ];

  get listStatusGoodsForIndonesian() {
    return [
      { name: "Pilih status pengiriman yang akan dikirim", value: "" },
      { name: "Ecommerce", value: "ecommerce" },
      { name: "Produk lokal / Batam", value: "batam" },
      { name: "Eks luar Batam / transit", value: "transit" },
      { name: "Salah kirim / return", value: "return" },
      { name: "Personal effect", value: "personal-effect" }
    ];
  }

  get listStatusGoodsForEnglish() {
    return [
      { name: "Select shipment status", value: "" },
      { name: "Retail", value: "retail" },
      { name: "Diplomatic pouch", value: "diplomatic-pouch" },
      { name: "Personal effect", value: "personal-effect" },
      { name: "Marketplace", value: "ecommerce" }
    ];
  }

  isStatusGoods = false;

  onOpenSelect() {
    this.isStatusGoods = true;
  }

  onCloseSelect() {
    this.isStatusGoods = false;
  }

  onSelectStatus(key: string, value: string) {
    this.manualBooking.sttSenderStatus = value;
    this.focusedText = true;
    this.setFieldIndex(10);
  }

  // location tracked
  get origin() {
    const detail = LocationController.districtDetail;
    return {
      id: detail.id,
      name: `${detail.name}, ${detail.cityName}`,
      code: `${detail.code}`,
      cityCode: `${detail.cityCode}`
    };
  }

  getDestination() {
    return LocationController.getDetailDistrictByDistrictCode({
      districtCode: this.manualBooking.sttDestinationDistrictId
    });
  }

  get destination() {
    return LocationController.destinationDistrict;
  }

  // destination city
  destinations = [];
  fetchDestinationCity = debounce((search: string) => {
    LocationController.getDistrictList({
      search: search,
      status: "",
      page: 1,
      limit: 10,
      type:
        this.manualBooking.sttReturnCod === "Yes"
          ? "within-city,forward-area"
          : "",
      cache: true
    });
  }, 250);

  get isLoadingDestinationCity() {
    return LocationController.isLoadingDistrict;
  }

  get destinationCityList() {
    return LocationController.districtData.districtData
      .filter(key => key.status.toLowerCase() === "active")
      .map(e => ({
        id: e.id,
        name: `${e.name}, ${e.cityName}`,
        code: e.code,
        cityCode: e.cityCode,
        status: e.status.toLowerCase(),
        type: e.type,
        vendorCode: e.vendorCode,
        isCod: e.isCod
      }));
  }

  refs: any = "";

  detailDistrict = new DistrictData();

  setDestination(val: any) {
    if (!val) {
      this.postalCodeDestinationOptions = [];
    }
    LocationController.setDestinationDistrict(val);

    this.setVendorNinja();
    this.focusedText = true;

    if (this.isErrorEmbargo) {
      this.updateStatusErrorEmbargo(false);
    }
    this.manualBooking.postalCodeDestination = "";
    if (this.manualBooking.sttDestinationAddress) {
      this.loadUpsellingProduct();
      this.loadPostalCode(val);
    } else {
      this.resetProductUpselling();
    }
    this.callZipCodeForForeign();
  }

  async callZipCodeForForeign() {
    if (this.manualBooking.sttDestinationAddress && this.isSttForeign) {
      this.loadPostalCode();
    }
  }

  postalCodeDestinationOptions: any = [];
  setPostalCode(value: any) {
    this.postalCodeDestinationOptions = value;
  }

  loadUpsellingProduct() {
    if (!this.isDisabledProduct) {
      this.manualBooking.sttProductTypeName = "";
      const visiblePricePosterProduct = this.visiblePrice;
      const renderPoster: any = this.$refs.renderPoster;
      renderPoster?.getPosterProduct(
        "",
        this.payload.sttOriginDistrictId,
        this.payload.sttDestinationDistrictId,
        visiblePricePosterProduct,
        this.clientlientIdForProductUpselling.accountRefId,
        this.clientlientIdForProductUpselling.accountType
      );
    }
  }

  resetProductUpselling() {
    if (!this.isDisabledProduct) {
      const renderPoster: any = this.$refs.renderPoster;
      renderPoster?.resetAllProduct();
    }
  }

  mapPostalCodeOptions(districtData: DistrictData, zipCode = "") {
    return {
      id: districtData.id,
      name: zipCode,
      districtName: districtData.name,
      cityName: districtData.cityName,
      code: districtData.code,
      vendorCode: districtData.vendorCode,
      cityCode: districtData.cityCode,
      type: districtData.type,
      isCod: districtData.isCod,
      status: districtData.status,
      postalCode: zipCode,
      originZipCode: districtData.originZipCode
    };
  }

  mapZipCodeList(districtData: DistrictData) {
    return districtData.destinationListZipCode.length
      ? districtData.destinationListZipCode
      : this.manualBooking.sttDestinationAddress.postalCode
      ? [this.manualBooking.sttDestinationAddress.postalCode]
      : [];
  }

  async loadPostalCode(val = "", isMounted = false) {
      const responseDistrictData = await LocationController.getDetailDistrict({
        id: this.manualBooking.sttDestinationAddress.id,
        notSaveDetail: true
      });

      const zipCode = responseDistrictData.destinationZipCode || this.manualBooking.sttDestinationAddress.postalCode;
      const zipCodeList = this.mapZipCodeList(responseDistrictData)


      if (!zipCodeList.length || !zipCode) return

      if (!zipCodeList.length) {
        this.postalCodeDestinationOptions = [];
        if (val !== "zipcode") {
          ShipmentBookingController.setPostalCodeDestination("");
        }
        return;
      }

      if (zipCode.includes(",")) {
        this.postalCodeDestinationOptions = zipCodeList.map(
          (item: any) => {
            return this.mapPostalCodeOptions(responseDistrictData, item);
          }
        );
        ShipmentBookingController.setPostalCodeDestination(
          this.manualBooking.sttDestinationAddress.postalCode
            ? this.mapPostalCodeOptions(
                responseDistrictData,
                this.manualBooking.sttDestinationAddress.postalCode
              )
            : this.postalCodeDestinationOptions[0]
        );

      } else {
        ShipmentBookingController.setPostalCodeDestination(
          this.mapPostalCodeOptions(responseDistrictData, zipCode)
        );
        this.postalCodeDestinationOptions = zipCodeList.map((zc: string) => {
          return this.mapPostalCodeOptions(responseDistrictData, zc);
        })
      }
  }

  get isValidPostalCodeDestination() {
    if (this.manualBooking.sttProductTypeName === "INTERPACK" || this.manualBooking.sttProductTypeName === "INTERPACKMAXI") {
      return typeof this.manualBooking.postalCodeDestination === "object"
        ? !!this.manualBooking.postalCodeDestination.name
        : !!this.manualBooking.postalCodeDestination;
    }
    return true;
  }

  setVendorNinja() {
    ShipmentBookingController.setVendorNinja(
      this.manualBooking.sttDestinationAddress
    );
  }

  get isVendorNinja() {
    return ShipmentBookingController.isVendorNinja;
  }

  get isVendorNinjaValid() {
    if (this.isVendorNinja) {
      return this.listKGs?.length === 1;
    }
    return true;
  }

  // product type
  filterProductsDelivery = debounce((search: string) => {
    BookingController.getProductsDelivery({
      search: search,
      page: 1,
      limit: 99,
      status: "active"
});
  }, 250);

  get productsDelivery() {
    return BookingController.productsDelivery.data.map(e => ({
      id: e.id,
      name: e.name,
      status: e.status
    }));
  }

  get isLoadingProduct() {
    return BookingController.loadingProductsDelivery;
  }

  async onSelectProduct(obj: any) {
    if (obj) {
      if (obj.status === "ACTIVE") {
        this.manualBooking.sttProductTypeName = obj.name;
        this.focusedText = true;
        for (let i = 0; i < this.listKGs.length; i++) {
          this.calculationVolumeWeight(i);
        }
        this.loadPostalCode(this.manualBooking.postalCodeDestination?.name);
        this.resetPhoto();
      } else {
        this.error.product = true;
      }
      this.setStatusInsurance(obj.name, obj.status === "ACTIVE");
    }

    if (this.isErrorEmbargo) {
      this.updateStatusErrorEmbargo(false);
    }
    if (
      this.manualBooking.sttProductTypeName &&
      this.manualBooking.sttCommodityCode
    ) {
      await this.getConfigHws(
        this.manualBooking.sttProductTypeName,
        this.manualBooking.sttCommodityCode
      );
      this.onSetErrorHws();
    }
  }

  setNameCustomer(search: string, type: string) {
    this.focusedText = true;
    if (type === "senders") {
      ShipmentBookingController.setNameSenderToEdit(search); // set payload even if not choosing
    }
    if (type === "receivers") {
      ShipmentBookingController.setNameRecipientToEdit(search); // set payload even if not choosing
    }

    if (search.length >= 3) {
      BookingController.setIsLoadingCustomer(true);
      this.fetchCustomer(search);
    } else {
      return;
    }
  }

  setCustomer(search: string, type: string) {
    if (type === "senders") {
      ShipmentBookingController.setNameSenderToEdit(search); // set payload even if not choosing
    }
    if (type === "receivers") {
      ShipmentBookingController.setNameRecipientToEdit(search); // set payload even if not choosing
    }
  }

  fetchCustomer = debounce((search: string) => {
    BookingController.getCustomerList({ search: search, cache: true });
  }, 1000);

  get isLoadingCustomer() {
    return BookingController.isLoadingCustomer;
  }

  onChooseSenders(item: any) {
    item = {
      ...item,
      customerPhoneCode: codePhoneCountry(item.customerPhoneNumber).code,
      customerPhoneFlag: codePhoneCountry(item.customerPhoneNumber).flag,
      customerPhoneNumber: codePhoneCountry(item.customerPhoneNumber).number
    };

    this.manualBooking.sttSenderName = item.customerName;
    this.manualBooking.sttSenderAddress = item.customerAddress;
    this.manualBooking.sttSenderPhoneCode = item.customerPhoneCode;
    this.manualBooking.sttSenderPhoneFlag = item.customerPhoneFlag;
    this.manualBooking.sttSenderPhone = item.customerPhoneNumber;

    this.error.phoneCharMinimalSender = item.customerPhoneNumber.length < 5;
    this.validatePhoneSender(item.customerPhoneNumber);
  }

  onChooseReceivers(item: any) {
    item = {
      ...item,
      customerPhoneCode: codePhoneCountry(item.customerPhoneNumber).code,
      customerPhoneFlag: codePhoneCountry(item.customerPhoneNumber).flag,
      customerPhoneNumber: codePhoneCountry(item.customerPhoneNumber).number
    };

    this.manualBooking.sttRecipientName = item.customerName;
    this.manualBooking.sttRecipientAddress = item.customerAddress;
    this.manualBooking.sttRecipientPhoneCode = item.customerPhoneCode;
    this.manualBooking.sttRecipientPhoneFlag = item.customerPhoneFlag;
    this.manualBooking.sttRecipientPhone = item.customerPhoneNumber;

    this.error.phoneCharMinimalReceiver = item.customerPhoneNumber.length < 5;
    this.validatePhoneReceiver(item.customerPhoneNumber);
  }

  validatePhoneReceiver(value = "") {
    const phoneArray = value.split("");
    if (this.detectPhoneNumber(phoneArray) && phoneArray.length > 14) {
      const newPhone = value.slice(0, -1);
      ShipmentBookingController.setReceiverPhoneToEdit(newPhone);
    } else {
      ShipmentBookingController.setReceiverPhoneToEdit(value);
    }
    this.focusedText = true;
    this.error.phoneReceiver = !/^\d+$/.test(value);
  }

  validatePhoneSender(value = "") {
    const phoneArray = value.split("");
    if (this.detectPhoneNumber(phoneArray) && phoneArray.length > 14) {
      const newPhone = value.slice(0, -1);
      ShipmentBookingController.setSenderPhoneToEdit(newPhone);
    } else {
      ShipmentBookingController.setSenderPhoneToEdit(value);
    }
    this.focusedText = true;
    this.error.phoneSender = !/^\d+$/.test(value);
  }

  detectPhoneNumber(phoneArray: Array<string>) {
    return phoneArray.find(
      () => phoneArray[0] === "0" && phoneArray[1] === "8"
    );
  }

  // formater
  formatNumber(value: string) {
    return value.replace(/[\D]+/g, "");
  }

  get disableSaveSender() {
    return (
      !this.manualBooking.sttSenderName ||
      !this.manualBooking.sttSenderPhone ||
      !this.manualBooking.sttSenderAddress ||
      this.error.sender ||
      this.error.sttSenderPhoneCode ||
      this.error.addressSender
    );
  }

  get disableSaveReceiver() {
    return (
      !this.manualBooking.sttRecipientName ||
      !this.manualBooking.sttRecipientPhone ||
      !this.manualBooking.sttRecipientAddress ||
      this.error.receiver ||
      this.error.sttRecipientPhoneCode ||
      this.error.addressReceiver
    );
  }

  onSaveCustomer = debounce((event: any, type: string) => {
    if (!event.target.checked) {
      return;
    }
    if (type === "sender") {
      if (
        this.manualBooking.sttSenderName &&
        this.manualBooking.sttSenderPhone
      ) {
        BookingController.addCustomer({
          name:
            typeof this.manualBooking.sttSenderName === "object"
              ? this.manualBooking.sttSenderName.customerName
              : this.manualBooking.sttSenderName,
          phone: `${this.manualBooking.sttSenderPhoneCode.substring(1)}${
            this.manualBooking.sttSenderPhone
          }`,
          address: this.manualBooking.sttSenderAddress
        });
      }
    } else if (type === "receiver") {
      if (
        this.manualBooking.sttRecipientName &&
        this.manualBooking.sttRecipientPhone
      ) {
        BookingController.addCustomer({
          name:
            typeof this.manualBooking.sttRecipientName === "object"
              ? this.manualBooking.sttRecipientName.customerName
              : this.manualBooking.sttRecipientName,
          phone: `${this.manualBooking.sttRecipientPhoneCode.substring(1)}${
            this.manualBooking.sttRecipientPhone
          }`,
          address: this.manualBooking.sttRecipientAddress
        });
      }
    }
  }, 1000);

  // detail shipment
  get detailShipment() {
    return {
      destination: this.destination,
      isSaveReceiver: false
    };
  }

  get isMixpack() {
    return AccountController.accountData.account_type === "client"
      ? AccountController.accountData.account_type_detail.isMixpack
      : false;
  }

  get payload(): any {
    return {
      ...this.payloadSectionOne,
      ...this.payloadSectionTwo,
      ...this.payloadSectionThree
    };
  }

  get payloadSectionOne() {
    return {
      id: this.manualBooking.sttId,
      isMixpack: this.isMixpack,
      sttNoRefExternal: this.manualBooking.sttNoRefExternal,
      sttTaxNumber: this.manualBooking.sttTaxNumber,
      sttGoodsEstimatePrice: Number(
        this.manualBooking.sttGoodsEstimatePrice
          .replace(/[.]/g, "")
          .replaceAll(",", ".")
      ),
      sttGoodsStatus: this.manualBooking.sttSenderStatus,
      sttOriginCityId: this.manualBooking.sttOriginCityId,
      sttOriginDistrictId: this.manualBooking.sttOriginDistrictId,
      sttDestinationCityId:
        this.destination.cityCode === "" ||
        this.destination.cityCode === "undefined"
          ? this.manualBooking.sttDestinationCityId
          : this.destination.cityCode,
      sttDestinationDistrictId:
        this.destination.code === ""
          ? this.manualBooking.sttDestinationDistrictId
          : this.destination.code,
      sttSenderName:
        typeof this.manualBooking.sttSenderName === "object"
          ? this.manualBooking.sttSenderName.customerName
          : this.manualBooking.sttSenderName,
      sttSenderPhone: `${this.manualBooking.sttSenderPhoneCode.substring(1)}${
        this.manualBooking.sttSenderPhone
      }`
    };
  }

  get payloadSectionTwo() {
    return {
      sttSenderAddress: this.manualBooking.sttSenderAddress,
      sttIsSaveSender: this.existCustomerSender.existSender,
      sttRecipientName:
        typeof this.manualBooking.sttRecipientName === "object"
          ? this.manualBooking.sttRecipientName.customerName
          : this.manualBooking.sttRecipientName,
      sttRecipientAddress: this.manualBooking.sttRecipientAddress,
      sttRecipientAddressType: this.manualBooking.sttRecipientAddressType,
      sttRecipientPhone: `${this.manualBooking.sttRecipientPhoneCode.substring(
        1
      )}${this.manualBooking.sttRecipientPhone}`,
      sttIsSaveRecipient: this.existCustomerReceiver.existReceiver,
      sttInsuranceType: this.getInsuranceName,
      sttProductType: this.manualBooking.sttProductTypeName,
      sttCommodityCode:
        typeof this.manualBooking.sttCommodityName === "object"
          ? this.manualBooking.sttCommodityName.code
          : this.manualBooking.sttCommodityCode,
      sttCommodityId:
        typeof this.manualBooking.sttCommodityName === "object"
          ? this.manualBooking.sttCommodityName.id
          : this.manualBooking.sttCommodityId,
      sttClientSttId: 0,
      sttVendorSttId: 0,
      sttIsCod: this.manualBooking.sttIsCod,
      sttIsDfod: this.manualBooking.sttIsDfod,
      sttRecipientEmail: this.manualBooking.sttRecipientEmail,
      sttKtpImage: this.manualBooking.sttKtpImage,
      sttTaxImage: this.manualBooking.sttTaxImage
    };
  }

  get payloadSectionThree() {
    return {
      sttIsPad: this.manualBooking.sttIsPad,
      sttCodAmount: this.manualBooking.sttIsDfod
        ? 0
        : Number(
            this.manualBooking.sttCodAmount.toString().replace(/[.]/g, "")
          ),
      sttIsDo: this.manualBooking.sttReturnCod === "Yes",
      sttIsWoodpacking: this.manualBooking.sttIsWoodPacking,
      sttPieces: this.convertedArr,
      sttPiecePerPack: Number(this.manualBooking.sttPiecePerPack),
      sttNextCommodity: this.manualBooking.sttNextCommodity,
      sttBooked: {
        sttShipmentId: this.manualBooking.sttShipmentId,
        sttBookedById: this.manualBooking.sttBookedById,
        sttBookedByType: this.manualBooking.sttBookedByType,
        sttBookedByCode: this.manualBooking.sttBookedByCode,
        sttBookedForId: this.manualBooking.sttBookedForId,
        sttBookedForType: this.manualBooking.sttBookedForType,
        sttBookedForCode: this.manualBooking.sttBookedForCode
      },
      sttShipmentId: this.manualBooking.sttShipmentId,
      postalCodeDestination:
        typeof this.manualBooking.postalCodeDestination === "object"
          ? this.manualBooking.postalCodeDestination?.name
          : this.manualBooking.postalCodeDestination,
      sttLastStatus: this.manualBooking.sttLastStatus,
      sttNo: this.manualBooking.sttNo,
      sttGrossWeight: this.totalGrossWeight,
      sttVolumeWeight: Number(
        this.totalVolumeWeight.toString().replace(",", ".")
      ),
      sttChargeableWeight: this.isCampaign
        ? Number(this.totalCampaignChargeableWeight)
        : Number(this.totalChargeableWeight.toString().replace(",", ".")),
      shipmentC1Cod: this.shipmentC1Cod,
      clientIdBranch: this.manualBooking.sttClient.clientId,
      promoPrefix: this.promoPrefix,
      codHandling: this.shipmentC1Cod ? this.manualBooking.codHandling : "",
      sttWeightAttachFiles: this.manualBooking.sttWeightAttachFiles.filter(
        (item: string) => item
      ),
      sttAttachFiles: this.manualBooking.sttAttachFiles.filter(
        (item: string) => item
      ),
      sttCommodityDetail: this.manualBooking.sttCommodityDetail,
      shipmentReverseJourney: this.manualBooking.sttReverseJourneyShipmentId,
      discountFavoritePercentage: this.manualBooking.discountFavoritePercentage,
      sttIdentityNumber: this.manualBooking.sttIdentityNumber,
      sttInterTaxNumber: this.manualBooking.sttInterTaxNumber,
      shipmentCreatedAt: this.manualBooking.shipmentCreatedAt,
      sttBookedAt: this.manualBooking.sttCreatedAt
    };
  }

  get isFormValid() {
    return !!(
      this.focusedText &&
      this.formValidationShipmentDetail &&
      this.formValidationShipmentGood &&
      this.isFormValidationError &&
      this.isFormValidationWeightVolume &&
      this.isFormValidationOther 
      // this.isPostalCodeValid
    );
  }

  get isPostalCodeValid(): boolean {
    return (
      this.manualBooking.postalCodeDestination?.name ||
      this.manualBooking.postalCodeDestination !== ""
    );
  }

  get formValidationShipmentDetail() {
    return (
      this.payload.sttDestinationCityId &&
      this.payload.sttDestinationDistrictId &&
      this.payload.sttSenderPhone &&
      this.payload.sttRecipientPhone &&
      this.payload.sttSenderName &&
      this.payload.sttRecipientName &&
      this.payload.sttSenderAddress &&
      this.payload.sttRecipientAddress
    );
  }

  get isCommodityActive() {
    return typeof this.manualBooking.sttCommodityName !== "string"
      ? this.manualBooking.sttCommodityName.status === "active"
      : this.manualBooking.sttCommodityName;
  }

  get formValidationShipmentGood() {
    const isDestinationActive = this.manualBooking.sttDestinationAddress;

    return (
      this.payload.sttCommodityCode &&
      this.payload.sttInsuranceType &&
      this.checkIntersection() &&
      this.payload.sttProductType &&
      this.payload.sttRecipientAddressType &&
      isDestinationActive &&
      this.isCommodityActive &&
      !this.isShipperAndConsigneeAddressIdentical
    );
  }

  get isFormValidationError() {
    return (
      !this.error.maxTotalGrossWeight &&
      !this.error.maxPerPieces &&
      !this.error.product &&
      !this.error.insurance &&
      !this.error.taxNumber &&
      !this.error.phoneCodeSender &&
      !this.error.phoneCodeReceiver &&
      !this.error.phoneCharMinimalSender
    );
  }

  get isFormValidationWeightVolume() {
    return (
      !this.validateTotalGrossWeight &&
      !this.validateTotalVolumeWeight &&
      !this.validateEditWeightLoss("grossWeight") &&
      !this.validateEditWeightLoss("volumeWeight")
    );
  }

  get isFormValidationOther() {
    return (
      this.isFtzRequiredForm &&
      this.isClientRequiredForm &&
      this.isEstimationGoodMandatory &&
      this.isVendorNinjaValid &&
      !this.error.phoneCharMinimalReceiver &&
      // this.isValidPostalCodeDestination &&
      !this.errorEstimationPrice &&
      !this.errorAfterEditChWeight
    );
  }

  // pos for client edit
  get formType() {
    if (
      this.manualBooking.sttClient?.clientName &&
      this.manualBooking.sttClient?.clientName?.toLowerCase() !==
        "customer apps"
    ) {
      return "client";
    }

    return this.conditionFormType();
  }

  conditionFormType() {
    return this.manualBooking.sttClient?.clientName &&
      this.manualBooking.sttClient?.clientName?.toLowerCase() ===
        "customer apps"
      ? "marketplace"
      : "manual";
  }

  async getInsurancesTypeDelivery() {
    await BookingController.getInsuranceTypesDelivery({
      insuranceConfig: 2
    });
  }

  disableAsuranceOtoPack = false;
  setStatusInsurance(productName: string, productStatus: boolean) {
    const product =
      (productName === "OTOPACK150" || productName === "OTOPACK250") &&
      productStatus;
    if (product) {
      this.manualBooking.sttInsuranceName = "basic";
      this.disableAsuranceOtoPack = true;
      this.processErrorEstimationPrice(
        this.manualBooking.sttGoodsEstimatePrice,
        true
      );
    } else {
      this.manualBooking.sttInsuranceName = this.insurance[
        this.manualBooking.sttInsuranceNameDefault
      ];
      this.disableAsuranceOtoPack = false;
      this.errorEstimationPrice = false;
    }
  }

  errorEstimationPrice = false;
  processErrorEstimationPrice(price: string, isOto: boolean) {
    const estimasi = Number(price.replace(/\./g, "").replaceAll(",", "."));
    if (
      this.otoAndEstimationMoreThanZero(isOto, estimasi) &&
      estimasi < 5000000
    ) {
      this.errorEstimationPrice = true;
    } else {
      this.errorEstimationPrice = false;
    }
  }

  otoAndEstimationMoreThanZero(isOto: boolean, estimasi: number) {
    return isOto && estimasi > 0;
  }

  get insuranceDisable() {
    return (
      this.isBookingShipment ||
      (this.formType === "client" &&
        this.getAccount.accountType !== "internal") ||
      !this.isLastStatusProofOfDelivery
    );
  }

  get listInsurance() {
    const defaultChoices: any = [
      {
        name: "Pilih Asuransi",
        value: "",
        status: ""
      }
    ];

    const insurance = BookingController.allInsuranceTypeDelivery.data.map(
      (e: any) => ({
        name: e.name,
        value: e.value,
        status: e.status
      })
    );

    return defaultChoices.concat(insurance);
  }

  get errorPhoneShipper() {
    let phoneShipper = "";
    if (BookingController.errorPhoneNumber) {
      if (
        BookingController.errorPhoneNumber.toLowerCase().includes("pengirim")
      ) {
        phoneShipper = BookingController.errorPhoneNumber;
      }
    }

    return phoneShipper;
  }

  get errorPhoneConsignee() {
    let phoneConsignee = "";
    if (BookingController.errorPhoneNumber) {
      if (
        BookingController.errorPhoneNumber.toLowerCase().includes("penerima")
      ) {
        phoneConsignee = BookingController.errorPhoneNumber;
      }
    }

    return phoneConsignee;
  }

  get getAccount(): any {
    return {
      accountType: AccountController.accountData.account_type,
      cityCode: AccountController.accountData.account_type_detail
        .partnerLocation
        ? AccountController.accountData.account_type_detail.partnerLocation
            .city_code
        : "",
      accountClientId: AccountController.accountData.account_type_detail.id
        ? AccountController.accountData.account_type_detail.id
        : ""
    };
  }

  get bookingType() {
    if (
      this.manualBooking.sttShipmentId &&
      this.manualBooking.sttClient.clientId === 0
    ) {
      return "shipment";
    } else if (
      !this.manualBooking.sttShipmentId &&
      this.manualBooking.sttClient.clientId === 0
    ) {
      return "manual";
    } else {
      return "client";
    }
  }

  updateStatusErrorEmbargo(status: boolean) {
    this.errorEmbargo.originCity = status;
    this.errorEmbargo.destinationCity = status;
    this.errorEmbargo.productType = status;
    this.errorEmbargo.comodity = status;
    this.errorEmbargo.weightStatus = status;
    this.errorEmbargo.lengthStatus = status;
  }

  // error embargo
  get isErrorEmbargo() {
    return BookingController.isErrorEmbargo;
  }

  errorEmbargo = {
    originCity: false,
    destinationCity: false,
    productType: false,
    comodity: false,
    weightStatus: false,
    lengthStatus: false
  };

  onUpdateEmbargoStatusFail() {
    if (this.isErrorEmbargo) {
      this.updateStatusErrorEmbargo(false);
    }
  }

  get isShipperAndConsigneeAddressIdentical() {
    if (
      this.manualBooking.sttSenderAddress === "" ||
      this.manualBooking.sttRecipientAddress === ""
    ) {
      return false;
    }
    return (
      this.manualBooking.sttSenderAddress?.toLowerCase() ===
      this.manualBooking.sttRecipientAddress?.toLowerCase()
    );
  }

  get isFtzRequiredForm() {
    if (this.isFtzAccount && !this.isSttForeign) {
      return !!(
        this.manualBooking.sttSenderStatus &&
        this.manualBooking.sttPiecePerPack &&
        this.manualBooking.sttNextCommodity
      );
    }

    if (this.isFtzAccount && this.isSttForeign) {
      return !!this.manualBooking.sttTaxNumber;
    }

    return true;
  }

  get isFtzAccount() {
    return (
      AccountController.accountData.account_location?.city_free_trade_zone ===
        "yes" ||
      this.manualBooking.sttPiecePerPack ||
      this.manualBooking.sttNextCommodity
    );
  }

  get isClientRequiredForm() {
    if (this.formType === "client") {
      return !!this.manualBooking.sttSenderStatus;
    }
    return true;
  }

  get isBookingShipment() {
    if (
      this.manualBooking.sttDestinationAddress === "" ||
      prefixAlgoEstimationShow(this.manualBooking.sttShipmentId)
    ) {
      return /^ARA|^ARB/.test(this.manualBooking.sttShipmentId);
    } else {
      return (
        !!this.manualBooking.sttShipmentId ||
        (this.formType === "client" &&
          this.manualBooking.sttIsCod &&
          this.getAccount.accountType !== "internal")
      );
    }
  }

  get isEstimationGoodMandatory() {
    if (this.getInsuranceName === "free") {
      return (
        this.payload.sttGoodsEstimatePrice >= 0 ||
        !this.payload.sttGoodsEstimatePrice
      );
    } else {
      return !(
        this.payload.sttGoodsEstimatePrice <= 0 ||
        !this.payload.sttGoodsEstimatePrice
      );
    }
  }

  prefixAlgoEstimationShow(algoId: string) {
    return prefixAlgoEstimationShow(algoId);
  }

  // error indicator mandatory
  currentFieldIndex = 0;

  setFieldIndex(index: number) {
    if (index > this.currentFieldIndex) {
      this.currentFieldIndex = index;
    }
  }

  isWeightFullFilled = false;

  validateFullFilledWeight(value: number): boolean {
    if (!value) {
      this.isWeightFullFilled = true;
      return true;
    }
    this.isWeightFullFilled = false;
    return false;
  }

  isVolumeFullFilled = false;

  validateFullFilledVolume(value: number): boolean {
    if (value === 0) {
      this.isVolumeFullFilled = true;
      return true;
    }
    this.isVolumeFullFilled = false;
    return false;
  }

  get errorMandatory() {
    return [
      !this.payload.sttProductType,
      !this.payload.sttSenderName,
      !this.payload.sttRecipientName,
      !this.payload.sttSenderPhone,
      !this.payload.sttRecipientPhone,
      !this.payload.sttSenderAddress,
      !this.payload.sttRecipientAddress,
      this.errorMandatoryDestinationColumn,
      false,
      this.errorMandatoryCommodityColumn,
      this.errorMandatoryEstimationPriceColumn,
      false
    ];
  }

  get errorMandatoryDestinationColumn() {
    return (
      !this.payload.sttDestinationDistrictId ||
      this.payload.sttDestinationDistrictId === "undefined"
    );
  }

  get errorMandatoryEstimationPriceColumn() {
    return (
      !this.payload.sttGoodsEstimatePrice && this.getInsuranceName !== "free"
    );
  }

  get errorMandatoryCommodityColumn() {
    return !this.manualBooking.sttCommodityName;
  }

  get errorMandatoryDetailBarang() {
    return [
      this.errorMandatoryGoodStatusColumn,
      !this.payload.sttPiecePerPack && this.isFtzAccount,
      !this.payload.sttNextCommodity && this.isFtzAccount,
      !this.manualBooking.sttCommodityDetail && this.isProductInterpack,
      this.errorMandatoryFileAttachmentProduct
    ];
  }

  get errorInterpackAdditionalInfo(): boolean {
    this.focusedText = true;
    return Object.values(this.errAditionalInfo).some(value => value);
  }

  get internationalDocumentDetail(): RequestInternationalDocumentDetail {
    return InternationalDocumentController.internationalDocumentDetail;
  }

  get errorMandatoryGoodStatusColumn() {
    return (
      !this.payload.sttGoodsStatus &&
      (this.isFtzAccount || this.formType === "client") &&
      this.currentFieldIndex > 12
    );
  }

  get errorMandatoryFileAttachmentProduct() {
    return (
      this.manualBooking.sttAttachFiles.length < 3 && this.isProductInterpack
    );
  }

  validateNextCommodity(value: string) {
    this.checkFocus();
    this.error.nextCommodity = this.isFtzAccount && value.length <= 0;
  }

  maxLengthPhoneNumber(phone: string) {
    return maxLengthPhoneNumber(phone);
  }

  get urlVersion() {
    return isUrlUpdateVersion("customer");
  }

  isSubmit = false;

  onEnterBooking(event: any) {
    this.isSubmit = false;
    if (event.key === "Enter") {
      if (this.getIsDisableButton) {
        this.setFieldIndex(14);
        return;
      }
      if (this.conditionSubmitAndSuccess && !MainAppController.loadingModal) {
        this.booking();
        return;
      }
    }
  }

  get conditionSubmitAndSuccess() {
    return !this.isSubmit && !this.openSuccess;
  }

  get isDisabledButton() {
    return (
      this.isShipperAndConsigneeAddressIdentical ||
      this.disableSaveSender ||
      this.disableSaveReceiver
    );
  }

  replaceNewLine(value: string) {
    return removeNewLineWhitespace(value, " ");
  }

  // sender
  get errorPhoneSender() {
    return {
      errorPhone: this.error.phoneSender,
      errorMandatory: this.errorMandatory[3],
      errorPhoneLabel: this.errorPhoneShipper,
      errorPhoneCode: this.error.phoneCodeSender,
      phoneCharMinimal: this.error.phoneCharMinimalSender
    };
  }

  setPhoneSender(val: string) {
    ShipmentBookingController.setSenderPhoneToEdit(val);
  }

  setPhoneCodeSender(val: string) {
    ShipmentBookingController.setSenderPhoneCodeToEdit(val);
  }

  setPhoneFlagSender(val: string) {
    ShipmentBookingController.setSenderPhoneFlagToEdit(val);
  }

  setErrorPhoneSender(val: any) {
    this.error.phoneSender = !/^\d+$/.test(val);
  }

  setErrorCharMinimalSender(status: boolean) {
    this.error.phoneCharMinimalSender = status;
  }

  setErrorPhoneCodeSender(status: boolean) {
    this.error.phoneCodeSender = status;
  }

  // receiver
  get errorPhoneReceiver() {
    return {
      errorPhone: this.error.phoneReceiver,
      errorMandatory: this.errorMandatory[4],
      errorPhoneLabel: this.errorPhoneConsignee,
      errorPhoneCode: this.error.phoneCodeReceiver,
      phoneCharMinimal: this.error.phoneCharMinimalReceiver
    };
  }

  setErrorPhoneReceiver(val: any) {
    this.error.phoneReceiver = !/^\d+$/.test(val);
  }

  setErrorPhoneCodeReceiver(status: boolean) {
    this.error.phoneCodeReceiver = status;
  }

  setErrorCharMinimalReceiver(status: boolean) {
    this.error.phoneCharMinimalReceiver = status;
  }

  setPhoneReceiver(val: string) {
    ShipmentBookingController.setReceiverPhoneToEdit(val);
  }

  setPhoneCodeReceiver(val: string) {
    ShipmentBookingController.setReceiverPhoneCodeToEdit(val);
  }

  setPhoneFlagReceiver(val: string) {
    ShipmentBookingController.setReceiverPhoneFlagToEdit(val);
  }

  get enableForInternalPod() {
    return (
      this.formType === "client" &&
      this.getAccount.accountType === "internal" &&
      this.manualBooking.sttLastStatus.toLowerCase() === "pod"
    );
  }

  get disableCod() {
    if (this.enableForInternalPod && this.manualBooking.sttIsCod) {
      return false;
    } else {
      return !this.enableForInternalPod && this.manualBooking.sttIsCod;
    }
  }

  get isSttRetail() {
    return !!(
      this.manualBooking.sttNo.match(/^11LP/gi) ||
      this.manualBooking.sttNo.match(/^10LP/gi)
    );
  }

  get isProductInterpack() {
    return this.manualBooking.sttProductTypeName === "INTERPACK" || this.manualBooking.sttProductTypeName === "INTERPACKMAXI";
  }

  get IS_RTS() {
    return (
      AccountController.accountData.isRtsFeatureAvailable &&
      ShipmentBookingController.shipmentBookingDetail.lastStatusSttReturn ===
        "RTS"
    );
  }

  get IS_RTSHQ() {
    return (
      AccountController.accountData.isRtsFeatureAvailable &&
      ShipmentBookingController.shipmentBookingDetail.lastStatusSttReturn ===
        "RTSHQ"
    );
  }

  get isInternal(): boolean {
    return this.getAccount.accountType === "internal";
  }

  get isReverseJourneyPrefix(): boolean {
    return !!this.manualBooking.lastStatusSttReturn.match(/^REROUTE|^RTS/gi);
  }

  get isReverseJourneyEditableReceiver(): boolean {
    if (this.isInternal) {
      return !!this.manualBooking.sttNo.match(/^94|^89|^78|^77|^76|^66/gi);
    }
    return (
      !!this.manualBooking.lastStatusSttReturn.match(/^REROUTE|^RTS$/gi) &&
      !this.IS_RTSHQ
    );
  }

  get disableDeliverySenderAndReceiverInternalPupOnWards() {
    if (this.isInternal || AccountController.accountData.isConsoleAccount) {
      return !(
        this.manualBooking.sttLastStatus === "BKD" ||
        this.manualBooking.sttLastStatus.includes("STT ADJUSTED")
      );
    }
    return false;
  }
  get isDisableDeliverySender(): boolean {
    this.disableLastStatusPod();
    return (
      this.disableDeliverySenderAndReceiverInternalPupOnWards ||
      this.isReverseJourneyEditableReceiver ||
      (this.isBookingShipment &&
        this.manualBooking.sttLastStatus !== "STT ADJUSTED" &&
        this.manualBooking.sttLastStatus !== "BKD") ||
      this.IS_RTSHQ
    );
  }

  get isDisableDeliveryReceiver(): boolean {
    this.disableLastStatusPod();
    if (
      (this.isReverseJourneyEditableReceiver ||
        this.manualBooking.sttLastStatus === "STT ADJUSTED" ||
        this.manualBooking.sttLastStatus === "BKD") &&
      !this.manualBooking.sttIsCod
    ) {
      return false;
    }
    return (
      this.disableDeliverySenderAndReceiverInternalPupOnWards ||
      this.disableCod ||
      this.isBookingShipment ||
      this.IS_RTSHQ
    );
  }

  get isDisablePieceDetail(): boolean {
    return !this.isInternal && this.isReverseJourneyPrefix;
  }

  // configurable rule product
  productConfigurationRuleList: ProductConfigurationRuleList = new ProductConfigurationRuleList();

  async fetchProductConfigurableRule() {
    try {
      this.productConfigurationRuleList = await ProductController.fetchProductConfigurationRule(
        new ProductConfigurationRuleRequestParams()
      );
    } catch (err) {
      this.productConfigurationRuleList = new ProductConfigurationRuleList();
    }
  }

  setPostalCodeDestination(value: string) {
    if (value) {
      this.manualBooking.postalCodeDestination = {
        id: value,
        name: value
      };
      return;
    }
    this.manualBooking.postalCodeDestination = "";
  }

  get eligibleSttToEditOnPOD() {
    return (
      this.manualBooking.sttShipmentId.match(/^CCR|^B1/gi) ||
      (this.manualBooking.sttNo.match(
        /^77LP|^78LP|^94LP|^66LP|^89LP|^95LP|^99LP|^98LP|^19LP|^88LP/gi
      ) &&
        this.manualBooking.sttClient.clientId > 0)
    );
  }

  get isDisabledProduct() {
    this.disableLastStatusPod();
    if (this.isReverseJourneyPrefix) {
      return false;
    }

    if (this.isSttSTI) {
      return false;
    }

    return this.isBookingShipment || this.disableStatusProofOfDelivery;
  }

  get isSttSTI() {
    return (
      this.manualBooking.sttNo.match(/^77LP|^78LP|^94LP|^66LP|^89LP/gi) &&
      this.manualBooking.sttLastStatus.toLowerCase() === "sti" &&
      AccountController.accountData.isConsoleAccount
    );
  }

  get isDisabledStatusByPod() {
    this.disableLastStatusPod();
    if (this.isReverseJourneyPrefix) {
      return false;
    }
    return this.isBookingShipment;
  }

  get isDisabledInsuranceField() {
    if (this.isLastStatusProofOfDelivery) {
      return !this.eligibleSttToEditOnPOD || this.insuranceDisable;
    }
    return this.customPath === "on-process-stt" || this.insuranceDisable;
  }

  disableLastStatusPod() {
    if (this.isLastStatusProofOfDelivery) {
      return !this.eligibleSttToEditOnPOD;
    }
  }

  get isDisabledGoodsPriceEstimation() {
    return true;
  }

  formatPrice(value: number) {
    return !AccountController.accountData.accountIsForeign
      ? formatPriceRP(value)
      : formatPriceRM(value);
  }

  discount: Diskon = {
    isDiscount: false,
    totalTariff: 0,
    totalAfterDiscount: 0,
    totalBeforeDiscount: 0
  };

  setDiscount(params: Diskon) {
    this.discount = {
      isDiscount: params.isDiscount,
      totalTariff: params.totalTariff,
      totalAfterDiscount: params.totalAfterDiscount,
      totalBeforeDiscount: params.totalBeforeDiscount
    };
  }

  get visiblePrice() {
    return (
      (this.bookingType === "manual" &&
        (this.getAccount.accountType === "partner" ||
          this.getAccount.accountType === "client")) ||
      prefixAlgoEstimationShow(this.manualBooking.sttShipmentId)
    );
  }

  get errorProduct() {
    if (!this.errorDestintaionProductUpselling) {
      if (this.errorMandatory[0]) {
        return this.$t("bookingShipment.error.serviceType");
      }

      if (this.errorEmbargo.productType) {
        return this.$t("bookingShipment.error.embargoStatus");
      }
    }

    return "";
  }

  errorDestintaionProductUpselling = false;
  setErrorDestintaionProductUpselling(status: boolean) {
    this.errorDestintaionProductUpselling = status;
    BookingController.setErrorDestination(status);
  }

  get errorDestinationCity() {
    return BookingController.errorDestination;
  }

  mountedProductUpsellingDefault() {
    const renderPoster: any = this.$refs.renderPoster;
    renderPoster?.setActiveProductDisabled();
  }

  get clientlientIdForProductUpselling() {
    let accountRefId = 0;
    let accountType = "";

    if (this.formType === "manual") {
      accountRefId = 0;
      accountType = "pos";
    } else {
      accountRefId = this.manualBooking.sttClient.clientId;
      accountType = "client";
    }

    return {
      accountRefId,
      accountType
    };
  }

  get isOnePack() {
    return this.formType === "client";
  }

  get shipmentC1Cod() {
    return (
      this.manualBooking.sttShipmentId.startsWith(
        FlagsFeatureShipmentC1.feature_shipment_c1.getValue()
      ) && this.manualBooking.sttIsCod
    );
  }

  get promoPrefix() {
    return this.visiblePrice || this.shipmentC1Cod
      ? promoPrefix(this.manualBooking.sttShipmentId)
      : "";
  }

  get showCodSection() {
    return (
      !!this.manualBooking.sttClient.clientName &&
      !this.manualBooking.sttShipmentId
    );
  }

  updateCommodity(val: string) {
    this.checkFocus();
    this.manualBooking.sttCommodityDetail = val;
  }

  updateFiles(files: string[]) {
    this.checkFocus();
    this.manualBooking.sttAttachFiles = files;
  }

  tabKey = 0;
  resetPhoto() {
    this.manualBooking.sttAttachFiles = this.manualBooking.sttAttachFilesInitial;
    this.manualBooking.sttCommodityDetail = this.manualBooking.sttCommodityDetailInitial;
    this.tabKey++;
  }

  get disableDetailCommodity() {
    if (this.isProductInterpack) {
      return !this.manualBooking.sttCommodityDetail;
    }

    return false;
  }

  get disableProofCommodity() {
    if (this.isProductInterpack) {
      const newFiles = this.manualBooking.sttAttachFiles.filter(
        (item: string) => item
      );
      return newFiles.length < 3;
    }

    return false;
  }

  get eligibleAdditionalInfo() {
    return (
      FlagsMedusa.flag_release_interpack_additional_info.isEnabled() &&
      ((this.detailDistrict.countryCode &&
        this.detailDistrict.countryCode !== "ID") ||
        this.manualBooking.sttProductTypeName === "INTERPACK" ||
        this.manualBooking.sttProductTypeName === "INTERPACKMAXI")
    );
  }

  additionalInfo: any = {
    commodity: "",
    email: "",
    files: []
  };

  errAditionalInfo = {
    email: false,
    commodity: false,
    files: false,
    sttIdentityNumber: false,
    sttInterTaxNumber: false
  };

  get totalGrossWeightForValidation() {
    return this.manualBooking.sttPiecesGrossWeight
      .reduce((a: number, b: number) => {
        return a + b;
      }, 0)
      .toLocaleString("id");
  }

  get totalVolumeWeightForValidation() {
    return this.manualBooking.sttPiecesVolumeWeight
      .reduce((a: number, b: number) => {
        return a + b;
      }, 0)
      .toLocaleString("id");
  }

  get deliveryFeeType() {
    let result;
    if (!this.manualBooking.sttIsCod && !this.manualBooking.sttIsDfod) {
      result = "non-cod";
    }

    if (this.manualBooking.sttIsCod && !this.manualBooking.sttIsDfod) {
      result = "cod";
    }

    if (this.manualBooking.sttIsDfod) {
      result = "dfod";
    }
    return result;
  }
  get deliveryFeeTypes() {
    return [
      { name: "Non COD", value: "non-cod", disabled: true, logo: "" },
      {
        name: "Cash On Delivery",
        value: "cod",
        disabled: true,
        logo: "cod-logo"
      },
      {
        name: "Delivery Fee on Delivery",
        value: "dfod",
        disabled: true,
        logo: "dfod-logo"
      }
    ];
  }

  get isPartnerPcu() {
    return BookingController.dataProfile.isPartnerPcu;
  }

  get showJumboPack() {
    const showJumboPack =
      (this.manualBooking.sttProductTypeName.toLowerCase() === "jumbopack" ||
        this.manualBooking.sttProductTypeName.toLowerCase() ===
          "jumbopackh2h") &&
      this.accountAllowedAccessJumboPack;
    return showJumboPack ? true : false;
  }

  get showSameDay() {
    return (
      this.manualBooking.sttProductTypeName.toLowerCase() === "sameday" &&
      (this.manualBooking.sttShipmentId?.startsWith("AD") ||
        this.manualBooking.sttShipmentId?.startsWith("AG"))
    );
  }

  get accountAllowedAccessJumboPack() {
    const accPos =
      this.isPartnerPcu && AccountController.accountData.isPosAccount;
    const accInternal = this.isInternal;
    const accConsole = AccountController.accountData.isConsoleAccount;
    const accSubConsole = AccountController.accountData.isSubConsoleAccount;
    const accClient = AccountController.accountData.isAllClient;

    return accPos || accInternal || accConsole || accSubConsole || accClient;
  }

  get checkoutPaymentMethod() {
    return ShipmentBookingController.shipmentBookingDetail.checkoutPaymentMethod.toLowerCase() ===
      "tunai" && this.accountIsForeign
      ? "Cash"
      : ShipmentBookingController.shipmentBookingDetail.checkoutPaymentMethod;
  }

  get accountIsForeign() {
    return AccountController.accountData.accountIsForeign;
  }

  get isSttForeign() {
    return (
      ShipmentBookingController.shipmentBookingDetail.sttBookedByCountry.toUpperCase() ===
      "MY"
    );
  }

  get prefixCurrency() {
    return this.isSttForeign ? "RM" : "IDR";
  }
  prefixList = "T1,TKLP,TKP,C1,C2,AD,ACA,ACB,AO,AI,ARA,ARB,AG";
  sttNumberPrefix = "19LP,98LP,99LP,95LP";

  onShowSectionAdjustmentWeight(shipmentNo: any, sttNo: any) {
    const resp = this.prefixList
      .split(",")
      .find((item: string) => shipmentNo.toUpperCase().startsWith(item));
    const respSttNo = this.sttNumberPrefix
      .split(",")
      .find((item: string) => sttNo.toUpperCase().startsWith(item));
    return !!resp || !!respSttNo;
  }

  onCheckDisableWeightAdjustment() {
    const findPrefix = this.prefixList
      .split(",")
      .find((item: string) =>
        this.manualBooking.sttShipmentId.toUpperCase().startsWith(item)
      );

    const findPrefixStt = this.sttNumberPrefix
      .split(",")
      .find((item: string) =>
        this.manualBooking.sttNo.toUpperCase().startsWith(item)
      );
    this.disabledWeightAdjustment = !!findPrefix || !!findPrefixStt;
  }

  disabledWeightAdjustment = false;

  showViewAdjustment = false;
  onClickWeightAdjustment() {
    const refs: any = this.$refs;
    this.showViewAdjustment = true;
    if (refs) {
      refs["section-weight-adjustment"].onClickAccordion();
    }
  }

  isErrorUpload = false;
  errorMessageUpload = "";
  get isDisableWeight() {
    const result = this.manualBooking.sttWeightAttachFiles.filter(
      (item: any) => item !== ""
    );
    return result.length < 2;
  }
  async upload(params: UploadMultiple) {
    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    try {
      if (params.file) {
        const fileLink = await BookingController.uploadHydraFile(
          new UploadHydraFileRequest({
            attachFile: params.file,
            folderPath: "stt/"
          })
        );
        this.manualBooking.sttWeightAttachFiles[params.index] = fileLink.data;
        this.disabledWeightAdjustment =
          this.manualBooking.sttWeightAttachFiles.filter(
            (key: any) => key !== ""
          ).length < 2;
      }
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, this.$t("bookingShipment.error.uploadPhoto"))
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  async remove(index: number) {
    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    try {
      await BookingController.deleteHydraFile(
        new DeleteHydraFileRequest({
          attachFiles: [this.manualBooking.sttWeightAttachFiles[index]]
        })
      );
      this.manualBooking.sttWeightAttachFiles[index] = "";
      const filteredRes = this.manualBooking.sttWeightAttachFiles.filter(
        (item: any) => item !== ""
      );
      this.disabledWeightAdjustment =
        this.manualBooking.sttWeightAttachFiles.filter((key: any) => key !== "")
          .length < 2;
      if (filteredRes.length < 2) {
        ShipmentBookingController.setSttPiecesToInitialValue();
        this.showWarningHws = false;
      }
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, "Gagal menghapus Foto ke storage!")
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  get eligibleToWoodpacking() {
    return this.formType === "client" && !this.manualBooking.sttShipmentId;
  }

  get woodpackingForshipment() {
    return (
      !!this.manualBooking.sttShipmentId &&
      FlagsMedusa.permission_woodpacking_shipment.isEnabled()
    );
  }

  get configHeavyWeightMinimum() {
    return HeavyWeightSurchargeController.heavyWeightMinimum;
  }

  async getConfigHws(product: any, commodity: any) {
    await HeavyWeightSurchargeController.getDetailMinimumHeavyWeightSurcharge({
      id: 1,
      product,
      commodity
    });
    if (!this.configHeavyWeightMinimum?.minimumExist) {
      await HeavyWeightSurchargeController.getDetailMinimumHeavyWeightSurcharge(
        {
          id: 2,
          product,
          commodity
        }
      );
    }
  }

  showWarningHws = false;

  get isErrorHws() {
    return this.listKGs.map((key: any) => key.errorHws).includes(true);
  }

  async onChangeCommodities() {
    this.checkFocus();
    if (
      this.manualBooking.sttProductTypeName &&
      this.manualBooking.sttCommodityName
    ) {
      await this.getConfigHws(
        this.manualBooking.sttProductTypeName,
        typeof this.manualBooking.sttCommodityName === "object"
          ? this.manualBooking.sttCommodityName?.code
          : ""
      );
      this.onSetErrorHws();
    }
  }
  autofillCommodity() {
    (this.$refs.packageDetail as any).changeCommodities(
      this.manualBooking.sttCommodityName
    );
    (this.$refs.packageDetail as any).dataListCommodities =
      CommodityController.commodities.data;
    (this.$refs.packageDetail as any).errorCommodity = false;
  }

  onSetErrorHws() {
    this.showWarningHws =
      this.configHeavyWeightMinimum.minimumExist &&
      this.listKGs.length < 2 &&
      +this.listKGs[0]?.grossWeight?.toString().replace(",", ".") >=
        this.configHeavyWeightMinimum.heavyWeightMinimum;
    this.listKGs.forEach((key: any, index: number) => {
      this.listKGs[index].errorHws =
        this.configHeavyWeightMinimum.minimumExist &&
        +key.grossWeight?.toString()?.replace(",", ".") >=
          this.configHeavyWeightMinimum.heavyWeightMinimum &&
        this.listKGs.length > 1;
    });
  }

  setOnValidationHws(value: any, index = 0) {
    this.showWarningHws =
      this.configHeavyWeightMinimum.minimumExist &&
      this.listKGs.length < 2 &&
      +value?.replace(",", ".") >=
        this.configHeavyWeightMinimum.heavyWeightMinimum;
    this.listKGs[index].errorHws =
      this.configHeavyWeightMinimum.minimumExist &&
      this.listKGs.length > 1 &&
      +value?.replace(",", ".") >=
        this.configHeavyWeightMinimum.heavyWeightMinimum;
  }

  get isDisabledCommodity() {
    const isInternal =
      AccountController.accountData.account_type === "internal";
    const statuses = ["BKD", "STT ADJUSTED", "PUP", "PUP-C", "STI", "STI-SC", "STO-SC"];
    const isMatchStatus = statuses
      .map(
        status =>
          status.toLowerCase() ===
          ShipmentBookingController.shipmentBookingDetail.sttLastStatus.toLowerCase()
      )
      .includes(true);

    return (isInternal && isMatchStatus) ||
      this.manualBooking.sttShipmentId !== "" ||
      this.manualBooking.sttNoRefExternal.startsWith("TKP")
      ? false
      : this.isDisabledStatusByPod || true;
  }

  get disableAdjustPiecesC1orC2() {
    if (this.isShipmentC1) {
      return this.disabledWeightAdjustment;
    }
    return false;
  }

  get ableToAddKgsByWhiteList() {
    const sttClientId = this.manualBooking.sttClient.clientId;
    const whiteListClientId = FlagsPermissionBooking.config_whitelist_id_client_branch_add_pieces.getValue();
    return whiteListClientId.includes(sttClientId.toString());
  }

  isHoverDelete = false;
  tempIndexToRemove = -1;
  cacheIndex = 0;
  removeKGs(index: number) {
    if (this.disabledWeightAdjustment) {
      this.onClickWeightAdjustment();
      return;
    }
    this.isHoverDelete = false;
    this.tempIndexToRemove = index;
    if (this.tempIndexToRemove > -1) {
      this.listKGs.splice(this.tempIndexToRemove, 1);
      this.tempIndexToRemove = -1;
      this.focusedText = true;
    }
  }

  isHoverEnter(indexParam: number) {
    this.isHoverDelete = true;
    this.cacheIndex = indexParam;
  }

  get getAdditionalInfoPhotos() {
    const attachFiles = this.manualBooking.sttAttachFiles.length ? [this.manualBooking.sttAttachFiles[0] || "", this.manualBooking.sttAttachFiles[1] || ""]: ["", ""]
    const additionalPhotos = [...attachFiles, this.manualBooking.sttKtpImage || "", this.manualBooking.sttTaxImage || ""]
    return additionalPhotos
  }

  setAdditionalInfo(value: any) {
    ShipmentBookingController.setShipmentBookingDetail({
      ...this.manualBooking,
      sttAttachFiles: value.sttAttachFiles,
      sttKtpImage: value.sttKtpImage,
      sttTaxImage: value.sttTaxImage
    })
  }

  get disabledCodDfodFraud(): boolean {
    return !!(
      this.error.senderPhoneLimited || this.error.senderPhoneIsBlacklist
    );
  }

  get getIsDisableButton() {
    return (
      this.errorInterpackAdditionalInfo ||
      !this.isFormValid ||
      this.isDisabledButton ||
      this.isErrorHws ||
      this.disabledCodDfodFraud ||
      !BookingController.isDirty ||
      this.loadingBeforeDirty
    );
  }

  async getAdjustmentStt() {
    console.log("getAdjustmentStt");
    MainAppController.closeErrorMessage();
    try {
      const resp = await ShipmentBookingController.getRuleAdjustmentStt({sttNo: this.manualBooking.sttNo})
      this.configRuleAdjustStt = resp;
    } catch (error) {
      console.error("errorRuleAdjustmentStt: ", error);
    }
  }
}
</script>
<style>
.img-close-icon {
  height: 1.3rem;
  width: 1.3rem;
  background-image: url("../../../../assets/svg/x-gray.svg");
}

.img-close-icon:hover {
  background-image: url("../../../../assets/svg/x-red.svg");
}

.p-checkbox .p-checkbox-box.p-highlight {
  background-color: #b82025 !important;
  border-color: #b82025 !important;
}

.p-focus {
  border-color: #b82025 !important;
  box-shadow: 0 0 0 0.2rem #f9bdc8 !important;
}

.p-checkbox:hover {
  border-color: #f9bdc8 !important;
}
.radioCustom input[type="radio"] ~ div {
  position: relative;
  height: 33px;
  width: 88px;
  border-radius: 4px;
  margin: 5px;
  float: left;
  color: #78787a;
  border: 1px solid #d4d5d8;
  box-sizing: border-box;
  cursor: pointer;
}

.radioCustomError input[type="radio"] ~ div {
  position: relative;
  height: 33px;
  width: 88px;
  border-radius: 4px;
  margin: 5px;
  float: left;
  color: #78787a;
  border: 1px solid #b82025;
  box-sizing: border-box;
  cursor: pointer;
}

.radioCustom div {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  line-height: 25px;
  transition: 0.5s ease;
}

.radioCustom input {
  position: absolute;
  top: -100px;
  left: 0;
  width: 140px;
  height: 100px;
  opacity: 0;
  cursor: pointer;
}

.radioCustomError div {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  line-height: 25px;
  transition: 0.5s ease;
}

.radioCustomError input {
  position: absolute;
  top: -100px;
  left: 0;
  width: 140px;
  height: 100px;
  opacity: 0;
  cursor: pointer;
}

.radioCustom input[type="radio"]:checked ~ div {
  background-color: #f8e9e9;
  border: 1px solid #b82025;
  border-radius: 4px;
  color: #b82025;
}

.bg-warning-hws {
  border: 1px dashed #fab713;
  background: linear-gradient(180deg, #fefae8 0%, rgba(254, 250, 232, 0) 100%);
}
</style>
