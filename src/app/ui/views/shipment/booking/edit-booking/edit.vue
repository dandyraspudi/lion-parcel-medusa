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
      <div class="inline-flex">
        <Calculation
          v-if="visiblePrice || shipmentC1Cod"
          :dataCalculation="manualBooking"
          :isDisabled="
            !isFormValid ||
              isDisabledButton ||
              (eligibleAdditionalInfo &&
                (disableDetailCommodity || disableProofCommodity)) || isErrorHws
          "
          :payload="payload"
          :formType="formType"
          :bookingType="bookingType"
          :isSttForeign="isSttForeign"
          @setDiscount="setDiscount"
        />
        <Uncalculation
          v-else
          :isDisabled="
            !isFormValid ||
              isDisabledButton ||
              (eligibleAdditionalInfo &&
                (disableDetailCommodity || disableProofCommodity)) || isErrorHws
          "
          :payload="payload"
          :bookingType="bookingType"
        />
      </div>
    </div>
    <div
      class="w-full px-4 text-12px xxl:text-14px overflow-y-auto pb-20 mt-6"
      :key="reRenderManualBooking"
    >
      <div class="w-10/12">
        <Title :label="$t('bookingShipment.column.detailShipment')" />
        <div class="flex flex-row mt-4 gap-x-4" v-if="isSttRetail">
          <DataWrapper :label="$t('bookingShipment.column.paymentMethod')" class="w-full mr-4">
            <lp-input
              class="my-2"
              :model-value="checkoutPaymentMethod"
              disabled
            />
          </DataWrapper>
          <div class="w-full" />
        </div>
        <div class="flex flex-row mt-4 gap-x-4" v-if="formType === 'client' && !isSttForeign">
          <DataWrapper :label="$t('bookingShipment.column.clientName')" asterisk class="w-full mr-12">
            <SelectSearch
              :isFirstInput="true"
              :options="[]"
              class="my-2"
              :class="formType === 'client' ? 'opacity-75' : ''"
              placeholder="Pilih Client"
              v-model="manualBooking.sttClient.clientName"
              :isDisabled="true"
            />
          </DataWrapper>
          <div class="w-full" />
        </div>
        <div class="flex flex-row mt-4 gap-x-4">
          <DataWrapper class="w-full mr-4">
            <div class="font-semibold text-black-lp-300 flex flex-row">
              <p>
                {{ $t('bookingShipment.column.manualSttNumber') }}
                <span class="text-gray-lp-500 font-normal">({{ $t('optional') }})</span>
              </p>
              <div class="ml-1 relative">
                <img
                  @mouseenter="isOpenTooltipManualSTT = true"
                  @mouseleave="isOpenTooltipManualSTT = false"
                  :src="
                    isOpenTooltipManualSTT
                      ? require('@/app/ui/assets/svg/info-red.svg')
                      : require('@/app/ui/assets/svg/info.svg')
                  "
                  alt=""
                />
                <Tooltip
                  v-show="isOpenTooltipManualSTT"
                  :title="$t('bookingShipment.tooltip.manualStt')"
                  :message="$t('bookingShipment.tooltip.manualSttMsg')"
                  footer=""
                  style="width: 250px; margin-left: 2.6em; margin-top: -2.6em"
                />
              </div>
            </div>
            <div class="opacity-75">
              <lp-input
                :isFirstInput="formType !== 'client'"
                v-model="manualBooking.sttNo"
                :disabled="true"
              />
            </div>
          </DataWrapper>
          <DataWrapper :label="$t('bookingShipment.column.externalRefNumber')" class="w-full">
            <div :class="formType === 'client' ? 'opacity-75' : ''">
              <lp-input
                v-model="manualBooking.sttNoRefExternal"
                placeholder="DOR00989"
                @change="checkFocus"
                errorCaption="Mohon isi No. Referensi Eksternal"
                :disabled="
                  formType === 'client' ||
                    customPath === 'on-process-stt' ||
                    isLastStatusProofOfDelivery ||
                    isReverseJourneyPrefix
                "
                :showMaxLength="true"
                :maxLength="100"
              />
            </div>
          </DataWrapper>
        </div>
        <div class="flex flex-row mt-4 gap-x-4">
          <DataWrapper v-if="!isSttForeign" class="w-full mr-4">
            <div class="font-semibold text-black-lp-300 flex flex-row">
              <p>Shipment ID</p>
              <div class="ml-1 relative">
                <img
                  @mouseenter="isOpenTooltipShipmentID = true"
                  @mouseleave="isOpenTooltipShipmentID = false"
                  :src="
                    isOpenTooltipShipmentID
                      ? require('@/app/ui/assets/svg/info-red.svg')
                      : require('@/app/ui/assets/svg/info.svg')
                  "
                  alt=""
                />
                <Tooltip
                  v-show="isOpenTooltipShipmentID"
                  title="Shipment ID"
                  message="Isi Shipment ID dengan kode booking marketplace yang tertera pada paket (XYZ00xxx)."
                  footer=""
                  style="width: 250px; margin-left: 2.6em; margin-top: -2.6em"
                />
              </div>
            </div>
            <div class="opacity-75">
              <lp-input
                v-model="manualBooking.sttShipmentId"
                :disabled="true"
              />
            </div>
          </DataWrapper>
          <div class="w-full" />
        </div>
        <div class="border-t my-6 border-gray-lp-400" />
        <div class="flex flex-row justify-between mt-4">
          <DataWrapper :label="$t('bookingShipment.column.shipperName')" asterisk class="w-full mr-4">
            <SelectSearch
              v-if="urlVersion === 'v2'"
              @focus="
                e => {
                  setFieldIndex(1);
                }
              "
              @change="onChooseSenders"
              @filter="e => setNameCustomer(e, 'senders')"
              :placeholder="$t('bookingShipment.placeholder.shipperName')"
              class="mt-2"
              :options="senders"
              v-model="manualBooking.sttSenderName"
              :isLoading="isLoadingCustomer"
              keyName="customerName"
              secondKeyName="customerPhoneNumber"
              keyValue="customerName"
              :isShowErrorIndicator="errorMandatory[1]"
              :errorCaption="
                errorMandatory[1] ? $t('bookingShipment.error.senderName') : ''
              "
              :maxLength="250"
              :isDisabled="isDisableDeliverySender"
            />
            <LpInputSearch
              v-else
              class="my-2"
              :options="senders"
              @filter="e => setNameCustomer(e, 'senders')"
              @input-filter="e => setCustomer(e, 'senders')"
              @focus="
                e => {
                  setFieldIndex(1);
                }
              "
              :isLoading="isLoadingCustomer"
              keyName="customerName"
              secondKeyName="customerPhoneNumber"
              keyValue="customerName"
              @update:modelValue="onChooseSenders"
              :placeholder="$t('bookingShipment.error.senderName')"
              v-model="manualBooking.sttSenderName"
              :isShowErrorIndicator="errorMandatory[1]"
              :errorCaption="
                errorMandatory[1] ? 'Nama pengirim wajib diisi' : ''
              "
              :maxLength="250"
              :isDisabled="isDisableDeliverySender"
            />
          </DataWrapper>

          <DataWrapper :label="$t('bookingShipment.column.recipientName')" asterisk class="w-full">
            <SelectSearch
              v-if="urlVersion === 'v2'"
              @focus="
                e => {
                  setFieldIndex(2);
                }
              "
              @change="onChooseReceivers"
              @filter="e => setNameCustomer(e, 'receivers')"
              :placeholder="$t('bookingShipment.placeholder.recipientName')"
              class="mt-2"
              :options="receivers"
              v-model="manualBooking.sttRecipientName"
              :isLoading="isLoadingCustomer"
              keyName="customerName"
              secondKeyName="customerPhoneNumber"
              keyValue="customerName"
              :isShowErrorIndicator="errorMandatory[2]"
              :errorCaption="
                errorMandatory[2] ? $t('bookingShipment.error.recipientName') : ''
              "
              :maxLength="250"
              :isDisabled="isDisableDeliveryReceiver"
            />
            <LpInputSearch
              v-else
              class="my-2"
              :options="receivers"
              @filter="e => setNameCustomer(e, 'receivers')"
              @input-filter="e => setCustomer(e, 'receivers')"
              @focus="
                e => {
                  setFieldIndex(2);
                }
              "
              :isLoading="isLoadingCustomer"
              keyName="customerName"
              secondKeyName="customerPhoneNumber"
              keyValue="customerName"
              @update:modelValue="onChooseReceivers"
              :placeholder="$t('bookingShipment.placeholder.recipientName')"
              v-model="manualBooking.sttRecipientName"
              :isShowErrorIndicator="errorMandatory[2]"
              :errorCaption="
                errorMandatory[2] ? $t('bookingShipment.error.recipientName') : ''
              "
              :maxLength="250"
              :isDisabled="isDisableDeliveryReceiver"
            />
          </DataWrapper>
        </div>
        <div class="flex flex-row mt-4">
          <div class="w-1/2 mr-4">
            <DataWrapper
              :label="$t('bookingShipment.column.shipperPhoneNumber')"
              asterisk
              class="w-full"
            >
              <SelectPhoneCountry
                column="Pengirim"
                :error="errorPhoneSender"
                :phone="manualBooking.sttSenderPhone"
                :code="manualBooking.sttSenderPhoneCode"
                :flag="manualBooking.sttSenderPhoneFlag"
                @setPhone="setPhoneSender"
                @setPhoneCode="setPhoneCodeSender"
                @setPhoneFlag="setPhoneFlagSender"
                @setErrorPhone="setErrorPhoneSender"
                @setErrorPhoneCode="setErrorPhoneCodeSender"
                @checkFocus="checkFocus"
                @setErrorCharMinimal="setErrorCharMinimalSender"
                :disabled="isDisableDeliverySender"
                @setFieldIndex="setFieldIndex(3)"
              />
            </DataWrapper>
          </div>
          <div class="w-1/2">
            <DataWrapper :label="$t('bookingShipment.column.recipientPhoneNumber')" asterisk class="w-full">
              <SelectPhoneCountry
                column="Penerima"
                :error="errorPhoneReceiver"
                :phone="manualBooking.sttRecipientPhone"
                :code="manualBooking.sttRecipientPhoneCode"
                :flag="manualBooking.sttRecipientPhoneFlag"
                @setPhone="setPhoneReceiver"
                @setPhoneCode="setPhoneCodeReceiver"
                @setPhoneFlag="setPhoneFlagReceiver"
                @setErrorPhone="setErrorPhoneReceiver"
                @setErrorPhoneCode="setErrorPhoneCodeReceiver"
                @checkFocus="checkFocus"
                @setErrorCharMinimal="setErrorCharMinimalReceiver"
                :disabled="isDisableDeliveryReceiver"
                @setFieldIndex="setFieldIndex(4)"
              />
            </DataWrapper>
          </div>
        </div>
        <div class="flex flex-row justify-between mt-4">
          <DataWrapper :label="$t('bookingShipment.column.shipperAddress')" asterisk class="w-full mr-4">
            <lp-input
              type="textarea"
              v-model="manualBooking.sttSenderAddress"
              @change="checkFocus"
              :error="
                isShipperAndConsigneeAddressIdentical || errorMandatory[5]
              "
              :error-caption="
                errorMandatory[5]
                  ? $t('bookingShipment.error.senderAddress')
                  : $t('bookingShipment.error.sameOriginDestination')
              "
              :preventEnterTextArea="true"
              :format="replaceNewLine"
              :placeholder="$t('bookingShipment.placeholder.shipperAddress')"
              :maxLength="maxAddressLength"
              :showMaxLength="true"
              :disabled="isDisableDeliverySender"
              @focus="setFieldIndex(5)"
            />
          </DataWrapper>
          <DataWrapper :label="$t('bookingShipment.column.recipientAddress')" asterisk class="w-full">
            <lp-input
              type="textarea"
              v-model="manualBooking.sttRecipientAddress"
              :error="
                isShipperAndConsigneeAddressIdentical || errorMandatory[6]
              "
              :error-caption="
                errorMandatory[6]
                  ? $t('bookingShipment.error.recepientAddress')
                  : $t('bookingShipment.error.sameOriginDestination')
              "
              @change="checkFocus"
              :preventEnterTextArea="true"
              :format="replaceNewLine"
              :placeholder="$t('bookingShipment.placeholder.recipientAddress')"
              :maxLength="maxAddressLength"
              :showMaxLength="true"
              :disabled="isDisableDeliveryReceiver"
              @focus="setFieldIndex(6)"
            />
          </DataWrapper>
        </div>
        <div class="flex flex-row mb-6 mt-0">
          <div class="w-1/2" />
          <div class="w-1/2 ml-6 flex flex-col">
            <div class="flex flex-row">
              <label
                v-for="(item, index) in listAddressType"
                :key="index"
                :class="
                  (currentFieldIndex > 6.5 &&
                    !manualBooking.sttRecipientAddressType) ||
                  !manualBooking.sttRecipientAddressType
                    ? 'radioCustomError'
                    : 'radioCustom'
                "
              >
                <input
                  type="radio"
                  :value="manualBooking.sttRecipientAddressType"
                  :checked="
                    manualBooking.sttRecipientAddressType === item.value
                      ? true
                      : false
                  "
                  :id="item"
                  @change="onSelectAddressType(item.name, item.value)"
                  name="radio-input"
                  class="w-full whitespace-no-wrap my-2 z-10"
                />
                <div class="flex flex-row">
                  <Icons
                    :name="item.name === 'Rumah' || item.name === 'Home' ? 'home-type' : 'office'"
                    class="cursor-pointer ml-2 h-6"
                  />
                  <span class="mx-2">
                    {{ item.name }}
                  </span>
                </div>
              </label>
            </div>
            <div
              v-show="
                (currentFieldIndex > 6.5 &&
                  !manualBooking.sttRecipientAddressType) ||
                  !manualBooking.sttRecipientAddressType
              "
              class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2"
            >
              <img
                src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                class="w-4.5 max-w-none"
                alt="exclamation-triangle-red"
              />
              Tipe Alamat wajib diisi
            </div>
          </div>
        </div>
        <div class="flex flex-row justify-between mt-4">
          <DataWrapper
            :label="$t('bookingShipment.column.districtOriginCity')"
            asterisk
            class="w-full mr-4"
          >
            <SelectSearch
              class="my-2"
              v-model="manualBooking.sttOriginAddress"
              :placeholder="$t('bookingShipment.placeholder.districtOriginCity')"
              is-disabled
            />
          </DataWrapper>
          <DataWrapper
            :label="$t('bookingShipment.column.districtDestinationCity')"
            asterisk
            class="w-full"
          >
            <SelectSearch
              class="my-2"
              @filter="fetchDestinationCity"
              :isLoading="isLoadingDestinationCity"
              :options="destinationCityList"
              keyName="name"
              keyValue="id"
              :placeholder="$t('bookingShipment.placeholder.districtDestinationCity')"
              v-model="manualBooking.sttDestinationAddress"
              @change="setDestination"
              @focus="
                () => {
                  setFieldIndex(7);
                  fetchDestinationCity(
                    (manualBooking.sttDestinationAddress.name
                      ? manualBooking.sttDestinationAddress.name.split('')[0]
                      : manualBooking.sttDestinationAddress.split('')[0]) || ''
                  );
                }
              "
              :isShowErrorIndicator="
                errorDestinationCity ||
                  errorEmbargo.destinationCity ||
                  manualBooking.sttDestinationAddress.status === 'inactive' ||
                  errorMandatory[7] ||
                  !isVendorNinjaValid
              "
              :errorCaption="
                `${
                  !isVendorNinjaValid
                    ? ''
                    : manualBooking.sttDestinationAddress.status === 'inactive'
                    ? $t('bookingShipment.error.inactiveCity')
                    : errorMandatory[7] ? $t('bookingShipment.error.destination') : ''
                }`
              "
              :isShowErrorMessage="false"
              :isDisabled="isDisableDeliveryReceiver"
            />
            <ErrorMessageBooking
              v-if="isVendorNinja"
              :type="
                manualBooking.sttDestinationAddess?.type?.toLowerCase() ===
                'vendor_lanjutan'
                  ? 'lanjutan'
                  : ''
              "
              :isValid="isVendorNinjaValid"
            />
            <WarningSttCod :type="deliveryFeeType" v-if="isDisableDeliveryReceiver && manualBooking.sttIsCod && !isSttForeign" />
          </DataWrapper>
        </div>
        <div class="flex flex-row my-6" v-if="isProductInterpack">
          <div class="w-1/2" />
          <div class="w-1/2 ml-6">
            <DataWrapper :label="$t('bookingShipment.column.postalCode')" asterisk class="w-full">
              <SelectSearch
                :serverSide="false"
                @focus="setFieldIndex(7.5)"
                @filter="setPostalCodeDestination"
                :placeholder="$t('bookingShipment.placeholder.postalCode')"
                class="mt-2"
                keyName="name"
                keyValue="id"
                :options="postalCodeDestinationOptions"
                v-model="manualBooking.postalCodeDestination"
                :isShowErrorIndicator="
                  currentFieldIndex > 7.5 &&
                    !manualBooking.postalCodeDestination
                "
                :errorCaption="
                  currentFieldIndex > 7.5 &&
                  !manualBooking.postalCodeDestination
                    ? $t('bookingShipment.error.postalCode')
                    : ''
                "
                :isDisabled="isDisableDeliveryReceiver"
                @change="checkFocus"
              />
            </DataWrapper>
          </div>
        </div>

        <div class="flex flex-row text-12px xxl:text-14px relative">
          <div class="w-1/2 mr-4">
            <div class="p-field-checkbox mt-3">
              <Checkbox
                id="sender"
                v-model="existCustomerSender.existSender"
                :binary="true"
                @focus="onSaveCustomer($event, 'sender')"
                :disabled="disableSaveSender || isDisableDeliverySender"
                @change="checkFocus"
              />
              <label
                class="ml-2.5"
                for="sender"
                :style="`${disableSaveSender ? `color:#9e9e9e` : ''}`"
                >{{ $t('bookingShipment.action.saveShipperData') }}</label
              >
            </div>
          </div>
          <div class="w-1/2">
            <div class="p-field-checkbox mt-3">
              <Checkbox
                id="receiver"
                v-model="existCustomerReceiver.existReceiver"
                :binary="true"
                @focus="onSaveCustomer($event, 'receiver')"
                :disabled="disableSaveReceiver || isDisableDeliveryReceiver"
                @change="checkFocus"
              />
              <label
                class="ml-2.5"
                for="receiver"
                :style="`${disableSaveReceiver ? `color:#9e9e9e` : ''}`"
                >{{ $t('bookingShipment.action.saveRecipientData') }}</label
              >
            </div>
          </div>
        </div>
        <div class="border-t my-6 border-gray-lp-400" />
        <Title :label="$t('bookingShipment.column.itemDetails')" />
        <BannerProductType v-if="!isSttForeign" class="mt-8" />
        <DataWrapper :label="$t('bookingShipment.column.selectServiceType')" asterisk class="w-full mr-4 mt-2">
          <product-poster
            class="mt-3"
            ref="renderPoster"
            :productType="manualBooking.sttProductTypeName.toLowerCase() === 'jumbopackh2h' ? 'jumbopack' : manualBooking.sttProductTypeName.toLowerCase()"
            :isDisabledProduct="isDisabledProduct"
            @choseeProduct="onSelectProduct"
            @setErrorTriggered="setErrorDestintaionProductUpselling"
            :isOnePack="isOnePack"
            :isFormForeign="isSttForeign"
            :isSameday="showSameDay"
            isEdit
          />
          <div v-if="errorProduct" class="flex text-red-lp-100 gap-1 mt-2">
            <Icons name="warning-triangle" class=" w-4" />
            <p class="text-14px">{{ errorProduct }}</p>
          </div>
        </DataWrapper>
        <div class="flex flex-row mt-4 space-x-4">
          <DataWrapper :label="$t('bookingShipment.column.commodity')" asterisk class="w-1/2">
            <SelectSearch
              :is-disabled="isDisabledCommodity"
              class="my-2"
              :options="commodities"
              @filter="fetchCommodityList"
              keyName="name"
              keyValue="code"
              :placeholder="$t('bookingShipment.placeholder.commodity')"
              v-model="manualBooking.sttCommodityName"
              @change="onChangeCommodities"
              :isShowErrorMessage="false"
              :isShowErrorIndicator="
                errorEmbargo.comodity ||
                  manualBooking.sttCommodityName.status === 'inactive' ||
                  errorMandatory[9]
              "
              :errorCaption="
                `${
                  manualBooking.sttCommodityName.status === 'inactive'
                    ? $t('bookingShipment.error.inactiveCommodity')
                    : $t('bookingShipment.error.commodity')
                }`
              "
              @focus="setFieldIndex(9)"
            />
          </DataWrapper>
          <div class="w-1/2">
            <div class="font-semibold text-black-lp-300 flex flex-row">
              <p class="text-12px xxl:text-14px">{{ $t('bookingShipment.column.insurance') }}</p>
              <span class="text-red-lp-300 font-normal pl-1">*</span>
              <div class="ml-1 relative">
                <img
                  @mouseenter="isOpenTooltipInsurance = true"
                  @mouseleave="isOpenTooltipInsurance = false"
                  :src="
                    isOpenTooltipInsurance
                      ? require('@/app/ui/assets/svg/info-red.svg')
                      : require('@/app/ui/assets/svg/info.svg')
                  "
                  alt=""
                />
                <Tooltip
                  v-show="isOpenTooltipInsurance"
                  :title="$t('bookingShipment.tooltip.insurance')"
                  :message="$t('bookingShipment.tooltip.insuranceMsg')"
                  footer=""
                  style="width: 280px; margin-left: 2.6em; margin-top: -2.6em"
                />
              </div>
            </div>
            <Select
              :onOpenSelect="onOpenSelectInsurance"
              :onCloseSelect="onCloseSelectInsurance"
              :isOpenMenu="isOpenSelectInsurance"
              :value="getInsuranceName"
              :onChooseSelect="onSelectStatusInsurance"
              :dataSelect="listInsurance"
              class="w-full whitespace-no-wrap my-1.5 z-10"
              :isError="error.insurance"
              :is-disabled="isDisabledInsuranceField || disableAsuranceOtoPack"
            />
            <p
              class="text-12px xxl:text-14px text-red-lp-1000"
              v-if="error.insurance"
            >
              {{ $t('bookingShipment.error.inactiveInsurance') }}
            </p>
          </div>
        </div>
        <div class="flex flex-row justify-between mt-4 text-12px xxl:text-14px">
          <div class="w-1/2 pr-3">
            <DataWrapper
              :label="$t('bookingShipment.column.itemPrice')"
              :asterisk="getInsuranceName !== 'free'"
              class="w-full"
            >
              <lp-input
                :disabled="isDisabledGoodsPriceEstimation"
                v-model="manualBooking.sttGoodsEstimatePrice"
                @change="checkFocus"
                :prefix="prefixCurrency"
                :format="formatEstimationPrice"
                @keydown.space.prevent
                placeholder="e.g 20.000"
                :error="errorMandatory[10] || errorEstimationPrice"
                :errorCaption="
                  errorEstimationPrice
                    ? 'Harga barang harus di atas atau sama dengan 5 juta'
                    : $t('bookingShipment.error.itemPrice')
                "
                @focus="setFieldIndex(10)"
              />
            </DataWrapper>
          </div>
        </div>
        <Woodpacking 
          ref="woodpacking"
          v-model:modelValue="manualBooking.sttIsWoodPacking" 
          :city="manualBooking.sttOriginCityId" 
          :isDisabled="manualBooking.sttIsWoodPackingKeeped"
          :eligibleAccess="eligibleToWoodpacking"
          :eligibleAccessForShipment="woodpackingForshipment"
          @setFocus="checkFocus"
        />
        <div v-if="!isSttForeign" class="flex flex-row text-12px xxl:text-14px relative mt-4 space-x-4">
          <div
            v-for="option in deliveryFeeTypes"
            :key="option.value"
            class="flex flex-col gap-y-4 mx-2 my-4 city-exclude-radio items-center"
          >
            <div :class="
              `p-field-radiobutton gap-x-3 flex flex-row ${option.logo ? 'items-center' : 'mt-3'}
              ${option.logo === 'dfod-logo' ? 'mt-2' : ''}`"
            >
              <RadioButton
                :id="`radio-${option.value}`"
                name="cod"
                :value="option.value"
                v-model="deliveryFeeType"
                :disabled="option.disabled"
              />
              <label :for="`radio-${option.value}`" :class="`cursor-pointer flex ${option.logo ? 'items-center' : ''}`">
                <img
                  v-if="option.logo"
                  :src="require(`@/app/ui/assets/images/${option.logo}.png`)"
                  class="max-w-none w-12 mr-2"
                  alt="cod-logo"
                />
                <label for="cod">{{ option.name }}</label>
              </label>
            </div>
          </div>
        </div>
        <div
          v-if="showCodSection && !isSttForeign"
          class="flex flex-row text-12px xxl:text-14px mt-4 space-x-4 items-center"
        >
          <DataWrapper
            v-if="manualBooking.sttIsCod"
            label="Harga Barang COD"
            class="w-1/2"
          >
            <lp-input
              v-model="manualBooking.sttCodAmount"
              :prefix="prefixCurrency"
              :disabled="true"
              :format="formatEstimationPrice"
              @keydown.space.prevent
              placeholder="0"
              :disableBackground="true"
            />
          </DataWrapper>
          <div class="w-1/2" />
        </div>
        <div v-if="isFtzAccount">
          <div class="border-t my-6 border-gray-lp-400" />
          <Title :label="$t('bookingShipment.column.crossBorderInformation')" />
          <div class="flex flex-row mt-4">
            <div class="w-full mr-2">
              <div class="font-semibold text-black-lp-300 flex flex-row">
                <p class="text-12px xxl:text-14px">
                  {{ $t('bookingShipment.column.taxIdentificationNumber') }}
                </p>
                <span v-if="isSttForeign" class="text-red-lp-300 font-normal pl-1">*</span>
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
                errorCaption="Masukan No. Registrasi Pajak (NPWP) dengan benar"
                :error="error.taxNumber"
                placeholder="00.000.000.0-000.000"
                maxLength="20"
                :disabled="isDisabledStatusByPod"
                show-max-length
                @focus="setFieldIndex(11)"
              />
              <lp-input
                v-else
                v-model="manualBooking.sttTaxNumber"
                :placeholder="$t('bookingShipment.placeholder.taxIdentificationNumber')"
                :maxLength="20"
                show-max-length
                @focus="setFieldIndex(11)"
                @change="checkFocus"
              />
            </div>
            <div class="w-full ml-2">
              <div class="font-semibold text-black-lp-300 flex flex-row">
                <p class="text-12px xxl:text-14px">{{ $t('bookingShipment.column.shipmentStatus') }}</p>
                <span
                  v-if="(isFtzAccount || formType === 'client') && !isSttForeign"
                  class="text-red-lp-300 font-normal pl-1"
                  >*</span
                >
                <span v-else class="text-gray-lp-500 font-normal"
                  >({{ $t('optional') }})</span
                >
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
                :dataSelect="!accountIsForeign ? listStatusGoodsForIndonesian : listStatusGoodsForEnglish"
                class="w-full whitespace-no-wrap my-1.5 z-10"
                :isError="!isSttForeign ? errorMandatory[12] : false"
                :isDisabled="isDisabledStatusByPod"
              />
              <div
                v-if="!isSttForeign && errorMandatory[12]"
                class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2"
              >
                <img
                  src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                  class="w-4.5 max-w-none"
                  alt="warning"
                />
                {{ $t('bookingShipment.error.shipmentStatus') }}
              </div>
            </div>
          </div>
          <div class="flex flex-row mt-4">
            <div class="w-full mr-2" v-if="!isSttForeign">
              <div class="font-semibold text-black-lp-300 flex flex-row">
                <p>Piece Per Pack</p>
                <span class="text-red-lp-300 font-normal pl-1">*</span>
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
                placeholder="Masukan piece per pack"
                :error="errorMandatory[13]"
                :errorCaption="
                  errorMandatory[13] ? 'Piece per pack wajib diisi' : ''
                "
                @focus="setFieldIndex(13)"
                @change="checkFocus"
              />
            </div>
            <div class="w-full ml-2" v-if="!isSttForeign">
              <div class="font-semibold text-black-lp-300 flex flex-row">
                <p>Komoditas Selanjutnya</p>
                <span class="text-red-lp-300 font-normal pl-1">*</span>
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
                :disabled="!isInternal && isReverseJourneyEditableReceiver"
              />
            </div>
          </div>
        </div>
        <AdditionalInfo
          v-if="isProductInterpack && eligibleAdditionalInfo"
          :key="tabKey"
          :photos="manualBooking.sttAttachFiles"
          @updateFiles="updateFiles"
          :commodity="manualBooking.sttCommodityDetail"
          @updateCommodity="updateCommodity"
          @setFieldIndex="setFieldIndex"
          :errorCommodity="errorMandatory[15]"
          :indexErrorCommodity="15"
          :errorPhoto="errorMandatory[16]"
          :indexErrorPhoto="16"
          :currentIndexError="currentFieldIndex"
          :limitError="17"
        />
        <div class="border-t my-6 border-gray-lp-400" />
        <Title label="Detail Berat & Dimensi" class="p-4 mb-6" />
        <div :class="`w-full ${disabledWeightAdjustment? 'bg-gray-lp-700 rounded mb-4' : ''}`">
          <div class="flex w-full flex-row gap-x-6 pt-6">
            <div
              class="w-1/12 font-semibold text-12px xxl:text-14px text-center text-gray-lp-300"
            >
              No
            </div>
            <div
              class="w-40 font-semibold text-12px xxl:text-14px flex flex-row text-gray-lp-300"
            >
              {{ $t('bookingShipment.column.grossWeight') }}
              <span class="font-normal text-gray-lp-500">&nbsp;(kg)</span>
              <span class="text-red-lp-300 font-normal pl-1">*</span>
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
              {{ $t('bookingShipment.column.dimensionsPackage') }}
              <span class="font-normal text-gray-lp-500">&nbsp;({{ $t('bookingShipment.placeholder.dimensionsPackage') }})</span>
              <span class="text-red-lp-300 font-normal pl-1">*</span>
            </div>
            <div class="w-36 font-semibold text-14p text-center text-gray-lp-300">
              {{ $t('bookingShipment.column.dimensionWeight') }}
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
                    @update:modelValue="setOnValidationHws(key.grossWeight, index)"
                    @onClickViewDisabledInput="onClickWeightAdjustment"
                    :disabled="isDisablePieceDetail || disabledWeightAdjustment"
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
                    :disabled="isDisablePieceDetail || key.isDimensionDisabled || disabledWeightAdjustment"
                    :showViewDisabledInput="disabledWeightAdjustment"
                  />
                </div>
                <div
                  class="w-36 text-12px xxl:text-14px font-montserrat text-center"
                >
                  {{ volumeWeight(key.volumeWeight) }}
                  Kg
                </div>
              </div>
              <div v-if="key.errorHws" class="flex flex-row pl-5 pt-1">
                <div class="w-1/12" />
                <img
                  src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                  class="w-4.5 max-w-none"
                  alt="exclamation tiangle red"
                />
                <p class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2">
                  Berat mulai {{ configHeavyWeightMinimum.heavyWeightMinimum }} kg hanya 1
                  koli. Ubah berat atau booking baru.
                </p>
              </div>
            </div>
            <!-- section warning -->
            <div v-if="showWarningHws" class="flex flex-row justify-start gap-x-6">
              <div class="w-1/12" />
              <div
                class="flex flex-row px-4 pt-2 pb-3 rounded-md mt-4 w-max bg-warning-hws"
              >
                <Icons width="16" height="16" name="announce" class="mr-2" />
                <p class="text-gray-lp-300 text-12px"></p>
                Berat diatas {{ configHeavyWeightMinimum.heavyWeightMinimum }} kg akan
                dikenakan biaya tambahan & Anda tidak dapat menambah koli lagi.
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
          <span v-if="isErrorMaxChWeightGoods || isErrorMaxChWeightDimension">
            Total berat melebihi batas maksimum. Cek & atur ulang berat.
          </span>
          <span v-else>
            Berat kotor sudah melebihi batas berat, Anda tidak bisa ubah berat
            lagi.
          </span>
        </div>

        <SectionUploadPhotoForWeightAdjustment 
          v-if="
            onShowSectionAdjustmentWeight(
              manualBooking.sttShipmentId,
              manualBooking.sttNo
            )
          "
          ref="section-weight-adjustment"
          v-model:showViewAdjustment="showViewAdjustment" 
          title="Upload bukti foto untuk ubah berat" 
          :watermark="manualBooking.sttNo" 
          :modelValue="manualBooking.sttWeightAttachFiles" 
          @onUploadImage="upload" 
          @onDeleteImage="remove"
        />
        <div
          :class="
            `my-4 bg-gray-lp-700 p-3 rounded-md ${validateTotalGrossWeight &&
              'border border-red-lp-100'}`
          "
        >
          <div class="flex flex-col justify-around w-full">
            <div
              class="flex flex-row justify-between text-gray-lp-300 font-semibold text-12px xxl:text-14px"
            >
              {{ $t('bookingShipment.column.totalItem') }}
              <p>
                {{ listKGs.length }}
              </p>
            </div>
            <div class="flex flex-col">
              <div
                :class="
                  `flex flex-row justify-between text-12px xxl:text-14px mt-4 ${
                    isGrossWeight && !isCampaign
                      ? 'text-gray-lp-300 font-semibold'
                      : 'text-gray-lp-600 font-normal'
                  }`
                "
              >
                {{ $t('bookingShipment.column.totalGrossWeight') }}
                <p>{{ totalGrossWeight }} kg</p>
              </div>
              <div
                v-if="validateTotalGrossWeight"
                class="text-red-lp-100 text-12px xxl:text-14px"
              >
                {{ $t('bookingShipment.error.weightMaximum') }}
              </div>
              <div
                v-if="isGrossWeight && isCampaign"
                :class="
                  `flex flex-row justify-between text-12px xxl:text-14px ${
                    isGrossWeight && isCampaign
                      ? 'text-gray-lp-300 font-semibold'
                      : 'text-gray-lp-600 font-normal'
                  }`
                "
              >
                Promo Berat
                <p>
                  {{
                    totalCampaignChargeableWeight.toString().replace(".", ",")
                  }}
                  kg
                </p>
              </div>
            </div>
            <div class="flex flex-col">
              <div
                :class="
                  `flex flex-row justify-between text-12px xxl:text-14px mt-4 ${
                    isVolumeWeight && !isCampaign
                      ? 'text-gray-lp-300 font-semibold'
                      : 'text-gray-lp-600 font-normal'
                  }`
                "
              >
                {{ $t('bookingShipment.column.totalDimensionWeight') }}
                <p>{{ totalVolumeWeight }} kg</p>
              </div>
              <div
                v-if="validateTotalVolumeWeight"
                class="text-red-lp-100 text-12px xxl:text-14px"
              >
                {{ $t('bookingShipment.error.weightMaximum') }}
              </div>
              <div
                v-if="isVolumeWeight && isCampaign"
                :class="
                  `flex flex-row justify-between text-12px xxl:text-14px ${
                    isVolumeWeight && isCampaign
                      ? 'text-gray-lp-300 font-semibold'
                      : 'text-gray-lp-600 font-normal'
                  }`
                "
              >
                Promo Berat
                <p>
                  {{
                    totalCampaignChargeableWeight.toString().replace(".", ",")
                  }}
                  kg
                </p>
              </div>
            </div>
            <div class="border-t-2 mt-4" />
            <div
              class="flex flex-row justify-between text-gray-lp-300 font-semibold text-12px xxl:text-14px mt-4"
            >
              {{ $t('bookingShipment.column.chargeableWeight') }}
              <p>
                {{
                  isCampaign
                    ? totalCampaignChargeableWeight.toString().replace(".", ",")
                    : totalChargeableWeight
                }}
                kg
              </p>
            </div>
          </div>
        </div>
        <div class="border-t my-6 border-gray-lp-400" />
      </div>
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
      :message="`Detail STT “${manualBooking.sttNo}” ${$t('bookingShipment.message.updated')}.`"
      image="image-modal-success"
      textSuccess="OK"
      class="px-8"
    >
      <template #custom>
        <card v-if="discount.isDiscount" :isShadow="false" class="mt-3">
          <h2 class="text-14px pt-5 text-black-lp-300 font-bold">
            {{ $t('bookingShipment.error.totalPayment') }}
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
      :message="$t('Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar dari halaman ini.')"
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
import formattedNPWP from "@/app/infrastructures/misc/common-library/FormattedNPWP";
import isUrlUpdateVersion from "@/app/infrastructures/misc/common-library/IsUrlUpdateVersion";
import maxLengthPhoneNumber from "@/app/infrastructures/misc/common-library/MaxLengthPhoneNumber";
import prefixAlgoEstimationShow from "@/app/infrastructures/misc/common-library/PrefixAlgoEstimationShow";
import removeNewLineWhitespace from "@/app/infrastructures/misc/common-library/RemoveNewLineWhitespace";
import Calculation from "./edit-payment-detail/calculation.vue";
import Uncalculation from "./edit-payment-detail/uncalculation.vue";
import { CommodityController } from "@/app/ui/controllers/CommodityController";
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
import { RequestListCommodity } from "@/data/payload/api/CommodityApiRequest";
import SelectPhoneCountry from "../component/select-phone-country.vue";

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
import formatInputMoneyWithDecimal from "@/app/infrastructures/misc/common-library/FormatInputMoneyWithDecimal";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import BannerProductType from "@/app/ui/views/shipment/booking/component/banner-product-type.vue";
import ProductPoster from "../component/product-poster/index.vue";
import { FlagsFeatureShipmentC1 } from "@/feature-flags/flags-shipment-c1";
import AdditionalInfo from "../component/additional-info/index.vue";
import RadioButton from "primevue/radiobutton";
import { DeleteHydraFileRequest, EditBooking, UploadHydraFileRequest } from "@/data/payload/api/BookingRequest";
import formatPriceRP from "@/app/infrastructures/misc/common-library/FormatPriceRP";
import formatPriceRM from "@/app/infrastructures/misc/common-library/FormatPriceRM";
import { formatPriceWithoutCurrency, parsingErrorResponse, storeDatatoLocalStorage } from "@/app/infrastructures/misc/Utils";
import Woodpacking from "../component/woodpacking/index.vue"
import SectionUploadPhotoForWeightAdjustment from "../component/section-upload-photo-for-weight-adjusment/index.vue";
import { UploadMultiple } from "@/domain/entities/MainApp";
import { HeavyWeightSurchargeController } from "@/app/ui/controllers/HeavyWeightSurchargeController";

