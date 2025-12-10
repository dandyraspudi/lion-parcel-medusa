<template>
  <ModalV2 width="w-9/12" :title="titleForm" :onClose="() => setEditTerminated(true)">
    <template #content>
      <div class="text-12px xxl:text-14px">
        <Title label="Detail Pengiriman" />
        <div class="flex flex-row mt-4 gap-x-4">
          <div class="w-1/2">
            <div class="font-semibold text-black-lp-300 flex flex-row">
              <p>
                STT Manual
                <span class="text-gray-lp-500 font-normal">(Opsional)</span>
              </p>
              <div class="ml-1 relative" v-if="formType === 'manual'">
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
                  title="STT Manual (Opsional)"
                  message="Isi jika ingin menggunakan STT Manual."
                  footer=""
                  style="width: 250px; margin-left: 2.6em; margin-top: -2.6em"
                />
              </div>
            </div>
            <lp-input
              :isFirstInput="true"
              class="my-2"
              :error="error.sttManual"
              :errorCaption="errorCaptionSttManual"
              :disabled="isDisabledSttManual"
              @change="validateSttManual"
              v-model="manualBooking.sttManual"
            />
          </div>
          <div class="w-1/2">
            <div class="font-semibold text-black-lp-300 flex flex-row">
              <p class="text-12px xxl:text-14px">Shipment ID</p>
              <div class="ml-1 relative">
                <img
                  :src="
                    isOpenTooltipShipmentID
                      ? require('@/app/ui/assets/svg/info-red.svg')
                      : require('@/app/ui/assets/svg/info.svg')
                  "
                  alt=""
                />
                <Tooltip
                  v-show="false"
                  title="Shipment ID"
                  message="Isi Shipment ID dengan kode booking marketplace yang tertera pada paket (XYZ00xxx)."
                  footer=""
                  style="width: 250px; margin-left: 2.6em; margin-top: -2.6em"
                />
              </div>
            </div>
            <lp-input :model-value="shipmentId" :disabled="true" />
          </div>
        </div>
        <div class="flex flex-row mt-4 gap-x-4">
          <div class="w-1/2">
            <DataWrapper label="No. Referensi Eksternal" :optional="true">
              <lp-input
                v-model="manualBooking.referenceExternal"
                placeholder="DOR00989"
                errorCaption="Mohon isi No. Referensi Eksternal"
                :showMaxLength="true"
                :maxLength="100"
              />
            </DataWrapper>
          </div>
        </div>
        <div class="border-t my-6 border-gray-lp-400" />
        <div class="flex flex-row justify-between mt-4">
          <DataWrapper label="Nama Pengirim" asterisk class="w-full mr-4">
            <SelectSearch
              v-if="urlVersion === 'v2'"
              @focus="
                e => {
                  setFieldIndex(2);
                }
              "
              @change="onChooseSenders"
              @filter="e => setNameCustomer(e, 'senders')"
              placeholder="Masukan nama pengirim"
              class="mt-2"
              :options="senders"
              v-model="manualBooking.sender"
              :isLoading="isLoadingCustomer"
              keyName="customerName"
              keyValue="customerName"
              :isShowErrorIndicator="errorMandatory[2]"
              :errorCaption="
                errorMandatory[2] ? 'Nama pengirim wajib diisi' : ''
              "
              :maxLength="250"
            />
            <LpInputSearch
              v-else
              class="my-2"
              :options="senders"
              @filter="e => setNameCustomer(e, 'senders')"
              @input-filter="e => setCustomer(e, 'senders')"
              @focus="
                e => {
                  setFieldIndex(2);
                }
              "
              :isLoading="isLoadingCustomer"
              keyName="customerName"
              secondKeyName="customerPhoneNumber"
              keyValue="customerName"
              @update:modelValue="onChooseSenders"
              placeholder="Masukan nama pengirim"
              :isShowErrorIndicator="errorMandatory[2]"
              :errorCaption="
                errorMandatory[2] ? 'Nama pengirim wajib diisi' : ''
              "
              v-model="manualBooking.sender"
              :maxLength="250"
            />
          </DataWrapper>
          <DataWrapper label="Nama Penerima" asterisk class="w-full">
            <SelectSearch
              v-if="urlVersion === 'v2'"
              @focus="
                e => {
                  setFieldIndex(3);
                }
              "
              @change="onChooseReceivers"
              @filter="e => setNameCustomer(e, 'receivers')"
              placeholder="Masukan nama penerima"
              class="mt-2"
              :options="receivers"
              v-model="manualBooking.receiver"
              :isLoading="isLoadingCustomer"
              keyName="customerName"
              keyValue="customerName"
              :isShowErrorIndicator="errorMandatory[3]"
              :errorCaption="
                errorMandatory[3] ? 'Nama penerima wajib diisi' : ''
              "
              :maxLength="250"
            />
            <LpInputSearch
              v-else
              class="my-2"
              :options="receivers"
              @filter="e => setNameCustomer(e, 'receivers')"
              @input-filter="e => setCustomer(e, 'receivers')"
              @focus="
                e => {
                  setFieldIndex(3);
                }
              "
              :isLoading="isLoadingCustomer"
              keyName="customerName"
              secondKeyName="customerPhoneNumber"
              keyValue="customerName"
              @update:modelValue="onChooseReceivers"
              placeholder="Masukan nama penerima"
              :isShowErrorIndicator="errorMandatory[3]"
              :errorCaption="
                errorMandatory[3] ? 'Nama penerima wajib diisi' : ''
              "
              v-model="manualBooking.receiver"
              :maxLength="250"
            />
          </DataWrapper>
        </div>
        <div class="flex flex-row mt-4">
          <div class="w-full mr-4">
            <DataWrapper label="No. Telepon Pengirim" asterisk>
              <SelectPhoneCountry
                column="Pengirim"
                :error="phoneNumberErrorSender"
                :phone="manualBooking.phoneSender"
                :code="manualBooking.phoneCodeSender"
                :flag="manualBooking.phoneFlagSender"
                @setPhone="setPhoneSender"
                @setPhoneCode="setPhoneCodeSender"
                @setPhoneFlag="setPhoneFlagSender"
                @setErrorPhone="setErrorPhoneSender"
                @setErrorPhoneCode="setErrorPhoneCodeSender"
                @setErrorCharMinimal="setErrorCharMinimalSender"
                @setFieldIndex="setFieldIndex(4)"
              />
              <div
                v-show="
                  phoneNumberErrorSender.success &&
                    phoneNumberErrorSender.message &&
                    !(fraudError().isLimited || fraudError().isSuspected)
                "
                class="flex gap-x-2 pl-1 py-2 text-14px text-green-lp-400"
              >
                <img
                  src="@/app/ui/assets/svg/check-circle.svg"
                  class="w-4.5 max-w-none"
                  alt="exclamation-triangle-red"
                />
                {{ phoneNumberErrorSender.message }}
              </div>
              <div
                v-show="fraudError().isLimited || fraudError().isSuspected"
                :class="
                  'text-red-lp-100 text-12px xxl:text-14px pl-1 py-1 flex gap-x-2 bg-red-lp-1100 rounded-lg my-2'
                "
              >
                <img
                  src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                  class="w-4.5 max-w-none"
                  alt="exclamation-triangle-red"
                />
                <p v-if="fraudError().isLimited">
                  Nomor telah melebihi
                  <b
                    class="underline cursor-pointer"
                    @mouseenter="toggleTooltip($event)"
                    @mouseleave="toggleTooltip($event)"
                    >limit transaksi</b
                  >
                  COD/DFOD per hari.
                </p>
                <OverlayPanel
                  ref="opTooltip"
                  appendTo="body"
                  class="w-1/4"
                  :style="{
                    backgroundColor: '#ffffff',
                    color: '#4D4D4D'
                  }"
                >
                  <div class="w-full flex flex-col text-12px">
                    Nomor handphone baru memiliki batas transaksi COD/DFOD per
                    hari sebesar 10 STT (tidak termasuk CNX) atau total tarif
                    melebihi Rp300.000
                  </div>
                </OverlayPanel>
                <p v-if="fraudError().isSuspected">
                  Nomor memiliki tingkat retur COD/DFOD yang tinggi.
                </p>
              </div>
            </DataWrapper>
          </div>
          <div class="w-full">
            <DataWrapper label="No. Telepon Penerima" asterisk>
              <SelectPhoneCountry
                column="Penerima"
                :error="phoneNumberErrorReceiver"
                :phone="manualBooking.phoneReceiver"
                :code="manualBooking.phoneCodeReceiver"
                :flag="manualBooking.phoneFlagReceiver"
                @setPhone="setPhoneReceiver"
                @setPhoneCode="setPhoneCodeReceiver"
                @setPhoneFlag="setPhoneFlagReceiver"
                @setErrorPhone="setErrorPhoneReceiver"
                @setErrorPhoneCode="setErrorPhoneCodeReceiver"
                @setErrorCharMinimal="setErrorCharMinimalReceiver"
                @setFieldIndex="setFieldIndex(5)"
              />
              <div
                v-show="
                  phoneNumberErrorReceiver.success &&
                    phoneNumberErrorReceiver.message
                "
                class="flex gap-x-2 pl-1 py-2 text-14px text-green-lp-400"
              >
                <img
                  src="@/app/ui/assets/svg/check-circle.svg"
                  class="w-4.5 max-w-none"
                  alt="exclamation-triangle-red"
                />
                {{ phoneNumberErrorReceiver.message }}
              </div>
            </DataWrapper>
          </div>
        </div>
        <div class="flex flex-row justify-between mt-4">
          <DataWrapper label="Alamat Pengirim" asterisk class="w-full mr-4">
            <lp-input
              type="textarea"
              v-model="manualBooking.addressSender"
              :error="
                isShipperAndConsigneeAddressIdentical || errorMandatory[6]
              "
              :error-caption="
                errorMandatory[6]
                  ? 'Alamat pengirim wajib diisi'
                  : 'Alamat pengirim dan penerima tidak boleh sama'
              "
              :preventEnterTextArea="true"
              :format="replaceNewLine"
              placeholder="Masukan alamat pengirim"
              :maxLength="maxAddressLength"
              :showMaxLength="true"
              @focus="setFieldIndex(6)"
            />
          </DataWrapper>
          <DataWrapper label="Alamat Penerima" asterisk class="w-full">
            <lp-input
              type="textarea"
              v-model="manualBooking.addressReceiver"
              :error="
                isShipperAndConsigneeAddressIdentical || errorMandatory[7]
              "
              :error-caption="
                errorMandatory[7]
                  ? 'Alamat penerima wajib diisi'
                  : 'Alamat pengirim dan penerima tidak boleh sama'
              "
              :preventEnterTextArea="true"
              :format="replaceNewLine"
              placeholder="Masukan alamat penerima"
              :maxLength="maxAddressLength"
              :showMaxLength="true"
              @focus="setFieldIndex(7)"
            />
          </DataWrapper>
        </div>
        <div class="flex flex-row justify-between mt-4">
          <DataWrapper
            label="Kecamatan, Kota Asal"
            asterisk
            class="w-full mr-4"
          >
            <lp-input
              v-if="
                getAccount.accountType === 'partner' ||
                  getAccount.accountType === 'client'
              "
              v-model="origin.name"
              placeholder="Ketik atau pilih alamat asal"
              disabled
              :error="errorEmbargo.originCity"
            />
            <SelectSearch
              v-if="getAccount.accountType === 'internal'"
              class="mt-2"
              @filter="fetchDestinationCity"
              :isLoading="isLoadingOriginCity"
              :options="originCityList"
              keyName="name"
              keyValue="id"
              placeholder="Ketik atau pilih alamat asal"
              v-model="manualBooking.originCity"
              @change="onUpdateEmbargoStatusFail"
              :isShowErrorIndicator="
                errorEmbargo.originCity || errorMandatory[8]
              "
              @focus="setFieldIndex(8)"
              :errorCaption="
                errorMandatory[8] ? 'Kecamatan, Kota Asal wajib diisi' : ''
              "
              :isShowErrorMessage="false"
            />
            <div
              v-if="manualBooking.originCity?.status === 'INACTIVE'"
              class="text-red-lp-100 text-12px xxl:text-14px mt-1"
            >
              Kota dan atau Kecamatan Tidak Aktif
            </div>
          </DataWrapper>
          <DataWrapper label="Kecamatan, Kota Tujuan" asterisk class="w-full">
            <SelectSearch
              class="mt-2"
              @filter="fetchDestinationCity"
              :isLoading="isLoadingDestinationCity"
              :options="destinationCityList"
              keyName="name"
              keyValue="id"
              placeholder="Ketik atau pilih alamat tujuan"
              v-model="manualBooking.destinationCity"
              :isShowErrorIndicator="
                errorDestinationCity ||
                  errorEmbargo.destinationCity ||
                  errorMandatory[9]
              "
              @focus="setFieldIndex(9)"
              :errorCaption="
                errorMandatory[9] ? 'Kecamatan, Kota Tujuan wajib diisi' : ''
              "
              :isShowErrorMessage="false"
              @change="handleErrorDestinationCity"
            />
            <div
              v-if="manualBooking.destinationCity?.status === 'INACTIVE'"
              class="text-red-lp-100 text-12px xxl:text-14px mt-1"
            >
              Kota dan atau Kecamatan Tidak Aktif
            </div>
            <div
              v-if="checkVendorDestinationDistrict()"
              class="flex flex-row items-start rounded bg-gray-lp-200 text-gray-lp-800 text-12px xxl:text-14px p-4 space-x-2 mt-2"
            >
              <img src="@/app/ui/assets/svg/info-red.svg" alt="info-red" />
              <div>
                Untuk tujuan yang dipilih maksimal 1 koli
              </div>
            </div>
          </DataWrapper>
        </div>
        <WarningSlaTransportation
          v-show="isShowWarningSla"
          v-bind="estimateSla"
          class="mt-1"
        />
        <div v-if="isPostalCodeFieldShow" class="flex flex-row my-6">
          <div class="w-1/2" />
          <div class="w-1/2 ml-6">
            <DataWrapper label="Kode Pos" asterisk class="w-full">
              <SelectSearch
                :serverSide="false"
                @focus="setFieldIndex(9.5)"
                @filter="setPostalCodeDestination"
                placeholder="Masukan kode pos"
                class="mt-2"
                keyName="name"
                keyValue="id"
                :options="postalCodeDestinationOptions"
                v-model="manualBooking.postalCodeDestination"
                :isShowErrorIndicator="
                  currentFieldIndex > 9.5 &&
                    !manualBooking.postalCodeDestination
                "
                :errorCaption="
                  currentFieldIndex > 9.5 &&
                  !manualBooking.postalCodeDestination
                    ? 'Kode Pos wajib diisi'
                    : ''
                "
              />
            </DataWrapper>
          </div>
        </div>
        <div class="flex flex-row text-12px xxl:text-14px relative">
          <div class="w-1/2 mr-4">
            <div class="p-field-checkbox mt-3">
              <Checkbox
                id="sender"
                v-model="manualBooking.isSaveSender"
                :binary="true"
                @focus="onSaveCustomer($event, 'sender')"
                :disabled="disableSaveSender"
              />
              <label
                class="ml-2.5"
                for="sender"
                :style="`${disableSaveSender ? `color:#9e9e9e` : ''}`"
                >Simpan Data Pengirim</label
              >
            </div>
          </div>
          <div class="w-1/2">
            <div class="p-field-checkbox mt-3">
              <Checkbox
                id="receiver"
                v-model="manualBooking.isSaveReceiver"
                :binary="true"
                @focus="onSaveCustomer($event, 'receiver')"
                :disabled="disableSaveReceiver"
              />
              <label
                class="ml-2.5"
                for="receiver"
                :style="`${disableSaveReceiver ? `color:#9e9e9e` : ''}`"
                >Simpan Data Penerima</label
              >
            </div>
          </div>
        </div>
        <div class="border-t my-6 border-gray-lp-400" />
        <Title label="Detail Barang" />
        <BannerProductType class="mt-8" />
        <DataWrapper label="Jenis Pengiriman" asterisk class="w-full mr-4 mt-2">
          <product-poster
            class="mt-3"
            ref="renderPoster"
            :productType="manualBooking.productName.toLowerCase() === 'jumbopackh2h' ? 'jumbopack' : manualBooking.productName.toLowerCase()"
            @choseeProduct="onSelectProduct"
            @setErrorTriggered="setErrorDestintaionProductUpselling"
            :isOnePack="true"
            :isJumboPack="manualBooking.productName.toLowerCase() === 'jumbopack' || manualBooking.productName.toLowerCase() === 'jumbopackh2h'"
          />
        </DataWrapper>
        <div v-if="errorProduct" class="flex text-red-lp-100 gap-1 mt-2">
          <Icons name="warning-triangle" class=" w-4" />
          <p class="text-14px">{{ errorProduct }}</p>
        </div>
        <div class="flex flex-row mt-4">
          <DataWrapper label="Tipe Komoditas" asterisk class="w-1/2 mr-4">
            <SelectSearch
              class="mt-2"
              :options="commodities"
              @filter="fetchCommodityList"
              keyName="name"
              keyValue="code"
              placeholder="Ketik atau pilih nama komoditas"
              v-model="manualBooking.commodityCode"
              :isShowErrorMessage="false"
              :isShowErrorIndicator="
                manualBooking.commodityCode?.status === 'inactive' ||
                  errorEmbargo.comodity ||
                  errorMandatory[10]
              "
              :errorCaption="
                manualBooking.commodityCode?.status === 'inactive'
                  ? `Komoditas ini tidak aktif`
                  : errorMandatory[10]
                  ? `Tipe komoditas wajib diisi`
                  : ''
              "
              @change="() => {
                onUpdateEmbargoStatusFail();
                setHwsCommodity();
              }"
              @focus="setFieldIndex(10)"
            />
          </DataWrapper>
          <div class="w-1/2">
            <div class="font-semibold text-black-lp-300 flex flex-row">
              <p>Asuransi</p>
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
                  title="Asuransi"
                  message="Asuransi akan memproteksi barang yang rusak/hilang sesuai dengan S&K yang berlaku. Biaya asuransi akan otomatis terakumulasi pada Total Tarif."
                  footer=""
                  style="width: 280px; margin-left: 2.6em; margin-top: -2.6em"
                />
              </div>
            </div>
            <Select
              :is-disabled="!isShipmentInsuranceEnable || disabledInsurance"
              :onOpenSelect="
                () => {
                  onOpenSelectInsurance();
                  setFieldIndex(12);
                }
              "
              :onCloseSelect="onCloseSelectInsurance"
              :isOpenMenu="isOpenSelectInsurance"
              :value="insuranceAsDefault"
              :onChooseSelect="onSelectStatusInsurance"
              :dataSelect="listInsurance"
              class="w-full whitespace-no-wrap my-2 z-10"
              :isError="error.insurance || errorMandatory[12]"
            />
            <p
              class="text-12px xxl:text-14px text-red-lp-1000 flex gap-x-2 pl-1"
              v-if="error.insurance || errorMandatory[12]"
            >
              <img
                src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                class="w-4.5 max-w-none"
                alt="exclamation-triangle-red"
              />
              {{
                errorMandatory[12]
                  ? "Asuransi pengiriman wajib diisi"
                  : "Asuransi tidak aktif"
              }}
            </p>
          </div>
        </div>
        <div class="flex flex-row mt-4 space-x-4">
          <div class="w-1/2">
            <div class="font-semibold text-black-lp-300 flex flex-row">
              <p>
                No Registrasi Pajak (NPWP)
                <span class="text-gray-lp-500 font-normal">(Optional)</span>
              </p>
              <div class="ml-1 relative">
                <img
                  :src="
                    isOpenTooltipTax
                      ? require('@/app/ui/assets/svg/info-red.svg')
                      : require('@/app/ui/assets/svg/info.svg')
                  "
                  alt=""
                />
                <Tooltip
                  v-show="false"
                  title="No. Registrasi Pajak (NPWP)"
                  message="Wajib Pajak bisa individu atau perusahaan sesuai dengan yang sudah terdaftar. "
                  footer=""
                  :isArrowLeft="false"
                  style="width: 280px; margin-left: -20.6em; margin-top: -2.6em"
                />
              </div>
            </div>
            <div :class="{ 'opacity-50': !isFreeTradeZone }">
              <lp-input
                v-model="manualBooking.taxNumber"
                :format="formatted"
                @change="validateTaxNumber"
                errorCaption="Masukan No. Registrasi Pajak (NPWP) dengan benar"
                :error="error.taxNumber"
                placeholder="00.000.000.0-000.000"
                :maxLength="20"
                show-max-length
                :disabled="!isFreeTradeZone"
                @blur="handleErrorTaxNumber"
                @focus="setFieldIndex(14)"
              />
            </div>
          </div>
          <div class="w-1/2">
            <div class="font-semibold text-black-lp-300 flex flex-row">
              <p>Status Pengiriman</p>
              <span v-if="isFtzAccount" class="text-red-lp-300 font-normal pl-1"
                >*</span
              >
              <span v-else class="text-gray-lp-500 font-normal pl-1"
                >(Opsional)</span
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
                  title="Status Pengiriman"
                  message="Status pengiriman berlaku untuk pengiriman dari Kota Asal FTZ. Isi dengan kondisi barang yang akan dikirimkan. "
                  footer=""
                  style="width: 250px; margin-left: 2.6em; margin-top: -2.8em"
                />
              </div>
            </div>
            <Select
              :onOpenSelect="
                () => {
                  onOpenSelect();
                  setFieldIndex(11);
                }
              "
              :onCloseSelect="onCloseSelect"
              :isOpenMenu="isStatusGoods"
              :value="
                formType === 'manual'
                  ? manualBooking.statusGoods
                  : statusGoodValueForclients
              "
              :onChooseSelect="onSelectStatus"
              :dataSelect="listStatusGoods"
              class="w-full whitespace-no-wrap my-1.5 z-10"
              :isError="errorMandatory[11]"
            />
            <p
              class="text-12px xxl:text-14px text-red-lp-1000 flex gap-x-2 pl-1"
              v-if="errorMandatory[11]"
            >
              <img
                src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                class="w-4.5 max-w-none"
                alt="exclamation-triangle-red"
              />
              Status pengiriman wajib diisi
            </p>
          </div>
        </div>
        <div
          class="flex flex-row text-12px xxl:text-14px relative mt-4 space-x-4"
        >
          <div class="w-1/2 pr-3">
            <DataWrapper
              label="Harga Barang"
              class="w-full"
              :asterisk="insuranceAsDefault !== 'free'"
            >
              <lp-input
                v-model="manualBooking.estimationPrice"
                prefix="IDR"
                :format="formatEstimationPrice"
                @keydown.space.prevent
                placeholder="e.g 20.000"
                :errorIcon="false"
                @change="fullFilledCOD"
                :error="errorMandatory[13] || errorEstimationPrice"
                :errorCaption="
                  errorEstimationPrice
                  ? `${errMsgPrice}`
                  : 'Harga barang wajib diisi'
                "
                @focus="setFieldIndex(13)"
              />
            </DataWrapper>
          </div>
        </div>

        <Woodpacking
          ref="woodpacking"
          v-model:modelValue="manualBooking.isWoodpack"
          :city="cityForWoodPacking"
          isDisabled
          :eligibleAccessForShipment="woodpackingAccess"
        />

        <div class="flex flex-row text-12px xxl:text-14px relative mt-4 space-x-4">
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
                name="surcharge-status"
                :value="option.value"
                v-model="deliveryFeeType"
                :disabled="option.disabled"
                @change="onChangeDeliveryFeeType(option.value)"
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

        <!-- INFO FRAUD COD -->
        <div
          v-if="fraudError().isBlacklist || fraudError().isPhoneNumberFraudLimited"
          class="py-2 px-4 rounded-md bg-yellow-lp-400 flex flex-row items-center gap-x-4 mt-2"
        >
          <img
            src="@/app/ui/assets/svg/announce-fill.svg"
            class="w-4.5 max-w-none"
            alt="announce-fill"
          />
          <p
            v-if="fraudError().isBlacklist"
            class="text-14px font-medium font-montserrat text-yellow-lp-500"
          >
            Pengirim tidak bisa menggunakan layanan COD/DFOD untuk saat ini, hubungi
            admin LP.
          </p>
          <p
            v-else-if="fraudError().isPhoneNumberFraudLimited"
            class="text-14px font-medium font-montserrat text-yellow-lp-500"
          >
            Pengirim telah melebihi limit transaksi COD/DFOD.
          </p>
        </div>
        <!-- INFO FRAUD COD -->

        <div class="flex flex-row text-12px xxl:text-14px mt-4 space-x-4 items-center">
          <DataWrapper
            v-if="deliveryFeeType === 'cod'"
            label="Harga Barang COD"
            class="w-1/2"
          >
            <lp-input
              v-model="manualBooking.codAmount"
              prefix="IDR"
              :format="formatEstimationPrice"
              @keydown.space.prevent
              placeholder="0"
              :disableBackground="true"
              :disabled="true"
              @focus="setFieldIndex(14)"
              :error="errorEstimationPrice"
              :errorCaption="
                errorEstimationPrice && isEligibleCOD ? `${errMsgPrice}` : ''
              "
            />
          </DataWrapper>
          <div class="w-1/2">
            <InformationCodRetail 
              v-if="deliveryFeeType !== 'non-cod'" 
              :type="deliveryFeeType" 
              class="max-h-full" 
            />
          </div>
        </div>

        <div class="flex flex-col bg-gray-lp-700 my-6 py-6 rounded-md">
          <div class="flex w-full gap-x-6 border-b border-gray-lp-400 py-5 flex-row gap-x-6text-black-lp-300 font-semibold text-12px xxl:text-14px">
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
              <span class="font-normal text-gray-lp-500">&nbsp;(P x L x T)</span>
              <span class="text-red-lp-300 font-normal pl-1">*</span>
            </div>
            <div class="w-2/12">
              Berat Volume
            </div>
            <div class="w-2/12"/>
          </div>

          <div
            v-for="(key, index) in listKGs"
            :key="index"
            class="flex flex-col"
          >
            <div class="flex w-full items-center gap-x-6 py-2 text-12px xxl:text-14px font-montserrat">
              <div class="w-1/12 text-center">
                {{ index + 1 }}
              </div>
              <div class="w-3/12">
                <lp-input
                  v-model="key.grossWeight"
                  :format="formatFloat"
                  @change="onUpdateEmbargoStatusFail($event, index)"
                  placeholder="e.g 20"
                  :maxLength="isMaxLengthGrossWeight"
                  :error="errorEmbargo.weightStatus"
                  @focus="setFieldIndex(14)"
                  @update:modelValue="setValidateHWS"
                />
              </div>
              <div class="w-4/12">
                <InputDimension
                  v-model:length="key.dimension.length"
                  v-model:width="key.dimension.width"
                  v-model:height="key.dimension.height"
                  @input="calculationVolumeWeight(index)"
                  :error="errorEmbargo.lengthStatus"
                  @change="onUpdateEmbargoStatusFail"
                  @focus="setFieldIndex(14)"
                  :disabled="key.isDimensionDisabled"
                />
              </div>
              <div class="w-2/12">
                {{ key.convertVolumeWeight }}
                Kg
              </div>
              <div class="w-2/12">
                <div
                  @click="removeKGs(index)"
                  v-show="listKGs.length > 1"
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
            <div class="flex w-full flex-row justify-start gap-x-6" v-show="key.warningHwsSingle">
              <div class="w-1/12" />
              <div class="w-9/12 flex flex-row px-4 py-2 rounded-md warningMinimumWeight ml-2 mr-32">
                <Icons width="16" height="16" name="announce" class="mr-2" />
                <p class="text-gray-lp-300 text-12px font-normal">
                  Berat diatas {{ minimumHeavyWeightSurcharge.heavyWeightMinimum }} kg akan dikenakan biaya tambahan & Anda tidak dapat menambah koli lagi.
                </p>
              </div>
              <div class="w-2/12" />
            </div>
            <div class="flex w-full flex-row justify-start gap-x-6" v-show="key.isErrorHws">
              <div class="w-1/12" />
              <div class="w-9/12 flex flex-row">
                <img
                  src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                  class="w-4.5 max-w-none"
                  alt="exclamation tiangle red"
                />
                <p class="text-red-lp-100 text-12px xxl:text-14px flex gap-x-2">
                  Berat mulai {{ minimumHeavyWeightSurcharge.heavyWeightMinimum }} kg hanya 1 koli. Ubah berat atau booking baru.
                </p>
              </div>
              <div class="w-2/12" />
            </div>
            <hr class="my-5" v-show="listKGs.length > 1" />
          </div>
        </div>

        <div
          v-if="isMaxAddKgs"
          class="flex flex-row justify-between text-12px xxl:text-14px px-6 my-6"
        >
          <div
            @click="manualBooking.productName === 'INTERPACK' || disableAddPiecesHws ? null : addKGs()"
            v-if="
              !isVendorNinjaDestination &&
                !allowToAddMoreKoli &&
                !allowToAddMoreKoliVolume
            "
            :class="
              `flex gap-3 ${
                manualBooking.productName === 'INTERPACK' || disableAddPiecesHws
                  ? 'text-gray-lp-600 cursor-not-allowed'
                  : 'text-red-lp-300 cursor-pointer'
              }`
            "
          >
            <Icons
              name="plus-circle"
              :class="
                `${
                  manualBooking.productName === 'INTERPACK' || disableAddPiecesHws
                    ? 'text-gray-lp-600'
                    : 'text-red-lp-300'
                }`
              "
            />
            Tambah Barang
          </div>
        </div>
        <div
          :class="
            `my-4 bg-gray-lp-700 p-3 rounded-md ${
              validateTotalGrossWeight ||
              validateTotalVolumeWeight ||
              isVendorNinjaDestination
                ? 'border border-red-lp-100'
                : 'p-3 rounded-md'
            }`
          "
        >
          <div class="flex flex-col justify-around w-full">
            <div
              class="flex flex-row justify-between text-gray-lp-300 font-semibold text-12px xxl:text-14px"
            >
              Total Barang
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
                Total Berat Kotor
                <p>{{ totalGrossWeight }} Kg</p>
              </div>
              <div
                v-if="validateTotalGrossWeight"
                class="text-red-lp-100 text-12px xxl:text-14px"
              >
                Total berat barang melebihi batas maksimum yaitu 400 Kg/STT
              </div>
              <div
                v-show="isGrossWeight && isCampaign"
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
                  Kg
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
                Total Berat Dimensi
                <p>{{ totalVolumeWeight }} Kg</p>
              </div>
              <div
                v-if="validateTotalVolumeWeight"
                class="text-red-lp-100 text-12px xxl:text-14px"
              >
                Total berat barang melebihi batas maksimum yaitu 400 Kg/STT
              </div>
              <div
                v-show="isVolumeWeight && isCampaign"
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
                  Kg
                </p>
              </div>
            </div>
            <div class="border-t-2 mt-4" />
            <div
              class="flex flex-row justify-between text-gray-lp-300 font-semibold text-12px xxl:text-14px mt-4"
            >
              Berat Dikenakan Biaya
              <p>
                {{
                  isCampaign
                    ? totalCampaignChargeableWeight.toString().replace(".", ",")
                    : totalChargeableWeight
                }}
                Kg
              </p>
            </div>
          </div>
        </div>
        <div class="border-t my-6 border-gray-lp-400" />
        <template v-if="isFtzAccount">
          <Title label="Free Trade Zone" />
          <div class="flex flex-row mt-4">
            <div class="w-full mr-2">
              <div class="font-semibold text-black-lp-300 flex flex-row">
                <p>
                  Piece Per Pack
                </p>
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
                v-model="manualBooking.piecePerPack"
                :format="formatPiecePerPack"
                placeholder="Masukan piece per pack"
                :errorIcon="false"
                :error="errorMandatory[16]"
                :errorCaption="'Piece per pack wajib diisi'"
                @focus="setFieldIndex(16)"
              />
            </div>
            <div class="w-full ml-2">
              <div class="font-semibold text-black-lp-300 flex flex-row">
                <p>
                  Komoditas Selanjutnya
                </p>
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
                v-model="manualBooking.nextCommodity"
                placeholder="Masukan komoditas selanjutnya"
                :error="errorMandatory[17]"
                :errorCaption="'Komoditas selanjutnya wajib diisi'"
                @focus="setFieldIndex(17)"
                @blur="setFieldIndex(18)"
              />
            </div>
          </div>
          <div class="border-t my-6 border-gray-lp-400" />
        </template>
      </div>
    </template>
    <template #footer>
      <div
        v-if="isVendorNinjaDestination"
        class="text-12px xxl:text-14px text-red-lp-700 border-b-2 border-gray-lp-400 mb-4 pb-4"
      >
        Area vendor
        {{
          manualBooking.destinationCity?.type?.toLowerCase() ===
          "vendor_lanjutan"
            ? "lanjutan"
            : ""
        }}
        {{manualBooking.destinationCity?.vendor_code?.toLowerCase() === "nx" ? '(Ninja)': '(POS Indonesia)' }} maks. 1 koli
      </div>
      <div class="flex flex-row items-center justify-end">
        <DetailCalculation
          v-if="prefixAlgoEstimationShow(shipmentId)"
          :isBooking="true"
          :isDisabled="
            !isFormValid ||
              validateTotalGrossWeight ||
              isDisabledButton ||
              validateTotalVolumeWeight
          "
          bookingType="addAddress"
          :payload="payload"
          :accountRefAndCommodity="accountRefAndCommodity"
          :isShowArrow="false"
          :isFromBooking="false"
        />
        <DetailUncalculation
          v-else
          :isBooking="true"
          :isDisabled="
            !isFormValid ||
              validateTotalGrossWeight ||
              isErrorCity ||
              isErrorCommodity ||
              isShipperAndConsigneeAddressIdentical ||
              isDisabledButton ||
              validateTotalVolumeWeight
          "
          bookingType="addAddress"
          :payload="payload"
          :accountRefAndCommodity="accountRefAndCommodity"
          :isShowArrow="false"
          :isFromBooking="false"
          @updateStatusErrorEmbargo="updateStatusErrorEmbargo"
        />
      </div>
    </template>
  </ModalV2>

  <!-- Close when changed -->
  <Modal
    v-show="isEditTerminated"
    :onSubmit="
      () => {
        setEditTerminated(false);
        setAddNewDestination(false);
      }
    "
    :onClose="() => setEditTerminated(false)"
    title="Yakin ingin keluar?"
    message="Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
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

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :onSubmit="onCloseSuccess"
    title="Pembuatan Booking Baru Berhasil !"
    :message="`${this.messageSuccess}`"
    image="image-modal-success"
    textSuccess="OK"
    class="px-8"
  />
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Vue, Options } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import InputDimension from "@/app/ui/components/input-dimension/index.vue";
import Checkbox from "primevue/checkbox";
import formatInputMoney from "@/app/infrastructures/misc/common-library/FormatInputMoney";
import formattedNPWP from "@/app/infrastructures/misc/common-library/FormattedNPWP";
import prefixAlgoEstimationShow from "@/app/infrastructures/misc/common-library/PrefixAlgoEstimationShow";
import isUrlUpdateVersion from "@/app/infrastructures/misc/common-library/IsUrlUpdateVersion";
import removeNewLineWhitespace from "@/app/infrastructures/misc/common-library/RemoveNewLineWhitespace";
import DetailCalculation from "./payment-detail-footer/calculation.vue";
import DetailUncalculation from "./payment-detail-footer/uncalculation.vue";
import { CommodityController } from "@/app/ui/controllers/CommodityController";
import { BookingController } from "@/app/ui/controllers/BookingController";
import debounce from "lodash/debounce";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { ManualSTTController } from "@/app/ui/controllers/ManualSTTController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import router from "@/app/ui/router";
import { fraudError, maxLengthWeight } from "../component/modules";
import {
  maxKg,
  SHIPMENT_ID_FAVOURITE,
  codePhoneCountry,
  totalGrossWeightSikat,
  totalGrossWeightNonSikat,
  clientMapperSikat,
  MAX_WEIGHT_SHIPMENT,
  prefixDisableDimension,
  volumeWeightForProduct
} from "@/app/ui/views/shipment/booking/booking-utils";
import LpInputSearch from "@/app/ui/components/lp-input-search/index.vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { RequestListCommodity } from "@/data/payload/api/CommodityApiRequest";
import SelectPhoneCountry from "../component/select-phone-country.vue";
import { ProductConfigurationRuleList } from "@/domain/entities/Product";
import { ProductController } from "@/app/ui/controllers/ProductController";
import { ProductConfigurationRuleRequestParams } from "@/data/payload/api/ProductApiRequest";
import WarningSlaTransportation from "@/app/ui/views/shipment/booking/component/error-message/warning-sla-transportation.vue";
import BannerProductType from "@/app/ui/views/shipment/booking/component/banner-product-type.vue";
import ProductPoster from "../component/product-poster/index.vue";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import RadioButton from "primevue/radiobutton";
import { ApiRequestList } from "@/domain/entities/MainApp";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { CodConfigurationController } from "@/app/ui/controllers/CodConfigurationController";
import {
  parsingErrorResponse,
  formatPriceWithoutCurrency
} from "@/app/infrastructures/misc/Utils";
import {
  InsuranceTypeDeliveryData,
  ManualBooking,
  ResponsePhoneChecker
} from "@/domain/entities/Booking";
import InformationCodRetail from "@/app/ui/views/shipment/booking/component/error-message/warning-cod-retail.vue";
import Woodpacking from "../component/woodpacking/index.vue";
import { HeavyWeightSurchargeController } from "@/app/ui/controllers/HeavyWeightSurchargeController";
import { ValidateInputPhoneNumber } from "@/app/infrastructures/misc/common-library/ValidateInputPhoneNumber";

