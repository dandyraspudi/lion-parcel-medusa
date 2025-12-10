<template>
  <ModalV2
    width="w-9/12"
    :title="
      `${
        isCourierRecommendation
          ? detailShipment.shipmentNoRefExt
          : detailShipment.shipmentAlgoId
      }`
    "
    :onClose="() => setEditTerminated(true)"
  >
    <template #content>
      <div v-show="false">{{ index }}</div>
      <div
        class="flex flex-row mt-4 gap-x-4 p-6 rounded-xl border border-gray-lp-1300"
      >
        <DataWrapper
          class="w-full mr-4"
          label="Shipment ID"
          tooltipTitle="Shipment ID"
          tooltipDescription="Isi Shipment ID dengan kode booking marketplace yang tertera pada paket (XYZ00xxx)."
        >
          <lp-input
            class="my-2"
            :isFirstInput="true"
            :disabled="true"
            v-model="shipmentList[indexElement].shipmentAlgoId"
          />
        </DataWrapper>
        <DataWrapper
          class="w-full"
          :label="$t('bookingShipment.column.externalRefNumber')"
        >
          <lp-input
            v-model="shipmentNoRefExt"
            placeholder="DOR00989"
            :disabled="
              detailShipment.shipmentAlgoId.slice(0, 2) === 'DO'
                ? false
                : disabledInput
            "
            errorCaption="Mohon isi No. Referensi Eksternal"
            :showMaxLength="true"
            :maxLength="100"
          />
        </DataWrapper>
      </div>
      <div class="relative mt-4">
        <Card rounded="xl" class="flex flex-col p-6" :isShadow="false">
          <div class="flex flex-row gap-2 items-center pb-1">
            <Icons name="icon-detail-sender" />
            <Title label="Detail pengirim" :fontSize="20" />
          </div>
          <div class="flex flex-row gap-6 justify-between mt-4">
            <div class="flex flex-col gap-1 w-full">
              <DataWrapper
                :label="$t('bookingShipment.column.shipperPhoneNumber')"
              >
                <SelectPhoneCountryV2
                  column="Pengirim"
                  :error="errorPhoneSender"
                  :phone="shipmentList[indexElement].shipmentSenderPhone"
                  :code="shipmentList[indexElement].shipmentSenderPhoneCode"
                  :isLoading="isLoadingCustomer"
                  :options="senders"
                  @setPhone="setPhoneSender"
                  @setPhoneCode="setPhoneCodeSender"
                  @setErrorPhoneCode="setErrorPhoneCodeSender"
                  :disabled="handleDisabledInput"
                  @setFieldIndex="setFieldIndex(5)"
                  @editItem="editItemSender"
                  @selectItem="onChooseSenders"
                />
              </DataWrapper>

              <div
                v-show="
                  errorMessageCodDfodFraud.limited ||
                    errorMessageCodDfodFraud.suspected
                "
                class="text-red-lp-100 bg-red-lp-50 rounded-md text-sm px-1.5 flex gap-x-1 items-center w-max mt-4"
                style="padding-top: 2px; padding-bottom: 2px;"
              >
                <img
                  src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                  class="w-4.5 max-w-none"
                  alt="exclamation-triangle-red"
                />

                <span v-show="errorMessageCodDfodFraud.limited">
                  Nomor telah melebihi
                  <span
                    class="hover:underline font-semibold cursor-pointer"
                    @mouseenter="toggleTooltipHeader($event)"
                    @mouseleave="toggleTooltipHeader($event)"
                  >
                    limit transaksi
                  </span>
                  COD/DFOD per hari.
                  <OverlayPanel ref="opTooltip" appendTo="body">
                    <div
                      class="font-normal text-12px text-black-lp-300 font-montserrat py-1 text-center"
                      style="width: 322px"
                    >
                      Nomor handphone baru memiliki batas transaksi COD/DFOD per
                      hari sebesar 10 STT (tidak termasuk CNX) atau total tarif
                      STT melebihi Rp300.000
                    </div>
                  </OverlayPanel>
                </span>
                <span v-show="!errorMessageCodDfodFraud.limited">
                  Nomor ini memiliki tingkat retur COD/DFOD yang tinggi.
                </span>
              </div>

              <div
                v-show="errorPhoneSender.success && errorPhoneSender.message"
                class="flex gap-x-2 pl-1 py-2 text-14px text-green-lp-400"
              >
                <img
                  src="@/app/ui/assets/svg/check-circle.svg"
                  class="w-4.5 max-w-none"
                  alt="exclamation-triangle-red"
                />
                {{ errorPhoneSender.message }}
              </div>
            </div>
            <DataWrapper
              :label="$t('bookingShipment.column.shipperName')"
              class="w-full"
            >
              <SelectCustomerV2
                :placeholder="$t('bookingShipment.placeholder.shipperName')"
                :error="
                  errorMandatory[3] ||
                    (shipmentList[indexElement].shipmentSenderName.length &&
                      shipmentList[indexElement].shipmentSenderName.length < 3)
                "
                v-model:customerName="
                  shipmentList[indexElement].shipmentSenderName
                "
                :isLoading="isLoadingCustomer"
                :options="senders"
                :errorCaption="errorMessageSenderName"
                keyName="customerPhoneNumber"
                :disabled="handleDisabledInput"
                @change="
                  value => {
                    fetchCustomer(value);
                  }
                "
                @focus="setFieldIndex(3)"
                @selectItem="onChooseSenders"
                @editItem="editItemSender"
              />
            </DataWrapper>
          </div>
          <div class="flex flex-row gap-6 justify-between mt-4">
            <!-- CAPTION -->
            <!-- errorMandatory[7] adalah errorMessageAddress -->
            <DataWrapper
              :label="$t('bookingShipment.column.shipperAddress')"
              class="w-full"
            >
              <lp-input
                type="textarea"
                v-model="shipmentList[indexElement].shipmentSenderAddress"
                :error="
                  isShipperAndConsigneeAddressIdentical || errorMandatory[7]
                "
                :error-caption="
                  errorMandatory[7]
                    ? 'Alamat pengirim wajib diisi'
                    : 'Alamat pengirim dan penerima tidak boleh sama'
                "
                :disabled="handleDisabledInput"
                :preventEnterTextArea="true"
                :format="replaceNewLine"
                :placeholder="$t('bookingShipment.placeholder.shipperAddress')"
                :maxLength="maxAddressLength"
                :showMaxLength="true"
                @focus="setFieldIndex(7)"
              />
            </DataWrapper>
          </div>
          <div class="flex flex-row gap-6 justify-between mt-4">
            <div class="w-1/2 mr-4">
              <div class="p-field-checkbox mt-3">
                <Checkbox
                  id="sender"
                  v-model="isSaveSender"
                  :binary="true"
                  @focus="onSaveCustomer($event, 'sender')"
                  :disabled="disableSaveSender || handleDisabledInput"
                />
                <label
                  class="ml-2.5"
                  for="sender"
                  :style="
                    `${
                      disableSaveSender || handleDisabledInput
                        ? `color:#9e9e9e`
                        : ''
                    }`
                  "
                  >Simpan detail pengirim</label
                >
              </div>
            </div>
          </div>
          <div class="w-full mt-4">
            <Card
              v-if="
                getAccount.accountType === 'partner' ||
                  getAccount.accountType === 'client'
              "
              class="flex flex-row p-3 bg-gray-lp-1000"
              :isShadow="false"
            >
              <Icons name="location-gray" class="text-gray-lp-600 w-5 mr-2" />
              <div class="font-semibold text-gray-lp-600">
                {{ origin.name }} - {{ origin.zipCode }}
              </div>
            </Card>
          </div>
        </Card>
        <EditCustomerForm
          v-if="isOpenUploadSender"
          v-model:isShown="isOpenUploadSender"
          :customer="selectedCustomer"
          @onEditSuccess="onChooseSenders"
        />
      </div>
      <div class="relative mt-4">
        <Card rounded="xl" class="flex flex-col p-6" :isShadow="false">
          <div class="flex flex-row gap-2 items-center pb-1">
            <Icons name="icon-detail-sender" />
            <Title label="Detail penerima" :fontSize="20" />
          </div>
          <div class="flex flex-row gap-6 justify-between mt-4">
            <div class="flex flex-col gap-1 w-full">
              <DataWrapper
                :label="$t('bookingShipment.column.recipientPhoneNumber')"
              >
                <SelectPhoneCountryV2
                  column="Penerima"
                  :error="errorPhoneReceiver"
                  :phone="shipmentList[indexElement].shipmentRecipientPhone"
                  :code="shipmentList[indexElement].shipmentRecipientPhoneCode"
                  :isLoading="isLoadingCustomer"
                  :options="receivers"
                  @setPhone="setPhoneReceiver"
                  @setPhoneCode="setPhoneCodeReceiver"
                  @setErrorPhoneCode="setErrorPhoneCodeReceiver"
                  :disabled="
                    isShipmentCASameday
                      ? shipmentList[indexElement].shipmentRecipientPhoneKeeped
                          .length
                      : handleDisabledInput
                  "
                  @setFieldIndex="setFieldIndex(6)"
                  @editItem="editItemReciever"
                  @selectItem="onChooseReceivers"
                />
              </DataWrapper>
              <div
                v-show="
                  errorPhoneReceiver.success && errorPhoneReceiver.message
                "
                class="flex gap-x-2 pl-1 py-2 text-14px text-green-lp-400"
              >
                <img
                  src="@/app/ui/assets/svg/check-circle.svg"
                  class="w-4.5 max-w-none"
                  alt="exclamation-triangle-red"
                />
                {{ errorPhoneReceiver.message }}
              </div>
            </div>
            <DataWrapper
              :label="$t('bookingShipment.column.recipientName')"
              class="w-full"
            >
              <SelectCustomerV2
                :placeholder="$t('bookingShipment.placeholder.recipientName')"
                :error="
                  errorMandatory[4] ||
                    (currentFieldIndex > 7 &&
                      shipmentList[indexElement].shipmentRecipientName.length &&
                      shipmentList[indexElement].shipmentRecipientName.length <
                        3)
                "
                v-model:customerName="
                  shipmentList[indexElement].shipmentRecipientName
                "
                :isLoading="isLoadingCustomer"
                :options="receivers"
                :errorCaption="errorMessageRecipientName"
                :disabled="
                  isShipmentCASameday
                    ? shipmentList[indexElement].shipmentRecipientAddressKeeped
                        .length
                    : handleDisabledInput
                "
                keyName="customerPhoneNumber"
                @focus="setFieldIndex(7)"
                @change="
                  value => {
                    fetchCustomer(value);
                  }
                "
                @selectItem="onChooseReceivers"
                @editItem="editItemReciever"
              />
            </DataWrapper>
          </div>
          <div class="flex flex-row gap-6 justify-between mt-4">
            <DataWrapper
              :label="$t('bookingShipment.column.recipientAddress')"
              class="w-full"
            >
              <lp-input
                type="textarea"
                :disabled="
                  isShipmentCASameday
                    ? shipmentList[indexElement].shipmentRecipientAddressKeeped
                        .length
                    : handleDisabledInput
                "
                v-model="shipmentList[indexElement].shipmentRecipientAddress"
                :error="
                  isShipperAndConsigneeAddressIdentical || errorMandatory[8]
                "
                :error-caption="
                  errorMandatory[8]
                    ? 'Alamat penerima wajib diisi'
                    : 'Alamat pengirim dan penerima tidak boleh sama'
                "
                :preventEnterTextArea="true"
                :format="replaceNewLine"
                :placeholder="
                  $t('bookingShipment.placeholder.recipientAddress')
                "
                :maxLength="maxAddressLength"
                :showMaxLength="true"
                @focus="setFieldIndex(8)"
              />
            </DataWrapper>
          </div>
          <div class="flex flex-row gap-6 justify-between mt-4">
            <DataWrapper
              :label="$t('bookingShipment.column.districtDestinationCity')"
              class="w-full"
            >
              <SelectSearch
                class="mt-1.5"
                :isDisabled="
                  handleDisabledInput &&
                    destination &&
                    destination.id !== 0 &&
                    !isHaveChosen
                "
                @filter="fetchDestinationCity"
                :isLoading="isLoadingDestinationCity"
                :options="destinationCityList"
                keyName="name"
                keyValue="id"
                :placeholder="
                  $t('bookingShipment.placeholder.districtDestinationCity')
                "
                v-model="destination.name"
                @change="setDestination"
                @focus="
                  () => {
                    fetchDestinationCity(detailShipment.destination.name);
                    setFieldIndex(9);
                  }
                "
                :isShowErrorIndicator="
                  errorDestinationCity ||
                    errorEmbargo.destinationCity ||
                    destinationErrorDFOD ||
                    errorMandatory[9]
                "
                :errorCaption="
                  errorMandatory[9]
                    ? 'Kecamatan, Kota Tujuan wajib diisi'
                    : destinationErrorDFOD
                    ? errorMsgDestinationDfod
                    : ''
                "
                :isShowErrorMessage="false"
              />
            </DataWrapper>
            <DataWrapper
              :label="$t('bookingShipment.column.postalCode')"
              class="w-full"
            >
              <lp-input
                v-if="typeof shipmentList[indexElement].postalCodeDestination === 'object'"
                v-model="shipmentList[indexElement].postalCodeDestination.id"
                :placeholder="$t('bookingShipment.placeholder.postalCode')"
                :errorCaption="
                  currentFieldIndex > 9.5 && !isValidPostalCodeDestination
                    ? 'Kode Pos wajib diisi'
                    : ''
                "
              />
              <lp-input
                v-else
                v-model="shipmentList[indexElement].postalCodeDestination"
                :placeholder="$t('bookingShipment.placeholder.postalCode')"
                :errorCaption="
                  currentFieldIndex > 9.5 && !isValidPostalCodeDestination
                    ? 'Kode Pos wajib diisi'
                    : ''
                "
              />
              <!-- <SelectSearch
                :serverSide="false"
                @focus="setFieldIndex(9.5)"
                @filter="setPostalCodeDestination"
                :placeholder="$t('bookingShipment.placeholder.postalCode')"
                class="mt-2"
                keyName="name"
                keyValue="id"
                :options="postalCodeDestinationOptions"
                v-model="shipmentList[indexElement].postalCodeDestination"
                :isShowErrorIndicator="
                  currentFieldIndex > 9.5 && !isValidPostalCodeDestination
                "
                :errorCaption="
                  currentFieldIndex > 9.5 && !isValidPostalCodeDestination
                    ? 'Kode Pos wajib diisi'
                    : ''
                "
              /> -->
            </DataWrapper>
          </div>
          <div class="flex flex-row gap-6 justify-between mt-4">
            <div class="w-1/2 flex flex-col">
              <div class="flex flex-row">
                <label
                  v-for="(item, index) in listAddressType"
                  :key="index"
                  :class="
                    isErrorSelectAddressType
                      ? 'radioCustomError'
                      : 'radioCustom'
                  "
                  class="relative block overflow-hidden"
                >
                  <input
                    type="radio"
                    :value="shipmentList[indexElement].sttRecipientAddressType"
                    :checked="
                      shipmentList[indexElement].sttRecipientAddressType ===
                        item.value
                    "
                    :id="item"
                    @change="onSelectAddressType(item.name, item.value)"
                    name="radio-input"
                    class="w-full whitespace-no-wrap my-2 z-10 absolute"
                  />
                  <div class="flex flex-row">
                    <Icons
                      :name="item.name === 'Rumah' ? 'home-type' : 'office'"
                      class="cursor-pointer ml-2 h-6"
                    />
                    <span class="mx-2">
                      {{ item.name }}
                    </span>
                  </div>
                </label>
              </div>
              <div
                v-show="isErrorSelectAddressType"
                class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2"
              >
                <img
                  src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                  class="w-4.5 max-w-none"
                  alt="exclamation-triangle-red"
                />
                {{ $t("bookingShipment.error.addressType") }}
              </div>
            </div>
          </div>
          <div class="flex flex-row gap-6 justify-between mt-4">
            <div class="w-1/2 mr-4">
              <div class="p-field-checkbox mt-3">
                <Checkbox
                  id="receiver"
                  v-model="isSaveReceiver"
                  :binary="true"
                  @focus="onSaveCustomer($event, 'receiver')"
                  :disabled="disableSaveReceiver || handleDisabledInput"
                />
                <label
                  class="ml-2.5"
                  for="receiver"
                  :style="
                    `${
                      disableSaveReceiver || handleDisabledInput
                        ? `color:#9e9e9e`
                        : ''
                    }`
                  "
                  >Simpan detail penerima</label
                >
              </div>
            </div>
          </div>
        </Card>
        <EditCustomerForm
          v-if="isOpenUploadReciever"
          v-model:isShown="isOpenUploadReciever"
          :customer="selectedCustomer"
          @onEditSuccess="onChooseReceivers"
          type="receiver"
        />
      </div>
      <div class="p-6 my-6 rounded-xl border border-gray-lp-1300 flex flex-col">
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
        <div class="grid grid-cols-3 gap-x-4 mt-6">
          <div
            v-for="option in deliveryFeeTypes"
            :key="option.value"
            :class="
              `
                h-full
                rounded-xl
                py-1
                px-4
                font-montserrat
                cursor-pointer
                ${
                  isTabActive(option.value)
                    ? 'border border-red-lp-300 bg-red-lp-50'
                    : option.disabled
                    ? 'bg-gray-lp-200 border border-gray-lp-1400 cursor-not-allowed'
                    : 'bg-white border border-gray-lp-1400'
                }
                flex
                justify-center
              `
            "
            @click="
              option.disabled ? null : onChangeDeliveryFeeType(option.value)
            "
          >
            <div
              class="flex flex-row items-center text-center justify-center gap-x-2"
            >
              <img
                v-if="option.logo"
                :src="
                  require(`@/app/ui/assets/svg/${option.logo}${
                    option.disabled ? '-inactive' : ''
                  }.svg`)
                "
                class="max-w-none w-12 mr-2"
                alt="delivery-types"
              />
              <p
                :class="
                  `
                text-14px
                text-center
          ${option.disabled ? 'text-gray-lp-600' : 'text-black'}
                xxl:text-16px font-medium`
                "
              >
                {{ option.name }}
              </p>
            </div>
          </div>
        </div>

        <div
          v-show="
            errorMessageCodDfodFraud.blacklistDescription ||
              shippingTypeFraudLimited
          "
          class="py-3 px-4 rounded-md bg-yellow-lp-400 flex flex-row items-center gap-x-3 mt-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M9.23234 6.04104C9.12267 5.93075 8.98683 5.8505 8.8377 5.8079C8.68857 5.76531 8.5311 5.76178 8.38024 5.79766C8.22938 5.83354 8.09012 5.90763 7.97569 6.0129C7.86126 6.11817 7.77544 6.25113 7.72639 6.39917L5.22011 13.966L2.79938 16.403C2.28755 16.9183 2 17.6171 2 18.3459C2 19.0746 2.28755 19.7734 2.79939 20.2887C3.31122 20.804 4.00542 21.0935 4.72927 21.0935C5.45312 21.0935 6.14732 20.804 6.65916 20.2887L6.83928 20.1074L11.3983 22.4032C11.5691 22.4892 11.7625 22.519 11.9511 22.4882C12.1396 22.4574 12.3138 22.3676 12.4488 22.2316L13.0921 21.584C13.2627 21.4122 13.3586 21.1792 13.3586 20.9363C13.3586 20.6934 13.2627 20.4605 13.0921 20.2887L10.2732 17.4508L16.5961 15.3286C16.7432 15.2792 16.8753 15.1928 16.9798 15.0776C17.0844 14.9624 17.158 14.8222 17.1936 14.6703C17.2293 14.5185 17.2258 14.3599 17.1835 14.2098C17.1412 14.0597 17.0614 13.9229 16.9519 13.8125L9.23234 6.04104Z"
              fill="#F5A324"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M16.1691 7.37023C15.8138 7.01257 15.8138 6.43269 16.1691 6.07503L18.0989 4.13223C18.4542 3.77457 19.0302 3.77457 19.3854 4.13223C19.7407 4.48989 19.7407 5.06977 19.3854 5.42743L17.4556 7.37023C17.1003 7.72789 16.5243 7.72789 16.1691 7.37023Z"
              fill="#F5A324"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M12.3622 5.95463C11.8769 5.82371 11.5889 5.32152 11.7189 4.83295L12.4253 2.17903C12.5553 1.69046 13.0542 1.40052 13.5395 1.53143C14.0248 1.66235 14.3128 2.16454 14.1827 2.65311L13.4764 5.30703C13.3463 5.7956 12.8475 6.08554 12.3622 5.95463Z"
              fill="#F5A324"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M17.5751 11.2026C17.4451 10.7141 17.7331 10.2119 18.2184 10.0809L20.8546 9.36983C21.3399 9.23892 21.8387 9.52886 21.9688 10.0174C22.0988 10.506 21.8108 11.0082 21.3255 11.1391L18.6893 11.8502C18.204 11.9811 17.7052 11.6912 17.5751 11.2026Z"
              fill="#F5A324"
            />
          </svg>
          <p class="text-14px font-medium font-montserrat text-yellow-lp-500">
            {{
              errorMessageCodDfodFraud.blacklistDescription ||
                errorMessageCodDfodFraud.limitedDescription
            }}
          </p>
        </div>

        <div
          v-if="
            !getAccount.isCodBooking ||
              codStatusDisabled ||
              dfodStatusDisabled ||
              deliveryFeeType === 'cod' ||
              deliveryFeeType === 'dfod'
          "
          class="w-full py-3 px-4 rounded-md bg-yellow-lp-400 flex flex-row items-center gap-x-4 mt-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M9.23234 6.04104C9.12267 5.93075 8.98683 5.8505 8.8377 5.8079C8.68857 5.76531 8.5311 5.76178 8.38024 5.79766C8.22938 5.83354 8.09012 5.90763 7.97569 6.0129C7.86126 6.11817 7.77544 6.25113 7.72639 6.39917L5.22011 13.966L2.79938 16.403C2.28755 16.9183 2 17.6171 2 18.3459C2 19.0746 2.28755 19.7734 2.79939 20.2887C3.31122 20.804 4.00542 21.0935 4.72927 21.0935C5.45312 21.0935 6.14732 20.804 6.65916 20.2887L6.83928 20.1074L11.3983 22.4032C11.5691 22.4892 11.7625 22.519 11.9511 22.4882C12.1396 22.4574 12.3138 22.3676 12.4488 22.2316L13.0921 21.584C13.2627 21.4122 13.3586 21.1792 13.3586 20.9363C13.3586 20.6934 13.2627 20.4605 13.0921 20.2887L10.2732 17.4508L16.5961 15.3286C16.7432 15.2792 16.8753 15.1928 16.9798 15.0776C17.0844 14.9624 17.158 14.8222 17.1936 14.6703C17.2293 14.5185 17.2258 14.3599 17.1835 14.2098C17.1412 14.0597 17.0614 13.9229 16.9519 13.8125L9.23234 6.04104Z"
              fill="#F5A324"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M16.1691 7.37023C15.8138 7.01257 15.8138 6.43269 16.1691 6.07503L18.0989 4.13223C18.4542 3.77457 19.0302 3.77457 19.3854 4.13223C19.7407 4.48989 19.7407 5.06977 19.3854 5.42743L17.4556 7.37023C17.1003 7.72789 16.5243 7.72789 16.1691 7.37023Z"
              fill="#F5A324"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M12.3622 5.95463C11.8769 5.82371 11.5889 5.32152 11.7189 4.83295L12.4253 2.17903C12.5553 1.69046 13.0542 1.40052 13.5395 1.53143C14.0248 1.66235 14.3128 2.16454 14.1827 2.65311L13.4764 5.30703C13.3463 5.7956 12.8475 6.08554 12.3622 5.95463Z"
              fill="#F5A324"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M17.5751 11.2026C17.4451 10.7141 17.7331 10.2119 18.2184 10.0809L20.8546 9.36983C21.3399 9.23892 21.8387 9.52886 21.9688 10.0174C22.0988 10.506 21.8108 11.0082 21.3255 11.1391L18.6893 11.8502C18.204 11.9811 17.7052 11.6912 17.5751 11.2026Z"
              fill="#F5A324"
            />
          </svg>
          <p
            v-if="codStatusDisabled || dfodStatusDisabled"
            class="text-14px font-medium font-montserrat text-yellow-lp-500"
          >
            {{
              !getAccount.isCodBooking
                ? "POS Anda belum tersedia layanan COD, hubungi Admin Lion Parcel."
                : "Kota tujuan belum tersedia layanan COD atau DFOD."
            }}
          </p>
          <p
            v-else-if="
              (deliveryFeeType === 'cod' || deliveryFeeType === 'dfod') &&
                (!codStatusDisabled || !dfodStatusDisabled)
            "
            class="text-14px font-medium font-montserrat text-yellow-lp-500"
          >
            {{
              deliveryFeeType === "cod"
                ? infoMessageDetailGoods[0]
                : infoMessageDetailGoods[1]
            }}
          </p>
          <p
            class="text-14px font-medium font-montserrat text-yellow-lp-500"
            v-else
          >
            {{
              codStatusDisabled && dfodStatusDisabled
                ? "Kota tujuan belum tersedia layanan COD atau DFOD"
                : "Kota tujuan belum tersedia layanan COD atau DFOD."
            }}
          </p>
        </div>
        <div
          class="flex gap-x-6 mt-6 relative w-full"
          :class="deliveryFeeType !== 'cod' ? 'flex-row' : 'flex-col'"
        >
          <div class="flex flex-row w-full gap-x-6">
            <DataWrapper
              class="w-full"
              :label="$t('bookingShipment.column.itemPrice')"
              :fontSize="14"
            >
              <lp-input
                v-model="estimationPrice"
                prefix="IDR"
                :format="formatEstimationPrice"
                @keydown.space.prevent
                :disabled="estimastionColumnDisable || handleDisabledInput"
                placeholder="e.g 20.000"
                @change="fullFilledCOD"
                :errorIcon="false"
                :error="errorMandatory[13] || errorEstimationPrice"
                :errorCaption="
                  errorEstimationPrice
                    ? `${errMsgPrice}`
                    : 'Harga barang wajib diisi'
                "
                @focus="setFieldIndex(13)"
              />
            </DataWrapper>
            <!-- section tagihan cod -->
            <DataWrapper
              class="w-full"
              v-show="deliveryFeeType === 'cod'"
              :label="$t('bookingShipment.column.codFeeOptional')"
              :optional="true"
              :fontSize="14"
            >
              <lp-input
                v-model="codAmount"
                prefix="IDR"
                :format="formatEstimationPrice"
                @keydown.space.prevent
                :disabled="estimastionColumnDisable || handleDisabledInput || isShipmentAPAS"
                :placeholder="$t('bookingShipment.placeholder.codFee')"
                @focus="setFieldIndex(13)"
              />
              <p
                class="text-14px font-regular font-montserrat text-gray-lp-400"
              >
                Jika tidak diisi, tagihan COD akan mengikuti harga barang.
              </p>
            </DataWrapper>
          </div>
          <DataWrapper
            class="w-full"
            :fontSize="14"
            :label="$t('bookingShipment.column.insurance')"
            :tooltipTitle="$t('bookingShipment.tooltip.insurance')"
            :tooltipDescription="$t('bookingShipment.tooltip.insuranceMsg')"
          >
            <div class="`p-field-checkbox mt-4 text-left`">
              <Checkbox
                id="insurance"
                v-model="isInsuranceBasic"
                :key="isInsuranceBasic"
                @change="onChangeInsurance"
                :binary="true"
                :disabled="
                  !isShipmentInsuranceEnable ||
                    disabledInsurance ||
                    disabled5Million
                "
              />
              <label
                :class="
                  `ml-2 text-px xxl:text-14px text-black-lp-100 font-normal`
                "
              >
                Asuransi Pengiriman
              </label>
            </div>
            <!-- INFO INSURANCE -->
            <div
              class="py-2 px-4 rounded-md bg-yellow-lp-400 flex flex-row items-center gap-x-4 mt-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M9.23234 6.04104C9.12267 5.93075 8.98683 5.8505 8.8377 5.8079C8.68857 5.76531 8.5311 5.76178 8.38024 5.79766C8.22938 5.83354 8.09012 5.90763 7.97569 6.0129C7.86126 6.11817 7.77544 6.25113 7.72639 6.39917L5.22011 13.966L2.79938 16.403C2.28755 16.9183 2 17.6171 2 18.3459C2 19.0746 2.28755 19.7734 2.79939 20.2887C3.31122 20.804 4.00542 21.0935 4.72927 21.0935C5.45312 21.0935 6.14732 20.804 6.65916 20.2887L6.83928 20.1074L11.3983 22.4032C11.5691 22.4892 11.7625 22.519 11.9511 22.4882C12.1396 22.4574 12.3138 22.3676 12.4488 22.2316L13.0921 21.584C13.2627 21.4122 13.3586 21.1792 13.3586 20.9363C13.3586 20.6934 13.2627 20.4605 13.0921 20.2887L10.2732 17.4508L16.5961 15.3286C16.7432 15.2792 16.8753 15.1928 16.9798 15.0776C17.0844 14.9624 17.158 14.8222 17.1936 14.6703C17.2293 14.5185 17.2258 14.3599 17.1835 14.2098C17.1412 14.0597 17.0614 13.9229 16.9519 13.8125L9.23234 6.04104Z"
                  fill="#F5A324"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M16.1691 7.37023C15.8138 7.01257 15.8138 6.43269 16.1691 6.07503L18.0989 4.13223C18.4542 3.77457 19.0302 3.77457 19.3854 4.13223C19.7407 4.48989 19.7407 5.06977 19.3854 5.42743L17.4556 7.37023C17.1003 7.72789 16.5243 7.72789 16.1691 7.37023Z"
                  fill="#F5A324"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M12.3622 5.95463C11.8769 5.82371 11.5889 5.32152 11.7189 4.83295L12.4253 2.17903C12.5553 1.69046 13.0542 1.40052 13.5395 1.53143C14.0248 1.66235 14.3128 2.16454 14.1827 2.65311L13.4764 5.30703C13.3463 5.7956 12.8475 6.08554 12.3622 5.95463Z"
                  fill="#F5A324"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M17.5751 11.2026C17.4451 10.7141 17.7331 10.2119 18.2184 10.0809L20.8546 9.36983C21.3399 9.23892 21.8387 9.52886 21.9688 10.0174C22.0988 10.506 21.8108 11.0082 21.3255 11.1391L18.6893 11.8502C18.204 11.9811 17.7052 11.6912 17.5751 11.2026Z"
                  fill="#F5A324"
                />
              </svg>
              <p
                class="text-14px font-medium font-montserrat text-yellow-lp-500"
              >
                Pengiriman tanpa asuransi hanya dapat di klaim sebesar 10x
                ongkir / maksimal Rp2.000.000
              </p>
            </div>
            <!-- INFO INSURANCE -->
          </DataWrapper>
        </div>
        <div v-if="isShipmentCa" class="mt-6">
          <InfoInsurance
            v-model="formData"
            :bannerType="deliveryFeeType"
            :commission="insuranceDetail?.commissionPos"
            :profit="insuranceProfit"
            :maxProtection="insuranceDetail?.maxProtection"
            :cost="insuranceDetail?.cost"
            :estimationPrice="estimationPrice"
          />
        </div>
        <SectionGoodsCategory
          v-if="enabledCommodityT1B1B2TKP01"
          :goodsNames="goodsName"
        />
        <div class="w-full mt-6">
          <DataWrapper
            :label="$t('bookingShipment.column.commodity')"
            :fontSize="14"
          >
            <SelectSearch
              id="select-search_komoditas_edit-shipment-booking-aplikasi"
              class="mt-1.5"
              :isDisabled="
                enabledCommodityT1B1B2TKLP ? false : handleDisabledInput
              "
              :options="commodities"
              :isLoading="isLoadingCommodity"
              @filter="fetchCommodityList"
              keyName="name"
              keyValue="code"
              :placeholder="$t('bookingShipment.placeholder.commodity')"
              v-model="shipmentList[indexElement].shipmentCommodityName"
              :isShowErrorMessage="false"
              :isShowErrorIndicator="
                isErrorCommodity || errorEmbargo.comodity || errorMandatory[10]
              "
              :errorCaption="
                isErrorCommodity
                  ? `Komoditas ini tidak aktif`
                  : errorMandatory[10]
                  ? `Komoditas wajib diisi`
                  : ''
              "
              maxHeight="270px"
              @focus="
                () => {
                  getCommodityList();
                  setFieldIndex(10);
                }
              "
              @change="
                ($event) => {
                  checkIsEmbargo($event);
                  onUpdateEmbargoStatusFail();
                  setHwsCommodity();
                }
              "
              useInfiniteScroll
              @scrolled="fetchCommodityListInfiniteScroll"
              idInput="commodity-booking"
              autoUpDown
            >
              <template v-slot:custom-option="{item}">
                <div class="w-full flex flex-row justify-between items-center">
                  <div>
                  {{ item.name }}
                  </div>
                  <div class="flex flex-row ml-1">
                    <span v-if="item.isQuarantine" class="bg-yellow-lp-200 rounded text-center text-yellow-lp-100 font-medium text-xs px-1">
                      K
                    </span>
                    <span v-if="item.isDangerousGoods" class="ml-1 bg-red-lp-600 rounded text-center text-red-lp-1600 font-medium text-xs px-1">
                      DG
                    </span>
                  </div>
                </div>
              </template>
              <template v-slot:selected-info="{selected}">
                <div class="flex flex-row ml-1">
                  <span v-if="selected && selected.isQuarantine" class="bg-yellow-lp-200 rounded text-center text-yellow-lp-100 font-medium text-xs px-1">
                    K
                  </span>
                  <span v-if="selected && selected.isDangerousGoods" class="ml-1 bg-red-lp-600 rounded text-center text-red-lp-1600 font-medium text-xs px-1">
                    DG
                  </span>
                </div>
              </template>
            </SelectSearch>
            <!-- INFO COMMODITY -->
            <div
              class="py-2 px-4 rounded-md bg-yellow-lp-400 flex flex-row items-center gap-x-4 mt-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M9.23234 6.04104C9.12267 5.93075 8.98683 5.8505 8.8377 5.8079C8.68857 5.76531 8.5311 5.76178 8.38024 5.79766C8.22938 5.83354 8.09012 5.90763 7.97569 6.0129C7.86126 6.11817 7.77544 6.25113 7.72639 6.39917L5.22011 13.966L2.79938 16.403C2.28755 16.9183 2 17.6171 2 18.3459C2 19.0746 2.28755 19.7734 2.79939 20.2887C3.31122 20.804 4.00542 21.0935 4.72927 21.0935C5.45312 21.0935 6.14732 20.804 6.65916 20.2887L6.83928 20.1074L11.3983 22.4032C11.5691 22.4892 11.7625 22.519 11.9511 22.4882C12.1396 22.4574 12.3138 22.3676 12.4488 22.2316L13.0921 21.584C13.2627 21.4122 13.3586 21.1792 13.3586 20.9363C13.3586 20.6934 13.2627 20.4605 13.0921 20.2887L10.2732 17.4508L16.5961 15.3286C16.7432 15.2792 16.8753 15.1928 16.9798 15.0776C17.0844 14.9624 17.158 14.8222 17.1936 14.6703C17.2293 14.5185 17.2258 14.3599 17.1835 14.2098C17.1412 14.0597 17.0614 13.9229 16.9519 13.8125L9.23234 6.04104Z"
                  fill="#F5A324"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M16.1691 7.37023C15.8138 7.01257 15.8138 6.43269 16.1691 6.07503L18.0989 4.13223C18.4542 3.77457 19.0302 3.77457 19.3854 4.13223C19.7407 4.48989 19.7407 5.06977 19.3854 5.42743L17.4556 7.37023C17.1003 7.72789 16.5243 7.72789 16.1691 7.37023Z"
                  fill="#F5A324"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M12.3622 5.95463C11.8769 5.82371 11.5889 5.32152 11.7189 4.83295L12.4253 2.17903C12.5553 1.69046 13.0542 1.40052 13.5395 1.53143C14.0248 1.66235 14.3128 2.16454 14.1827 2.65311L13.4764 5.30703C13.3463 5.7956 12.8475 6.08554 12.3622 5.95463Z"
                  fill="#F5A324"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M17.5751 11.2026C17.4451 10.7141 17.7331 10.2119 18.2184 10.0809L20.8546 9.36983C21.3399 9.23892 21.8387 9.52886 21.9688 10.0174C22.0988 10.506 21.8108 11.0082 21.3255 11.1391L18.6893 11.8502C18.204 11.9811 17.7052 11.6912 17.5751 11.2026Z"
                  fill="#F5A324"
                />
              </svg>
              <p
                class="text-14px font-medium font-montserrat text-yellow-lp-500"
              >
                Harap isi komoditas dengan benar sesuai
                <a
                  href="https://lionparcel.com/sk"
                  target="blank"
                  class=" underline"
                  >syarat & ketentuan</a
                >
                yang berlaku.
              </p>
            </div>
            <!-- INFO COMMODITY -->
          </DataWrapper>
        </div>
        <div v-if="isFtzAccount">
          <div class="border-t my-6 border-gray-lp-400" />
          <Title
            fontSize="20"
            :label="$t('bookingShipment.column.crossBorderInformation')"
            fontColor="text-gray-lp-300"
            hint="(Khusus area BATAM)"
          />
          <div class="grid grid-cols-2 gap-x-4 mt-6 gap-y-4">
            <DataWrapper
              :label="$t('bookingShipment.column.taxIdentificationNumber')"
              :tooltipTitle="$t('bookingShipment.tooltip.tax')"
              :tooltipDescription="$t('bookingShipment.tooltip.taxMsg')"
              :fontSize="14"
            >
              <lp-input
                v-model="shipmentList[indexElement].shipmentNpwpNumber"
                :format="formatted"
                @change="validateTaxNumber"
                errorCaption="Masukan No. Registrasi Pajak (NPWP) dengan benar"
                :error="error.taxNumber"
                placeholder="00.000.000.0-000.000"
                maxLength="20"
                show-max-length
                @blur="handleErrorTaxNumber"
                @focus="setFieldIndex(14)"
              />
            </DataWrapper>
            <DataWrapper
              :label="$t('bookingShipment.column.shipmentStatus')"
              :tooltipTitle="$t('bookingShipment.tooltip.shipmentStatus')"
              :tooltipDescription="
                $t('bookingShipment.tooltip.shipmentStatusMsg')
              "
              :fontSize="14"
            >
              <Select
                :onOpenSelect="
                  () => {
                    onOpenSelect();
                    setFieldIndex(11);
                  }
                "
                :onCloseSelect="onCloseSelect"
                :isOpenMenu="isStatusGoods"
                :value="shipmentList[indexElement].shipmentGoodsStatus"
                :onChooseSelect="onSelectStatus"
                :dataSelect="listStatusGoods"
                class="w-full whitespace-no-wrap my-1.5 z-10"
                :isDisabled="false"
              />
            </DataWrapper>
            <DataWrapper
              :label="$t('bookingShipment.column.piecePerPack')"
              :tooltipTitle="$t('bookingShipment.tooltip.shipmentStatus')"
              :tooltipDescription="
                $t('bookingShipment.tooltip.shipmentStatusMsg')
              "
              :fontSize="14"
            >
              <lp-input
                v-model="shipmentList[indexElement].piecePerPack"
                :format="formatPiecePerPack"
                placeholder="Masukan piece per pack"
              />
            </DataWrapper>
            <DataWrapper
              label="Komoditas Selanjutnya"
              tooltipTitle="Komoditas Selanjutnya"
              tooltipDescription="Isi dengan komoditas barang yang ada dalam satu koli."
              :fontSize="14"
            >
              <lp-input
                v-model="shipmentList[indexElement].nextCommodity"
                placeholder="Masukan komoditas selanjutnya"
              />
            </DataWrapper>
          </div>
          <div class="border-t my-6 border-gray-lp-400" />
        </div>
        <DataWrapper label="Berat barang" class="w-full my-6">
          <div class="flex flex-col bg-gray-lp-700 mt-5 py-6 rounded-md">
            <div
              class="flex w-full gap-x-6 border-b border-gray-lp-400 py-5 flex-row gap-x-6text-black-lp-300 font-semibold text-12px xxl:text-14px"
            >
              <div class="w-1/12 text-center">
                No
              </div>
              <div class="w-3/12">
                <DataWrapper
                  label="Berat Barang"
                  suffix="Kg"
                  tooltipTitle="Berat Barang (Kg)"
                  tooltipDescription="Minimum berat barang adalah 1 Kg. Masukan desimal dengan “,” bila dibutuhkan."
                  :isDefault="false"
                />
              </div>
              <div class="w-4/12">
                Dimensi/Paket
                <span class="font-normal text-gray-lp-500"
                  >&nbsp;(P x L x T)</span
                >
                <span class="text-red-lp-300 font-normal pl-1">*</span>
              </div>
              <div class="w-2/12">
                Berat Volume
              </div>
              <div class="w-2/12" />
            </div>

            <div
              v-for="(key, index) in listKGs"
              :key="index"
              class="flex flex-col"
            >
              <div
                class="flex w-full items-center gap-x-6 py-2 text-12px xxl:text-14px font-montserrat"
              >
                <div class="w-1/12 text-center">
                  {{ index + 1 }}
                </div>
                <div class="w-3/12">
                  <lp-input
                    v-model="key.grossWeight"
                    :error="errorEmbargo.weightStatus"
                    :format="formatFloat"
                    @change="onUpdateEmbargoStatusFail($event, index)"
                    placeholder="e.g 20"
                    :maxLength="isMaxLengthGrossWeight"
                    :isErrorIconInput="false"
                    :isErrorIconCaption="false"
                    :disabled="
                      isPrintAble ||
                        isShipmentMp ||
                        configDisableC1 ||
                        disabledWeightAdjustment ||
                        isShipmentCASameday
                    "
                    @focus="setFieldIndex(14)"
                    @onClickViewDisabledInput="onClickWeightAdjustment(index)"
                    :showViewDisabledInput="disabledWeightAdjustment"
                    @update:modelValue="setValidateHWS"
                  />
                </div>
                <div class="w-4/12">
                  <InputDimension
                    v-model:length="key.dimension.length"
                    v-model:width="key.dimension.width"
                    v-model:height="key.dimension.height"
                    @input="calculationVolumeWeight(index)"
                    @onClickViewDisabledInput="onClickWeightAdjustment(index)"
                    :disabled="
                      isPrintAble ||
                        key.isDimensionDisabled ||
                        isShipmentMp ||
                        configDisableC1 ||
                        disabledWeightAdjustment ||
                        isShipmentCASameday
                    "
                    :error="errorEmbargo.lengthStatus"
                    :withIcon="false"
                    errorCaption="Berat melebihi batas"
                    @change="onUpdateEmbargoStatusFail"
                    @focus="setFieldIndex(14)"
                  />
                </div>
                <div class="w-2/12">
                  {{ key.convertVolumeWeight }}
                  Kg
                </div>

                <div
                  class="w-2/12"
                  v-if="
                    dataDetailShipmentBooking?.config?.adjustPieceRemove
                      ?.rule == 'EDITABLE' && listKGs.length > 1 && !disabledWeightAdjustment
                  "
                >
                  <div
                    @click="removeKGs(index)"
                    class="self-center cursor-pointer ml-3 relative"
                  >
                    <div
                      class="h-4 xxl:h-5 ml-2 img-close-icon"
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

                <div class="w-2/12" v-else>
                  <div
                    @click="removeKGs(index)"
                    v-show="
                      disabledWeightAdjustment ? false : listKGs.length > 1 &&
                        (!isShipmentCASameday
                          ? !isVendorNinja &&
                            !isShipmentMp &&
                            !isEnablePiecesBooking &&
                            !configDisableC1
                          : false)
                    "
                    class="self-center cursor-pointer ml-3 relative"
                  >
                    <div
                      class="h-4 xxl:h-5 ml-2 img-close-icon"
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
              <div
                class="flex w-full flex-row justify-start gap-x-6"
                v-show="key.warningHwsSingle"
              >
                <div class="w-1/12" />
                <div
                  class="w-9/12 flex flex-row px-4 py-2 rounded-md warningMinimumWeight ml-2 mr-32"
                >
                  <Icons width="16" height="16" name="announce" class="mr-2" />
                  <p class="text-gray-lp-300 text-12px font-normal">
                    Berat diatas
                    {{ minimumHeavyWeightSurcharge.heavyWeightMinimum }} kg akan
                    dikenakan biaya tambahan & Anda tidak dapat menambah koli
                    lagi.
                  </p>
                </div>
                <div class="w-2/12" />
              </div>
              <div
                class="flex w-full flex-row justify-start gap-x-6"
                v-show="key.isErrorHws"
              >
                <div class="w-1/12" />
                <div class="w-9/12 flex flex-row">
                  <img
                    src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                    class="w-4.5 max-w-none"
                    alt="exclamation tiangle red"
                  />
                  <p
                    class="text-red-lp-100 text-12px xxl:text-14px flex gap-x-2"
                  >
                    Berat mulai
                    {{ minimumHeavyWeightSurcharge.heavyWeightMinimum }} kg
                    hanya 1 koli. Ubah berat atau booking baru.
                  </p>
                </div>
                <div class="w-2/12" />
              </div>
              <hr
                class="my-5"
                v-show="index > 0 || index == listKGs.length - 1"
              />
            </div>
          </div>
        </DataWrapper>
        <div
          v-if="errorMessageChWeight"
          class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2 pt-2"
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
        <div
          v-if="isShipmentCASameday && totalChargeableWeight > 5"
          class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2 pt-2"
        >
          <img
            src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
            class="w-4.5 max-w-none"
            alt="exclamation tiangle red"
          />
          <span>
            Maksimal Berat 5 Kg
          </span>
        </div>
        
        <div
          v-if="(dataDetailShipmentBooking?.config?.adjustPieceAdd?.rule === 'EDITABLE' && isMaxAddKgs && !disabledWeightAdjustment) ||
            (!isShipmentCASameday
              ? isMaxAddKgs &&
                !isVendorNinja &&
                !allowToAddMoreKoli &&
                !allowToAddMoreKoliVolume &&
                !isShipmentMp &&
                !configDisableC1 &&
                !disabledWeightAdjustment
              : false)
          "
          class="flex flex-row justify-between text-12px xxl:text-14px px-6 my-6"
        >
          <div
            @click="addKGs"
            :class="
              `flex gap-3 ${
                dataDetailShipmentBooking?.config?.adjustPieceAdd?.rule === 'EDITABLE'
                  ? 'text-red-lp-300 cursor-pointer'
                  : (
                      isDisableAdjustPieces ||
                      disableAddPiecesHws ||
                      disableAdjustPiecesC1orC2
                    )
                    ? 'text-gray-lp-600 cursor-not-allowed'
                    : 'text-red-lp-300 cursor-pointer'
              }`
            "
          >
            <Icons
              name="plus-circle"
              :class="
                `${
                  dataDetailShipmentBooking?.config?.adjustPieceAdd?.rule === 'EDITABLE'
                    ? 'text-red-lp-300'
                    : (
                        isDisableAdjustPieces ||
                        disableAddPiecesHws ||
                        disableAdjustPiecesC1orC2
                      )
                      ? 'text-gray-lp-600'
                      : 'text-red-lp-300'
                }`
              "
            />
            Tambah Barang
          </div>
        </div>
        <SectionUploadPhotoForWeightAdjusment
          v-if="
            onShowSectionAdjustmentWeight(
              isCourierRecommendation
                ? detailShipment.shipmentNoRefExt
                : detailShipment.shipmentAlgoId
            ) &&
              shipmentList[indexElement].shipmentProduct.toLowerCase() !==
                'sameday'
          "
          ref="section-weight-adjustment"
          v-model:showViewAdjustment="showViewAdjustment"
          title="Upload bukti foto untuk ubah berat"
          :watermark="
            isCourierRecommendation
              ? detailShipment.shipmentNoRefExt
              : detailShipment.shipmentAlgoId
          "
          v-model="attachmentImages"
          @onUploadImage="onUpload"
          @onDeleteImage="onRemove"
        />
        <DataWrapper label="Pilih jenis pengiriman" class="w-full mr-4 mt-2">
          <!-- WORDING EMBARGO -->
          <div
            v-if="isEmbargoCommodity"
            class="py-3 px-4 rounded-md bg-yellow-lp-400 flex flex-row items-center gap-x-4 mt-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M9.23234 6.04104C9.12267 5.93075 8.98683 5.8505 8.8377 5.8079C8.68857 5.76531 8.5311 5.76178 8.38024 5.79766C8.22938 5.83354 8.09012 5.90763 7.97569 6.0129C7.86126 6.11817 7.77544 6.25113 7.72639 6.39917L5.22011 13.966L2.79938 16.403C2.28755 16.9183 2 17.6171 2 18.3459C2 19.0746 2.28755 19.7734 2.79939 20.2887C3.31122 20.804 4.00542 21.0935 4.72927 21.0935C5.45312 21.0935 6.14732 20.804 6.65916 20.2887L6.83928 20.1074L11.3983 22.4032C11.5691 22.4892 11.7625 22.519 11.9511 22.4882C12.1396 22.4574 12.3138 22.3676 12.4488 22.2316L13.0921 21.584C13.2627 21.4122 13.3586 21.1792 13.3586 20.9363C13.3586 20.6934 13.2627 20.4605 13.0921 20.2887L10.2732 17.4508L16.5961 15.3286C16.7432 15.2792 16.8753 15.1928 16.9798 15.0776C17.0844 14.9624 17.158 14.8222 17.1936 14.6703C17.2293 14.5185 17.2258 14.3599 17.1835 14.2098C17.1412 14.0597 17.0614 13.9229 16.9519 13.8125L9.23234 6.04104Z"
                fill="#F5A324"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M16.1691 7.37023C15.8138 7.01257 15.8138 6.43269 16.1691 6.07503L18.0989 4.13223C18.4542 3.77457 19.0302 3.77457 19.3854 4.13223C19.7407 4.48989 19.7407 5.06977 19.3854 5.42743L17.4556 7.37023C17.1003 7.72789 16.5243 7.72789 16.1691 7.37023Z"
                fill="#F5A324"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M12.3622 5.95463C11.8769 5.82371 11.5889 5.32152 11.7189 4.83295L12.4253 2.17903C12.5553 1.69046 13.0542 1.40052 13.5395 1.53143C14.0248 1.66235 14.3128 2.16454 14.1827 2.65311L13.4764 5.30703C13.3463 5.7956 12.8475 6.08554 12.3622 5.95463Z"
                fill="#F5A324"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M17.5751 11.2026C17.4451 10.7141 17.7331 10.2119 18.2184 10.0809L20.8546 9.36983C21.3399 9.23892 21.8387 9.52886 21.9688 10.0174C22.0988 10.506 21.8108 11.0082 21.3255 11.1391L18.6893 11.8502C18.204 11.9811 17.7052 11.6912 17.5751 11.2026Z"
                fill="#F5A324"
              />
            </svg>
            <p class="text-14px font-medium font-montserrat text-yellow-lp-500">
              Jenis pengiriman tidak tersedia karena terjadi embargo.
            </p>
          </div>
          <!-- WORDING EMBARGO -->
          <product-poster
            class="mt-3"
            ref="renderPoster"
            :productType="
              shipmentList[indexElement].shipmentProduct.toLowerCase() ===
              'jumbopackh2h'
                ? 'jumbopack'
                : shipmentList[indexElement].shipmentProduct.toLowerCase()
            "
            :isDisabledProduct="isDisableProduct"
            @choseeProduct="onSelectProduct"
            @setErrorTriggered="setErrorDestintaionProductUpselling"
            :isOnePack="true"
            :isShipmentCod="isShipmentCod"
            :isJumboPack="
              shipmentList[indexElement].shipmentProduct.toLowerCase() ===
                'jumbopack' ||
                shipmentList[indexElement].shipmentProduct.toLowerCase() ===
                  'jumbopackh2h'
            "
            :isSameday="isShipmentCASameday"
            :isEmbargo="isEmbargoCommodity"
          />
          <div v-if="errorProduct" class="flex text-red-lp-100 gap-1 mt-2">
            <Icons name="warning-triangle" class=" w-4" />
            <p class="text-14px">{{ errorProduct }}</p>
          </div>
          <div v-if="productErrorDFOD" class="flex text-red-lp-100 gap-1 mt-2">
            <Icons name="warning-triangle" class=" w-4" />
            <p class="text-14px">{{ errorMsgProductDfod }}</p>
          </div>
        </DataWrapper>
      </div>
    </template>
    <template #footer>
      <!-- error message -->
      <div
        v-if="isVendorNinja"
        class="text-12px xxl:text-14px text-red-lp-700 border-b-2 border-gray-lp-400 mb-4 pb-4"
      >
        Untuk tujuan yang dipilih maksimal 1 koli
      </div>
      <div class="items-center justify-end flex flex-row">
        <DetailCalculation
          v-if="
            prefixAlgoEstimationShow(
              shipmentList[indexElement].shipmentAlgoId
            ) || shipmentC1Cod
          "
          :isShowArrow="false"
          :isShowWeightCost="true"
          :isBooking="true"
          :isDisabled="isDisabledButton"
          bookingType="shipment"
          :payload="payload"
          :isPrintAble="isPrintAble"
          :algoId="shipmentList[indexElement].shipmentAlgoId"
          @updateStatusErrorEmbargo="updateStatusErrorEmbargo"
          :comodityCode="shipmentList[indexElement].shipmentCommodityCode"
          :isVolumeWeight="isVolumeWeight"
          :isGrossWeight="isGrossWeight"
          :totalItem="listKGs.length"
          :totalGrossWeight="totalGrossWeight"
          :totalDimensionWeight="totalVolumeWeight"
          :chargeableWeight="estimationPriceData.chargeableWeight"
          :isCampaign="isCampaign"
        />
        <DetailUncalculation
          v-else
          :isShowArrow="false"
          :isShowWeightCost="true"
          :isBooking="true"
          :isDisabled="isDisabledButton"
          bookingType="shipment"
          :payload="payload"
          :isPrintAble="isPrintAble"
          :algoId="shipmentList[indexElement].shipmentAlgoId"
          @onSelectProduct="mountedProductUpsellingDefault"
          :isVolumeWeight="isVolumeWeight"
          :isGrossWeight="isGrossWeight"
          :totalItem="listKGs.length"
          :totalGrossWeight="totalGrossWeight"
          :totalDimensionWeight="totalVolumeWeight"
          :chargeableWeight="estimationPriceData.chargeableWeight"
          :isCampaign="isCampaign"
        />
      </div>
    </template>
  </ModalV2>

  <!-- Close when changed -->
  <Modal
    v-show="isEditTerminated"
    :onSubmit="
      () => {
        resetForm();
        setEditTerminated(false);
        setModalDetailShipment(false);
      }
    "
    :onClose="() => setEditTerminated(false)"
    title="Yakin ingin keluar?"
    message="Perubahan data booking tidak akan tersimpan."
    image="badge-warning-lg"
    textSuccess="Keluar"
    textCancel="Tetap disini"
    class="px-8"
  />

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
    title="Pembuatan Booking Baru Berhasil !"
    :message="`${this.messageSuccess}`"
    image="image-modal-success"
    textSuccess="OK"
    class="px-8"
  >
    <template #custom>
      <card v-if="discount?.isDiscount" :isShadow="false" class="mt-3">
        <h2 class="text-14px pt-5 text-black-lp-300 font-bold">
          Total Pembayaran
        </h2>
        <div class="flex items-center justify-center py-3">
          <div class="text-gray-lp-600 line-through text-14px mr-3">
            {{ formatPrice(discount.totalTariff) }}
          </div>
          <div class="text-red-lp-100 font-bold text-18px">
            {{ formatPrice(discount.totalAfterDiscount) }}
          </div>
        </div>
      </card>
    </template>
  </Modal>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, Vue, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import InputDimension from "@/app/ui/components/input-dimension/index.vue";
import Checkbox from "primevue/checkbox";
import formatInputMoney from "@/app/infrastructures/misc/common-library/FormatInputMoney";
import formattedNPWP from "@/app/infrastructures/misc/common-library/FormattedNPWP";
import prefixAlgoEstimationShow from "@/app/infrastructures/misc/common-library/PrefixAlgoEstimationShow";
import prefixAlgoForSameCustomer from "@/app/infrastructures/misc/common-library/PrefixAlgoForSameCustomer";
import isUrlUpdateVersion from "@/app/infrastructures/misc/common-library/IsUrlUpdateVersion";
import removeNewLineWhitespace from "@/app/infrastructures/misc/common-library/RemoveNewLineWhitespace";
import DetailUncalculation from "@/app/ui/views/shipment/booking/create-booking/payment-detail-footer/uncalculation.vue";
import DetailCalculation from "@/app/ui/views/shipment/booking/create-booking-v2/components/footer-booking/components/calculation.vue";
import { CommodityController } from "@/app/ui/controllers/CommodityController";
import { BookingController } from "@/app/ui/controllers/BookingController";
import debounce from "lodash/debounce";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { maxLengthWeight } from "../component/modules";
import {
  maxKg,
  SHIPMENT_ID_FAVOURITE,
  codePhoneCountry,
  totalGrossWeightSikat,
  totalGrossWeightNonSikat,
  clientMapperSikat,
  promoPrefix,
  MAX_WEIGHT_SHIPMENT,
  validateCHWeight,
  prefixDisableDimension,
  volumeWeightForProduct,
  prefixDisableDimensionC1,
  gapValidationCHWeightTokped
} from "@/app/ui/views/shipment/booking/booking-utils";
import ErrorMessageBooking from "../component/error-message/destination-vendor-ninja.vue";
import LpInputSearch from "@/app/ui/components/lp-input-search/index.vue";
import OverlayPanel from "primevue/overlaypanel";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { RequestListCommodity } from "@/data/payload/api/CommodityApiRequest";
import SelectPhoneCountry from "../component/select-phone-country.vue";
import {
  WeightDimension,
  ResponsePhoneChecker,
  ResponseShipmentBooking,
  EstimationPrice
} from "@/domain/entities/Booking";
import { ProductConfigurationRuleList } from "@/domain/entities/Product";
import { ProductController } from "@/app/ui/controllers/ProductController";
import { ProductConfigurationRuleRequestParams } from "@/data/payload/api/ProductApiRequest";
import WarningSlaTransportation from "@/app/ui/views/shipment/booking/component/error-message/warning-sla-transportation.vue";
import BannerProductType from "@/app/ui/views/shipment/booking/component/banner-product-type.vue";
import ProductPoster from "../component/product-poster/index.vue";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { FlagsFeatureShipmentC1 } from "@/feature-flags/flags-shipment-c1";
import RadioButton from "primevue/radiobutton";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { CodConfigurationController } from "@/app/ui/controllers/CodConfigurationController";
import { ApiRequestList, UploadMultiple } from "@/domain/entities/MainApp";
import formatPriceWithoutCurrency from "@/app/infrastructures/misc/common-library/FormatPriceWithoutCurrency";
import { FlagsPermissionBooking } from "@/feature-flags/flag-booking";
import InformationCodRetail from "@/app/ui/views/shipment/booking/component/error-message/warning-cod-retail.vue";
import Woodpacking from "../component/woodpacking/index.vue";
import SectionUploadPhotoForWeightAdjusment from "@/app/ui/views/shipment/booking/component/section-upload-photo-for-weight-adjusment/index.vue";
import {
  formatPrice,
  parsingErrorResponse,
replaceComma
} from "@/app/infrastructures/misc/Utils";
import {
  DeleteHydraFileRequest,
  GetEstimationPrice,
  UploadHydraFileRequest
} from "@/data/payload/api/BookingRequest";
import { flags } from "@/feature-flags";
import { HeavyWeightSurchargeController } from "@/app/ui/controllers/HeavyWeightSurchargeController";
import SelectPhoneCountryV2 from "../create-booking-v2/components/select-phone-country-v2.vue";
import InfoInsurance from "@/app/ui/views/shipment/booking/component/mini-banner/info-insurance-v2.vue";
import { InsuranceTypeDeliveryData } from "@/domain/entities/Booking";
import SectionGoodsCategory from "@/app/ui/views/shipment/booking/create-booking-v2/components/section-goods-category.vue";
import { del } from "@vue/composition-api";
import { ValidateInputPhoneNumber } from "@/app/infrastructures/misc/common-library/ValidateInputPhoneNumber";
import EditCustomerForm from "../create-booking-v2/components/edit-customer/edit-customer-form.vue";
import { CheckEmbargoApiRequest } from "@/data/payload/api/EmbargoApiRequest";
import { EmbargoController } from "@/app/ui/controllers/EmbargoController";
import { ShipmentId } from "@/domain/entities/Booking";
import { DetailCodConfigurationRetail } from "@/domain/entities/CodConfiguration";
import SelectCustomerV2 from "./components/select-customer-v2.vue";
import { Commodity } from "@/domain/entities/Commodity";
import { isShipmentCa } from "@/app/ui/modules/receipt-v2/module";
import { InsuranceController } from "@/app/ui/controllers/InsuranceController";
import { isCustomerApps } from "../../../track-delivery/delivery-tab/modules";
import { Insurance } from "@/domain/entities/Insurance";
import { isEligibleForMaxVolumeWeightDiscount } from "@/app/infrastructures/misc/common-library/IsEligibleForMaxVolumeWeightDiscount";
import { getRoundedChargeableWeightByRules } from '@/app/infrastructures/misc/common-library/getRoundedChargeableWeightByRules';

class Props {
  shipmentIdList = prop<ShipmentId[]>({
    default: []
  });
}

@Options({
  methods: { del },
  inheritAttrs: false,
  components: {
    SectionGoodsCategory,
    WarningSlaTransportation,
    Title,
    Tooltip,
    InputDimension,
    Checkbox,
    DetailUncalculation,
    DetailCalculation,
    ErrorMessageBooking,
    LpInputSearch,
    OverlayPanel,
    SelectPhoneCountry,
    BannerProductType,
    ProductPoster,
    RadioButton,
    InformationCodRetail,
    Woodpacking,
    SectionUploadPhotoForWeightAdjusment,
    SelectPhoneCountryV2,
    InfoInsurance,
    EditCustomerForm,
    SelectCustomerV2
  },
  watch: {
    indexElement() {
      this.shipmentNoRefExt = this.isCourierRecommendation
        ? this.shipmentList[this.indexElement].dataRaw?.ticket_code
        : this.shipmentList[this.indexElement].shipmentBookingId.startsWith(
            "TSLP"
          )
        ? this.shipmentList[this.indexElement].shipmentBookingId
        : this.shipmentList[this.indexElement].STT?.sttNoRefExternal || "";
      this.fetchDetailDistrictDestination();
      this.lists();
    },
    estimationPrice: function() {
      this.shipmentList[
        this.indexElement
      ].shipmentGoodsPriceEstimation = Number(
        this.estimationPrice?.replace(/[.]/g, "")?.replaceAll(",", ".")
      );
    },
    codAmount: function() {
      this.shipmentList[this.indexElement].codAmount = Number(
        this.codAmount?.replace(/[.]/g, "")?.replaceAll(",", ".")
      );
    },
    estimationPricePayload: {
      handler() {
        this.getEstimationPriceDebounced()
      },
      deep: true
    },
  }
})
export default class extends Vue.with(Props) {
  isOpenUploadSender = false;
  isOpenUploadReciever = false;
  deliveryFeeType = "non-cod";
  isInsuranceBasic = true;
  get maxAddressLength() {
    return FlagsMedusa.config_max_address.getValue();
  }

  props: any = this.$props;
  shipmentList: ShipmentId[] = [];

  setModalDetailShipment(value: boolean) {
    ShipmentBookingController.setShowModalDetailBookingShipment(value);
  }

  formatPrice(value: number) {
    return formatPrice(value);
  }

  error = {
    sttManual: false,
    productName: false,
    taxNumber: false,
    sender: false,
    phoneSender: false,
    phoneCodeSender: false,
    phoneCharMinimalSender: false,
    phoneCharMinimalReceiver: false,
    phoneReceiver: false,
    phoneCodeReceiver: false,
    estimationPrice: false,
    grossWeight: false,
    maxPerPieces: false,
    maxTotalGrossWeight: false,
    maxTotalVolumeWeight: false,
    product: false,
    insurance: false
  };

  shipmentNoRefExt: any = {};

  isSaveSender = false;
  isSaveReceiver = false;
  get detailShipment() {
    return {
      shipmentAlgoId: this.shipmentList[this.indexElement].shipmentAlgoId,
      shipmentProduct: this.shipmentList[this.indexElement].shipmentProduct,
      shipmentNoRefExt: this.isCourierRecommendation
        ? this.shipmentList[this.indexElement].dataRaw?.ticket_code
        : this.shipmentList[this.indexElement].STT?.sttNoRefExternal || "",
      shipmentOriginCity: this.shipmentList[this.indexElement]
        .shipmentOriginCity,
      shipmentOriginDistrict: this.shipmentList[this.indexElement]
        .shipmentOriginDistrict,
      shipmentDestinationCity: this.shipmentList[this.indexElement]
        .shipmentDestinationCity,
      shipmentDestinationDistrict: this.shipmentList[this.indexElement]
        .shipmentDestinationDistrict,
      shipmentSenderName: this.shipmentList[this.indexElement]
        .shipmentSenderName,
      shipmentSenderAddress: this.shipmentList[this.indexElement]
        .shipmentSenderAddress,
      shipmentSenderPhone: this.shipmentList[this.indexElement]
        .shipmentSenderPhone,
      shipmentRecipientName: this.shipmentList[this.indexElement]
        .shipmentRecipientName,
      shipmentRecipientAddress: this.shipmentList[this.indexElement]
        .shipmentRecipientAddress,
      shipmentRecipientPhone: this.shipmentList[this.indexElement]
        .shipmentRecipientPhone,
      shipmentCommodityCode: this.shipmentList[this.indexElement]
        .shipmentCommodityCode,
      shipmentCommodityName: this.shipmentList[this.indexElement]
        .shipmentCommodityName,
      shipmentGoodsStatus: this.shipmentList[this.indexElement]
        .shipmentGoodsStatus,
      shipmentInsurance: this.isInsuranceBasic ? "basic" : "free",
      shipmentGoodsPriceEstimation: this.shipmentList[this.indexElement]
        .shipmentGoodsPriceEstimation,
      shipmentNpwpNumber: this.shipmentList[this.indexElement]
        .shipmentNpwpNumber,
      shipmentGoodDetail: this.shipmentList[this.indexElement]
        .shipmentGoodDetail,
      shipmentGoodDetailKeeped: this.shipmentList[this.indexElement]
        .shipmentGoodDetailKeeped,
      shipmentIsCod: this.shipmentList[this.indexElement].shipmentIsCod,
      shipmentIsWoodpacking: false,
      shipmentPackageid: this.shipmentList[this.indexElement].shipmentPacketId,
      shipmentChargeableWeight: this.shipmentList[this.indexElement]
        .shipmentChargeableWeight,
      customerName: this.shipmentList[this.indexElement].customerName,
      isAdjustable: this.shipmentList[this.indexElement].isAdjustable,
      maxAdjustable: this.shipmentList[this.indexElement].maxAdjustable,
      STT: this.shipmentList[this.indexElement].STT,
      isSaveSender: false,
      isSaveReceiver: false,
      taxNumber: "",
      destination: this.destination,
      shipmentCodAmount: this.shipmentList[this.indexElement].codAmount,
      shipmentSttClientId: this.shipmentList[this.indexElement]
        .shipmentSttClientId
    };
  }

  get detail() {
    return ShipmentBookingController.detailBookingShipment;
  }
    
  initShipmentList() {
    const data = JSON.parse(
      JSON.stringify(this.shipmentIdList)
    ) as ShipmentId[];
    const collator = new Intl.Collator("en", {
      numeric: true,
      sensitivity: "base"
    });

    return [
      ...data.filter(item => item.STT?.sttId === 0),
      ...data
        .filter(item => item.STT?.sttId !== 0)
        .sort((a, b) =>
          collator.compare(
            a.STT?.sttNo ? a.STT.sttNo : "",
            b.STT?.sttNo ? b.STT.sttNo : ""
          )
        )
        .reverse()
    ];
  }

  resetForm() {
    this.shipmentList = [];
  }

  get isPrintAble() {
    return this.detailShipment.STT?.sttId;
  }
  get isShipmentMp(): boolean {
    const flags = FlagsPermissionBooking.permission_shipment_booking_mp.getValue();
    if (flags) {
      return !!new RegExp(
        FlagsPermissionBooking.permission_shipment_booking_mp.getValue()
      ).exec(this.detailShipment.shipmentAlgoId);
    }
    return false;
  }

  get isShipmentCASameday() {
    return (
      BookingController.isSameDayProduct &&
      this.detailShipment.shipmentProduct?.toLowerCase() === "sameday"
    );
  }

  get isEnablePiecesBooking() {
    return !!new RegExp(
      FlagsPermissionBooking.permission_pieces_booking_shipment.getValue()
    ).exec(this.detailShipment.shipmentAlgoId);
  }

  get configDisableC1() {
    return (
      !prefixDisableDimensionC1(
        String(AccountController.accountData.account_id)
      ) && this.detailShipment.shipmentAlgoId.match(/^C1|^C2/gi)
    );
  }

  // Tooltip
  isOpenTooltipStatusGoods = false;
  isOpenTooltipShipmentID = false;
  isOpenTooltipInsurance = false;
  isOpenTooltipTax = false;
  isHoverDelete = false;
  isOpenTooltipWeight = false;
  isOpenTooltipPiecePerPack = false;
  isOpenTooltipNextCommodity = false;

  cacheIndex = 0;
  origins = [];
  destinations = [];
  commodity = "";
  sender = "";
  receiver = "";
  commodityName = "";
  isOpenCommodity = false;
  checkedNumberSender = false;
  checkedNumberReceiver = false;
  isStatusGoods = false;
  isOpenSelectInsurance = false;
  tempIndexToRemove = -1;
  isEditTerminated = false;
  newPath = "";
  answer = false;
  listKGs: any = [];
  listStatusGoods = [
    { name: "Pilih status pengiriman yang akan dikirim", value: "" },
    { name: "Ecommerce", value: "ecommerce" },
    { name: "Produk lokal / Batam", value: "batam" },
    { name: "Eks luar Batam / transit", value: "transit" },
    { name: "Salah kirim / return", value: "return" },
    { name: "Personal effect", value: "personal-effect" }
  ];
  estimationPrice = "";
  codAmount = "";

  firstCHWeight = 0;
  async created() {
    MainAppController.showLoading();
    this.shipmentList = this.initShipmentList();

    this.shipmentNoRefExt = this.isCourierRecommendation
      ? this.shipmentList[this.index].dataRaw?.ticket_code
      : this.shipmentList[this.index].shipmentBookingId.startsWith(
          "TSLP"
        )
      ? this.shipmentList[this.index].shipmentBookingId
      : this.shipmentList[this.index].STT?.sttNoRefExternal || "";

    await this.fetchProductConfigurableRule();
    await AccountController.checkAccountLocation();
    await this.getMinimumHeavyWeight();
    this.fetchDetailDistrictDestination();
    this.getCommodityList();
    this.getCustomerList();
    this.fetchDestinationCity("");
    ShipmentBookingController.setShowModalShipmentBooking(false);
    BookingController.setShowModalManualBooking(false);
    BookingController.setDefaultManualBooking();
    ShipmentBookingController.setError(false);
    BookingController.setEmptyDestination("");
    BookingController.setIncrementManualBooking();
    this.lists();
    this.filterProductsDelivery("");
    this.getInsurancesTypeDelivery();
    this.handleErrorDestinationCity();
    this.mountedProductUpsellingDefault();
    this.setFirstLimitCHWeight();
    this.getFieldShipmentBookingDetail();

    this.totalChargeableWeightKeeped = this.totalChargeableWeight;
    this.isInsuranceBasic =
      this.shipmentList[this.indexElement].shipmentInsurance === "basic";
    this.fetchListConfigurationCOD();
    if (this.shipmentList[this.index].shipmentIsDfod) {
      this.deliveryFeeType = "dfod";
    } else if (this.shipmentList[this.index].shipmentIsCod) {
      this.deliveryFeeType = "cod";
    } else this.deliveryFeeType = "non-cod";
    this.estimationPrice = this.formattedShipmentGoodsPriceEstimation;
    this.codAmount = this.formattedShipmentCodAmount;
    this.codStatus();
    this.dfodStatus();
    window.addEventListener("keydown", this.onEnterBooking);
    this.onCheckDisableWeightAdjustment();
    await this.getInsurance(this.estimationPrice);
    this.onMountedCodDfodFraudAraArb();
    MainAppController.closeLoading();
    this.checkPhoneNumberShipmentAP();
  }

  get errorMaxChWeight() {
    const chWeight = this.isCampaign
      ? this.totalCampaignChargeableWeight
      : this.totalChargeableWeight;
    return gapValidationCHWeightTokped(
      this.totalChargeableWeightKeeped,
      chWeight
    );
  }

  dataDetailShipmentBooking = new ResponseShipmentBooking();

  async getFieldShipmentBookingDetail() {
    this.dataDetailShipmentBooking = await BookingController.getFieldShipmentBooking(this.shipmentList[this.indexElement].shipmentAlgoId);
  }

  checkPhoneNumberShipmentAP() {
    if (this.payload.shipmentId.startsWith("AP")) {
      this.checkFraudNumber(
        `${this.shipmentList[
          this.indexElement
        ].shipmentSenderPhoneCode.substring(1)}${
          this.shipmentList[this.indexElement].shipmentSenderPhone
        }`
      )
    }
  }

  setFirstLimitCHWeight() {
    this.firstCHWeight = this.isCampaign
      ? this.totalCampaignChargeableWeight
      : this.totalChargeableWeight;
  }

  setEditTerminated(value: boolean) {
    this.isEditTerminated = value;
    InsuranceController.setInsurance(new Insurance());
  }

  get handleDisabledInput() {
    const prefix = this.detailShipment.shipmentAlgoId;
    return !(
      prefix.startsWith("AP") ||
      prefix.startsWith("AS") ||
      prefix.startsWith("TKP")
    );
  }

  get enabledCommodityT1B1B2TKLP() {
    const prefix = this.detailShipment.shipmentAlgoId;
    return (
      prefix.startsWith("T1") ||
      prefix.startsWith("B1") ||
      prefix.startsWith("B2") ||
      prefix.startsWith("TKLP")
    );
  }

  get enabledCommodityT1B1B2TKP01() {
    const prefix = this.detailShipment.shipmentAlgoId;
    return (
      prefix.startsWith("T1") ||
      prefix.startsWith("B1") ||
      prefix.startsWith("B2") ||
      prefix.startsWith("TKP")
    );
  }

  get isErrorSpesificRate() {
    return ShipmentBookingController.errorSpesificByRate;
  }

  get isErrorAdd() {
    return ShipmentBookingController.isError;
  }

  get titleErrorspesification() {
    return ShipmentBookingController.titleErrorspesification;
  }
  // address type types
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

  isErrorSelectAddressType = false;
  onSelectAddressType(name: string, value: string) {
    this.shipmentList[this.indexElement].sttRecipientAddressType = value;
    if (!value) {
      this.isErrorSelectAddressType = true;
    } else {
      this.isErrorSelectAddressType = false;
    }
  }

  lists() {
    if (!this.detailShipment.shipmentGoodDetail.length) {
      this.listKGsDetail();
      return;
    }
    this.listKGs = this.detailShipment.shipmentGoodDetail.map(
      (key: any, index: number) => {
        const volWeightSecondParam = this.convertDefaultWeight(key);
        const secondValue = volWeightSecondParam[1] ? "," + volWeightSecondParam[1].slice(0, 3) : "";

        return {
          grossWeight: key.shipment_goods_weight,
          dimension: this.dimensionList(key),
          volumeWeight: this.volumenWeightList(key),
          convertVolumeWeight:
            (
              ((key?.shipment_goods_length === 0
                ? 10
                : key?.shipment_goods_length) *
                (key.shipment_goods_width === 0
                  ? 10
                  : key.shipment_goods_width) *
                (key.shipment_goods_height === 0
                  ? 10
                  : key.shipment_goods_height)) /
              this.division
            ).toString().replace(".", ",").split(",")[0] + secondValue,
          errorMaxPerPieces: false,
          isDimensionDisabled:
            this.configDisableDimension &&
            key.shipment_goods_weight < MAX_WEIGHT_SHIPMENT,
          warningHwsSingle:
            this.minimumHeavyWeightSurcharge.minimumExist &&
            this.detailShipment.shipmentGoodDetail.length === 1 &&
            key.shipment_goods_weight >=
              this.minimumHeavyWeightSurcharge.heavyWeightMinimum,
          isErrorHws:
            this.minimumHeavyWeightSurcharge.minimumExist &&
            this.detailShipment.shipmentGoodDetail.length > 1 &&
            key.shipment_goods_weight >=
              this.minimumHeavyWeightSurcharge.heavyWeightMinimum
        };
      }
    );
  }

  get isMarketPlaceShipment() {
    const prefix = this.detailShipment.shipmentAlgoId;
    return (prefix.startsWith("B1") || prefix.startsWith("B2") || prefix.startsWith("T1") || prefix.startsWith("TKLP")
    );
  }

  convertDefaultWeight(key: any) {
    return (
      ((key?.shipment_goods_length === 0 ? 10 : key?.shipment_goods_length) *
        (key.shipment_goods_width === 0 ? 10 : key.shipment_goods_width) *
        (key.shipment_goods_height === 0 ? 10 : key.shipment_goods_height)) /
      this.division
    ).toString().replace(".", ",").split(",");
  }

  listKGsDetail() {
    this.listKGs = [
      new WeightDimension({
        grossWeight: 0,
        dimension: { length: 10, width: 10, height: 10 },
        isDimensionDisabled: this.configDisableDimension
      })
    ];
  }

  dimensionList(key: any) {
    return {
      length:
        key?.shipment_goods_length === 0
          ? 10
          : key?.shipment_goods_length ?? 10,
      width:
        key?.shipment_goods_width === 0 ? 10 : key?.shipment_goods_width ?? 10,
      height:
        key?.shipment_goods_height === 0 ? 10 : key?.shipment_goods_height ?? 10
    };
  }

  volumenWeightList(key: any) {
    return (
      ((key?.shipment_goods_length === 0 ? 10 : key?.shipment_goods_length) *
        (key.shipment_goods_width === 0 ? 10 : key.shipment_goods_width) *
        (key.shipment_goods_height === 0 ? 10 : key.shipment_goods_height)) /
      this.division
    );
  }

  get disabledInput() {
    let result = false;
    const prefix = this.detailShipment.shipmentAlgoId.slice(0, 2);
    result =
      this.disableInputForMarketPlace(prefix) ||
      prefix === "AG" ||
      prefix === "AD" ||
      prefix === "DO" ||
      prefix === "AI" ||
      prefix === "AR" ||
      prefix === "AC";
    return result;
  }

  disableInputForMarketPlace(prefix: string) {
    return (prefix === "B1" || prefix === "B2" || prefix === "T1" || prefix === "TK");
  }

  get estimastionColumnDisable() {
    const prefix = this.detailShipment.shipmentAlgoId.slice(0, 2);
    return prefix === "AC" || this.isShipmentKr;
  }

  get index() {
    let ind = 0;
    this.shipmentList.forEach((key: any, index: number) => {
      if (key.uniqueId === this.detail.uniqueId) {
        ind = index;
        return ind;
      }
    });
    ShipmentBookingController.setIndexElement(ind);
    return ind;
  }

  get indexElement() {
    return ShipmentBookingController.indexElement;
  }

  get errorCause() {
    return ShipmentBookingController.isErrorCause;
  }

  get convertedArr() {
    return this.listKGs.map((key: any) => ({
      stt_piece_length: key.dimension.length,
      stt_piece_width: key.dimension.width,
      stt_piece_height: key.dimension.height,
      stt_piece_gross_weight: parseFloat(
        Number(key.grossWeight.toString().replace(",", ".")).toFixed(3)
      ),
      stt_piece_volume_weight: parseFloat(Number(key.volumeWeight).toFixed(3))
    }));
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

    const isEligible = isEligibleForMaxVolumeWeightDiscount({
      productType: this.shipmentList[this.indexElement].shipmentProduct,
      volumeWeight: this.totalVolumeWeight,
      shipmentType: this.detailShipment.shipmentAlgoId
    });
    if (isEligible) {
      return getRoundedChargeableWeightByRules({
        productType: this.shipmentList[this.indexElement].shipmentProduct,
        rule: this.productConfigRuleActive.parameter,
        chargeableWeight: x
      });
    }
    return getRoundedChargeableWeightByRules({
      productType: this.shipmentList[this.indexElement].shipmentProduct,
      rule: this.productConfigRuleActive.parameter,
      chargeableWeight: total
    });
  }

  get productConfigRuleActive() {
    const clientId = this.detailShipment.shipmentAlgoId.startsWith("TKP")
      ? this.detailShipment.shipmentSttClientId
      : clientMapperSikat(this.detailShipment.shipmentAlgoId);

    return this.productConfigurationRuleList.findProductConfigRule(
      this.detailShipment.shipmentProduct,
      clientId,
      false
    );
  }
  get productConfigRuleDefaultActive() {
    return this.productConfigurationRuleList.findProductConfigRuleDefault(
      this.shipmentList[this.indexElement].shipmentProduct
    );
  }
  get isCampaign() {
    // booking MP do not have promo sikat
    if (this.detailShipment.customerName.toLowerCase() !== "customer apps") {
      return false;
    }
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

  compareTotalGrossAndVolume(x: number, y: number) {
    let total = 0;
    if (x > y) {
      total = x;
    } else {
      total = y;
    }
    return total;
  }

  get payload(): any {
    BookingController.checkTransportAndEstimateSlaBooking({
      originCity: this.origin.cityCode,
      destinationCity:
        this.destination.cityCode === undefined
          ? this.shipmentList[this.indexElement].shipmentDestinationCity.code
          : this.destination.cityCode,
      originDistrict: this.origin.code,
      destinationDistrict: this.destination.code,
      product: this.shipmentList[this.indexElement]?.shipmentProduct
    }).then(response => {
      this.estimateSla = response;
    });

    return {
      ...this.payloadSectionOne,
      ...this.payloadSectionTwo,
      ...this.payloadSectionThree
    };
  }

  get payloadSectionOne() {
    return {
      sttManual: !this.manualBooking.sttManual.id
        ? ""
        : this.manualBooking.sttManual.id,
      referenceExternal: this.shipmentNoRefExt,
      productName: this.shipmentList[this.indexElement].shipmentProduct,
      originCity: this.origin.cityCode,
      originDistrict: this.origin.code,
      destinationCity:
        this.destination.cityCode === undefined
          ? this.shipmentList[this.indexElement].shipmentDestinationCity.code
          : this.destination.cityCode,
      destinationDistrict: this.destination.code,
      phoneSender: `${this.shipmentList[
        this.indexElement
      ].shipmentSenderPhoneCode.substring(1)}${
        this.shipmentList[this.indexElement].shipmentSenderPhone
      }`,
      phoneReceiver: `${this.shipmentList[
        this.indexElement
      ].shipmentRecipientPhoneCode.substring(1)}${
        this.shipmentList[this.indexElement].shipmentRecipientPhone
      }`,
      receiver: this.shipmentList[this.indexElement].shipmentRecipientName,
      sender: this.shipmentList[this.indexElement].shipmentSenderName,
      addressReceiver: this.shipmentList[this.indexElement]
        .shipmentRecipientAddress,
      addressSender: this.shipmentList[this.indexElement].shipmentSenderAddress,
      isSaveSender: this.isSaveSender,
      isSaveReceiver: this.isSaveReceiver
    };
  }

  get payloadSectionTwo() {
    const commodityCode: any = this.shipmentList[this.indexElement]
      .shipmentCommodityName;
    return {
      commodityCode: this.payloadCommodityCode(commodityCode),
      commodityId:
        typeof commodityCode === "object"
          ? commodityCode.id
          : this.shipmentList[this.indexElement].shipmentCommodityId,
      insurance: this.shipmentList[this.indexElement].shipmentInsurance,
      statusGoods: this.shipmentList[this.indexElement].shipmentGoodsStatus,
      estimationPrice: Number(
        this.shipmentList[this.indexElement].shipmentGoodsPriceEstimation
          .toString()
          .replace(/[.]/g, "")
      ),
      taxNumber: this.shipmentList[this.indexElement].shipmentNpwpNumber,
      isWoodpack: this.shipmentList[this.indexElement].shipmentIsWoodpacking,
      isCOD: this.shipmentList[this.indexElement].shipmentIsDfod
        ? true
        : this.shipmentList[this.indexElement].shipmentIsCod,
      isDFOD: this.shipmentList[this.indexElement].shipmentIsDfod
    };
  }

  get payloadSectionThree() {
    return {
      sttPieces: this.convertedArr,
      isDO: this.shipmentList[this.indexElement].isDO,
      isMixpack: false,
      codAmount:
        this.shipmentList[this.indexElement].shipmentIsDfod ||
        this.deliveryFeeType === "non-cod"
          ? 0
          : Number(
              this.shipmentList[this.indexElement].codAmount
                .toString()
                .replace(/[.]/g, "")
            ),
      codFee: Number(
        this.shipmentList[this.indexElement].codFee
          .toString()
          .replace(/[.]/g, "")
      ),
      shipmentPackageId: this.shipmentList[this.indexElement].shipmentPacketId,
      shipmentId: this.shipmentList[this.indexElement].shipmentAlgoId,
      sttId: this.shipmentList[this.indexElement].STT?.sttId,
      sttPiecePerPack: Number(
        this.shipmentList[this.indexElement].piecePerPack
      ),
      sttNextCommodity: this.shipmentList[this.indexElement].nextCommodity,
      otherShipperTicketCode: this.shipmentList[this.indexElement].dataRaw
        ?.other_shipper_ticket_code,
      postalCodeDestination:
        typeof this.shipmentList[this.indexElement].postalCodeDestination ===
        "object"
          ? this.shipmentList[this.indexElement].postalCodeDestination?.id
          : this.shipmentList[this.indexElement].postalCodeDestination,
      sttGrossWeight: Number(
        this.totalGrossWeight.toString().replace(",", ".")
      ),
      sttVolumeWeight: Number(
        this.totalVolumeWeight.toString().replace(",", ".")
      ),
      sttChargeableWeight: this.isCampaign
        ? Number(this.totalCampaignChargeableWeight)
        : Number(this.totalChargeableWeight.toString().replace(",", ".")),
      sttClientIdBranch: this.shipmentList[this.indexElement]
        .shipmentClientIdBranch,
      shipmentC1Cod: this.shipmentC1Cod,
      promoPrefix: this.promoPrefix,
      codHandling: this.shipmentC1Cod
        ? this.shipmentList[this.indexElement].shipmentCodHandling
        : "",
      discountFavoritePercentage: this.isShipmentFavorite
        ? this.shipmentList[this.indexElement].discountFavoritePercentage
        : 0,
      sttWeightAttachFiles: this.storageImages.filter(key => key !== ""),
      sttAttachFiles: this.storageImages.filter(key => key !== ""),
      sttRecipientAddressType: this.shipmentList[this.indexElement]
        .sttRecipientAddressType,
      goodsNames: this.shipmentList[this.indexElement].shipmentGoodDetail.map(
        function(item) {
          return item["shipment_goods_name"];
        }
      )
    };
  }

  payloadCommodityCode(commodityCode: any) {
    let payload;
    if (typeof commodityCode === "object") {
      payload = commodityCode.code;
    } else if (!this.shipmentList[this.indexElement].shipmentCommodityCode) {
      payload = this.enabledCommodityT1B1B2TKLP ? "" : "GEN";
    } else {
      payload = this.shipmentList[this.indexElement].shipmentCommodityCode;
    }

    return payload;
  }

  addKGs() {
    if (this.dataDetailShipmentBooking?.config?.adjustPieceAdd?.rule !== 'EDITABLE') {
      if (this.isDisableAdjustPieces || this.disableAddPiecesHws) return;
      if (this.disableAdjustPiecesC1orC2) {
        this.onClickWeightAdjustment();
        return;
      }
    }
    const weight = (10 * 10 * 10) / this.division;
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
    this.listKGs.push({
      grossWeight: 0,
      dimension: {
        length: 10,
        width: 10,
        height: 10
      },
      volumeWeight: weight,
      convertVolumeWeight: front + behind,
      errorMaxPerPieces: false,
      isDimensionDisabled: this.configDisableDimension,
      warningHwsSingle: false,
      hwsError: false
    });
  }

  get isMaxAddKgs() {
    return this.listKGs.length < 15;
  }

  get validateTotalVolumeWeight(): boolean {
    let total = 0;
    this.listKGs.map((e: any) => (total += Number(e.volumeWeight)));
    return total > maxKg;
  }

  onCloseCommodity() {
    this.isOpenCommodity = false;
  }

  dataListCommodities: Commodity[] = []

  async getCommodityList() {
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        page: 1,
        limit: 20,
        commodityStatus: "active"
      })
    );
    this.dataListCommodities = commodities.data;
  }

  fetchCommodityList = debounce(async (search: string) => {
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        search: search,
        page: 1,
        limit: 20,
        commodityStatus: "active"
      })
    );
    this.dataListCommodities = commodities.data;
  }, 250);

  async fetchCommodityListInfiniteScroll(search = "") {
    CommodityController.commodities.pagination.page++;
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        search,
        page: CommodityController.commodities.pagination.page,
        limit: 20,
        commodityStatus: "active"
      })
    );
    this.dataListCommodities.push(...commodities.data);
  }

  get isErrorCommodity() {
    if (
      typeof this.shipmentList[this.indexElement].shipmentCommodityName ===
      "string"
    ) {
      return false;
    }
    return (
      JSON.parse(
        JSON.stringify(
          this.shipmentList[this.indexElement].shipmentCommodityName
        )
      ).status === "inactive"
    );
  }

  get checkIsDO() {
    return !(
      this.shipmentList[this.indexElement].isDO &&
      !this.payload.referenceExternal
    );
  }

  get isFormValid() {
    return !!(
      this.formValidationShipmentDetail &&
      this.formValidationShipmentGood &&
      this.fomValidationOthers &&
      this.isFormValidationError &&
      !this.disableSubmitForHWS
    );
  }

  get formValidationShipmentDetail() {
    return (
      this.payload.destinationCity &&
      this.payload.destinationDistrict &&
      this.validationSenderRecipientData &&
      this.payload.sender &&
      this.payload.receiver &&
      this.payload.addressSender &&
      this.payload.addressReceiver
    );
  }

  get validationSenderRecipientData() {
    return (
      this.shipmentList[this.indexElement].shipmentSenderPhoneCode &&
      this.shipmentList[this.indexElement].shipmentSenderPhone &&
      this.shipmentList[this.indexElement].shipmentSenderName.length >= 3 &&
      this.shipmentList[this.indexElement].shipmentRecipientPhoneCode &&
      this.shipmentList[this.indexElement].shipmentRecipientPhone &&
      this.shipmentList[this.indexElement].shipmentRecipientName.length >= 3
    )
  }

  get formValidationShipmentGood() {
    const commodity =
      typeof this.payload.commodityCode === "object"
        ? this.payload.commodityCode.code
        : this.payload.commodityCode;
    return (
      this.payload.productName &&
      commodity &&
      this.payload.insurance &&
      this.checkIntersection() &&
      this.checkIsDO &&
      this.isVendorNinjaValid
    );
  }

  get fomValidationOthers() {
    return (
      this.isFtzRequiredForm &&
      this.isEstimationGoodMandatory &&
      this.listKGs.length > 0 &&
      this.isCourierRecommendationRequired &&
      !this.validateTotalVolumeWeight &&
      this.isValidPostalCodeDestination &&
      this.shipmentList[this.indexElement].shipmentCommodityName
    );
  }

  get isFormValidationError() {
    return (
      !this.error.maxTotalGrossWeight &&
      !this.error.maxTotalVolumeWeight &&
      !this.error.maxPerPieces &&
      this.errorDetailShipment &&
      !this.errorCHWeight.status &&
      !this.errorEstimationPrice &&
      !this.productErrorDFOD &&
      !this.destinationErrorDFOD
    );
  }

  get errorDetailShipment() {
    return (
      !this.error.product &&
      !this.error.insurance &&
      !this.errorPhoneShipper &&
      !this.errorPhoneConsignee &&
      !this.error.phoneCodeSender &&
      !this.error.phoneCodeReceiver &&
      !this.error.phoneCharMinimalSender &&
      !this.error.phoneCharMinimalReceiver
    );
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

  get manualBooking(): any {
    return BookingController.manualBooking;
  }

  get commodities() {
    return this.dataListCommodities.map(item => {
      return {
        id: item.commodity_id,
        name: item.commodity_name,
        code: item.commodity_code,
        status: item.commodity_status,
        isDangerousGoods: item.isDangerousGoods,
        isQuarantine: item.isQuarantine
      };
    });
  }

  get isLoadingCommodity() {
    return CommodityController.isLoading;
  }

  get arrGrossWeight() {
    return this.listKGs.map((key: any) => {
      return Number(key.grossWeight.toString().replace(/,/g, "."));
    });
  }

  get allowToAddMoreKoliVolume(): boolean {
    let total = 0;
    this.listKGs.map((e: any) => (total += Number(e.volumeWeight)));
    return total >= maxKg;
  }

  get allowToAddMoreKoli(): boolean {
    let total = 0;
    this.listKGs.map((e: any) => (total += Number(e.grossWeight)));
    return total >= maxKg;
  }

  get totalGrossWeight() {
    const result = this.calculateGrossVolume(this.arrGrossWeight);
    if (Number(result.replace(",", ".")) > 400) {
      this.error.maxTotalGrossWeight = true;
    } else {
      this.error.maxTotalGrossWeight = false;
    }

    return result;
  }

  get arrVolumeWeight() {
    return this.listKGs.map((key: any) => {
      key.volumeWeight = Number(key.volumeWeight.toString().replace(/,/g, "."));
      return key.volumeWeight;
    });
  }

  get totalVolumeWeight() {
    const result = this.calculateGrossVolume(this.arrVolumeWeight);
    if (this.isCourierRecommendation) {
      if (Number(result.replace(",", ".")) > 400) {
        this.error.maxTotalVolumeWeight = true;
      } else {
        this.error.maxTotalVolumeWeight = false;
      }
    }
    return result;
  }

  calculateGrossVolume(value: any) {
    let indicator = 0;
    value.map((key: any) => {
      indicator += key;
      return indicator;
    });
    const split = parseFloat(Number(indicator).toFixed(3))
      .toString()
      .replace(".", ",")
      .split(",");
    const front = split[0];
    const behind = split[1] ? "," + split[1].slice(0, 3) : "";
    const result = front + behind;

    return result;
  }

  removeKGs(index: number) {
    this.isHoverDelete = false;
    this.tempIndexToRemove = index;
    if (this.tempIndexToRemove > -1) {
      this.listKGs.splice(this.tempIndexToRemove, 1);
      this.tempIndexToRemove = -1;
    }
    this.setValidateHWS();
  }

  isHoverEnter(indexParam: number) {
    this.isHoverDelete = true;
    this.cacheIndex = indexParam;
  }

  formatted(value: string) {
    return formattedNPWP(value.replace(/\D+/g, ""));
  }

  indexVolume = 0;
  get division() {
    const volume = volumeWeightForProduct(
      this.shipmentList[this.indexElement].shipmentProduct
    );
    return volume;
  }
  calculationVolumeWeight(index: number) {
    this.indexVolume = index;
    const dimension =
      this.listKGs[index].dimension.length *
      this.listKGs[index].dimension.width *
      this.listKGs[index].dimension.height;

    const volume = volumeWeightForProduct(
      this.shipmentList[this.indexElement].shipmentProduct
    );
    this.listKGs[index].volumeWeight = dimension / volume;

    const split = this.listKGs[index].volumeWeight
      .toString()
      .replace(".", ",")
      .split(",");
    const front = split[0];
    const behind = split[1] ? "," + split[1].slice(0, 3) : "";
    this.listKGs[index].convertVolumeWeight = front + behind;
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

  errorMaxPerPieces(value: any, index: number) {
    if (typeof value === "string" && Number(value.replace(",", ".")) > 150) {
      this.listKGs[index].errorMaxPerPieces = true;
      this.error.maxPerPieces = true;
    } else {
      this.listKGs[index].errorMaxPerPieces = false;
      this.error.maxPerPieces = false;
    }
    return this.listKGs[index].errorMaxPerPieces;
  }

  validatePhoneReceiver(value: string) {
    this.shipmentList[
      this.indexElement
    ].shipmentRecipientPhone = this.validatePhones(value);
    this.error.phoneReceiver = !/^\d+$/.test(value);
  }

  validatePhones(value: string) {
    let phoneNumber;
    const phoneArray = value.split("");
    if (this.detectPhoneNumber(phoneArray) && phoneArray.length > 14) {
      const newPhone = value.slice(0, -1);
      phoneNumber = newPhone;
    } else {
      phoneNumber = value;
    }

    return phoneNumber;
  }

  detectPhoneNumber(phoneArray: Array<string>) {
    return phoneArray.find(
      () => phoneArray[0] === "0" && phoneArray[1] === "8"
    );
  }

  validateTaxNumber(value: string) {
    this.error.taxNumber = !/[0-9-.]+/.test(value);
    if (value.length < 20) {
      this.error.taxNumber = true;
    }
  }

  handleErrorTaxNumber() {
    if (!this.shipmentList[this.indexElement].shipmentNpwpNumber) {
      this.error.taxNumber = false;
    }
  }

  formatEstimationPrice(value: string) {
    return formatInputMoney(value.replace(/\D+/g, ""));
  }

  formatPiecePerPack(value: string) {
    return value.replace(/\D+/g, "").replace(/\D|^0+/g, "");
  }

  // route navigation
  goBack() {
    this.$router.push("/booking");
  }
  onOpenSelect() {
    this.isStatusGoods = true;
  }

  onCloseSelect() {
    this.isStatusGoods = false;
  }

  onSelectStatus(key: string, value: string) {
    this.shipmentList[this.indexElement].shipmentGoodsStatus = value;
  }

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
        if (
          this.shipmentList[this.indexElement].shipmentProduct !==
            "INTERPACK" &&
          obj.name === "INTERPACK"
        ) {
          this.listKGs = [this.listKGs[0]];
        }

        this.shipmentList[this.indexElement].shipmentProduct = obj.name;
        for (let i = 0; i < this.listKGs.length; i++) {
          this.calculationVolumeWeight(i);
        }
        this.shipmentList[this.indexElement].postalCodeDestination = "";
        this.callZipCode();

        this.codStatus();
        this.dfodStatus();
        await this.getMinimumHeavyWeight();
        this.setValidateHWS();
      } else {
        this.error.product = true;
      }
    }

    if (this.isErrorEmbargo) {
      this.updateStatusErrorEmbargo(false);
    }
  }

  // insurance types
  getInsurancesTypeDelivery() {
    BookingController.getInsuranceTypesDelivery({
      insuranceConfig: 2
    });
  }

  get listInsurance() {
    const defaultChoices: any = [
      {
        name: "Pilih Asuransi",
        value: "",
        status: ""
      }
    ];

    const insurance = BookingController.insuranceTypeDelivery.data.map(
      (e: any) => ({
        name: e.name,
        value: e.value,
        status: e.status
      })
    );

    return defaultChoices.concat(insurance);
  }

  onOpenSelectInsurance() {
    this.isOpenSelectInsurance = true;
  }

  onCloseSelectInsurance() {
    this.isOpenSelectInsurance = false;
  }

  onSelectStatusInsurance(name: string, value: string) {
    this.shipmentList[this.indexElement].shipmentInsurance = value;
    this.shipmentList;

    const insurance = this.listInsurance.find(
      (item: any) => item.value == value
    );
    this.error.insurance = insurance?.status === "Inactive";
  }

  closeModalError() {
    ShipmentBookingController.setError(false);

    if (this.isErrorEmbargo) {
      this.updateStatusErrorEmbargo(true);
    }
  }

  //customer sender receiver
  get senders() {
    return this.getPhoneNumbers;
  }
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
  getCustomerList() {
    BookingController.getCustomerList({ search: "", cache: true });
  }
  setCustomer(search: string, type: string) {
    if (type === "senders") {
      this.shipmentList[this.indexElement].shipmentSenderName = search;
    }
    if (type === "receivers") {
      this.shipmentList[this.indexElement].shipmentRecipientName = search;
    }
  }
  fetchCustomer = debounce((search: string, code = "") => {
    if (search.length > 2) {
      BookingController.getCustomerList({
        search: code.substring(1) + search,
        cache: true
      });
    }
  }, 1000);
  get isLoadingCustomer() {
    return BookingController.isLoadingCustomer;
  }
  onChooseSenders(item: any, isChoosen = true) {
    if (!item) {
      return false;
    }
    if (item) {
      item = {
        ...item,
        customerPhoneCode: codePhoneCountry(item.customerPhoneNumber).code,
        customerPhoneNumber: codePhoneCountry(item.customerPhoneNumber).number
      };
    } else {
      item = {
        customerId: 0,
        customerName: "",
        customerAddress: this.shipmentList[this.indexElement]
          .shipmentSenderAddress,
        customerPhoneCode: this.shipmentList[this.indexElement]
          .shipmentSenderPhoneCode,
        customerPhoneNumber: this.shipmentList[this.indexElement]
          .shipmentSenderPhone
      };
    }

    this.shipmentList[this.indexElement].shipmentSenderName = item.customerName;
    this.shipmentList[this.indexElement].shipmentSenderAddress =
      item.customerAddress;
    this.shipmentList[this.indexElement].shipmentSenderPhoneCode =
      item.customerPhoneCode;
    this.shipmentList[this.indexElement].shipmentSenderPhone =
      item.customerPhoneNumber;

    BookingController.setDataSender(item);
    this.onValidationSenderPhone(item);
    this.error.phoneCharMinimalSender =
      item.customerPhoneNumber.length < 5 && isChoosen;

    // if (!isChoosen) {
    this.clearErrorSender();
    // }
    this.setErrorPhoneCodeSender(this.errorPhoneSender.error);
  }
  async onValidationSenderPhone(item: any) {
    const value = this.shipmentList[this.indexElement].shipmentSenderPhone
    this.shipmentList[
      this.indexElement
    ].shipmentSenderPhone = this.validatePhones(value);
    this.error.phoneSender = !/^\d+$/.test(value);

    if (!this.error.phoneSender) {
      await this.checkFraudNumber(
        `${item.customerPhoneCode.substring(1)}${item.customerPhoneNumber}`
      );
    }
  }

  clearErrorSender() {
    this.errorPhoneSender = {
      success: false,
      error: false,
      message: ""
    };
    BookingController.setPhoneCheckerData(new ResponsePhoneChecker());
    this.errorMessageCodDfodFraud = new ResponsePhoneChecker();
  }
  onChooseReceivers(item: any, isChoosen = true) {
    if (!item) {
      return false;
    }
    this.fetchDistrictId(item.customerDistrictId).then((res: any) => {
      item = {
        ...item,
        customerPhoneCode: codePhoneCountry(item.customerPhoneNumber).code,
        customerPhoneNumber: codePhoneCountry(item.customerPhoneNumber).number,
        customerDistrictId: item.customerDistrictId > 0 ? res : "",
        customerAddressType: this.mapAddressType(item.customerAddressType)
      };

      BookingController.setDataReceiver(item);
      LocationController.setDestinationDistrict(res);
      if (item.customerDistrictId) {
        this.loadUpsellingProduct();
      }
    });
    this.error.phoneCharMinimalReceiver =
      item.customerPhoneNumber.length < 5 && isChoosen;

    // if (!isChoosen) {
    this.clearErrorReceiver();
    // }

    this.shipmentList[this.indexElement].shipmentRecipientName =
      item.customerName;
    this.shipmentList[this.indexElement].shipmentRecipientAddress =
      item.customerAddress;
    this.shipmentList[
      this.indexElement
    ].shipmentRecipientPhoneCode = codePhoneCountry(
      item.customerPhoneNumber
    ).code;
    this.shipmentList[
      this.indexElement
    ].shipmentRecipientPhone = codePhoneCountry(
      item.customerPhoneNumber
    ).number;
    this.shipmentList[this.indexElement].postalCodeDestination =
      item.customerZipCode;

    this.validatePhoneReceiver(
      this.shipmentList[this.indexElement].shipmentRecipientPhone
    );

    this.shipmentList[
      this.indexElement
    ].sttRecipientAddressType = this.mapAddressType(item.customerAddressType);

    this.setErrorPhoneCodeSender(this.errorPhoneReceiver.error);
  }

  clearErrorReceiver() {
    this.errorPhoneReceiver = {
      success: false,
      error: false,
      message: ""
    };
  }

  onSaveCustomer = debounce((event: any, type: string) => {
    if (!event.target.checked) {
      return;
    }
    if (type === "sender") {
      if (
        this.shipmentList[this.indexElement].shipmentSenderName &&
        this.shipmentList[this.indexElement].shipmentSenderPhone
      ) {
        BookingController.addCustomer({
          name: this.shipmentList[this.indexElement].shipmentSenderName,
          phone: `${this.shipmentList[
            this.indexElement
          ].shipmentSenderPhoneCode.substring(1)}${
            this.shipmentList[this.indexElement].shipmentSenderPhone
          }`,
          address: this.shipmentList[this.indexElement].shipmentSenderAddress
        });
      }
    } else if (type === "receiver") {
      if (
        this.shipmentList[this.indexElement].shipmentRecipientName &&
        this.shipmentList[this.indexElement].shipmentRecipientPhone
      ) {
        BookingController.addCustomer({
          name: this.shipmentList[this.indexElement].shipmentRecipientName,
          phone: `${this.shipmentList[
            this.indexElement
          ].shipmentRecipientPhoneCode.substring(1)}${
            this.shipmentList[this.indexElement].shipmentRecipientPhone
          }`,
          address: this.shipmentList[this.indexElement].shipmentRecipientAddress
        });
      }
    }
  }, 1000);

  get accountRefId(): number {
    return AccountController.accountData.account_type_detail.id;
  }

  get origin() {
    const detail = LocationController.districtDetail;
    return {
      id: detail.id,
      name: `${detail.name}, ${detail.cityName}`,
      code: `${detail.code}`,
      cityCode: `${detail.cityCode}`,
      zipCode: `${detail.originZipCode}`
    };
  }

  get destination() {
    const detail = LocationController.destinationDistrict;
    if (detail) {
      return {
        id: detail.id,
        name: detail.name,
        code: detail.code,
        cityCode: detail.cityCode,
        type: detail.type,
        vendorCode: detail.vendor_code,
        isCod: detail.isCod
      };
    }

    return {
      id: 0,
      name: "",
      code: "",
      cityCode: "",
      type: "",
      vendorCode: ""
    };
  }

  isHaveChosen = false;
  async setDestination(val: any) {
    LocationController.setDestinationDistrict(val);
    this.setVendorNinja();
    this.handleErrorDestinationCity();
    this.isHaveChosen = true;

    if (this.isErrorEmbargo) {
      this.updateStatusErrorEmbargo(false);
    }
    this.callZipCode();
    this.codStatus();
    if (val) {
      this.loadUpsellingProduct();
    } else {
      this.resetProductUpselling();
    }
  }

  async loadUpsellingProduct() {
    if (!this.isDisableProduct || this.isShipmentCod) {
      this.shipmentList[this.indexElement].shipmentProduct = "";
      const visiblePricePosterProduct = prefixAlgoEstimationShow(
        this.shipmentList[this.indexElement].shipmentAlgoId
      );
      const renderPoster: any = this.$refs.renderPoster;
      await renderPoster?.getPosterProduct(
        this.shipmentList[this.indexElement].shipmentAlgoId,
        this.payload.originDistrict,
        this.payload.destinationDistrict,
        visiblePricePosterProduct,
        2311,
        "client"
      );

      if (this.isShipmentCod) {
        renderPoster?.setProductShipmentCod(
          this.shipmentList[this.indexElement].shipmentProductTemp.toLowerCase()
        );
      }
    }
  }

  resetProductUpselling() {
    if (!this.isDisableProduct) {
      const renderPoster: any = this.$refs.renderPoster;
      renderPoster?.resetAllProduct();
    }
  }

  async callZipCode() {
    if (this.destination.name) {
      const responseDistrictData = await LocationController.getDetailDistrict({
        id: this.destination.id,
        notSaveDetail: true
      });
      if (!responseDistrictData.destinationListZipCode.length) {
        this.postalCodeDestinationOptions = [];
        if (typeof this.shipmentList[this.indexElement].postalCodeDestination === "object") {
          this.shipmentList[this.indexElement].postalCodeDestination = {
              id: "",
              name: ""
            }
        } else {
          this.shipmentList[this.indexElement].postalCodeDestination = ""
        }
        return;
      }
      if (responseDistrictData.destinationZipCode.includes(",")) {
        this.postalCodeDestinationOptions = responseDistrictData.destinationListZipCode.map(
          (item: any) => {
            return {
              id: item,
              name: item
            };
          }
        );

        this.shipmentList[this.indexElement].postalCodeDestination = {
          id: this.postalCodeDestinationOptions[0].id,
          name: this.postalCodeDestinationOptions[0].name
        };
      } else {
        this.shipmentList[this.indexElement].postalCodeDestination =
          responseDistrictData.destinationZipCode;
        this.postalCodeDestinationOptions = [
          {
            id: responseDistrictData.destinationZipCode,
            name: responseDistrictData.destinationZipCode
          }
        ];
      }
    }
  }

  async fetchDetailDistrictDestination() {
    const destinationDistrictCode = this.shipmentList[this.indexElement]
      .shipmentDestinationDistrict.code;
    if (destinationDistrictCode) {
      await LocationController.getDetailDistrictByDistrictCode({
        districtCode: destinationDistrictCode
      });
      this.postalCodeDestinationOptions = LocationController.destinationDistrict.destinationListZipCode
        .filter(item => item)
        .map((item: any) => {
          return {
            id: item,
            name: item
          };
        });
    } else {
      LocationController.setEmptyDestinationDistrict();
    }
  }

  setVendorNinja() {
    ShipmentBookingController.setVendorNinja(this.destination);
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

  // Destination City
  destinationCityList: Array<any> = [];
  fetchDestinationCity = debounce(async (search: string) => {
    const typeAccuracyAllowed = true;
    const response = await LocationController.getDistrictList({
      search: search,
      status: "",
      page: 1,
      limit: typeAccuracyAllowed ? 50 : 10,
      cache: true
    });
    this.destinationCityList = this.filterDistrict(response);
  }, 250);

  filterDistrict(response: any) {
    return response
      .filter((key: any) => key.status.toLowerCase() === "active")
      .map((e: any) => ({
        id: e.id,
        name: `${e.name}, ${e.cityName}`,
        code: `${e.code}`,
        cityCode: `${e.cityCode}`,
        status: e.status,
        type: e.type,
        vendor_code: e.vendorCode,
        isCod: e.isCod
      }));
  }

  get isLoadingDestinationCity() {
    return LocationController.isLoadingDistrict;
  }

  get errorDestinationCity() {
    return BookingController.errorDestination;
  }

  handleErrorDestinationCity() {
    BookingController.setErrorDestination(false);
  }

  get disableSaveSender() {
    return (
      !this.shipmentList[this.indexElement].shipmentSenderName ||
      !this.shipmentList[this.indexElement].shipmentSenderPhone ||
      !this.shipmentList[this.indexElement].shipmentSenderAddress ||
      this.error.phoneSender
    );
  }

  get disableSaveReceiver() {
    return (
      !this.shipmentList[this.indexElement].shipmentRecipientName ||
      !this.shipmentList[this.indexElement].shipmentRecipientPhone ||
      !this.shipmentList[this.indexElement].shipmentRecipientAddress ||
      this.error.phoneReceiver
    );
  }

  get accountRefAndCommodity() {
    return {
      accountRefId: this.manualBooking.sttManual.id,
      commodityId: this.manualBooking.commodityCode.id
    };
  }

  get disabledButtonErrorTokpedWeight() {
    return (
      this.errorMaxChWeight &&
      (this.isErrorMaxChWeightDimension || this.isErrorMaxChWeightGoods)
    );
  }

  get isDisabledButton() {
    return (
      this.isEmbargoCommodity ||
      !this.isFormValid ||
      this.isErrorCommodity ||
      this.isShipperAndConsigneeAddressIdentical ||
      this.disabledButtonErrorTokpedWeight ||
      (this.isShipmentCASameday && this.totalChargeableWeight > 5) ||
      this.disabledCodDfodFraud
    );
  }

  get urlVersion() {
    return isUrlUpdateVersion("customer");
  }

  isSubmit = false;
  onEnterBooking(event: any) {
    this.isSubmit = false;
    if (event.key === "Enter") {
      if (this.isDisabledButton) {
        this.setFieldIndex(19);
        return;
      }
      this.enterbookingSuccess();
    }
  }

  enterbookingSuccess() {
    if (!this.isSubmit && !this.loadingModal) {
      if (!this.openSuccess) {
        this.booking();
        return;
      }
    }
  }

  get loadingModal() {
    return MainAppController.loadingModal;
  }

  unmounted() {
    window.removeEventListener("keydown", this.onEnterBooking);
  }

  booking() {
    this.isSubmit = true;
    const payload = {
      sttManual: this.payload.sttManual,
      referenceExternal: this.payload.referenceExternal,
      productName: this.payload.productName,
      originCity: this.payload.originCity,
      originDistrict: this.payload.originDistrict,
      destinationCity: this.payload.destinationCity,
      destinationDistrict: this.payload.destinationDistrict,
      phoneSender: this.payload.phoneSender,
      phoneReceiver: this.payload.phoneReceiver,
      receiver:
        typeof this.payload.receiver === "object"
          ? this.payload.receiver.customerName
          : this.payload.receiver,
      sender:
        typeof this.payload.sender === "object"
          ? this.payload.sender.customerName
          : this.payload.sender,
      addressReceiver: this.payload.addressReceiver,
      addressReceiverType: "",
      addressSender: this.payload.addressSender,
      commodityCode: this.payload.commodityCode,
      insurance: this.payload.insurance,
      statusGoods: this.payload.statusGoods,
      estimationPrice: this.payload.estimationPrice,
      taxNumber: this.payload.taxNumber,
      isWoodpack: this.payload.isWoodpack,
      isCOD: this.payload.isCOD,
      isDFOD: this.payload.isDFOD,
      codHandling: this.payload.codHandling,
      isSaveSender: this.payload.isSaveSender,
      isSaveReceiver: this.payload.isSaveReceiver,
      sttPieces: this.payload.sttPieces,
      isDO: this.payload.isDO,
      isMixpack: this.payload.isMixpack,
      codAmount: this.payload.codAmount,
      codFee: this.payload.codFee,
      shipmentPackageId: this.payload.shipmentPackageId,
      shipmentId: this.payload.shipmentId,
      sttPiecePerPack: Number(this.payload.sttPiecePerPack),
      sttNextCommodity: this.payload.sttNextCommodity,
      clientId: 0,
      otherShipperTicketCode: this.shipmentList[this.indexElement].dataRaw
        ?.other_shipper_ticket_code,
      postalCodeDestination: this.payload.postalCodeDestination,
      discountFavoritePercentage: this.payload.discountFavoritePercentage,
      sttWeightAttachFiles: this.payload.sttWeightAttachFiles,
      sttRecipientAddressType: this.payload.sttRecipientAddressType,
      goodsNames: this.payload.goodsNames,
      sttAttachFiles: this.payload.sttAttachFiles,
      isFromBooking: true
    };
    if (this.payload.sttAttachFiles.length == 0) {
      return;
    }
    ShipmentBookingController.addShipmentBooking(payload);
  }

  get openSuccess() {
    return ShipmentBookingController.showModalSuccess;
  }

  get messageSuccess() {
    return ShipmentBookingController.messageSuccess;
  }

  onCloseSuccess() {
    this.$emit("updateStatus", true);
    ShipmentBookingController.setShowModalSuccess(false);
    ShipmentBookingController.setShowModalShipmentBooking(false);
    BookingController.setGuardBookingSubmit(false);
  }

  get isDO() {
    return AccountController.accountData.account_type === "client"
      ? AccountController.accountData.account_type_detail.isDO
      : false;
  }

  get isMixpack() {
    return AccountController.accountData.account_type === "client"
      ? AccountController.accountData.account_type_detail.isMixpack
      : false;
  }

  get reRenderManualBooking() {
    return BookingController.reRenderManualBooking;
  }

  get getAccount(): any {
    return {
      accountType: AccountController.accountData.account_type,
      isCodBooking:
        AccountController.accountData.account_type_detail.partnerIsCodBooking,
    };
  }

  get isWoodPackingStatus() {
    return !this.shipmentList[this.indexElement].shipmentAbleToWoodpacking;
  }

  get isCODStatus() {
    if (this.isShipmentFavorite) {
      return false;
    } else {
      return (
        !this.shipmentList[this.indexElement].shipmentAbleToCod ||
        this.shipmentC1Cod
      );
    }
  }

  //phone validation
  get watchPhoneValidation() {
    const sender = this.payload.phoneSender;
    const receiver = this.payload.phoneReceiver;
    const requestErrorMessage = debounce(
      (phoneSender: string, phoneReceiver: string) => {
        if (phoneSender.length > 3 || phoneReceiver.length > 3) {
          BookingController.validatePhone({
            shipmentId: this.payload.shipmentId,
            phoneSender: phoneSender.length > 3 ? phoneSender : "",
            phoneReceiver: phoneReceiver.length > 3 ? phoneReceiver : ""
          });
        }
      },
      100
    );
    return prefixAlgoForSameCustomer(
      this.detailShipment.shipmentAlgoId,
      requestErrorMessage(sender, receiver)
    );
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

  onUpdateEmbargoStatusFail(value: string, index: number) {
    this.onSetDisableDimension(value, index);
    if (this.isErrorEmbargo) {
      this.updateStatusErrorEmbargo(false);
    }
    this.isErrorMaxChWeightDimension =
      typeof value === "object" && this.isPrefixTokped;
    this.isErrorMaxChWeightGoods =
      typeof value === "string" && this.isPrefixTokped;
  }

  updateStatusErrorEmbargo(status: boolean) {
    this.errorEmbargo.originCity = status;
    this.errorEmbargo.destinationCity = status;
    this.errorEmbargo.productType = status;
    this.errorEmbargo.comodity = status;
    this.errorEmbargo.weightStatus = status;
    this.errorEmbargo.lengthStatus = status;
  }

  prefixAlgoEstimationShow(algoId: string) {
    return prefixAlgoEstimationShow(algoId);
  }

  get isShipperAndConsigneeAddressIdentical() {
    if (
      this.shipmentList[this.indexElement].shipmentAlgoId.slice(0, 2) === "AO"
    ) {
      return false;
    }
    if (
      this.shipmentList[this.indexElement].shipmentSenderAddress === "" ||
      this.shipmentList[this.indexElement].shipmentRecipientAddress === ""
    ) {
      return false;
    }
    return (
      this.shipmentList[
        this.indexElement
      ].shipmentSenderAddress.toLowerCase() ===
      this.shipmentList[
        this.indexElement
      ].shipmentRecipientAddress.toLowerCase()
    );
  }

  get isFtzRequiredForm() {
    if (this.isFtzAccount) {
      return !!(
        this.shipmentList[this.indexElement].shipmentNpwpNumber &&
        !this.error.taxNumber &&
        this.shipmentList[this.indexElement].shipmentGoodsStatus &&
        this.shipmentList[this.indexElement].piecePerPack &&
        this.shipmentList[this.indexElement].nextCommodity
      );
    }

    return true;
  }

  get isFtzAccount() {
    return (
      AccountController.accountData.account_location?.city_free_trade_zone ===
      "yes"
    );
  }

  get isEstimationGoodMandatory() {
    if (this.shipmentList[this.indexElement].shipmentInsurance === "free") {
      return this.payload.estimationPrice >= 0 || !this.payload.estimationPrice;
    } else {
      return !(
        this.payload.estimationPrice <= 0 || !this.payload.estimationPrice
      );
    }
  }

  get isShipmentInsuranceEnable() {
    return (
      SHIPMENT_ID_FAVOURITE.includes(
        this.shipmentList[this.indexElement].shipmentAlgoId.substr(0, 2)
      ) || this.isCourierRecommendation
    );
  }

  // error indicator mandatory
  currentFieldIndex = 0;
  setFieldIndex(index: number) {
    if (index > this.currentFieldIndex) {
      this.currentFieldIndex = index;
    }
  }
  get errorMandatory() {
    return [
      ...this.errorMandatoryDetailDelivery,
      ...this.errorMandatoryDetailGood
    ];
  }

  get errorMandatoryDetailDelivery() {
    return [
      ...this.errorMandatoryFirstColumns,
      ...this.errorMandatorySecondColumns
    ];
  }

  get errorMandatoryDetailGood() {
    return [
      ...this.errorMandatoryThirdColumns,
      ...this.errorMandatoryFourthColumns
    ];
  }

  get errorMandatoryFirstColumns() {
    return [
      !this.payload.productName && this.currentFieldIndex > 0,
      !this.payload.referenceExternal && this.currentFieldIndex > 1,
      false,
      !this.payload.sender && this.currentFieldIndex > 3,
      !this.payload.receiver && this.currentFieldIndex > 7,
      !this.shipmentList[this.indexElement].shipmentSenderPhone &&
        this.currentFieldIndex > 5
    ];
  }

  get errorMandatorySecondColumns() {
    return [
      !this.shipmentList[this.indexElement].shipmentRecipientPhone &&
        this.currentFieldIndex > 6,
      !this.payload.addressSender && this.currentFieldIndex > 7,
      !this.payload.addressReceiver && this.currentFieldIndex > 8,
      !this.payload.destinationDistrict && this.currentFieldIndex > 9,
      !this.payload.commodityCode && this.currentFieldIndex > 10
    ];
  }

  get errorMandatoryThirdColumns() {
    return [
      !this.payload.statusGoods &&
        (this.isFtzAccount || this.isCourierRecommendation) &&
        this.currentFieldIndex > 11,
      !this.payload.insurance && this.currentFieldIndex > 12,
      this.errorMandatoryEstimationPriceCondition,
      !this.payload.sttGrossWeight && this.currentFieldIndex > 14,
      !this.payload.sttChargeableWeight && this.currentFieldIndex > 15
    ];
  }

  get errorMandatoryFourthColumns() {
    return [
      !this.payload.sttPiecePerPack &&
        this.isFtzAccount &&
        this.currentFieldIndex > 16,
      !this.payload.sttNextCommodity &&
        this.isFtzAccount &&
        this.currentFieldIndex > 17
    ];
  }

  get errorMandatoryEstimationPriceCondition() {
    return (
      !this.payload.estimationPrice &&
      this.shipmentList[this.indexElement].shipmentInsurance !== "free" &&
      this.currentFieldIndex > 13
    );
  }

  // kurir rekomendasi
  get isCourierRecommendation() {
    return !!this.shipmentList[this.index]?.dataRaw?.ticket_code;
  }

  get isCourierRecommendationRequired() {
    if (this.isCourierRecommendation) {
      return !!this.shipmentList[this.indexElement].shipmentGoodsStatus;
    }

    return true;
  }

  get errorMessageRecipientName() {
    if (!this.shipmentList[this.indexElement].shipmentRecipientName.length) {
      return "Nama penerima wajib diisi.";
    }

    if (this.shipmentList[this.indexElement].shipmentRecipientName.length < 3) {
      return "Nama penerima minimum 3 karakter.";
    }

    return "";
  }

  get errorMessageSenderName() {
    if (!this.shipmentList[this.indexElement].shipmentSenderName.length) {
      return "Nama pengirim wajib diisi.";
    }

    if (this.shipmentList[this.indexElement].shipmentSenderName.length < 3) {
      return "Nama pengirim minimum 3 karakter.";
    }

    return "";
  }

  // tooltip
  toggleTooltip(event: any) {
    const refs: any = this.$refs;
    refs["opTooltip"].toggle(event);
  }

  replaceNewLine(value: string) {
    return removeNewLineWhitespace(value, " ");
  }

  // sender

  errorPhoneSender = {
    success: false,
    error: false,
    message: ""
  };

  setErrorPhoneCodeSender(status: boolean) {
    this.error.phoneCodeSender = status;
  }

  setPhoneSender(val: string, code = "") {
    this.clearErrorSender();
    let selectedPhoneCode = "";
    if (
      this.shipmentList[this.indexElement].shipmentSenderPhoneCode !== null &&
      this.shipmentList[this.indexElement].shipmentSenderPhoneCode !== ""
    ) {
      selectedPhoneCode = this.shipmentList[
        this.indexElement
      ].shipmentSenderPhoneCode.substring(1);
    }

    this.validateChangePhoneSender(selectedPhoneCode);

    this.setErrorPhoneCodeSender(this.errorPhoneSender.error);
    this.fetchCustomer(val, code);
    this.shipmentList[this.indexElement].shipmentSenderPhone = val;
  }
  validateChangePhoneSender(phoneCode: string) {
    const phone = `${
      this.shipmentList[this.indexElement].shipmentSenderPhoneCode
    }${this.shipmentList[this.indexElement].shipmentSenderPhone}`;
    this.errorPhoneSender = ValidateInputPhoneNumber(phone);

    if (this.errorPhoneSender.success) {
      this.checkFraudNumber(
        `${phoneCode}${
          this.shipmentList[this.indexElement].shipmentSenderPhone
        }`
      );
    }
  }

  setPhoneCodeSender(val: string) {
    this.clearErrorSender();
    this.shipmentList[this.indexElement].shipmentSenderPhoneCode = val;
  }

  // receiver

  errorPhoneReceiver = {
    success: false,
    error: false,
    message: ""
  };

  setErrorPhoneCodeReceiver(status: boolean) {
    this.error.phoneCodeReceiver = status;
  }

  setPhoneReceiver(val: string, code = "") {
    let selectedPhoneCode = "";
    if (
      this.shipmentList[this.indexElement].shipmentRecipientPhoneCode !==
        null &&
      this.shipmentList[this.indexElement].shipmentRecipientPhoneCode !== ""
    ) {
      selectedPhoneCode = this.shipmentList[
        this.indexElement
      ].shipmentRecipientPhoneCode.substring(1);
    }
    const phoneNumberWithCode = `${selectedPhoneCode}${val}`;
    this.errorPhoneReceiver = ValidateInputPhoneNumber(phoneNumberWithCode);
    this.setErrorPhoneCodeSender(this.errorPhoneReceiver.error);
    this.fetchCustomer(val, code);
    this.shipmentList[this.indexElement].shipmentRecipientPhone = val;
  }

  setPhoneCodeReceiver(val: string) {
    this.shipmentList[this.indexElement].shipmentRecipientPhoneCode = val;
  }

  // postal code
  postalCodeDestinationOptions: any[] = [];
  setPostalCodeDestination(value: string) {
    if (value) {
      this.shipmentList[this.indexElement].postalCodeDestination = {
        id: value,
        name: value
      };

      return;
    }

    this.shipmentList[this.indexElement].postalCodeDestination = "";
  }
  get isValidPostalCodeDestination() {
    if (this.isPostalCodeFieldShow) {
      return (
        !!this.shipmentList[this.indexElement].postalCodeDestination?.id ||
        !!this.shipmentList[this.indexElement].postalCodeDestination
      );
    }
    return true;
  }
  get isPostalCodeFieldShow() {
    return this.shipmentList[this.indexElement].shipmentProduct === "INTERPACK";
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

  get isDisableAdjustPieces() {
    if (this.detailShipment.shipmentAlgoId.match(/^C1|^C2/gi)) {
      return false;
    }
    if (this.isEnablePiecesBooking) {
      return this.isEnablePiecesBooking;
    }
    return (
      this.handleDisabledInput ||
      this.detailShipment.shipmentProduct === "INTERPACK"
    );
  }
  get disableAdjustPiecesC1orC2() {
    if (this.detailShipment.shipmentAlgoId.match(/^C1|^C2/gi)) {
      return this.disabledWeightAdjustment;
    }
    return false;
  }

  estimateSla = {
    slaMin: 0,
    slaMax: 0,
    transport: ""
  };
  get isShowWarningSla() {
    return this.estimateSla.slaMin >= 7;
  }

  get discount() {
    return ShipmentBookingController.discount;
  }

  get errorProduct() {
    if (!this.errorDestintaionProductUpselling) {
      if (this.errorMandatory[0]) {
        return "Produk pengiriman wajib dipilih";
      }

      if (this.errorEmbargo.productType) {
        return "Kota tujuan pengiriman masih berstatus Embargo";
      }
    }

    return "";
  }

  errorDestintaionProductUpselling = false;
  setErrorDestintaionProductUpselling(status: boolean) {
    this.errorDestintaionProductUpselling = status;
    BookingController.setErrorDestination(status);
  }

  get isEditableForPrefixAR() {
    const prefix = this.detailShipment.shipmentAlgoId;
    return (
      (prefix.startsWith("ARA") || prefix.startsWith("ARB")) &&
      !this.shipmentList[this.indexElement].shipmentDestinationDistrict.id
    );
  }

  get isDisableProduct() {
    const productDisable = this.isEditableForPrefixAR
      ? false
      : this.handleDisabledInput;
    return this.isCourierRecommendation || productDisable;
  }

  mountedProductUpsellingDefault() {
    const renderPoster: any = this.$refs.renderPoster;
    renderPoster?.setActiveProductDisabled(
      this.shipmentList[this.indexElement].shipmentProduct.toLowerCase()
    );
  }

  get isShipmentCod() {
    return /^ARA|^ARB/.test(
      this.shipmentList[this.indexElement].shipmentAlgoId
    );
  }

  get shipmentC1Cod() {
    return (
      this.shipmentList[this.indexElement].shipmentAlgoId.startsWith(
        FlagsFeatureShipmentC1.feature_shipment_c1.getValue()
      ) && this.shipmentList[this.indexElement].shipmentIsCod
    );
  }

  get promoPrefix() {
    return prefixAlgoEstimationShow(
      this.shipmentList[this.indexElement].shipmentAlgoId
    ) || this.shipmentC1Cod
      ? promoPrefix(this.shipmentList[this.indexElement].shipmentAlgoId)
      : "";
  }

  get configDisableDimension() {
    return prefixDisableDimension(
      this.shipmentList[this.indexElement].shipmentAlgoId
    );
  }

  disabledWeightAdjustment = false;
  prefixList = "T1,TKLP,TKP,C1,C2,AD,ACA,ACB,AO,AI,ARA,ARB,AG";
  totalChargeableWeightKeeped: any = 0;

  onShowSectionAdjustmentWeight(shipmentNo: any) {
    const resp = this.prefixList
      .replace("AG", "")
      .split(",")
      .find((item: string) => shipmentNo.toUpperCase().startsWith(item));
    if (shipmentNo.startsWith("T")) {
      return true;
    }
    return !!resp;
  }

  prefixTokped = "T1,TKLP,TKP";
  get isPrefixTokped() {
    const shipmentId = this.isCourierRecommendation
      ? this.detailShipment.shipmentNoRefExt
      : this.detailShipment.shipmentAlgoId;
    const result = this.prefixTokped
      .split(",")
      .find((item: string) => shipmentId.toUpperCase().startsWith(item));
    return !!result;
  }

  onCheckDisableWeightAdjustment() {
    const shipmentId = this.isCourierRecommendation
      ? this.detailShipment.shipmentNoRefExt
      : this.detailShipment.shipmentAlgoId;
    const findPrefix = this.prefixList
      .replace("AG", "")
      .split(",")
      .find((item: string) => shipmentId.toUpperCase().startsWith(item));
    this.disabledWeightAdjustment = !!findPrefix;
  }

  showViewAdjustment = false;
  onClickWeightAdjustment() {
    const refs: any = this.$refs;
    this.showViewAdjustment = true;
    if (refs) {
      refs["section-weight-adjustment"].onClickAccordion();
    }
  }

  async onUpload(params: UploadMultiple) {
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
        this.storageImages[params.index] = fileLink.data;
        this.disabledWeightAdjustment =
          this.storageImages.filter((key: any) => key !== "").length < 2;
      }
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, this.$t("bookingShipment.error.uploadPhoto"))
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  get maxPhoto() {
    return flags.flag_max_photo_for_weight_adjustment.getValue();
  }

  async onRemove(index: number) {
    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    try {
      const del = await BookingController.deleteHydraFile(
        new DeleteHydraFileRequest({
          attachFiles: [this.storageImages[index]]
        })
      );
      const statusDel = del.data[this.storageImages[index]];
      if (statusDel) {
        this.storageImages[index] = "";
      }
      this.disabledWeightAdjustment =
        this.storageImages.filter((key: any) => key !== "").length < 2;
      if (this.disabledWeightAdjustment) {
        this.lists();
      }
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, "Gagal menghapus Foto ke storage!")
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  attachmentImages = [];
  storageImages = new Array(this.maxPhoto).fill("");

  isErrorMaxChWeightDimension = false;
  isErrorMaxChWeightGoods = false;

  get errorMessageChWeight(): boolean {
    return (
      this.errorMaxChWeight &&
      (this.isErrorMaxChWeightGoods || this.isErrorMaxChWeightDimension)
    );
  }

  onSetDisableDimension(value: string, index: number) {
    const isDisable =
      this.configDisableDimension &&
      Number(value?.replaceAll(",", ".")) < MAX_WEIGHT_SHIPMENT;

    if (this.listKGs[index]) {
      this.listKGs[index].isDimensionDisabled = isDisable;
    }
    if (this.configDisableDimension && +value?.replaceAll(",", ".") < 10) {
      this.listKGs[index].dimension = this.dimensionList(
        this.detailShipment.shipmentGoodDetailKeeped[index]
      );
      this.calculationVolumeWeight(index);
    }
  }

  get errorCHWeight() {
    const limit = Number(
      FlagsMedusa.config_allowance_adjustment_weight_tklp.getValue()
    );
    const CHWeightGap = this.totalChargeableWeight - this.firstCHWeight;
    const CHWeightPromoGap =
      this.totalCampaignChargeableWeight - this.firstCHWeight;
    return {
      status:
        (CHWeightGap > limit || CHWeightPromoGap > limit) &&
        validateCHWeight(this.shipmentList[this.indexElement].shipmentAlgoId),
      msg: `Berat terbaru lebih besar ${limit} Kg dari berat sebelumnya. Mohon cek kembali dan masukkan berat dengan benar`
    };
  }

  get showCodPosFav() {
    return (
      this.isShipmentFavorite && FlagsMedusa.cod_dfod_pos_favorite.isEnabled()
    );
  }

  get isShipmentKr() {
    const prefixes = ["TKP", "TKLP", "TSLP"];
    return prefixes.some(prefix => this.shipmentList[this.indexElement].shipmentAlgoId.startsWith(prefix));
  }

  get deliveryFeeTypes() {
  if (this.shipmentList[this.indexElement].isKeepCod || this.showCodPosFav) {
    return [
      this.getNonCodType(),
      this.getCodType(),
      this.getDfodType()
    ];
  }

  return [];
}

// Helper function for Non COD type
getNonCodType() {
  return {
    name: "Non COD",
    value: "non-cod",
    disabled: !this.isShipmentFavorite,
    logo: ""
  };
}

// Helper function for COD type
getCodType() {
  return {
    name: "Cash On Delivery",
    value: "cod",
    disabled: this.isCodDisabled(),
    logo: "cod-badge"
  };
}

// Helper function for DFOD type
getDfodType() {
  return {
    name: "Delivery Fee on Delivery",
    value: "dfod",
    disabled: this.isDfodDisabled(),
    logo: "dfod-badge"
  };
}

// Helper function to determine if COD is disabled
isCodDisabled() {
  return (
    (this.codStatusDisabled && !this.isShipmentFavorite) ||
    this.shipmentList[this.indexElement].isKeepDfod ||
    this.isShipmentKr ||
      this.disabledCodDfodFraudBlacklistApAs
  );
}

// Helper function to determine if DFOD is disabled
isDfodDisabled() {
  return (
    (this.dfodStatusDisabled && !this.isShipmentFavorite) ||
    (this.shipmentList[this.indexElement].isKeepCod &&
      !this.shipmentList[this.indexElement].isKeepDfod) ||
      this.disabledCodDfodFraudBlacklistApAs
  );
}


  listDataConfigurationCOD: ResponsePayloadV2 = new ResponsePayloadV2();
  listDfodActive = [] as any;
  isEligibleDFOD = false;
  listDfodProductType = [] as any;
  isEligibleCOD = false;
  listCodActive = [] as any;
  listCodProductType = [] as any;
  isCODInsuranceActive = false;
  isDFODInsuranceActive = false;

  get isShipmentTKP() {
    const shipmentId = this.shipmentIdList[this.indexElement].shipmentAlgoId;
    return shipmentId.startsWith("TKP");
  }

  get configCodNameByPrefix() {
    return this.isShipmentTKP ? "COD TOKOPEDIA MP" : "COD CA RETAIL";
  }

  async fetchListConfigurationCOD() {
    this.listDataConfigurationCOD = await CodConfigurationController.getList(
      new ApiRequestList({
        page: this.listDataConfigurationCOD.pagination.page,
        limit: this.listDataConfigurationCOD.pagination.limit
      })
    );
    // cod
    this.listCodActive = this.listDataConfigurationCOD.data.filter(
      (item: any) => item.ccoName === this.configCodNameByPrefix
    )?.[0];

    this.isCODInsuranceActive = this.listDataConfigurationCOD.data.find(
      (item: DetailCodConfigurationRetail) => item.ccoName === this.configCodNameByPrefix
    ).ccoIsInsurance;

    this.codStatusShipment();
    this.codStatus();

    // dfod
    this.listDfodActive = this.listDataConfigurationCOD.data.filter(
      (item: any) => item.ccoName === "DFOD CA"
    )?.[0];

    this.isDFODInsuranceActive = this.listDataConfigurationCOD.data.find(
      (item: DetailCodConfigurationRetail) => item.ccoName === "DFOD CA"
    ).ccoIsInsurance;

    this.dfodStatusShipment();
    this.dfodStatus();
  }

  codStatusShipment() {
    if (this.listCodActive?.ccoStatus === "active") {
      this.isEligibleCOD = true;
      this.listCodProductType = this.listCodActive.ccoProductType
        .toLowerCase()
        .split(",");
    } else {
      this.isEligibleCOD = false;
    }
  }

  dfodStatusShipment() {
    if (this.listDfodActive?.ccoStatus === "active") {
      this.isEligibleDFOD = true;
      this.listDfodProductType = this.listDfodActive.ccoProductType
        .toLowerCase()
        .split(",");
      this.processErrorEstimationPrice(
        String(
          this.shipmentList[this.indexElement].shipmentGoodsPriceEstimation
        )
      );
    } else {
      this.isEligibleDFOD = false;
    }
  }

  codStatusDisabled = true;
  codStatus() {
    const isCodDestination = this.destination?.isCod === "yes";
    let result = false;
    if (this.isEligibleCOD) {
      if (
        !this.listCodProductType.includes(
          this.shipmentList[this.indexElement].shipmentProduct.toLowerCase()
        )
      ) {
        this.shipmentList[this.indexElement].shipmentIsCod = false;
        this.checkIsInsurance();
      }

      result = this.listCodProductType.includes(
        this.shipmentList[this.indexElement].shipmentProduct.toLowerCase()
      );
    } else {
      result = false;
    }

    if (!result || !isCodDestination) {
      this.codStatusDisabled = true;
    } else {
      this.codStatusDisabled = false;
    }

    return result;
  }

  dfodStatusDisabled = true;
  dfodStatus() {
    const isDfodDestination = this.destination?.isCod === "yes";
    let result = false;
    if (this.isEligibleDFOD) {
      if (
        !this.listDfodProductType.includes(
          this.shipmentList[this.indexElement].shipmentProduct.toLowerCase()
        )
      ) {
        this.shipmentList[this.indexElement].shipmentIsDfod = false;
        this.checkIsInsurance();
      }

      result = this.listDfodProductType.includes(
        this.shipmentList[this.indexElement].shipmentProduct.toLowerCase()
      );
    } else {
      result = false;
    }

    if (!result || !isDfodDestination) {
      this.dfodStatusDisabled = true;
    } else {
      this.dfodStatusDisabled = false;
    }

    return result;
  }

  checkAndDisableInsurance() {
    this.isInsuranceBasic = true;
    this.disabledInsurance = true;
    this.onChangeInsurance();
  }

  get disabled5Million() {
    const formatedPrice = this.estimationPrice.replaceAll(".", "");
    return Number(formatedPrice) >= 5000000;
  }
  automaticSetCheckbox(price: string) {
    const formatedPrice = price.replaceAll(".", "");
    if (Number(formatedPrice) >= 5000000) {
      const condition: any = {
        "non-cod": () => {
          this.checkAndDisableInsurance();
        },
        cod: () => {
          if (!this.disableInsuranceCOD) {
            this.checkAndDisableInsurance();
          }
        },
        dfod: () => {
          if (!this.disableInsuranceDFOD) {
            this.checkAndDisableInsurance();
          }
        }
      };

      condition[this.deliveryFeeType]();
    } else {
      const condition: any = {
        "non-cod": () => {
          this.disabledInsurance = false;
        },
        cod: () => {
          this.disabledInsurance = this.disableInsuranceCOD;
        },
        dfod: () => {
          this.disabledInsurance = this.disableInsuranceDFOD;
        }
      };

      condition[this.deliveryFeeType]();
    }
  }

  fullFilledCOD(event: any) {
    if (
      this.deliveryFeeType == "cod" &&
      !this.estimastionColumnDisable &&
      !this.handleDisabledInput
    ) {
      this.codAmount = event;
    }

    this.processErrorEstimationPrice(event);
    this.automaticSetCheckbox(event);
    this.getInsurance(event);
  }

  errorEstimationPrice = false;
  errMsgPrice = "";
  processErrorEstimationPrice(price: string) {
    const isNonCodValidate = this.deliveryFeeType === "non-cod";
    const isDfodValidate = this.deliveryFeeType === "dfod";
    const isCodValidate = this.deliveryFeeType === "cod";

    const estimation = Number(price?.replace(/\./g, ""));

    if (isNonCodValidate) {
      this.errorEstimationPrice = false;
    } else {
      this.validateMainEstimationPrice(
        estimation,
        isCodValidate,
        isDfodValidate
      );
    }
  }

  validateMainEstimationPrice(
    estimation: number,
    isCodValidate: boolean,
    isDfodValidate: boolean
  ) {
    this.minPriceZero();
    this.maxPriceZero();

    const label = isCodValidate ? "COD" : "DFOD";
    const subLabelMinPrice = isCodValidate
      ? this.listCodActive?.ccoMinPrice
      : this.listDfodActive?.ccoMinPrice;
    const subLabelMaxPrice = isCodValidate
      ? this.listCodActive?.ccoMaxPrice
      : this.listDfodActive?.ccoMaxPrice;
    const validate = {
      codValidate: isCodValidate,
      dfodValidate: isDfodValidate
    };
    const subLabel = {
      minPrice: subLabelMinPrice,
      maxPrice: subLabelMaxPrice
    };

    this.conditionalValidationEstimationPrice(
      estimation,
      validate,
      subLabel,
      label
    );
  }

  minPriceZero() {
    if (
      this.listCodActive?.ccoMinPrice === 0 ||
      this.listDfodActive?.ccoMinPrice === 0
    ) {
      return;
    }
  }

  maxPriceZero() {
    if (
      this.listCodActive?.ccoMaxPrice === 0 ||
      this.listDfodActive?.ccoMaxPrice === 0
    ) {
      return;
    }
  }

  conditionalValidationEstimationPrice(
    estimation: number,
    validate: any,
    subLabel: any,
    label: string
  ) {
    this.validateEstimationPriceIsTrue(estimation, validate, subLabel, label);
    this.validateEstimationPriceIsFalse(estimation, validate);
  }

  validateEstimationPriceIsFalse(estimation: number, validate: any) {
    if (
      this.estimationCompareMinAndMaxPrice(
        estimation,
        this.listCodActive?.ccoMinPrice,
        this.listCodActive?.ccoMaxPrice,
        validate.codValidate
      ) ||
      this.estimationCompareMinAndMaxPrice(
        estimation,
        this.listDfodActive?.ccoMinPrice,
        this.listDfodActive?.ccoMaxPrice,
        validate.dfodValidate
      )
    ) {
      this.errorEstimationPrice = false;
    }
  }

  validateEstimationPriceIsTrue(
    estimation: number,
    validate: any,
    subLabel: any,
    label: string
  ) {
    this.validateEstimationPriceLess(estimation, validate, subLabel, label);
    this.validateEstimationPriceMore(estimation, validate, subLabel, label);
  }

  validateEstimationPriceLess(
    estimation: number,
    validate: any,
    subLabel: any,
    label: string
  ) {
    if (
      this.estimationLessThanPrice(
        estimation,
        this.listCodActive?.ccoMinPrice,
        validate.codValidate
      ) ||
      this.estimationLessThanPrice(
        estimation,
        this.listDfodActive?.ccoMinPrice,
        validate.dfodValidate
      )
    ) {
      this.errMsgPrice = `Minimal Harga Barang ${label} ${formatPriceWithoutCurrency(
        subLabel.minPrice
      )}`;
      this.errorEstimationPrice = true;
    }
  }

  validateEstimationPriceMore(
    estimation: number,
    validate: any,
    subLabel: any,
    label: string
  ) {
    if (
      this.estimationMoreThanPrice(
        estimation,
        this.listCodActive?.ccoMaxPrice,
        validate.codValidate
      ) ||
      this.estimationMoreThanPrice(
        estimation,
        this.listDfodActive?.ccoMaxPrice,
        validate.dfodValidate
      )
    ) {
      this.errMsgPrice = `Maximal Harga Barang ${label} ${formatPriceWithoutCurrency(
        subLabel.maxPrice
      )}`;
      this.errorEstimationPrice = true;
    }
  }

  estimationLessThanPrice(estimasi: number, price: number, validate: boolean) {
    return estimasi < price && validate;
  }

  estimationMoreThanPrice(estimasi: number, price: number, validate: boolean) {
    return estimasi > price && validate;
  }

  estimationCompareMinAndMaxPrice(
    estimasi: number,
    minPrice: number,
    maxPrice: number,
    validate: boolean
  ) {
    return estimasi >= minPrice && estimasi <= maxPrice && validate;
  }

  errorMsgProductDfod =
    "Produk pengiriman tidak diijinkan untuk melakukan DFOD";
  get productErrorDFOD() {
    return (
      this.isEligibleDFOD &&
      this.deliveryFeeType === "dfod" &&
      !this.listDfodProductType.includes(
        this.shipmentList[this.indexElement].shipmentProduct.toLowerCase()
      )
    );
  }

  errorMsgDestinationDfod =
    "Alamat tujuan tidak diijinkan untuk melakukan DFOD";
  get destinationErrorDFOD() {
    return (
      this.isEligibleDFOD &&
      this.deliveryFeeType === "dfod" &&
      this.destination.isCod === "no"
    );
  }

  get isShipmentFavorite() {
    return SHIPMENT_ID_FAVOURITE.includes(
      this.shipmentList[this.indexElement].shipmentAlgoId.slice(0, 2)
    );
  }

  onChangeDeliveryFeeType(value: string) {
    if (this.deliveryFeeType === value) return;
    this.codAmount = this.formattedShipmentCodAmount;
    this.processErrorEstimationPrice(
      String(this.shipmentList[this.indexElement].shipmentGoodsPriceEstimation)
    );
    this.deliveryFeeType = value;
    this.checkIsInsurance();
    this.changeCod(value);
    this.changeDfod(value);
    this.fullFilledCOD(this.formattedShipmentGoodsPriceEstimation);
  }

  changeCod(value: string) {
    if (value === "cod") {
      this.shipmentList[this.indexElement].shipmentIsCod = true;
      if (this.isCODInsuranceActive) {
        this.isInsuranceBasic = false;
      }
    } else {
      this.shipmentList[this.indexElement].shipmentIsCod = false;
    }
    this.onChangeInsurance();
  }

  changeDfod(value: string) {
    if (value === "dfod") {
      this.shipmentList[this.indexElement].shipmentIsDfod = true;
      if (this.isDFODInsuranceActive) {
        this.isInsuranceBasic = false;
      }
    } else {
      this.shipmentList[this.indexElement].shipmentIsDfod = false;
    }
    this.onChangeInsurance();
  }

  disabledInsurance = false;
  disableInsurance() {
    if (this.disableInsuranceCOD || this.disableInsuranceDFOD) {
      this.disabledInsurance = true;
    } else {
      this.disabledInsurance = false;
    }
  }

  get disableInsuranceCOD() {
    return (
      this.listCodActive?.ccoIsInsurance && this.deliveryFeeType === "cod"
    );
  }

  get disableInsuranceDFOD() {
    return (
      this.listDfodActive?.ccoIsInsurance && this.deliveryFeeType === "dfod"
    );
  }

  checkIsInsurance() {
    //this.isInsuranceBasic = true;
    if (this.disableInsuranceDFOD || this.disableInsuranceCOD) {
      this.disabledInsurance = true;
      this.shipmentList[this.indexElement].shipmentInsurance = "free";
    } else {
      this.disabledInsurance = false;
    }
  }

  get cityForWoodPacking() {
    return this.origin.cityCode;
  }

  get woodpackingAccess() {
    return FlagsMedusa.permission_woodpacking_shipment.isEnabled();
  }

  async callHeavyWeightSurcharge(id: number) {
    if (
      this.shipmentList[this.indexElement]?.shipmentProduct &&
      this.shipmentList[this.indexElement].shipmentCommodityCode
    ) {
      await HeavyWeightSurchargeController.getDetailMinimumHeavyWeightSurcharge(
        {
          id: id,
          product: this.shipmentList[this.indexElement].shipmentProduct,
          commodity: this.shipmentList[this.indexElement].shipmentCommodityCode
        }
      );
    } else {
      HeavyWeightSurchargeController.setMinimumHeavyWeightSurcharge({
        value: 0,
        existMinimum: false
      });
    }
  }

  async getMinimumHeavyWeight() {
    await this.callHeavyWeightSurcharge(1);
    if (!HeavyWeightSurchargeController.heavyWeightMinimum.minimumExist) {
      await this.callHeavyWeightSurcharge(2);
    }
  }

  get minimumHeavyWeightSurcharge() {
    return HeavyWeightSurchargeController.heavyWeightMinimum;
  }

  async setHwsCommodity() {
    const commodityCode: any = this.shipmentList[this.indexElement]
      .shipmentCommodityName;
    if (typeof commodityCode === "object") {
      this.shipmentList[
        this.indexElement
      ].shipmentCommodityCode = this.payloadSectionTwo.commodityCode;
    } else {
      this.shipmentList[this.indexElement].shipmentCommodityCode = "";
    }

    await this.getMinimumHeavyWeight();
    this.setValidateHWS();
  }

  setValidateHWS() {
    const GW = String(this.listKGs[0].grossWeight).replace(",", ".");
    const grossWeight = +GW;
    this.listKGs[0].warningHwsSingle =
      this.listKGs.length === 1 &&
      this.minimumHeavyWeightSurcharge.minimumExist &&
      grossWeight >= this.minimumHeavyWeightSurcharge.heavyWeightMinimum;

    this.listKGs.forEach((key: any, index: number) => {
      const GW = String(key.grossWeight).replace(",", ".");
      this.listKGs[index].isErrorHws =
        +GW >= this.minimumHeavyWeightSurcharge.heavyWeightMinimum &&
        this.listKGs.length > 1 &&
        this.minimumHeavyWeightSurcharge.minimumExist;
    });
  }

  get disableSubmitForHWS() {
    const hwsError = this.listKGs.filter((item: any) => item.isErrorHws);
    return (
      this.listKGs.length > 1 &&
      this.minimumHeavyWeightSurcharge.minimumExist &&
      hwsError.length > 0
    );
  }

  get disableAddPiecesHws() {
    const hwsError = this.listKGs.filter(
      (item: any) => item.isErrorHws || item.warningHwsSingle
    );
    return hwsError.length > 0;
  }

  selectedCustomer: any = {
    customerAddress: "",
    customerId: 0,
    customerName: "",
    customerPhoneNumber: ""
  };

  editItemSender(item: any) {
    this.selectedCustomer = item;
    this.isOpenUploadSender = true;
  }

  editItemReciever(item: any) {
    this.selectedCustomer = item;
    this.isOpenUploadReciever = true;
  }

  isTabActive(value: string) {
    return value === this.deliveryFeeType;
  }

  get infoMessageDetailGoods() {
    return [
      "Informasi Penting COD! POS tidak perlu menagih biaya pengiriman ke pengirim.",
      "Informasi Penting DFOD! POS tidak perlu menagih biaya pengiriman ke pengirim."
    ];
  }

  onChangeInsurance() {
    this.shipmentList[this.indexElement].shipmentInsurance = this
      .isInsuranceBasic ? "basic" : "free";
    this.getInsurance(this.estimationPrice);
  }

  get insuranceDetail() {
    return BookingController.insuranceTypeDelivery.data.find(
      (item: InsuranceTypeDeliveryData) => item.value === "basic"
    );
  }

  get insuranceProfit() {
    const premi =
      (Number(this.insuranceDetail?.cost) / 100) *
      this.shipmentList[this.indexElement].shipmentGoodsPriceEstimation;

    const profit =
      (Number(this.insuranceDetail?.commissionPos) / 100) * Number(premi);
    return profit;
  }

  get formattedShipmentGoodsPriceEstimation() {
    return this.formatEstimationPrice(
      this.shipmentList[
        this.indexElement
      ].shipmentGoodsPriceEstimation.toString()
    );
  }

  get formattedShipmentCodAmount() {
    return this.formatEstimationPrice(
      this.shipmentList[this.indexElement].codAmount.toString()
    );
  }

  get goodsName() {
    return this.shipmentList[this.indexElement].shipmentGoodDetail.map(item => {
      return item["shipment_goods_name"];
    });
  }

  async fetchDistrictId(search: number) {
    if (search) {
      const responseDistrictData = await LocationController.getDetailDistrict({
        id: search,
        notSaveDetail: true
      });
      const disctrictName =
        responseDistrictData.name + ", " + responseDistrictData.cityName;
      return {
        id: search,
        name: disctrictName,
        status: responseDistrictData.status,
        code: responseDistrictData.code,
        cityCode: responseDistrictData.cityCode,
        vendorCode: responseDistrictData.vendorCode,
        type: responseDistrictData.type,
        isCod: responseDistrictData.isCod,
        countryCode: responseDistrictData.countryCode,
        countryName: responseDistrictData.countryName
      } as any;
    }
  }

  private mapAddressType(addressType: string): string {
    if (addressType === "rumah") {
      return "home";
    } else if (addressType === "kantor") {
      return "office";
    } else {
      return "home";
    }
  }

  isEmbargoCommodity = false;

  checkIsEmbargo(val: any) {
    if (!val) return;
    this.isEmbargoCommodity = false;
    const payload = new CheckEmbargoApiRequest({
      originId: this.origin.cityCode,
      destinationId:
        this.destination.cityCode === undefined
          ? this.shipmentList[this.indexElement].shipmentDestinationCity.code
          : this.destination.cityCode,
      productType: this.shipmentList[this.indexElement]?.shipmentProduct,
      commodityType: val.id.toString(),
      maxWeight: this.shipmentList[this.indexElement].shipmentChargeableWeight
    });

    if (payload.commodityType) {
      EmbargoController.checkIsEmbargo(payload).then(res => {
        this.isEmbargoCommodity = res.isEmbargo;
      });
    }
  }

  get isShipmentCa(): boolean {
    return isShipmentCa(
      this.isCourierRecommendation
        ? this.detailShipment.shipmentNoRefExt
        : this.detailShipment.shipmentAlgoId
    );
  }

  get formData(): any {
    return { ...this.detailShipment, estimationPrice: this.detailShipment.shipmentGoodsPriceEstimation, isInsurance: this.isInsuranceBasic, listCodActive: this.listCodActive, listDfodActive: this.listDfodActive };
  }
  getInsurance = debounce(async (value = "") => {
    value = +replaceComma(value);
    const valid = value && this.isShipmentCa && AccountController.accountData.isPosAccount;
    if (valid) {
      try {
        const params = new ApiRequestList({
          page: undefined,
          limit: undefined,
          typeInsurance: this.isInsuranceBasic ? "basic" : "free",
          goodsPrice: value,
          country: AccountController.accountData.countryCode,
          accountType: "client",
          accountRefId: 2311
        });
        const res = await InsuranceController.getInsurance(params);
        InsuranceController.setInsurance(res);
      } catch (error) {
        console.log(error);
      }
    }
  }, 250);

  // check fraud phone number
  checkFraudNumber = debounce(async (phone: string) => {
    if (this.errorPhoneSender.error) {
      return;
    }

    // jika stt bukan retail/shipment CA, maka tidak di cek
    if (!this.isShipmentCA) {
      return;
    }
    // hit api fraud number
    await BookingController.phoneChecker(phone);

    this.onValidationCodDfodFraud();
  }, 1000);

  get isShipmentCA(): boolean {
    return Boolean(
      this.payload.shipmentId.startsWith("ARA") ||
        this.payload.shipmentId.startsWith("ARB") ||
        this.payload.shipmentId.startsWith("AP") ||
        this.payload.shipmentId.startsWith("AS")
    );
  }

  errorMessageCodDfodFraud = new ResponsePhoneChecker();
  onValidationCodDfodFraud() {
    const { status, isBlacklist } = BookingController.phoneCheckerData;

    const errorFraud =
      isBlacklist || status === "suspected" || status === "limited";

    if (errorFraud) {
      this.clearErrorSender();

      if (isBlacklist) {
        this.handleBlacklist();
      }

      if (status === "limited") {
        this.handleLimited();
      }

      if (status === "suspected") {
        this.errorMessageCodDfodFraud.suspected = true;
      }
    }
  }
  handleBlacklist() {
    if (this.isShipmentAPAS) {
      this.deliveryFeeType = "non-cod";
      this.errMsgPrice = "";
      this.errorEstimationPrice = false;
    }
    this.errorMessageCodDfodFraud.blacklistDescription =
      "Pengirim tidak bisa menggunakan layanan COD/DFOD untuk saat ini, hubungi admin LP.";
  }
  handleLimited() {
    if (this.flagDisableCodDfodFraud && this.isShipmentAPAS) {
      this.deliveryFeeType = "non-cod";
      this.errMsgPrice = "";
      this.errorEstimationPrice = false;
    }
    this.errorMessageCodDfodFraud.limited = true;
    this.errorMessageCodDfodFraud.limitedDescription =
      "Pengirim telah melebihi limit transaksi COD/DFOD.";
  }

  isTooltip = false;
  toggleTooltipHeader(event: any) {
    this.isTooltip = !this.isTooltip;
    const refs: any = this.$refs;
    refs?.["opTooltip"]?.toggle(event);
  }
  get flagDisableCodDfodFraud(): boolean {
    return FlagsPermissionBooking.disable_cod_dfod_for_limited_number.isEnabled();
  }
  get shippingTypeFraudLimited(): boolean {
    return (
      this.errorMessageCodDfodFraud.limited && this.flagDisableCodDfodFraud
    );
  }
  get disabledCodDfodFraud(): boolean {
    return !!(
      this.isShipmentCod &&
      (this.errorMessageCodDfodFraud.blacklistDescription ||
        this.errorMessageCodDfodFraud.limited)
    );
  }
  get disabledCodDfodFraudBlacklistApAs(): boolean {
    const prefix = this.detailShipment.shipmentAlgoId;
    return (
      (!!this.errorMessageCodDfodFraud.blacklistDescription &&
        (prefix.startsWith("AP") || prefix.startsWith("AS"))) ||
      this.shippingTypeFraudLimited
    );
  }
  onMountedCodDfodFraudAraArb() {
    if (this.isShipmentCod) {
      this.checkFraudNumber(
        `${this.shipmentList[
          this.indexElement
        ].shipmentSenderPhoneCode.substring(1)}${
          this.shipmentList[this.indexElement].shipmentSenderPhone
        }`
      );
    }
  }
  get isShipmentAPAS() {
    const prefix = this.detailShipment.shipmentAlgoId;
    return (
      prefix.startsWith("AP") ||
      prefix.startsWith("AS")
    );
  }

  get estimationPricePayload() {
      if (this.shipmentList[this.indexElement] !== undefined) {
        const commodityCode: any = this.shipmentList[this.indexElement]
      .shipmentCommodityName;
    return new GetEstimationPrice({
      originId: this.origin.code,
      destinationId: this.destination.cityCode === undefined
          ? this.shipmentList[this.indexElement].shipmentDestinationDistrict.code
          : this.destination.code,
      commodityId: typeof commodityCode === "object"
          ? commodityCode.id
          : this.shipmentList[this.indexElement].shipmentCommodityId,
      productType: this.shipmentList[this.indexElement].shipmentProduct,
      accountType: "pos",
      accountRefId: AccountController.accountData.account_type_detail.id,
      insuranceType: this.shipmentList[this.indexElement].shipmentInsurance,
      isWoodpacking: this.shipmentList[this.indexElement].shipmentIsWoodpacking,
      isHaveTaxId: false,
      pieces: this.listKGs.map((key: any) => ({
        piece_length: key.dimension.length,
        piece_width: key.dimension.width,
        piece_height: key.dimension.height,
        piece_gross_weight: parseFloat(
          Number(key.grossWeight.toString().replace(",", ".")).toFixed(3)
        ),
        piece_volume_weight: parseFloat(Number(key.volumeWeight).toFixed(3))
      })),
      isCod: this.shipmentList[this.indexElement].shipmentIsDfod
        ? true
        : this.shipmentList[this.indexElement].shipmentIsCod,
      isDfod: this.shipmentList[this.indexElement].shipmentIsDfod,
      codHandling: "",
      codAmount:   this.shipmentList[this.indexElement].shipmentIsDfod ||
        this.deliveryFeeType === "non-cod"
          ? 0
          : Number(
              this.shipmentList[this.indexElement].codAmount
                .toString()
                .replace(/[.]/g, "")
            ),
      goodsPrice: Number(
        this.shipmentList[this.indexElement].shipmentGoodsPriceEstimation
          .toString()
          .replace(/[.]/g, "")
      ),
      isDisablePromo: false,
      promoAppliedTo: "retail",
      isPad: false,
      shipmentPrefix: "",
      hideError: false,
      discountFavoritePercentage: 0
    })
      }
      return new GetEstimationPrice()
  }
  loadingEstimationPrice = false;
  estimationPriceData = new EstimationPrice()

  async getEstimationPrice() {
    try {
      this.loadingEstimationPrice = true;
      this.errorEstimationPrice = false;
      const resp = (await BookingController.getEstimationPriceForNewBooking(
        this.estimationPricePayload
      )) as EstimationPrice;
      this.estimationPriceData = resp;
    } catch (err) {
      if (err?.response?.status >= 500) {
        this.errorEstimationPrice = true;
      }
    } finally {
      this.loadingEstimationPrice = false;
    }
  }

  getEstimationPriceDebounced = debounce(async () => {
    if ([
      !this.estimationPricePayload.destinationId,
      !this.estimationPricePayload.commodityId,
      !this.estimationPricePayload.goodsPrice,
      !this.estimationPricePayload.productType
    ].includes(true)) return;
    this.getEstimationPrice();
    }, 500)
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
.disabled-checkbox .p-checkbox .p-checkbox-box.p-highlight {
  background-color: #a7a8aa !important;
  border-color: #a7a8aa !important;
}
.disabled-checkbox .p-checkbox .p-checkbox-box.p-highlight:hover {
  cursor: none;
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

.warningMinimumWeight {
  border: 1px dashed #fab713;
  background: linear-gradient(180deg, #fefae8 0%, rgba(254, 250, 232, 0) 100%);
}
</style>