interface Diskon {
  isDiscount: boolean;
  totalTariff: number;
  totalAfterDiscount: number;
  totalBeforeDiscount:number;
}

@Options({
  components: {
    WarningSttCod,
    Title,
    Tooltip,
    InputDimension,
    Checkbox,
    Calculation,
    Uncalculation,
    ModalErrorNotAllowEdit,
    ErrorMessageBooking,
    LpInputSearch,
    SelectPhoneCountry,
    BannerProductType,
    ProductPoster,
    AdditionalInfo,
    RadioButton,
    Woodpacking,
    SectionUploadPhotoForWeightAdjustment
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.openSuccess && !this.isModalNotAllowEdit && !this.NotAllowEditC1Shipment) {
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
  }
})
export default class Edit extends Vue {
  get isEnableCodBooking() {
    return FlagsMedusa.config_new_cod_booking_enable.isEnabled();
  }

  get maxAddressLength() {
    return FlagsMedusa.config_max_address.getValue();
  }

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
    BookingController.editBooking(new EditBooking({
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
      sttIsPad: this.payload.sttIsPad
    }));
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
      return this.isShipmentC1 && !prefixDisableDimensionC1(String(AccountController.accountData.account_id)) 
    }

    if (AccountController.accountData.isConsoleAccount && this.isShipmentC1) {
      return true;
    }

    return this.isModalNotAllowEdit;
  }

  onCloseSuccess() {
    this.goBack();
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
    this.$router.push(`/shipment/${this.customPath}`);
  }

  get customPath() {
    return this.$route.meta.customPath
      ? this.$route.meta.customPath
      : "booking";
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
    phoneSender: false,
    phoneCodeSender: false,
    phoneCharMinimalSender: false,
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
    nextCommodity: false
  };

  async mounted() {
    this.getInsurancesTypeDelivery();
    await this.getDetail();
    await AccountController.checkAccountLocation();
    await this.fetchProductConfigurableRule();
    await this.loadPostalCode();
    this.fetchDestinationCity("");
    this.getCommodityList();
    this.filterProductsDelivery("");
    this.setVendorNinja();
    this.processErrorEstimationPrice(
      this.manualBooking.sttGoodsEstimatePrice,
      this.manualBooking.sttProductTypeName === "OTOPACK150" ||
        this.manualBooking.sttProductTypeName === "OTOPACK250"
    );
    this.mountedProductUpsellingDefault();
    ShipmentBookingController.setWeightAttachFileInitialEdit()
    HeavyWeightSurchargeController.setMinimumHeavyWeightSurcharge({
      value: 0,
      existMinimum: false
    });
    this.showWarningHws = false;
    await this.getConfigHws(this.manualBooking.sttProductTypeName, this.manualBooking.sttCommodityCode)
    this.onSetErrorHws();
    storeDatatoLocalStorage(
      "list-kg",
      ShipmentBookingController.shipmentBookingDetail.SttPieces
    );
    this.onCheckDisableWeightAdjustment();
    this.totalChargeableWeightKeeped = this.isCampaign ? this.totalCampaignChargeableWeight : this.totalChargeableWeight;
  }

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

  get manualBooking(): any {
    return ShipmentBookingController.shipmentBookingDetail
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
  get listKGs() {
    return ShipmentBookingController.shipmentBookingDetail.SttPieces;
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
    const volume = volumeWeightForProduct(this.manualBooking.sttProductTypeName);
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
    let total: any = 0;
    const x = Number(this.totalGrossWeight.replace(",", "."));
    const y = Number(this.totalVolumeWeight.replace(",", "."));
    if (
      this.totalGrossWeight.includes(",") ||
      this.totalVolumeWeight.includes(",")
    ) {
      total = this.compareTotalGrossAndVolume(x, y);
    } else {
      total = `${x > y ? x : y}`;
    }
    return total;
  }

  validateEditWeightLoss(type: string) {
    if (!AccountController.accountData.isPosAccount) return false;
    if (this.validatePrefixs) return false;
    
    const currentChargeableWeight = this.isCampaign
      ? this.totalCampaignChargeableWeight
      : this.totalChargeableWeight;
    const isCurrentChargeableBelowFromPreviousChargeableWeight = currentChargeableWeight < this.manualBooking.sttTotalChargeAbleWeight;

    const grossWeight = Number(this.totalGrossWeight.replace(",", "."));
    const totalGrossWeight = Number(this.totalGrossWeightForValidation.replace(",", "."));
    if (type === "grossWeight") {
      return grossWeight < totalGrossWeight;
    }

    const volumeWeight = Number(this.totalVolumeWeight.replace(",", "."));
    const totalVolumeWeight = Number(this.totalVolumeWeightForValidation.replace(",", "."))
    if (type === "volumeWeight") {
      return (
        isCurrentChargeableBelowFromPreviousChargeableWeight &&
        volumeWeight < totalVolumeWeight
      );
    }
    return isCurrentChargeableBelowFromPreviousChargeableWeight;
  }

  validateEditOverWeightMp() {
    const currentChargeableWeight = this.isCampaign
      ? this.totalCampaignChargeableWeight
      : this.totalChargeableWeight;
    if (this.isShipmentMp) return currentChargeableWeight >= 5
    return false
  }

  get validatePrefixs() {
    const shipmentId = this.manualBooking.sttShipmentId;
    
    return this.validatePrefixManual &&
      this.validatePrefixFavorite &&
      !shipmentId.startsWith("AG") &&
      !shipmentId.startsWith("AD") &&
      !shipmentId.startsWith("AO") &&
      !shipmentId.startsWith("ACA") &&
      !shipmentId.startsWith("ACB") &&
      !shipmentId.startsWith("AI");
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

    return gapValidationCHWeightTokped(this.totalChargeableWeightKeeped, currentChargeableWeight);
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
   return this.errorMaxChWeight && (this.isErrorMaxChWeightDimension || this.isErrorMaxChWeightGoods); 
  }
  get isShipmentMp() {
    const shipmentId = this.manualBooking.sttShipmentId || this.manualBooking.sttNoRefExternal;
    return shipmentId.startsWith("T1") || shipmentId.startsWith("TKLP") || shipmentId.startsWith("TKP")
  }
  totalChargeableWeightKeeped = 0

  compareTotalGrossAndVolume(x: number, y: number) {
    let total = 0;
    if (x > y) {
      total = this.grossMoreThanVolume(x);
    } else {
      total = this.grossLessThanVolume(y);
    }
    return total;
  }

  grossMoreThanVolume(x: number) {
    let total = 0;
    const split = this.totalGrossWeight.split(",");
    let result = x - Number(split[0]);
    result = Number(Number.parseFloat(result.toString()).toFixed(2));

    if (x < 1) {
      total = 1;
    } else {
      total = result >= this.productConfigRuleActive.parameter
          ? Math.ceil(x)
          : Math.floor(x);
    }

    return total;
  }

  grossLessThanVolume(y: number) {
    let total = 0;
    const split = this.totalVolumeWeight.split(",");
    let result = y - Number(split[0]);
    result = Number(Number.parseFloat(result.toString()).toFixed(2));

    if (y < 1) {
      total = 1;
    } else {
      total = result >= this.productConfigRuleActive.parameter
          ? Math.ceil(y)
          : Math.floor(y);
    }

    return total;
  }

  get convertedArr() {
    /* eslint-disable @typescript-eslint/camelcase */
    let rebuildArr = [];
    rebuildArr = this.listKGs.map((key: any) => ({
      stt_piece_id: key.pieceId,
      stt_piece_length: key.dimension.length,
      stt_piece_width: key.dimension.width,
      stt_piece_height: key.dimension.height,
      stt_piece_gross_weight: parseFloat(Number(
        key.grossWeight.toString().replace(",", ".")
      ).toFixed(3)),
      stt_piece_volume_weight: parseFloat(Number(key.volumeWeight).toFixed(3))
    }));
    return rebuildArr;
  }

  checkIntersection() {
    const result = true;
    for (const el of this.convertedArr) {
      if (this.piecesAreZero(el.stt_piece_gross_weight, el.stt_piece_width, el.stt_piece_length, el.stt_piece_height)) {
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
    return formattedNPWP(value.replace(/[\D]+/g, ""));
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
    return this.isSttForeign ? this.formatRinggit(value) :this.formatRupiah(value);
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
        name: this.$t('bookingShipment.column.office'),
        value: "office"
      },
      {
        name: this.$t('bookingShipment.column.home'),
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

  onSelectAddressType(name: string, value: string) {
    this.focusedText = true;
    this.manualBooking.sttRecipientAddressType = value;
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

  // comodities
  getCommodityList() {
    CommodityController.getCommodityList(new RequestListCommodity());
  }

  commodityName = "";

  get commodities() {
    return CommodityController.commodities.data.map(item => {
      return {
        id: item.commodity_id,
        name: !this.accountIsForeign ? item.commodity_name : item.commodity_name_en,
        code: item.commodity_code,
        status: item.commodity_status.toLowerCase()
      };
    });
  }

  fetchCommodityList = debounce((search: string) => {
    CommodityController.getCommodityList(
      new RequestListCommodity({
        search: search
      })
    );
  }, 250);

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
    const detail = LocationController.destinationDistrict;
    return {
      id: detail.id,
      name: `${detail.name}`,
      code: `${detail.code}`,
      cityCode: `${detail.cityCode}`
    };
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

  setDestination(val: any) {
    LocationController.setDestinationDistrict(val);
    this.setVendorNinja();
    this.focusedText = true;

    if (this.isErrorEmbargo) {
      this.updateStatusErrorEmbargo(false);
    }

    this.loadPostalCode(val);
    if (this.manualBooking.sttDestinationAddress) {
      this.loadUpsellingProduct();
    } else {
      this.resetProductUpselling();
    }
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

  async loadPostalCode(val = "") {
    if (
      this.manualBooking.sttDestinationAddress &&
      this.manualBooking.sttProductTypeName === "INTERPACK"
    ) {
      const responseDistrictData = await LocationController.getDetailDistrict({
        id: this.manualBooking.sttDestinationAddress.id,
        notSaveDetail: true
      });
      this.postalCodeDestinationOptions = responseDistrictData.originListZipCode.map((item: any) => {
        return {
          id: item,
          name: item
        }
      });
      if (val) this.manualBooking.postalCodeDestination = "";
    }
  }

  get isValidPostalCodeDestination() {
    if (this.manualBooking.sttProductTypeName === "INTERPACK") {
      return typeof this.manualBooking.postalCodeDestination === "object" 
        ? !!this.manualBooking.postalCodeDestination.id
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
        this.loadPostalCode(this.manualBooking.postalCodeDestination?.id);
        this.resetPhoto();
      } else {
        this.error.product = true;
      }
      this.setStatusInsurance(obj.name, obj.status === "ACTIVE");
    }

    if (this.isErrorEmbargo) {
      this.updateStatusErrorEmbargo(false);
    }
    if (this.manualBooking.sttProductTypeName && this.manualBooking.sttCommodityCode) {
        await this.getConfigHws(this.manualBooking.sttProductTypeName, this.manualBooking.sttCommodityCode)
        this.onSetErrorHws();
    }
  }

  // sender & receiver
  get senders() {
    return this.getPhoneNumbers;
  }

  isSaveReceiver = false;

  get receivers() {
    return this.getPhoneNumbers;
  }

  get getPhoneNumbers() {
    const list = BookingController.customerList.data;
    if (list.length !== 0) {
      return BookingController.customerList.data.map(item => {
        return {
          ...item,
          customerPhoneNumber: `${item.customerPhoneNumber}`
        };
      });
    } else {
      return list;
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
      this.error.phoneSender
    );
  }

  get disableSaveReceiver() {
    return (
      !this.manualBooking.sttRecipientName ||
      !this.manualBooking.sttRecipientPhone ||
      !this.manualBooking.sttRecipientAddress ||
      this.error.phoneReceiver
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
        this.manualBooking.sttGoodsEstimatePrice.replace(/[.]/g, "").replaceAll(",", ".")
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
    }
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
      sttIsDfod: this.manualBooking.sttIsDfod
    }
  }

  get payloadSectionThree() {
    return {
      sttIsPad: this.manualBooking.sttIsPad,
      sttCodAmount: this.manualBooking.sttIsDfod ? 0 : Number(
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
      postalCodeDestination: typeof this.manualBooking.postalCodeDestination === "object" 
        ? this.manualBooking.postalCodeDestination?.id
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
      shipmentCreatedAt: this.manualBooking.shipmentCreatedAt,
      sttBookedAt: this.manualBooking.sttCreatedAt
    }
  }

  get isFormValid() {
    return !!(
      this.focusedText &&
      this.formValidationShipmentDetail &&
      this.formValidationShipmentGood &&
      this.isFormValidationError &&
      this.isFormValidationWeightVolume &&
      this.isFormValidationOther
    );
  }

  get formValidationShipmentDetail() {
    return this.payload.sttDestinationCityId &&
      this.payload.sttDestinationDistrictId &&
      this.payload.sttSenderPhone &&
      this.payload.sttRecipientPhone &&
      this.payload.sttSenderName &&
      this.payload.sttRecipientName &&
      this.payload.sttSenderAddress &&
      this.payload.sttRecipientAddress;
  }

  get formValidationShipmentGood() {
    const isDestinationActive = this.manualBooking.sttDestinationAddress;
    const isCommodityActive = this.manualBooking.sttCommodityName;

    return this.payload.sttCommodityCode &&
      this.payload.sttInsuranceType &&
      this.checkIntersection() &&
      this.payload.sttProductType &&
      this.payload.sttRecipientAddressType &&
      isDestinationActive &&
      isCommodityActive &&
      !this.isShipperAndConsigneeAddressIdentical;
  }

  get isFormValidationError() {
    return !this.error.maxTotalGrossWeight &&
      !this.error.maxPerPieces &&
      !this.error.product &&
      !this.error.insurance &&
      !this.error.taxNumber &&
      !this.error.phoneCodeSender &&
      !this.error.phoneCodeReceiver &&
      !this.error.phoneCharMinimalSender;
  }

  get isFormValidationWeightVolume() {
    return !this.validateTotalGrossWeight &&
      !this.validateTotalVolumeWeight &&
      !this.validateEditWeightLoss("grossWeight") &&
      !this.validateEditWeightLoss("volumeWeight");
  }

  get isFormValidationOther() {
    return (
      this.isFtzRequiredForm &&
      this.isClientRequiredForm &&
      this.isEstimationGoodMandatory &&
      this.isVendorNinjaValid &&
      !this.error.phoneCharMinimalReceiver &&
      this.isValidPostalCodeDestination &&
      !this.errorEstimationPrice &&
      !this.errorAfterEditChWeight
    );
  }

  // pos for client edit
  get formType() {
    if (
      this.manualBooking.sttClient?.clientName &&
      this.manualBooking.sttClient?.clientName !== "Customer Apps"
    ) {
      return "client";
    }

    return this.conditionFormType();
  }

  conditionFormType() {
    return this.manualBooking.sttClient?.clientName && this.manualBooking.sttClient?.clientName === "Customer Apps"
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
    if (this.otoAndEstimationMoreThanZero(isOto, estimasi) && estimasi < 5000000) {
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
      !this.payload.sttProductType && this.currentFieldIndex > 0,
      !this.payload.sttSenderName && this.currentFieldIndex > 1,
      !this.payload.sttRecipientName && this.currentFieldIndex > 2,
      !this.payload.sttSenderPhone && this.currentFieldIndex > 3,
      !this.payload.sttRecipientPhone && this.currentFieldIndex > 4,
      !this.payload.sttSenderAddress && this.currentFieldIndex > 5,
      !this.payload.sttRecipientAddress && this.currentFieldIndex > 6,
      this.errorMandatoryDestinationColumn,
      false,
      this.errorMandatoryCommodityColumn,
      this.errorMandatoryEstimationPriceColumn,
      false
    ]
  }

  get errorMandatoryDestinationColumn() {
    return (!this.payload.sttDestinationDistrictId || this.payload.sttDestinationDistrictId === "undefined") && this.currentFieldIndex > 7;
  }

  get errorMandatoryEstimationPriceColumn() {
    return !this.payload.sttGoodsEstimatePrice && this.getInsuranceName !== "free" && this.currentFieldIndex > 10;
  }

  get errorMandatoryCommodityColumn() {
    return !this.manualBooking.sttCommodityName && this.currentFieldIndex > 9;
  }

  get errorMandatoryDetailBarang() {
    return [
      this.errorMandatoryGoodStatusColumn,
      !this.payload.sttPiecePerPack && this.isFtzAccount && this.currentFieldIndex > 13,
      !this.payload.sttNextCommodity && this.isFtzAccount && this.currentFieldIndex > 14,
      !this.manualBooking.sttCommodityDetail && this.isProductInterpack && this.currentFieldIndex > 15,
      this.errorMandatoryFileAttachmentProduct
    ]
  }

  get errorMandatoryGoodStatusColumn() {
    return !this.payload.sttGoodsStatus && (this.isFtzAccount || this.formType === "client") && this.currentFieldIndex > 12;
  }

  get errorMandatoryFileAttachmentProduct() {
    return this.manualBooking.sttAttachFiles.length < 3 && this.isProductInterpack && this.currentFieldIndex > 16;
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
      if (this.isDisabledButton) {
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
    return !this.isFormValid || this.isShipperAndConsigneeAddressIdentical;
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
      return (!this.enableForInternalPod && this.manualBooking.sttIsCod)
    };
  }

  get isSttRetail() {
    return !!(
      this.manualBooking.sttNo.match(/^11LP/gi) ||
      this.manualBooking.sttNo.match(/^10LP/gi)
    );
  }

  get isProductInterpack() {
    return this.manualBooking.sttProductTypeName === "INTERPACK";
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

  get isDisableDeliverySender(): boolean {
    this.disableLastStatusPod();
    return (
      this.isReverseJourneyEditableReceiver ||
      this.isBookingShipment ||
      this.IS_RTSHQ
    );
  }

  get isDisableDeliveryReceiver(): boolean {
    this.disableLastStatusPod();
    if (this.isReverseJourneyEditableReceiver) {
      return false;
    }
    return this.disableCod || this.isBookingShipment || this.IS_RTSHQ;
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

  postalCodeDestinationOptions: any = [];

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
    return !AccountController.accountData.accountIsForeign ? formatPriceRP(value) : formatPriceRM(value);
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
        return this.$t('bookingShipment.error.serviceType');
      }

      if (this.errorEmbargo.productType) {
        return this.$t('bookingShipment.error.embargoStatus');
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

    if (
      this.formType === "manual"
    ) {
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
      (this.manualBooking.sttNo.startsWith("88LP") &&
        this.manualBooking.sttCod.toLowerCase() === "yes") ||
      this.deliveryFeeType === "cod"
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
      ((this.formType === "manual" &&
        this.getAccount.accountType === "partner") ||
        (this.formType === "manual" &&
          this.getAccount.accountType === "internal"))
    );
  }

  get totalGrossWeightForValidation() {
    return this.manualBooking.sttPiecesGrossWeight.reduce((a: number, b: number) => {
        return a + b;
    }, 0).toLocaleString("id");
  }

  get totalVolumeWeightForValidation() {
    return this.manualBooking.sttPiecesVolumeWeight.reduce((a: number, b: number) => {
        return a + b;
    }, 0).toLocaleString("id");
  }

  get deliveryFeeType() {
    let result;
    if (!this.manualBooking.sttIsCod && !this.manualBooking.sttIsDfod) {
      result = "non-cod"
    }

    if (this.manualBooking.sttIsCod && !this.manualBooking.sttIsDfod) {
      result = "cod"
    }

    if (this.manualBooking.sttIsDfod) {
      result = "dfod"
    }
    return result;
  }
  get deliveryFeeTypes() {
    return [
      { name: "Non COD", value: "non-cod", disabled: true, logo: "" },
      { name: "Cash On Delivery", value: "cod", disabled: true, logo: "cod-logo" },
      { name: "Delivery Fee on Delivery", value: "dfod", disabled: true, logo: "dfod-logo" },
    ];
  }

  get isPartnerPcu() {
    return BookingController.dataProfile.isPartnerPcu;
  }

  get showJumboPack() {
    const showJumboPack = (this.manualBooking.sttProductTypeName.toLowerCase() === "jumbopack" || this.manualBooking.sttProductTypeName.toLowerCase() === "jumbopackh2h") && this.accountAllowedAccessJumboPack;
    return showJumboPack ? true : false;
  }

  get showSameDay() {
    return this.manualBooking.sttProductTypeName.toLowerCase() === "sameday" && (this.manualBooking.sttShipmentId?.startsWith("AD") || this.manualBooking.sttShipmentId?.startsWith("AG"))
  }

  get accountAllowedAccessJumboPack() {
    const accPos = this.isPartnerPcu && AccountController.accountData.isPosAccount;
    const accInternal = this.isInternal;
    const accConsole = AccountController.accountData.isConsoleAccount
    const accSubConsole = AccountController.accountData.isSubConsoleAccount;
    const accClient = AccountController.accountData.isAllClient;

    return accPos || accInternal || accConsole || accSubConsole || accClient;
  }

  get checkoutPaymentMethod() {
    return ShipmentBookingController.shipmentBookingDetail.checkoutPaymentMethod.toLowerCase() === "tunai" && this.accountIsForeign
    ? "Cash"
    : ShipmentBookingController.shipmentBookingDetail.checkoutPaymentMethod
  }

  get accountIsForeign() {
    return AccountController.accountData.accountIsForeign;
  }

  get isSttForeign() {
    return ShipmentBookingController.shipmentBookingDetail.sttBookedByCountry.toUpperCase() === "MY";
  }

  get prefixCurrency() {
    return this.isSttForeign ? "RM" : "IDR";
  }
  prefixList = "T1,TKLP,TKP,C1,C2,AD,ACA,ACB,AO,AI,ARA,ARB";
  sttNumberPrefix = "19LP,98LP,99LP,95LP";

  onShowSectionAdjustmentWeight(shipmentNo: any, sttNo: any) {
    const resp = this.prefixList.split(',').find((item: string) => shipmentNo.toUpperCase().startsWith(item));
    const respSttNo = this.sttNumberPrefix.split(",").find((item: string) => sttNo.toUpperCase().startsWith(item));
    return !!resp || !!respSttNo;
  }

  onCheckDisableWeightAdjustment() {
    const findPrefix = this.prefixList.split(",").find((item: string) => this.manualBooking.sttShipmentId.toUpperCase().startsWith(item));

    const findPrefixStt = this.sttNumberPrefix.split(",").find((item: string) => this.manualBooking.sttNo.toUpperCase().startsWith(item));
    this.disabledWeightAdjustment = !!findPrefix || !!findPrefixStt;
  }

  disabledWeightAdjustment = false;

  showViewAdjustment = false;
  onClickWeightAdjustment () {
    const refs: any = this.$refs;
    this.showViewAdjustment = true;
    if (refs) {
    refs["section-weight-adjustment"].onClickAccordion();
    }
  }

  isErrorUpload = false;
  errorMessageUpload = "";
  get isDisableWeight() {
    const result = this.manualBooking.sttWeightAttachFiles.filter((item: any) => item !== "")
    return result.length < 2
  }
  async upload(params: UploadMultiple) {
    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
        try {
            if (params.file) {
                const fileLink = await BookingController.uploadHydraFile(new UploadHydraFileRequest({
                    attachFile: params.file,
                    folderPath: "stt/"
                }))
                this.manualBooking.sttWeightAttachFiles[params.index] = fileLink.data;
                this.disabledWeightAdjustment = this.manualBooking.sttWeightAttachFiles.filter((key: any) => key !== '').length < 2;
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
          attachFiles: [this.manualBooking.sttWeightAttachFiles[index]],
        })
      );
      this.manualBooking.sttWeightAttachFiles[index] = ""
      const filteredRes = this.manualBooking.sttWeightAttachFiles.filter((item: any) => item !== "")
      this.disabledWeightAdjustment = this.manualBooking.sttWeightAttachFiles.filter((key: any) => key !== '').length < 2;
      if (filteredRes.length < 2) {
        ShipmentBookingController.setSttPiecesToInitialValue()
        this.showWarningHws = false;
      }
    } catch (err) { 
      MainAppController.showErrorMessage( parsingErrorResponse(err, "Gagal menghapus Foto ke storage!") ); 
    } finally { 
      MainAppController.closeLoading(); 
    } 
    }


  get cityForWoodPacking() {
    // will replace for shipment after rilis 21 Mach 24
    return this.manualBooking.sttShipmentId ? "" : this.manualBooking.sttOriginCityId
  }

  get eligibleToWoodpacking() {
    return  this.formType === "client" && !this.manualBooking.sttShipmentId;
  }

  get woodpackingForshipment() {
    return !!this.manualBooking.sttShipmentId && FlagsMedusa.permission_woodpacking_shipment.isEnabled();
  }

  get configHeavyWeightMinimum() {
    return HeavyWeightSurchargeController.heavyWeightMinimum;
  }

  async getConfigHws(product: any, commodity: any) {
    await HeavyWeightSurchargeController.getDetailMinimumHeavyWeightSurcharge({
        id: 1,
        product,
        commodity
      })
    if (!this.configHeavyWeightMinimum?.minimumExist){
        await HeavyWeightSurchargeController.getDetailMinimumHeavyWeightSurcharge({
          id: 2,
          product,
          commodity
        })
    }
  }

  showWarningHws = false;

  get isErrorHws() {
    return this.listKGs.map((key: any)=> key.errorHws).includes(true);
  }

  async onChangeCommodities() {
    this.checkFocus();
    if (this.manualBooking.sttProductTypeName && this.manualBooking.sttCommodityName) {
      await this.getConfigHws(this.manualBooking.sttProductTypeName, typeof this.manualBooking.sttCommodityName === "object" ? this.manualBooking.sttCommodityName?.code : '');
      this.onSetErrorHws();
    }
  }

  onSetErrorHws() {
    this.showWarningHws = this.configHeavyWeightMinimum.minimumExist && this.listKGs.length < 2 && +this.listKGs[0]?.grossWeight?.toString().replace(",", ".") >= this.configHeavyWeightMinimum.heavyWeightMinimum
    this.listKGs.forEach((key: any, index: number) => {
        this.listKGs[index].errorHws = this.configHeavyWeightMinimum.minimumExist && +key.grossWeight?.toString()?.replace(",", ".") >= this.configHeavyWeightMinimum.heavyWeightMinimum && this.listKGs.length > 1
    })
  }

  setOnValidationHws(value: any, index = 0) {
    this.showWarningHws =  this.configHeavyWeightMinimum.minimumExist && this.listKGs.length < 2 && +value?.replace(",", ".") >= this.configHeavyWeightMinimum.heavyWeightMinimum
    this.listKGs[index].errorHws = this.configHeavyWeightMinimum.minimumExist && this.listKGs.length > 1  && +value?.replace(",", ".") >= this.configHeavyWeightMinimum.heavyWeightMinimum
  }

  get isDisabledCommodity() {
    const isInternal =
      AccountController.accountData.account_type === "internal";
    const statuses = ["BKD", "PUP", "PUP-C", "STI", "STI-SC", "STO-SC"];
    const isMatchStatus = statuses
      .map(
        status =>
          status.toLowerCase() ===
          ShipmentBookingController.shipmentBookingDetail.sttLastStatus.toLowerCase()
      )
      .includes(true);

    return isInternal && isMatchStatus
      ? false
      : this.isDisabledStatusByPod || true;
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
  background: linear-gradient(
              180deg,
            #fefae8 0%,
              rgba(254, 250, 232, 0) 100%);
}
</style>