interface Price {
    value: string
  }

@Options({
  emits: ["successBooking"],
  components: {
    WarningSlaTransportation,
    Title,
    Tooltip,
    InputDimension,
    Checkbox,
    DetailCalculation,
    DetailUncalculation,
    LpInputSearch,
    SelectPhoneCountry,
    BannerProductType,
    ProductPoster,
    RadioButton,
    InformationCodRetail,
    Woodpacking
  },
  props: {
    shipmentId: {
      default: "",
      type: String
    },
    source: {
      default: "",
      type: String
    }
  }
})
export default class extends Vue {
  get maxAddressLength() {
    return FlagsMedusa.config_max_address.getValue();
  }

  get titleForm() {
    return (
      BookingController.shipmentIdList.data.length +
      1 +
      " - " +
      this.props.shipmentId
    );
  }

  get discountFavoritePercentage() {
    return BookingController.shipmentIdList.data[0].discountFavoritePercentage;
  }

  setAddNewDestination(value: boolean) {
    ShipmentBookingController.setBookingAddShipmentDestination(value);
  }

  setEditTerminated(value: boolean) {
    this.isEditTerminated = value;
  }

  props: any = this.$props;

  error = {
    sttManual: false,
    productName: false,
    taxNumber: false,
    phoneSender: false,
    phoneCodeSender: false,
    phoneCharMinimalSender: false,
    phoneCharMinimalReceiver: false,
    phoneReceiver: false,
    phoneCodeReceiver: false,
    estimationPrice: false,
    grossWeight: false,
    product: false,
    insurance: false
  };

  // Tooltip
  isOpenTooltipManualSTT = false;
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
  destination = "";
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
  indexVolume = 0;
  division = 0;
  listStatusGoods = [
    { name: "Pilih status pengiriman yang akan dikirim", value: "" },
    { name: "Ecommerce", value: "ecommerce" },
    { name: "Produk lokal / Batam", value: "batam" },
    { name: "Eks luar Batam / transit", value: "transit" },
    { name: "Salah kirim / return", value: "return" },
    { name: "Personal effect", value: "personal-effect" }
  ];

  listKGs: any = [
    {
      grossWeight: 0,
      dimension: {
        length: 10,
        width: 10,
        height: 10
      },
      volumeWeight: 0.16,
      convertVolumeWeight: "0,16",
      isDimensionDisabled: this.configDisableDimension,
      warningHwsSingle: false,
      isErrorHws: false
    }
  ];

  get getTitle() {
    return this.$route.meta.name;
  }

  get formType() {
    return "manual";
  }

  async mounted() {
    this.fetchListConfigurationCOD();
    await this.fetchProductConfigurableRule();
    await AccountController.checkAccountLocation();
    this.getCommodityList();
    this.fetchDestinationCity("");
    BookingController.setShowModalManualBooking(false);
    BookingController.setManualBooking(
      new ManualBooking({
        isWoodpack: this.manualBooking.isWoodpack
      })
    );
    BookingController.setError(false);
    BookingController.setEmptyDestination("");
    BookingController.setIncrementManualBooking();
    BookingController.setPhoneCheckerData(new ResponsePhoneChecker());
    this.filterClients("");
    this.filterProductsDelivery("");
    this.getInsurancesTypeDelivery();
    this.getClientID();
    this.handleErrorDestinationCity();
    this.codStatus();
    this.dfodStatus();
  }

  created() {
    window.addEventListener("keydown", this.onEnterBooking);
  }

  unmounted() {
    window.removeEventListener("keydown", this.onEnterBooking);
  }

  prefixAlgoEstimationShow(algoId: string) {
    return prefixAlgoEstimationShow(algoId);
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
    BookingController.setDefaultManualBooking();
  }

  get isFreeTradeZone() {
    return AccountController.isFreeTradeZone;
  }

  get isErrorSpesificRate() {
    return ShipmentBookingController.errorSpesificByRate;
  }

  get isErrorAdd() {
    return ShipmentBookingController.isError;
  }

  get errorCause() {
    return ShipmentBookingController.isErrorCause;
  }

  get convertedArr() {
    return this.listKGs.map((key: any) => ({
      stt_piece_length: key.dimension.length,
      stt_piece_width: key.dimension.width,
      stt_piece_height: key.dimension.height,
      stt_piece_gross_weight: Number(
        key.grossWeight.toString().replace(",", ".")
      ),
      stt_piece_volume_weight: key.volumeWeight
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
    return total;
  }

  get productConfigRuleActive() {
    const clientId = clientMapperSikat("AP") || clientMapperSikat("AS");
    return this.productConfigurationRuleList.findProductConfigRule(
      this.manualBooking.productName,
      clientId,
      false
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

  compareTotalGrossAndVolume(x: number, y: number) {
    let total = 0;
    if (x > y) {
      const split = this.totalGrossWeight.split(",");
      let result = x - Number(split[0]);
      result = Number(Number.parseFloat(result.toString()).toFixed(2));
      if (x < 1) {
        total = 1;
      } else {
        total =
          result >= this.productConfigRuleActive.parameter
            ? Math.ceil(x)
            : Math.floor(x);
      }
    } else {
      const split = this.totalVolumeWeight.split(",");
      let result = y - Number(split[0]);
      result = Number(Number.parseFloat(result.toString()).toFixed(2));
      if (y < 1) {
        total = 1;
      } else {
        total =
          result >= this.productConfigRuleActive.parameter
            ? Math.ceil(y)
            : Math.floor(y);
      }
    }
    return total;
  }

  get payload(): any {
    BookingController.checkTransportAndEstimateSlaBooking({
      originCity:
        this.origin.cityCode || this.manualBooking.originCity.cityCode,
      destinationCity: this.manualBooking.destinationCity.cityCode,
      originDistrict: this.origin.code || this.manualBooking.originCity.code,
      destinationDistrict: this.manualBooking.destinationCity.code,
      product: this.manualBooking.productName
    }).then(response => {
      this.estimateSla = response;
    });
    return {
      sttManual: this.manualBooking.sttManual,
      referenceExternal: !this.manualBooking.referenceExternal
        ? ""
        : this.manualBooking.referenceExternal,
      productName: this.manualBooking.productName,
      originCity:
        this.origin.cityCode || this.manualBooking.originCity.cityCode,
      originDistrict: this.origin.code || this.manualBooking.originCity.code,
      destinationCity: this.manualBooking.destinationCity.cityCode,
      destinationDistrict: this.manualBooking.destinationCity.code,
      phoneSender: this.manualBooking.phoneSender ? `${this.manualBooking.phoneCodeSender.substring(1)}${
        this.manualBooking.phoneSender
      }` : '',
      phoneReceiver: this.manualBooking.phoneReceiver ? `${this.manualBooking.phoneCodeReceiver.substring(1)}${
        this.manualBooking.phoneReceiver
      }` : '',
      sender:
        typeof this.manualBooking.sender === "object"
          ? this.manualBooking.sender.customerName
          : this.manualBooking.sender,
      receiver:
        typeof this.manualBooking.receiver === "object"
          ? this.manualBooking.receiver.customerName
          : this.manualBooking.receiver,
      addressSender: this.manualBooking.addressSender,
      addressReceiver: this.manualBooking.addressReceiver,
      sttGrossWeight: Number(
        this.totalGrossWeight.toString().replace(",", ".")
      ),
      sttVolumeWeight: Number(
        this.totalVolumeWeight.toString().replace(",", ".")
      ),
      sttChargeableWeight: this.totalChargeableWeight,
      commodityCode: this.manualBooking.commodityCode.code,
      commodityId: this.manualBooking.commodityCode.id,
      insurance: this.manualBooking.insurance,
      statusGoods: this.manualBooking.statusGoods,
      estimationPrice: Number(
        this.manualBooking.estimationPrice.replace(/[.]/g, "")
      ),
      taxNumber: this.manualBooking.taxNumber,
      isWoodpack: this.manualBooking.isWoodpack,
      isCOD: this.manualBooking.isDFOD ? true : this.manualBooking.isCOD,
      isDFOD: this.manualBooking.isDFOD,
      codAmount: this.manualBooking.isDFOD || this.deliveryFeeType === "non-cod"
        ? 0
        : Number(
            this.manualBooking.codAmount
              .toString()
              .replace(/[.]/g, "")
          ),
      isSaveSender: this.manualBooking.isSaveSender,
      isSaveReceiver: this.manualBooking.isSaveReceiver,
      sttPieces: this.convertedArr,
      isDO: this.isDO,
      isMixpack: this.isMixpack,
      shipmentId: this.props.shipmentId,
      sttPiecePerPack: Number(this.manualBooking.piecePerPack),
      sttNextCommodity: this.manualBooking.nextCommodity,
      postalCodeDestination: this.manualBooking.postalCodeDestination?.id,
      discountFavoritePercentage: this.discountFavoritePercentage,
      isFromBooking: false
    };
  }

  addKGs() {
    const weight = (10 * 10 * 10) / this.division;
    const splitVolumeWeight = weight
      .toString()
      .replace(".", ",")
      .split(",");
    const front = splitVolumeWeight[0];
    const behind = splitVolumeWeight[1]
      ? "," + splitVolumeWeight[1].slice(0, 2)
      : "";
    this.listKGs.push({
      grossWeight: 0,
      dimension: {
        length: 10,
        width: 10,
        height: 10
      },
      volumeWeight: weight,
      convertVolumeWeight: front + behind,
      isDimensionDisabled: this.configDisableDimension,
      warningHwsSingle: false,
      hwsError: false
    });
    this.calculationVolumeWeight(this.listKGs.length - 1);
  }

  onCloseCommodity() {
    this.isOpenCommodity = false;
  }

  getCommodityList() {
    CommodityController.getCommodityList(new RequestListCommodity());
  }

  fetchCommodityList = debounce((search: string) => {
    CommodityController.getCommodityList(
      new RequestListCommodity({
        search: search
      })
    );
  }, 250);

  get isErrorCity() {
    return (
      this.manualBooking.destinationCity?.status === "INACTIVE" ||
      this.manualBooking.originCity?.status === "INACTIVE"
    );
  }

  get checkIsDOForClientManual() {
    return !(this.detailClientID.clientIsDo && !this.payload.referenceExternal);
  }

  get isErrorCommodity() {
    return this.manualBooking.commodityCode?.status === "inactive";
  }

  get isFormValid() {
    let result = false;
    if (
      this.payload.productName &&
      this.checkIsDOForClientManual &&
      this.payload.destinationCity &&
      this.payload.destinationDistrict &&
      this.payload.phoneSender &&
      this.payload.phoneReceiver &&
      this.payload.sender &&
      this.payload.receiver &&
      this.payload.addressSender &&
      this.payload.addressReceiver &&
      this.payload.sttGrossWeight &&
      this.payload.sttChargeableWeight &&
      this.payload.commodityCode &&
      this.payload.insurance &&
      this.checkIntersection() &&
      !this.error.product &&
      !this.errorPhoneShipper &&
      !this.error.phoneCodeSender &&
      !this.error.phoneCharMinimalSender &&
      !this.error.phoneCharMinimalReceiver &&
      !this.error.phoneCodeReceiver &&
      !this.errorPhoneConsignee &&
      !this.error.insurance &&
      !this.error.sttManual &&
      !this.errorEstimationPrice &&
      this.isFtzRequiredForm &&
      this.isEstimationGoodMandatory &&
      this.validationVendorNinja &&
      this.isValidPostalCodeDestination &&
      !this.disableSubmitForHWS
    ) {
      result = true;
    }
    return result;
  }

  get validationVendorNinja() {
    let result = true;
    if (this.isVendorNinjaDestination && this.listKGs.length > 1) {
      result = false;
    }
    return result;
  }

  checkIntersection() {
    const result = true;
    for (const el of this.convertedArr) {
      if (
        el.stt_piece_gross_weight === 0 ||
        el.stt_piece_width === 0 ||
        el.stt_piece_length === 0 ||
        el.stt_piece_height === 0
      ) {
        return false;
      }
    }
    return result;
  }

  get manualBooking(): any {
    return BookingController.manualBooking;
  }

  get commodities() {
    return CommodityController.commodities.data.map(item => {
      return {
        id: item.commodity_id,
        name: item.commodity_name,
        code: item.commodity_code,
        status: item.commodity_status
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

  get totalGrossWeight() {
    let indicator = 0;
    this.arrGrossWeight.forEach((key: any) => {
      indicator += key;
      return indicator;
    });
    const split = indicator
      .toString()
      .replace(".", ",")
      .split(",");
    const front = split[0];
    const behind = split[1] ? "," + split[1].slice(0, 2) : "";
    return front + behind;
  }

  get arrVolumeWeight() {
    return this.listKGs.map((key: any) => {
      key.volumeWeight = Number(key.volumeWeight.toString().replace(/,/g, "."));
      return key.volumeWeight;
    });
  }

  get totalVolumeWeight() {
    let indicator = 0;
    this.arrVolumeWeight.forEach((key: any) => {
      indicator += key;
      return indicator;
    });
    const split = indicator
      .toString()
      .replace(".", ",")
      .split(",");
    const front = split[0];
    const behind = split[1] ? "," + split[1].slice(0, 2) : "";
    return front + behind;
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

  calculationVolumeWeight(index: number) {
    this.indexVolume = index;
    const dimension =
      this.listKGs[index].dimension.length *
      this.listKGs[index].dimension.width *
      this.listKGs[index].dimension.height;

    const volume = volumeWeightForProduct(this.manualBooking.productName);
    this.listKGs[index].volumeWeight = dimension / volume;
    this.division = volume;

    const split = this.listKGs[index].volumeWeight
      .toString()
      .replace(".", ",")
      .split(",");
    const front = split[0];
    const behind = split[1] ? "," + split[1].slice(0, 2) : "";
    this.listKGs[index].convertVolumeWeight = front + behind;
  }

  onChangeDimension(obj: any) {
    this.listKGs[0].dimension.length = obj.length;
    this.listKGs[0].dimension.width = obj.width;
    this.listKGs[0].dimension.height = obj.height;
  }

  isMaxLengthGrossWeight: any = null;
  formatFloat(value: string) {
    const regex = value
      .replace(/[^0-9.,]/, "")
      .replace(/\./g, ",")
      .replace(/,,/g, ",")
      .replace(/,\./g, ",")
      .replace(/,(\d+),/g, ",$1");

    this.isMaxLengthGrossWeight = maxLengthWeight(regex);
    return regex;
  }

  validatePhoneSender(value: string) {
    const phoneArray = value.split("");
    if (this.detectPhoneNumber(phoneArray) && phoneArray.length > 14) {
      const newPhone = value.slice(0, -1);
      BookingController.setPhoneSender(newPhone);
    } else {
      BookingController.setPhoneSender(value);
    }
    this.error.phoneSender = !/^\d+$/.test(value);
  }
  validatePhoneReceiver(value: string) {
    const phoneArray = value.split("");
    if (this.detectPhoneNumber(phoneArray) && phoneArray.length > 14) {
      const newPhone = value.slice(0, -1);
      BookingController.setPhoneReceiver(newPhone);
    } else {
      BookingController.setPhoneReceiver(value);
    }
    this.error.phoneReceiver = !/^\d+$/.test(value);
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
    if (!this.manualBooking.taxNumber) {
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
    BookingController.setStatusGoods(value);
    this.statusGoodForClients = value;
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
    return BookingController.productsDelivery.data.map((e: any) => ({
      id: e.id,
      name: e.name,
      status: e.status
    }));
  }

  get isLoadingProduct() {
    return BookingController.loadingProductsDelivery;
  }

  isProductSelected = false;
  async onSelectProduct(obj: any) {
    if (obj) {
      if (obj.status === "ACTIVE") {
        if (
          this.manualBooking.productName !== "INTERPACK" &&
          obj.name === "INTERPACK"
        ) {
          this.listKGs = [this.listKGs[0]];
        }

        this.isProductSelected = true;
        BookingController.setProductName(obj.name);
        for (let i = 0; i < this.listKGs.length; i++) {
          this.calculationVolumeWeight(i);
        }
        this.validateSttManual(this.manualBooking.sttManual);
        this.isClientDO = this.statusCODClient;
        this.manualBooking.postalCodeDestination = "";
        this.callZipCode();

        this.deliveryFeeType = "non-cod";
        this.codStatus();
        this.dfodStatus();
        await this.getMinimumHeavyWeight();
        this.setValidateHWS();
      } else {
        this.error.product = true;
      }
    } else {
      this.isProductSelected = false;
      this.isClientDO = true;
      this.manualBooking.sttManual = "";
    }

    if (this.isErrorEmbargo) {
      this.updateStatusErrorEmbargo(false);
    }
  }

  // insurance types
  listInsurance: any = [{
    name: "",
    value: "",
  }];
  async getInsurancesTypeDelivery() {
    await BookingController.getInsuranceTypesDelivery({
      insuranceConfig: 2
    });

    this.listInsurance = BookingController.insuranceTypeDelivery.data.map((e: InsuranceTypeDeliveryData) => {
      return {
        name: e.name,
        value: e.value,
        status: e.status,
        cost: e.cost,
        commissionPos: e.commissionPos
      }
    })
  }

  onOpenSelectInsurance() {
    this.isOpenSelectInsurance = true;
  }

  onCloseSelectInsurance() {
    this.isOpenSelectInsurance = false;
  }

  onSelectStatusInsurance(name: string, value: string) {
    this.manualBooking.insurance = value;
    this.insuranceForClients = value;

    const insurance = this.listInsurance.find(
      (item: any) => item.value == value
    );
    this.error.insurance = insurance?.status === "Inactive";
  }

  get titleErrorspesification() {
    return BookingController.titleErrorspesification;
  }

  closeModalError() {
    ShipmentBookingController.setError(false);
    if (this.isErrorEmbargo) {
      this.updateStatusErrorEmbargo(true);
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
  setNameCustomer(search: string, type: string) {
    if (type === "senders") {
      BookingController.setNameSender(search); // set payload even if not choosing
    }
    if (type === "receivers") {
      BookingController.setNameReceiver(search); // set payload even if not choosing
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
      BookingController.setNameSender(search); // set payload even if not choosing
    }
    if (type === "receivers") {
      BookingController.setNameReceiver(search); // set payload even if not choosing
    }
  }
  fetchCustomer = debounce((search: string) => {
    BookingController.getCustomerList({ search: search, cache: true });
  }, 1000);
  get isLoadingCustomer() {
    return BookingController.isLoadingCustomer;
  }
  onChooseSenders(item: any) {
    if (!item) {
      return false;
    }
    item = {
      ...item,
      customerPhoneCode: codePhoneCountry(item.customerPhoneNumber).code,
      customerPhoneflag: codePhoneCountry(item.customerPhoneNumber).flag,
      customerPhoneNumber: codePhoneCountry(item.customerPhoneNumber).number
    };
    BookingController.setDataSender(item);
    if (item.customerPhoneNumber.length < 5) {
      this.error.phoneCharMinimalSender = true;
    } else {
      this.error.phoneCharMinimalSender = false;
    }
    this.validatePhoneSender(item.customerPhoneNumber);
    let selectedPhoneCode = "";
    if (item.customerPhoneCode !== null && item.customerPhoneCode !== "") {
      selectedPhoneCode = item.customerPhoneCode.substring(1);
    }
    const phoneNumberWithCode = `${selectedPhoneCode}${item.customerPhoneNumber}`;
    this.checkFraudNumber(phoneNumberWithCode);
  }
  onChooseReceivers(item: any) {
    if (!item) {
      return false;
    }
    item = {
      ...item,
      customerPhoneCode: codePhoneCountry(item.customerPhoneNumber).code,
      customerPhoneflag: codePhoneCountry(item.customerPhoneNumber).flag,
      customerPhoneNumber: codePhoneCountry(item.customerPhoneNumber).number
    };
    BookingController.setDataReceiver(item);
    if (item.customerPhoneNumber.length < 5) {
      this.error.phoneCharMinimalReceiver = true;
    } else {
      this.error.phoneCharMinimalReceiver = false;
    }
    this.validatePhoneReceiver(item.customerPhoneNumber);
  }

  onSaveCustomer = debounce((event: any, type: string) => {
    if (!event.target.checked) {
      return;
    }
    if (type === "sender") {
      if (this.manualBooking.sender && this.manualBooking.phoneSender) {
        BookingController.addCustomer({
          name:
            typeof this.manualBooking.sender === "object"
              ? this.manualBooking.sender.customerName
              : this.manualBooking.sender,
          phone: `${this.manualBooking.phoneCodeSender.substring(1)}${
            this.manualBooking.phoneSender
          }`,
          address: this.manualBooking.addressSender
        });
      }
    } else if (type === "receiver") {
      if (this.manualBooking.receiver && this.manualBooking.phoneReceiver) {
        BookingController.addCustomer({
          name:
            typeof this.manualBooking.receiver === "object"
              ? this.manualBooking.receiver.customerName
              : this.manualBooking.receiver,
          phone: `${this.manualBooking.phoneCodeReceiver.substring(1)}${
            this.manualBooking.phoneReceiver
          }`,
          address: this.manualBooking.addressReceiver
        });
      }
    }
  }, 1000);

  get isLoadingSttManual() {
    return ManualSTTController.isLoading;
  }
  get accountRefId(): number {
    return AccountController.accountData.account_type_detail.id;
  }

  get isClientPartner(): boolean {
    return (
      this.manualBooking.sttManual &&
      this.manualBooking.sttManual.accountRefId !== this.accountRefId
    );
  }

  get origin() {
    const detail = LocationController.districtDetail;
    return {
      id: detail.id,
      name: `${detail.name}, ${detail.cityName}`,
      code: `${detail.code}`,
      cityCode: `${detail.cityCode}`
    };
  }

  // Destination City
  get errorDestinationCity() {
    return BookingController.errorDestination;
  }

  get isVendorNinjaDestination() {
    return BookingController.isVendorNinjaDestination;
  }

  setIsVendorNinjaDestination(val: boolean) {
    BookingController.setIsVendorNinjaDestination(val);
  }

  checkVendorDestinationDistrict() {
    const clientType =
      this.manualBooking.destinationCity?.type?.toLowerCase() === "vendor" ||
      this.manualBooking.destinationCity?.type?.toLowerCase() ===
        "vendor_lanjutan";
    const vendorCode =
      this.manualBooking.destinationCity?.vendor_code?.toLowerCase() ===
        "ninja" ||
      this.manualBooking.destinationCity?.vendor_code?.toLowerCase() === "nx" ||
      this.manualBooking.destinationCity?.vendor_code?.toLowerCase() === "pi";
    if (clientType && vendorCode && this.listKGs.length >= 1) {
      this.setIsVendorNinjaDestination(true);
    } else {
      this.setIsVendorNinjaDestination(false);
    }
    return this.isVendorNinjaDestination;
  }

  async handleErrorDestinationCity() {
    BookingController.setProductName("");
    BookingController.setErrorDestination(false);

    if (this.isErrorEmbargo) {
      this.updateStatusErrorEmbargo(false);
    }
    if (this.isVendorNinjaDestination) {
      this.setIsVendorNinjaDestination(false);
    }
    
    this.callZipCode();
    if (this.manualBooking.destinationCity) {
      this.loadUpsellingProduct();
    } else {
      this.resetProductUpselling();
    }
  }

  loadUpsellingProduct() {
    const renderPoster: any = this.$refs.renderPoster;
    renderPoster?.getPosterProduct(
      "",
      this.payload.originDistrict,
      this.payload.destinationDistrict,
      true,
      2311,
      "client"
    );
  }

  resetProductUpselling() {
    const renderPoster: any = this.$refs.renderPoster;
    renderPoster?.resetAllProduct();
  }

  async callZipCode() {
    if (this.manualBooking.destinationCity && this.manualBooking.productName === "INTERPACK") {
      const responseDistrictData = await LocationController.getDetailDistrict({
        id: this.manualBooking.destinationCity.id,
        notSaveDetail: true
      });
      this.postalCodeDestinationOptions = responseDistrictData.originListZipCode.map((item: any) => {
        return {
          id: item,
          name: item
        }
      });
    }
  }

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

  get disableSaveSender() {
    return (
      !this.manualBooking.sender ||
      !this.manualBooking.phoneSender ||
      !this.manualBooking.addressSender ||
      this.error.phoneSender
    );
  }

  get disableSaveReceiver() {
    return (
      !this.manualBooking.receiver ||
      !this.manualBooking.phoneReceiver ||
      !this.manualBooking.addressReceiver ||
      this.error.phoneReceiver
    );
  }

  get accountRefAndCommodity() {
    return {
      accountRefId: this.manualBooking.sttManual.id,
      commodityId: this.manualBooking.commodityCode.id
    };
  }

  get openSave() {
    return ShipmentBookingController.showModalShipmentBooking;
  }

  booking() {
    this.isSubmit = true;
    ShipmentBookingController.addShipmentBooking(this.payload);
  }

  closeModalBooking() {
    ShipmentBookingController.setShowModalShipmentBooking(false);
  }

  onOpenSuccess() {
    ShipmentBookingController.setShowModalSuccess(true);
  }

  get openSuccess() {
    return ShipmentBookingController.showModalSuccess;
  }

  get messageSuccess() {
    return ShipmentBookingController.messageSuccess;
  }

  onCloseSuccess() {
    ShipmentBookingController.setShowModalSuccess(false);
    BookingController.setGuardBookingSubmit(false);
    this.setAddNewDestination(false);
    this.$emit("successBooking", "addBooking");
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

  // Validation
  get isMaxAddKgs() {
    return this.listKGs.length < 15;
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

  get validateTotalGrossWeight(): boolean {
    const total = Number(this.totalGrossWeight.replace(",", "."));
    return total > maxKg;
  }

  get validateTotalVolumeWeight(): boolean {
    let total = 0;
    this.listKGs.forEach((e: any) => (total += Number(e.volumeWeight)));
    return total > maxKg;
  }

  get allowToAddMoreKoliVolume(): boolean {
    return this.validateTotalVolumeWeight;
  }

  get allowToAddMoreKoli(): boolean {
    return this.validateTotalGrossWeight;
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

  // clients
  filterClients = debounce((search: string) => {
    if (
      this.getAccount.accountType === "partner" ||
      this.getAccount.accountType === "internal"
    ) {
      PartnerController.getClientNamePOS({
        search: search,
        page: 1,
        limit: 10,
        isBranch: true,
        isApiCbp: false,
        packageType: "",
        cityCode: "",
        isDirectory: false
      });
    }
  }, 250);

  get clients() {
    if (
      this.getAccount.accountType === "partner" ||
      this.getAccount.accountType === "internal"
    ) {
      return PartnerController.clientDataNamePOS.data.map((e: any) => ({
        id: e.clientId,
        name: e.clientName,
        status: e.clientStatus,
        isDO: e.clientIsDO,
        isCOD: e.clientIsCOD
      }));
    }

    return [];
  }

  get isLoadingClients() {
    return PartnerController.loadingClientsNamePOS;
  }

  isErrorClient = false;
  isClientDO = true;
  statusCODClient = false;
  isClientCOD = true;
  getClientStatus(obj: any) {
    if (obj.status) {
      this.isErrorClient = true;
      this.isClientDO = true;
      this.isClientCOD = true;
      this.manualBooking.isCOD = false;
      this.statusCODClient = true;
      this.manualBooking.sttManual = "";
    } else {
      this.statusCODClient = obj.isDO;
      this.isErrorClient = false;

      if (obj.isDO) {
        this.isClientDO = obj.isDO;
        this.manualBooking.sttManual = "";
      } else {
        if (!this.isProductSelected) {
          this.isClientDO = obj.isDO;
          this.manualBooking.sttManual = "";
        } else {
          this.isClientDO = obj.isDO;
        }
      }

      if (obj.isCOD) {
        this.isClientCOD = false;
      } else {
        this.isClientCOD = true;
        this.manualBooking.isCOD = false;
      }
    }
  }

  // origin city
  get originCityList() {
    return LocationController.districtData.districtData
      .filter(key => key.status.toLowerCase() === "active")
      .map(e => ({
        id: e.id,
        name: `${e.name}, ${e.cityName}`,
        code: `${e.code}`,
        cityCode: `${e.cityCode}`,
        status: e.status
      }));
  }

  get isLoadingOriginCity() {
    return LocationController.isLoadingDistrict;
  }

  statusGoodForClients = "ecommerce";
  get statusGoodValueForclients() {
    this.manualBooking.statusGoods = this.statusGoodForClients;
    return this.statusGoodForClients;
  }

  set statusGoodValueForclients(value: string) {
    this.statusGoodForClients = value;
  }

  defaultInsuranceTypeForClients = "free";
  get insuranceAsDefault() {
    this.manualBooking.insurance = this.insuranceForClients;
    return this.insuranceForClients;
  }

  set insuranceForClients(value: string) {
    this.defaultInsuranceTypeForClients = value;
  }
  get insuranceForClients() {
    return this.defaultInsuranceTypeForClients;
  }

  get checkIsDO() {
    return !(this.isClientDO && !this.payload.referenceExternal);
  }

  get checkIsOrigincityFilled() {
    if (this.getAccount.accountType === "partner" && !this.payload.originCity) {
      return false;
    } else
      return !(
        this.getAccount.accountType === "internal" &&
        !this.manualBooking.originCity
      );
  }

  getClientID = debounce(() => {
    if (this.getAccount.accountType === "client") {
      ClientManagementController.getDetail(this.getAccount.accountClientId);
    }
  }, 250);

  get detailClientID() {
    return ClientManagementController.detailClientManagement;
  }

  errorCaptionSttManual = "";
  get isDisabledSttManual() {
    if (this.formType === "client") {
      return (
        this.isClientDO ||
        this.manualBooking.productName === "" ||
        this.manualBooking.clientName === ""
      );
    }
    return this.getAccount.accountType === "client"
      ? this.isDO || this.manualBooking.productName === ""
      : false;
  }
  validateSttManual = debounce(async (value: string) => {
    if (value === "") {
      this.errorCaptionSttManual = "";
      this.error.sttManual = false;
      return;
    }
    const result = await BookingController.validateSttManual({
      clientId: this.getValidateSttManual,
      sttManual: value,
      bookingType:
        router.currentRoute.value.meta.formType === "manual" &&
        this.getAccount.accountType === "partner"
          ? "pos"
          : "client",
      productType: this.manualBooking.productName
    });
    this.error.sttManual = !result.isAllowBooking;
    this.errorCaptionSttManual = result.errorMessage;
  }, 500);

  get getValidateSttManual() {
    if (router.currentRoute.value.meta.formType === "client") {
      return this.manualBooking.clientName.id;
    } else if (this.getAccount.accountType === "client") {
      return this.getAccount.accountClientId;
    } else {
      return "";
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
            shipmentId: "",
            phoneSender: phoneSender.length > 3 ? phoneSender : "",
            phoneReceiver: phoneReceiver.length > 3 ? phoneReceiver : ""
          });
        }
      },
      100
    );
    return requestErrorMessage(sender, receiver);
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
    this.onSetDisableDimension(value, index)
    if (this.isErrorEmbargo) {
      this.updateStatusErrorEmbargo(false);
    }
  }

  get isShipperAndConsigneeAddressIdentical() {
    if (
      !this.manualBooking.addressSender ||
      !this.manualBooking.addressReceiver
    ) {
      return false;
    }
    return (
      this.manualBooking.addressSender.toLowerCase() ===
      this.manualBooking.addressReceiver.toLowerCase()
    );
  }

  get isFtzRequiredForm() {
    if (this.isFtzAccount) {
      return !!(
        (this.manualBooking.statusGoods || this.statusGoodValueForclients) &&
        this.manualBooking.piecePerPack &&
        this.manualBooking.nextCommodity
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
    if (this.manualBooking.insurance === "free") {
      return this.payload.estimationPrice >= 0 || !this.payload.estimationPrice;
    } else {
      return !(
        this.payload.estimationPrice <= 0 || !this.payload.estimationPrice
      );
    }
  }

  get isShipmentInsuranceEnable() {
    return SHIPMENT_ID_FAVOURITE.includes(this.props.shipmentId.substr(0, 2));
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
      !this.payload.productName && this.currentFieldIndex > 0,
      !this.payload.referenceExternal && this.currentFieldIndex > 1, // unused
      !this.payload.sender && this.currentFieldIndex > 2,
      !this.payload.receiver && this.currentFieldIndex > 3,
      !this.manualBooking.phoneSender && this.currentFieldIndex > 4,
      !this.manualBooking.phoneReceiver && this.currentFieldIndex > 5,
      !this.payload.addressSender && this.currentFieldIndex > 6,
      !this.payload.addressReceiver && this.currentFieldIndex > 7,
      !this.manualBooking.originCity?.code &&
        this.getAccount.accountType === "internal" &&
        this.currentFieldIndex > 8,
      !this.payload.destinationDistrict && this.currentFieldIndex > 9,
      !this.payload.commodityCode && this.currentFieldIndex > 10
    ];
  }

  get errorMandatoryDetailGood() {
    return [
      !this.payload.statusGoods &&
        this.isFtzAccount &&
        this.currentFieldIndex > 11,
      !this.payload.insurance && this.currentFieldIndex > 12,
      !this.payload.estimationPrice &&
        this.insuranceAsDefault !== "free" &&
        this.currentFieldIndex > 13,
      !this.payload.sttGrossWeight && this.currentFieldIndex > 14,
      !this.payload.sttChargeableWeight && this.currentFieldIndex > 15,
      !this.payload.sttPiecePerPack &&
        this.isFtzAccount &&
        this.currentFieldIndex > 16,
      !this.payload.sttNextCommodity &&
        this.isFtzAccount &&
        this.currentFieldIndex > 17
    ];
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
      if (
        !this.isSubmit &&
        !this.openSuccess &&
        !MainAppController.loadingModal
      ) {
        this.booking();
        return;
      }
    }
  }

  get isErrorPhoneNumber() {
    return (
      this.phoneNumberErrorSender.error || this.phoneNumberErrorReceiver.error
    );
  }

  get isDisabledButton() {
    return (
      !this.isFormValid ||
      this.isErrorCommodity ||
      this.isShipperAndConsigneeAddressIdentical ||
      this.isErrorPhoneNumber
    );
  }

  replaceNewLine(value: string) {
    return removeNewLineWhitespace(value, " ");
  }

  // sender
  get errorPhoneSender() {
    return {
      errorPhone: this.error.phoneSender,
      errorMandatory: this.errorMandatory[4],
      errorPhoneLabel: this.errorPhoneShipper,
      errorPhoneCode: this.error.phoneCodeSender,
      phoneCharMinimal: this.error.phoneCharMinimalSender
    };
  }

  setErrorPhoneSender(val: any) {
    this.error.phoneSender = !/^\d+$/.test(val);
  }

  setErrorPhoneCodeSender(status: boolean) {
    this.error.phoneCodeSender = status;
  }

  setErrorCharMinimalSender(status: boolean) {
    this.error.phoneCharMinimalSender = status;
  }

  setPhoneCodeSender(val: string) {
    BookingController.setPhoneCodeSender(val);
  }

  setPhoneFlagSender(val: string) {
    BookingController.setPhoneFlagSender(val);
  }

  // receiver
  get errorPhoneReceiver() {
    return {
      errorPhone: this.error.phoneReceiver,
      errorMandatory: this.errorMandatory[5],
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

  phoneNumberErrorSender = {
    success: false,
    error: false,
    message: ""
  };

  phoneNumberErrorReceiver = {
    success: false,
    error: false,
    message: ""
  };

  setPhoneNumber(val: string, type: "sender" | "receiver") {
    let selectedPhoneCode = "";
    if (this.manualBooking.phoneCodeSender) {
      selectedPhoneCode = this.manualBooking.phoneCodeSender.substring(1);
    }
    const phoneNumberWithCode = `${selectedPhoneCode}${val}`;
    const validationResult = ValidateInputPhoneNumber(phoneNumberWithCode);

    if (type === "sender") {
      this.phoneNumberErrorSender = validationResult;
      this.checkFraudNumber(phoneNumberWithCode);
      BookingController.setPhoneSender(val);
    } else {
      this.phoneNumberErrorReceiver = validationResult;
      BookingController.setPhoneReceiver(val);
    }
  }

  setPhoneSender(val: string) {
    this.setPhoneNumber(val, "sender");
  }

  setPhoneReceiver(val: string) {
    this.setPhoneNumber(val, "receiver");
  }

  setPhoneCodeReceiver(val: string) {
    BookingController.setPhoneCodeReceiver(val);
  }

  setPhoneFlagReceiver(val: string) {
    BookingController.setPhoneFlagReceiver(val);
  }

  // postal code
  postalCodeDestinationOptions: any[] = [];
  setPostalCodeDestination(value: string) {
    if (value) {
      this.manualBooking.postalCodeDestination = {
        id: value,
        name: value
      };
      return;
    }
    this.manualBooking.postalCodeDestination = value;
  }
  get isValidPostalCodeDestination() {
    if (this.isPostalCodeFieldShow) {
      return !!this.manualBooking.postalCodeDestination?.id;
    }
    return true;
  }
  get isPostalCodeFieldShow() {
    return this.manualBooking.productName === "INTERPACK";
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

  estimateSla = {
    slaMin: 0,
    slaMax: 0,
    transport: ""
  };
  get isShowWarningSla() {
    return this.estimateSla.slaMin >= 7;
  }

  get errorProduct() {
    if (!this.errorDestintaionProductUpselling) {
      if (this.errorMandatory[0]) {
        return "Produk pengiriman wajib dipilih";
      }

      if (this.errorEmbargo.productType) {
        return "Kota tujuan pengiriman masih berstatus Embargo" 
      }
    }

    return "";
  }

  errorDestintaionProductUpselling = false;
  setErrorDestintaionProductUpselling(status: boolean) {
    this.errorDestintaionProductUpselling = status;
    BookingController.setErrorDestination(status);
  }

  get configDisableDimension() {
    return prefixDisableDimension(this.props.shipmentId);
  }

  onSetDisableDimension(value: string, index: number) {
    const isDisable = this.configDisableDimension && Number(value?.replaceAll(",", ".")) < MAX_WEIGHT_SHIPMENT;
    if (this.listKGs[index]) {
      this.listKGs[index].isDimensionDisabled = isDisable;
    }
    
    if (isDisable && this.listKGs[index]) {
      const defaultDimension = {
        length: 10,
        width: 10,
        height: 10
      }
      this.listKGs[index].dimension = defaultDimension;
      this.calculationVolumeWeight(index);
    }
  }

  deliveryFeeType = "non-cod";
  get deliveryFeeTypes() {
    if (FlagsMedusa.cod_dfod_pos_favorite.isEnabled()) {
      return [
        { name: "Non COD", value: "non-cod", disabled: false, logo: "" },
        { name: "Cash On Delivery", value: "cod", disabled: this.codStatusDisabled || this.isDisableFraudNumber, logo: "cod-logo" },
        { name: "Delivery Fee on Delivery", value: "dfod", disabled: this.dfodStatusDisabled || this.isDisableFraudNumber, logo: "dfod-logo" },
      ];
    }

    return [];
  }

  requestData: ApiRequestList = new ApiRequestList();
  listDataConfigurationCOD: ResponsePayloadV2 = new ResponsePayloadV2();
  isEligibleCOD = false;
  isEligibleDFOD = false;
  isInsurance = false;
  listCodActive = [] as any;
  listDfodActive = [] as any;
  listCcoProductType = [] as any;
  listDfodProductType = [] as any;
  async fetchListConfigurationCOD() {
    this.listDataConfigurationCOD.loading = true;
    try {
      this.listDataConfigurationCOD = await CodConfigurationController.getList(
        new ApiRequestList({
          page: this.listDataConfigurationCOD.pagination.page,
          limit: this.listDataConfigurationCOD.pagination.limit,
          status: this.requestData.statusData.value
        })
      );
      // cod
      this.listCodActive = this.listDataConfigurationCOD.data.filter(
        (item: any) => item.ccoName === "COD CA RETAIL"
      );
      this.codStatusRetail();

      // dfod
      this.listDfodActive = this.listDataConfigurationCOD.data.filter(
        (item: any) => item.ccoName === "DFOD CA"
      );
      this.dfodStatusRetail();
    } catch (err) {
      this.listDataConfigurationCOD.message = parsingErrorResponse(err).type;
    } finally {
      this.listDataConfigurationCOD.loading = false;
    }
  }

  codStatusRetail() {
    if (this.listCodActive[0]?.ccoStatus === "active") {
      this.isEligibleCOD = true;
      this.listCcoProductType = this.listCodActive[0].ccoProductType.split(",");
    } else {
      this.isEligibleCOD = false;
    }
  }

  dfodStatusRetail() {
    if (this.listDfodActive[0]?.ccoStatus === "active") {
      this.isEligibleDFOD = true;
      this.listDfodProductType = this.listDfodActive[0].ccoProductType.split(",");
    } else {
      this.isEligibleDFOD = false;
    }
  }

  codStatusDisabled = false;
  codStatus() {
    const isCodDestination = this.manualBooking.destinationCity?.isCod === "yes";
    let result = false;
    if (this.isEligibleCOD) {
      if (!this.listCcoProductType.includes(this.manualBooking.productName)) {
        this.manualBooking.isCOD = false;
        this.checkIsInsurance();
      }
      
      result = this.listCcoProductType.includes(this.manualBooking.productName);
    } else {
      result = false;
    }

    if (!result || !isCodDestination) {
      this.codStatusDisabled = true;
    } else{
      this.codStatusDisabled = false;
    }

    return result;
  }

  dfodStatusDisabled = false;
  dfodStatus() {
    const isDfodDestination = this.manualBooking.destinationCity?.isCod === "yes";
    let result = false;
    if (this.isEligibleDFOD) {
      if (!this.listDfodProductType.includes(this.manualBooking.productName)) {
        this.manualBooking.isDFOD = false;
        this.checkIsInsurance();
      }

      result = this.listDfodProductType.includes(this.manualBooking.productName)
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

  get disableInsuranceCOD() {
    return this.listCodActive[0]?.ccoIsInsurance && this.deliveryFeeType === "cod";
  }

  get disableInsuranceDFOD() {
    return this.listDfodActive[0]?.ccoIsInsurance && this.deliveryFeeType === "dfod";
  }

  disabledInsurance = false;
  checkIsInsurance() {
    const formatedPrice = this.manualBooking.estimationPrice.replaceAll(
      ".",
      ""
    );
    if (this.disableInsuranceDFOD || this.disableInsuranceCOD) {
      this.disabledInsurance = true;
      this.manualBooking.insurance = "free";
      this.insuranceForClients = "free";
    } else {
      this.disabledInsurance = Number(formatedPrice) >= 5000000;
    }
  }

  onChangeDeliveryFeeType(value: string) {
    this.processErrorEstimationPrice(this.manualBooking.estimationPrice);
    this.automaticSetCheckbox(this.manualBooking.estimationPrice);
    this.deliveryFeeType = value;
    this.changeCod(value);
    this.changeDfod(value);
    this.checkIsInsurance();
  }

  changeCod(value: string) {
    if (value === "cod") {
      BookingController.setCOD(true)
    } else {
      BookingController.setCOD(false);
    }
  }

  changeDfod(value: string) {
    if (value === "dfod") {
      BookingController.setDfod(true)
    } else {
      BookingController.setDfod(false);
    }
  }

  fullFilledCOD(event: any) {
    if (this.codStatus()) {
      this.manualBooking.codAmount = event;
    }

    this.processErrorEstimationPrice(event);
    this.automaticSetCheckbox(event);
  }

  checkAndDisableInsurance() {
    this.setValueInsurance({
      value: "basic"
    });
    this.disabledInsurance = true;
  }

  setValueInsurance(param: Price) {
    this.manualBooking.insurance = param.value;
    this.insuranceForClients = param.value;
  }

  automaticSetCheckbox(val: any) {
    const formatedPrice = val.replaceAll(".", "");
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
          this.setValueInsurance({
            value: "free"
          });
        },
        cod: () => {
          this.disabledInsurance = this.disableInsuranceCOD;
          this.setValueInsurance({
            value: "free"
          });
        },
        dfod: () => {
          this.disabledInsurance = this.disableInsuranceDFOD;
          this.setValueInsurance({
            value: "free"
          });
        }
      };

      condition[this.deliveryFeeType]();
    }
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
    this.validateMainEstimationPrice(estimation, isCodValidate, isDfodValidate);
   }
  }

  validateMainEstimationPrice(estimation: number, isCodValidate: boolean, isDfodValidate: boolean) {
    this.minPriceZero();
    this.maxPriceZero();

    const label = isCodValidate ? "COD" : "DFOD";
    const subLabelMinPrice = isCodValidate ? this.listCodActive[0]?.ccoMinPrice : this.listDfodActive[0]?.ccoMinPrice;
    const subLabelMaxPrice = isCodValidate ? this.listCodActive[0]?.ccoMaxPrice : this.listDfodActive[0]?.ccoMaxPrice;
    const validate = {
      codValidate: isCodValidate, 
      dfodValidate: isDfodValidate
    }
    const subLabel = {
      minPrice: subLabelMinPrice, 
      maxPrice: subLabelMaxPrice
    }

    this.conditionalValidationEstimationPrice(
      estimation, 
      validate, 
      subLabel,
      label
    );
  }

  minPriceZero() {
    if (this.listCodActive[0]?.ccoMinPrice === 0 || this.listDfodActive[0]?.ccoMinPrice === 0) {
      return;
    }
  }

  maxPriceZero() {
    if (this.listCodActive[0]?.ccoMaxPrice === 0 || this.listDfodActive[0]?.ccoMaxPrice === 0) {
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

  validateEstimationPriceIsFalse(
    estimation: number, 
    validate: any
  ) {
    if (
      this.estimationCompareMinAndMaxPrice(estimation, this.listCodActive[0]?.ccoMinPrice, this.listCodActive[0]?.ccoMaxPrice, validate.codValidate) ||
      this.estimationCompareMinAndMaxPrice(estimation, this.listDfodActive[0]?.ccoMinPrice, this.listDfodActive[0]?.ccoMaxPrice, validate.dfodValidate)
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
      this.estimationLessThanPrice(estimation, this.listCodActive[0]?.ccoMinPrice, validate.codValidate) || 
      this.estimationLessThanPrice(estimation, this.listDfodActive[0]?.ccoMinPrice, validate.dfodValidate)
    ) { 
      this.errMsgPrice = `Minimal Harga Barang ${label} ${formatPriceWithoutCurrency(subLabel.minPrice)}`;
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
      this.estimationMoreThanPrice(estimation, this.listCodActive[0]?.ccoMaxPrice, validate.codValidate) ||
      this.estimationMoreThanPrice(estimation, this.listDfodActive[0]?.ccoMaxPrice, validate.dfodValidate)
    ) {
      this.errMsgPrice = `Maximal Harga Barang ${label} ${formatPriceWithoutCurrency(subLabel.maxPrice)}`;
      this.errorEstimationPrice = true;
    }
  }

  estimationLessThanPrice(estimasi: number, price: number, validate: boolean) {
    return estimasi < price && validate;
  }

  estimationMoreThanPrice(estimasi: number, price: number, validate: boolean) {
    return estimasi > price && validate;
  }

  estimationCompareMinAndMaxPrice(estimasi: number, minPrice: number, maxPrice: number, validate: boolean) {
    return estimasi >= minPrice && estimasi <= maxPrice && validate;
  }

  get cityForWoodPacking() {
    return this.origin.cityCode || this.manualBooking.originCity.cityCode;
  }

  get woodpackingAccess() {
    return FlagsMedusa.permission_woodpacking_shipment.isEnabled();
  }

  async callHeavyWeightSurcharge(id: number) {
    if (this.manualBooking.productName && this.manualBooking.commodityCode.code) {
      await HeavyWeightSurchargeController.getDetailMinimumHeavyWeightSurcharge({
        id: id,
        product: this.manualBooking.productName,
        commodity: this.manualBooking.commodityCode.code
      })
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
      this.callHeavyWeightSurcharge(2);
    }
  }

  get minimumHeavyWeightSurcharge() {
    return HeavyWeightSurchargeController.heavyWeightMinimum;
  }

  setValidateHWS() {
    const GW = String(this.listKGs[0].grossWeight).replace(",", ".")
    
    const grossWeight = +GW;
    this.listKGs[0].warningHwsSingle = this.listKGs.length === 1 
      && this.minimumHeavyWeightSurcharge.minimumExist 
      && (grossWeight >= this.minimumHeavyWeightSurcharge.heavyWeightMinimum);

    this.listKGs.forEach((key: any, index: number) => {
        const GW = String(key.grossWeight).replace(",", ".");
        this.listKGs[index].isErrorHws = (+GW >= this.minimumHeavyWeightSurcharge.heavyWeightMinimum) 
          && this.listKGs.length > 1 
          && this.minimumHeavyWeightSurcharge.minimumExist;
    })
  }

  get disableSubmitForHWS() {
    const hwsError = this.listKGs.filter((item: any) => item.isErrorHws)
    return this.listKGs.length > 1 && this.minimumHeavyWeightSurcharge.minimumExist && hwsError.length > 0;
  }

  get disableAddPiecesHws() {
    const hwsError = this.listKGs.filter((item: any) => item.isErrorHws || item.warningHwsSingle)
    return hwsError.length > 0;
  }

  async setHwsCommodity() {
    await this.getMinimumHeavyWeight();
    this.setValidateHWS();
  }

  get fraudError() {
    return fraudError;
  }

  get isDisableFraudNumber() {
    return fraudError().isBlacklist || fraudError().isPhoneNumberFraudLimited;
  }

  checkFraudNumber = debounce(async (val: any) => {
    if (this.phoneNumberErrorSender.error) {
      return;
    }

    // reset state before hit API
    BookingController.setPhoneCheckerData(new ResponsePhoneChecker());

    // Hit API fraud number
    await BookingController.phoneChecker(val);

    if (fraudError().isBlacklist || fraudError().isPhoneNumberFraudLimited) {
      this.manualBooking.isCOD = false;
      this.manualBooking.isDFOD = false;
    }
  }, 1000);

  toggleTooltip(event: any) {
    const refs: any = this.$refs;
    refs["opTooltip"].toggle(event);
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
</style>