<template>
  <ModalForm
    v-if="modelValue"
    :title="`Ubah Detail ${clientType} Client`"
    :onClose="onClose"
    :onSubmit="openModalSave"
    isBackgroundFooter
    modalWidth="w-6/12"
    :isDisabled="!isFormValid"
  >
    <template #content>
      <div class="ml-4 space-y-5 py-5 mb-4">
        <Title class="capitalize" :label="`Detail ${clientType} Client`" />
        <div class="flex flex-row justify-between gap-x-8 w-full mt-4">
          <DataWrapper
            :label="`Nama ${clientType} Client`"
            :class="`${clientType === 'induk' ? 'w-1/2' : 'w-full'} capitalize`"
            asterisk
          >
            <lp-input
              type="text"
              v-model="detailClient.clientName"
              placeholder="Masukan nama Client"
              @change="fullFilledCodReceiver"
            >
            </lp-input>
          </DataWrapper>
          <DataWrapper
            v-if="clientType === 'induk'"
            class="w-1/2"
            label="Kategori Client"
          >
            <Select
              :onOpenSelect="onOpenSelectClientCategory"
              :onCloseSelect="onCloseSelectClientCategory"
              :isOpenMenu="isOpenClientCategory"
              :value="detailClient.clientCategory"
              :onChooseSelect="onChooseSelectClientCategory"
              :dataSelect="clientCategoryList"
              class="w-full whitespace-no-wrap my-2 z-10"
            />
          </DataWrapper>
        </div>
        <div
          class="flex justify-between gap-x-8 w-full"
          v-if="clientType === 'induk'"
        >
          <DataWrapper label="Company Size" class="w-1/2" asterisk>
            <Select
              :onOpenSelect="onOpenSelectCompanySize"
              :onCloseSelect="onCloseSelectCompanySize"
              :isOpenMenu="isOpenCompanySize"
              :value="detailClient.clientCompanySize"
              :onChooseSelect="onSelectCompanySize"
              :dataSelect="companySizeList"
              class="w-full whitespace-no-wrap my-2"
            />
          </DataWrapper>
          <div class="w-1/2" />
        </div>
        <DataWrapper label="Alamat" class="w-full mt-4" asterisk>
          <lp-input
            type="textarea"
            v-model="detailClient.clientAddress"
            placeholder="Masukan alamat Client"
            @change="fullFilledCodAddressReceiver"
          />
        </DataWrapper>
        <div class="flex justify-between gap-x-8 w-full mt-4">
          <DataWrapper label="Kecamatan, Kota" class="w-6/12">
            <SelectSearch
              :isDisabled="clientType === 'cabang'"
              class="my-1"
              @filter="fetchDistrictList"
              :isLoading="loadingDistrictList"
              @change="filterPOS('')"
              :options="districtList"
              keyName="name"
              keyValue="id"
              placeholder="Ketik atau pilih lokasi"
              v-model="detailClient.clientDistrict"
            />
          </DataWrapper>
          <div class="w-6/12" />
        </div>
        <div class="flex justify-between gap-x-8 w-full mt-4">
          <DataWrapper label="Email" class="w-6/12" asterisk>
            <lp-input
              v-model="detailClient.clientEmail"
              type="email"
              :error="error.email"
              @change="validateEmail"
              errorCaption="Masukan Email dengan benar"
              placeholder="e.g email@gmail.com"
            />
          </DataWrapper>
          <DataWrapper label="No. Telepon" class="w-6/12" asterisk>
            <lp-input
              prefix="+62"
              :format="formatNumber"
              :debounce="500"
              :error="error.phone"
              @change="validatePhone"
              v-model="detailClient.clientPhone"
              errorCaption="Masukan No. Telepon dengan benar"
              maxLength="15"
              placeholder="81119600999"
            />
          </DataWrapper>
        </div>
        <TaxSection
          v-if="clientType === 'induk'"
          :form="detailClient.clientTax"
          :error="error"
          type="edit"
          styleWrapper="w-full"
        />
        <div class="flex gap-x-8 w-full" v-else>
          <DataWrapper label="No. Registrasi Pajak (NPWP)" class="w-6/12 my-4">
            <lp-input
              :format="formatted"
              @change="validateTaxNumber"
              :error="error.taxNumber"
              errorCaption="Masukan No. Registrasi Pajak (NPWP) dengan benar"
              v-model="detailClient.clientTaxNumber"
              placeholder="00.000.000.0-000.000"
              maxLength="20"
              show-max-length
            />
          </DataWrapper>
        </div>
        <template v-if="clientType === 'cabang'">
          <div class="py-3">
            <div class="border-b-2"></div>
          </div>
          <div class="flex justify-between">
            <Title label="Konfigurasi retur" />
            <ToggleV2 
              @click="() => toggleReturnConfig()"
              :model-value="detailClient.isReturnConfig"
              :style-active="toggle-active"
            />
          </div>
          <DataWrapper label="Batas konfirmasi retur" optional v-if="detailClient.isReturnConfig">
            <LpInput
              v-model="detailClient.returnConfigLimit"
              placeholder="Batas konfirmasi retur"
              :max-length="3"
              suffix="hari"
            />
          </DataWrapper>
          <DataWrapper label="Alasan retur perlu dikonfirmasi" optional v-if="detailClient.isReturnConfig">
            <MultipleSelectSearch
              :options="reasonList"
              v-model="returnConfigReasonIds"
              modalTitle="Return Reason List"
              keyName="name"
              keyValue="value"
              placeholder="Pilih alasan"
              custom-display-all="Semua alasan"
              @filter="onSearchAddObject"
              class="py-2"
            />
          </DataWrapper>
          <div class="py-3">
            <div class="border-b-2"></div>
          </div>
          <Title label="Layanan Pengiriman" />
          <div class="text-gray-lp-500">
            Setiap barang yang dibooking oleh klien akan menyesuaikan dengan
            layanan yang telah dipilih.
          </div>
          <div class="w-full flex flex-row pt-5">
            <div class="p-field-checkbox relative mr-32 flex flex-row">
              <Checkbox
                id="clientIsCod"
                v-model="detailClient.clientIsCod"
                @change="()=> {!detailClient.clientIsCod ? detailClient.clientIsDfod = false : null}"
                :binary="true"
              />
              <label class="ml-2.5 text-12px xxl:text-14px cursor-pointer"
                >COD</label
              >
            </div>
            <div class="p-field-checkbox relative flex flex-row">
              <Checkbox
                id="clientDeliveryOrder"
                v-model="detailClient.clientIsDo"
                @click="detailClient.clientBranchDoPaymentType = ''"
                :binary="true"
              />
              <label class="ml-2.5 text-12px xxl:text-14px cursor-pointer"
                >Delivery Order</label
              >
            </div>
          </div>
        </template>
        <template v-if="detailClient.clientIsDo">
          <div class="py-3">
            <div class="border-b-2"></div>
          </div>
          <DetailDeliveryOrder :detailData="detailClient" isForm />
        </template>
        <template v-if="detailClient.clientIsCod && clientType === 'cabang'">
          <div class="py-3">
            <div class="border-b-2"></div>
          </div>
          <Title label="Pengembalian STT return" />
          <div
            class="flex w-full bg-gray-lp-200 p-4 pl-6 my-6 rounded-md text-black-lp-300"
          >
            <div class="w-full pt-2">
              <p>Sama dengan detail Cabang Klien</p>
            </div>
            <div class="w-2/12 pl-6">
              <div
                @click="() => autoFill()"
                :class="
                  `toggle-switch inline-block cursor-pointer ${
                    isFill ? 'toggle-active bg-red-lp-100' : 'bg-gray-lp-200'
                  }`
                "
              >
                <div class="toggle-knob bg-white inline-block"></div>
              </div>
            </div>
          </div>
          <Title label="Detail Penerima" />
          <DataWrapper label="Nama Penerima" class="w-full">
            <lp-input
              v-model="detailClient.clientCodReject.clientCodName"
              placeholder="Masukan nama penerima"
              :disabled="autoFillColumnDisabled"
            />
          </DataWrapper>
          <DataWrapper label="Alamat Penerima" class="w-full">
            <lp-input
              type="textarea"
              v-model="detailClient.clientCodReject.clientCodAddress"
              placeholder="Masukan alamat penerima"
              :disabled="autoFillColumnDisabled"
            />
          </DataWrapper>
          <div class="flex justify-between gap-x-8 w-full">
            <DataWrapper label="Kecamatan, Kota" class="w-6/12">
              <SelectSearch
                class="my-1"
                @filter="fetchDistrictList"
                :isLoading="loadingDistrictList"
                :options="districtList"
                :error="error.codRejdistrict"
                keyName="name"
                keyValue="id"
                placeholder="Ketik atau pilih lokasi"
                v-model="detailClient.clientCodReject.clientCodDistrict"
                :isDisabled="autoFillColumnDisabled"
              />
            </DataWrapper>
            <DataWrapper label="No. Telepon" class="w-6/12">
              <lp-input
                prefix="+62"
                :format="formatNumber"
                :debounce="500"
                v-model="detailClient.clientCodReject.clientCodPhone"
                @change="validateCodRejPhone"
                :error="error.codRejPhone"
                errorCaption="Masukan No. Telepon dengan benar"
                maxLength="12"
                placeholder="81119600999"
                :disabled="autoFillColumnDisabled"
              />
            </DataWrapper>
          </div>
        <div class="py-3">
          <div class="border-b-2"></div>
        </div>
        <!-- Section COD Type -->
          <Title label="Tipe COD" />
          <div v-if="isEnableCodOngkir">
          <div class="flex flex-row items-center gap-x-2">
            <img
              src="@/app/ui/assets/images/cod-logo.png"
              class="max-w-none w-16"
              alt="cod-logo"
            />
            <p class="text-14px font-medium">Cash on delivery</p>
          </div>
            <div
              class="flex flex-row bg-gray-lp-1200 p-4 rounded-md text-14px w-3/4 mt-3"
            >
              <lp-radio
                name="cod"
                :options="clientCodConfigAmountDataValue"
                :labels="clientCodConfigAmountDataName"
                v-model="detailClient.clientCodConfigAmount.value"
              />
            </div>
          </div>
          <!-- Section COD Type -->
        <div class="py-3">
          <div class="border-b-2"></div>
        </div>
          <div
            v-if="isEnableCodOngkir"
            class="p-field-checkbox mt-3 space-x-4 flex flex-row items-center"
          >
            <Checkbox
              id="cod"
              v-model="detailClient.clientIsDfod"
              @change="{}"
              :binary="true"
            />
            <img
              src="@/app/ui/assets/images/dfod-logo.png"
              class="max-w-none w-16"
              alt="cod-logo"
            />
            <label for="cod">Delivery fee on delivery</label>
          </div>
        <div class="py-3">
          <div class="border-b-2"></div>
        </div>
          <Title label="Biaya & persentase COD" class="pb-6"/>
          <div class="grid grid-cols-2 gap-8">
            <DataWrapper
              label="Biaya COD"
              icon="info"
              iconActive="info-red"
              tooltipDescription="Biaya COD akan dipotong dari jumlah Biaya COD."
            >
              <lp-input
                :format="formatFloat"
                v-model="detailClient.clientCodReject.clientCodCommission"
                :error="error.codRejCommision"
                @change="validateCodRejCommision"
                :errorCaption="errorCaptionCodRejCommision"
                placeholder="e.g 20"
                min="0"
                max="100"
                suffix="%"
              />
            </DataWrapper>
            <DataWrapper
              v-if="isEnableCodOngkir"
              label="Persentase Diskon COD"
              icon="info"
              iconActive="info-red"
              tooltipTitle="Info Persentase Diskon COD"
              :tooltipDescription="clientCodShipmentDiscountTootltipDescription"
            >
              <lp-input
                :format="formatFloat"
                v-model="detailClient.clientCodShipmentDiscount"
                :error="error.codShipmentDiscount"
                @change="validateCodShipmentDiscount"
                :errorCaption="errorCaptionCodShipmentDiscount"
                placeholder="Masukkan persentase diskon COD"
                min="0"
                max="30"
                suffix="%"
              />
            </DataWrapper>
            <DataWrapper
              v-if="isEnableCodBooking"
              label="Biaya PAD"
              class="w-6/12"
              icon="info"
              iconActive="info-red"
              tooltipDescription="Biaya PAD akan ditambahkan ke Biaya PAD"
            >
              <lp-input
                :format="formatFloat"
                v-model="detailClient.clientPadFee"
                :error="error.padCommision"
                @change="validatePadCommision"
                :errorCaption="errorCaptionPadCommision"
                placeholder="e.g 20"
                min="0"
                max="100"
                suffix="%"
              />
            </DataWrapper>
          </div>
        </template>
        <div class="py-3">
          <div class="border-b-2"></div>
        </div>
        <Title label="Informasi Kontak" />
        <div class="flex flex-row gap-x-8 w-full mt-4">
          <DataWrapper class="w-1/2" label="Nama">
            <lp-input
              v-model="detailClient.clientContact.clientContactName"
              placeholder="Masukan nama"
            />
          </DataWrapper>
          <DataWrapper class="w-1/2" label="Jabatan">
            <lp-input
              v-model="detailClient.clientContact.clientContactJobTitle"
              placeholder="Masukan jabatan"
            />
          </DataWrapper>
        </div>
        <div class="flex flex-row gap-x-8 w-full mt-4">
          <DataWrapper class="w-1/2" label="Email">
            <lp-input
              v-model="detailClient.clientContact.clientContactEmail"
              @change="validateContactEmail"
              errorCaption="Masukan format email dengan benar"
              :error="error.contactEmail"
              placeholder="e.g email@gmail.com"
            />
          </DataWrapper>
          <DataWrapper label="No. Telepon" class="w-1/2">
            <lp-input
              prefix="+62"
              :debounce="500"
              :format="formatNumber"
              v-model="detailClient.clientContact.clientContactPhone"
              :error="error.contactPhone"
              @change="validateContactPhone"
              errorCaption="Masukan No. Telepon dengan benar"
              maxLength="13"
              placeholder="81119600999"
            />
          </DataWrapper>
        </div>

        <template v-if="isClientParent">
          <div class="py-3">
            <div class="border-b-2"></div>
          </div>
          <Title label="Informasi Pembayaran" />
          <div class="flex flex-row gap-x-8 w-full mt-4">
            <DataWrapper class="w-1/2" label="Metode Pembayaran" asterisk>
              <CustomDropdown
                v-model="detailClient.clientPaymentMethod"
                :options="clientPaymentMethodData"
                placeholder="Pilih metode pembayaran"
                class="w-full custom-select mt-1.5"
                isCustomWidth
                :selectedItem="detailClient.clientPaymentMethod"
              />
            </DataWrapper>
          </div>
        </template>

        <template v-if="clientType === 'cabang'">
          <Title label="Detail Induk Client" />
          <div class="flex justify-between gap-x-8 w-full">
            <DataWrapper label="Nama Induk Client" class="w-6/12">
              <lp-input
                v-model="detailClient.clientParentName"
                type="Nama Induk Client"
                placeholder="Masukan atau pilih induk client"
                disabled
              />
            </DataWrapper>
            <DataWrapper
              label="Nama Partner POS"
              :optional="true"
              class="w-6/12"
            >
              <SelectSearch
                :options="posList"
                @filter="filterPOS"
                keyName="name"
                keyValue="id"
                placeholder="Masukan atau pilih POS"
                :modelValue="modelPartnerPos"
                @update:modelValue="onChangePartnerPos"
                :isLoading="isLoadingPOS"
                class="my-2"
              />
            </DataWrapper>
          </div>
          <div class="flex justify-between gap-x-8 w-full">
            <DataWrapper
              label="Komisi"
              class="w-6/12"
              :asterisk="commissionRequired"
            >
              <lp-input
                :format="formatFloat"
                v-model="
                  detailClient.clientPartner.clientPartnerCommissionAmount
                "
                :error="error.commission"
                @change="validateCommision"
                :errorCaption="errorCaptionCommision"
                placeholder="e.g 20"
                min="0"
                max="100"
                suffix="%"
                :disabled="commissionDisabled"
              />
            </DataWrapper>
            <DataWrapper
              label="Tipe Komisi"
              class="w-6/12"
              :asterisk="commissionRequired"
            >
              <Select
                :onOpenSelect="onOpenSelectCommissionType"
                :onCloseSelect="onCloseSelectCommissionType"
                :isOpenMenu="isOpenCommissionType"
                :onChooseSelect="onSelectCommissionType"
                :dataSelect="commisionTypes"
                :isDisabled="commissionDisabled"
                :value="
                  detailClient.clientPartner.clientPartnerQuantifierCommission
                "
                class="w-full whitespace-no-wrap my-2"
              />
            </DataWrapper>
          </div>
          <div class="flex justify-between gap-x-8 w-full">
            <DataWrapper
              label="Pembilang Komisi"
              class="w-6/12"
              :asterisk="commissionRequired"
            >
              <Select
                :onOpenSelect="onOpenSelectNumeratorCommission"
                :onCloseSelect="onCloseSelectNumeratorCommission"
                :isOpenMenu="isOpenNumeratorCommission"
                :onChooseSelect="onSelectNumeratorCommission"
                :dataSelect="numeratorCommissionList"
                :isDisabled="commissionDisabled"
                :value="
                  detailClient.clientPartner.clientPartnerNumeratorCommision
                "
                class="w-full whitespace-no-wrap my-2"
              />
            </DataWrapper>
            <div class="w-6/12" />
          </div>
        </template>
        <template v-if="clientType === 'induk'">
          <BillingSection
            :form="detailClient.clientBilling"
            :error="error"
            type="edit"
            styleWrapper="w-full pt-5"
          />
          <BankSection :isClearDefault="false" />
          <BankSettlementSection :isClearDefault="false" />
        </template>
      </div>
    </template>
  </ModalForm>

  <!-- Close when changed -->
  <Modal
    v-show="isEditTerminated"
    :onSubmit="handlerClose"
    :onClose="handlerCancelClose"
    title="Yakin Keluar Halaman ?"
    message="Anda belum selesai mengisi form. Permintaan tidak akan diproses jika Anda keluar dari halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Save data -->
  <Modal
    v-show="openSave()"
    :onSubmit="editClient"
    :onClose="closeModalSave"
    title="Konfirmasi Perubahan"
    :message="
      `Anda yakin akan menyimpan perubahan untuk Detail Client “${detailClient.clientName}” ?`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Success -->
  <Modal
    v-show="modalSuccess"
    :onSubmit="onCloseModalSuccess"
    title="Perubahan Disimpan"
    :message="`${messageSuccess}`"
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />

  <!-- Error Message Edit -->
  <ErrorMessage
    v-if="isErrorEdit"
    :errorType="errorCause"
    :onTryAgain="editClient"
    :onCancel="closeModalError"
    modal
  />

  <!-- error create failed document -->
  <Modal
    v-show="isErrorDocument"
    :onSubmit="goBack"
    title="Pembuatan Gagal !"
    :message="
      `Berkas Custom Rates salah atau tidak sesuai.\nSilahkan klik Ubah File untuk perbaiki.`
    "
    image="image-modal-failed"
    textSuccess="OK"
    class="px-8"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import convertPhoneNumber from "@/app/infrastructures/misc/common-library/ConvertPhoneNumber";
import formattedNPWP from "@/app/infrastructures/misc/common-library/FormattedNPWP";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import debounce from "lodash/debounce";
import CardSelector from "@/app/ui/components/card-selector/index.vue";
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import Checkbox from "primevue/checkbox";
import { PosController } from "@/app/ui/controllers/PosController";
import BankSection from "./bank-section.vue";
import ModalForm from "@/app/ui/components/modal-form/index.vue";
import { RequestListPartner } from "@/data/payload/api/PartnerApiRequest";
import TaxSection from "../../component/tax-section.vue";
import BillingSection from "../../component/billing-section.vue";
import BankSettlementSection from "../../component/bank-settlement-section.vue";
import { EditClientManagementBasicInformationRequest } from "@/data/payload/api/ClientManagementApiRequest";
import { startCase } from "lodash";
import convertArrayToString from "@/app/infrastructures/misc/common-library/ConvertArrayToString";
import formatDateNumber from "@/app/infrastructures/misc/common-library/FormatDateNumber";
import { OptionsClass } from "@/domain/entities/MainApp";
import {
  clientPaymentMethodData,
  clientCodConfigAmountData
} from "@/domain/entities/ClientRegistration";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import DetailDeliveryOrder from "@/app/ui/views/sales/clients/client-registration/detail/detail-delivery-order.vue";
import LpRadio from "@/app/ui/components/lp-radio/index.vue";
import ToggleV2 from "@/app/ui/components/toggle-v2/index.vue";
import { PodDexController } from "@/app/ui/controllers/PodDexController";

@Options({
  components: {
    DetailLayout,
    Title,
    Tooltip,
    ModalForm,
    CardSelector,
    UploadFile,
    Checkbox,
    BankSection,
    TaxSection,
    BillingSection,
    BankSettlementSection,
    DetailDeliveryOrder,
    LpRadio,
    ToggleV2,
  },
  emits: ["update:modelValue"],
  props: {
    modelValue: {
      required: true
    }
  },
  watch: {
    "checkIds": {
      handler(val) {
        const ids = this.detailClient.returnConfigReasonIds.split(",").map((item:string) => item)
        this.returnConfigReasonIds = val[0].filter((item:{ name: string, value: string }) => ids.includes(item.value.toString()))
      },
    }
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.modalSuccess && !this.isErrorDocument) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      ClientRegistrationController.setErrorDocument(false);
      ClientRegistrationController.setOpenModalSuccess(false);
      next();
    }
  }
})
export default class ModalEditDetail extends Vue {
  get isEnableCodBooking() {
    return FlagsMedusa.config_new_cod_booking_enable.isEnabled();
  }
  get isEnableCodOngkir() {
    return FlagsMedusa.config_cod_ongkir_enable.isEnabled();
  }
  onClose() {
    this.isEditTerminated = true;
  }
  isValidated = true;
  toolTipDiscount = false;
  isEditTerminated = false;
  newPath = "";
  answer = false;
  archiveFile: any = "";

  get clientType() {
    if (this.detailClient.clientType === "Client Induk") {
      return "induk";
    }
    return "cabang";
  }

  error = {
    companyName: false,
    email: false,
    phone: false,
    address: false,
    taxNumber: false,
    versionBasic: false,
    discount: false,
    priceRateStartDate: false,
    priceRateEndDate: false,
    versionName: false,
    archiveFile: false,
    accountBankNo: false,
    bankEmail: false,
    contactEmail: false,
    contactPhone: false,
    commission: false,
    codRejdistrict: false,
    codRejCommision: false,
    codRejPhone: false,
    emailBilling: false,
    NIKNumber: false,
    contactWhatsApp: false,
    invalidDate: false,
    padCommision: false,
    codShipmentDiscount: false
  };

  customPriceOption = [
    {
      label: "Default Basic Rate",
      value: false,
      description:
        "Harga akan menyesuaikan dengan versi harga basic yang tersedia."
    },
    {
      label: "Custom Rate",
      value: true,
      description:
        "Versi harga basic dengan custom harga untuk rute-rute tertentu"
    }
  ];

  get errorCause() {
    return ClientRegistrationController.isErrorCause;
  }

  get isError() {
    return ClientRegistrationController.isError;
  }

  get isFormValid() {
    let result = false;
    const isClientParentFormValid =
      this.clientType === "induk"
        ? this.detailClient.clientCompanySize &&
          this.isFormValidTaxSection &&
          this.isFormValidBillingSection &&
          this.detailClient.clientPaymentMethod.value
        : true;

    if (
      this.detailClient.clientName &&
      this.detailClient.clientAddress &&
      this.detailClient.clientDistrict &&
      this.detailClient.clientEmail &&
      this.detailClient.clientPhone &&
      this.isCodMandatory() &&
      isClientParentFormValid
    ) {
      result = true;
      if (this.detailClient.clientPartner.clientPartnerId) {
        result = !!(
          this.detailClient.clientPartner.clientPartnerId &&
          this.detailClient.clientPartner.clientPartnerCommissionAmount.toString() &&
          this.detailClient.clientPartner.clientPartnerQuantifierCommission &&
          this.detailClient.clientPartner.clientPartnerNumeratorCommision !==
            "-" &&
          this.detailClient.clientPartner.clientPartnerNumeratorCommision !== ""
        );
      }
    }

    const isDO = this.detailClient.clientIsDo ? !!this.detailClient.clientBranchDoPaymentType : true;
    return result && !this.anyFormError && isDO;
  }

  get anyFormError() {
    let result = false;
    Object.entries(this.error).forEach(([, value]) => {
      if (value) {
        result = value;
      }
    });
    return result;
  }

  get isFormValidTaxSection() {
    let res = true;
    if (this.detailClient.clientTax.isTaxPayer) {
      res = this.detailClient.clientTax.NIK;
    }
    return (
      this.detailClient.clientTax.NIKName &&
      this.detailClient.clientTax.NIKAddress &&
      this.detailClient.clientTax.taxNumber &&
      res
    );
  }

  get isFormValidBillingSection() {
    return (
      this.detailClient.clientBilling.noWhatsApp &&
      this.detailClient.clientBilling.billingSchedule &&
      this.detailClient.clientBilling.timeRangePayment &&
      this.detailClient.clientBilling.email.length &&
      this.detailClient.clientBilling.startDate &&
      this.detailClient.clientBilling.endDate &&
      (this.detailClient.clientBilling.attachment ||
        this.detailClient.clientBilling.attachmentUrl)
    );
  }

  mounted() {
    this.fetchDistrictList("");
    this.filterPOS("");
  }

  onOpenClosePage(to: any) {
    this.isEditTerminated = true;
    this.newPath = to.path;
  }

  handlerClose() {
    this.isEditTerminated = false;
    this.answer = true;
    this.$router.push(this.newPath);
    this.$emit("update:modelValue", false);
    this.$emit("resetData");
  }

  handlerCancelClose() {
    this.answer = false;
    this.isEditTerminated = false;
  }

  get contractStartEdit(): any {
    return ClientRegistrationController.contractStartEdit;
  }

  get contractEndEdit(): any {
    return ClientRegistrationController.contractEndEdit;
  }

  get modalSave() {
    return ClientRegistrationController.openModal;
  }

  get isErrorEdit() {
    return ClientRegistrationController.isErrorEdit;
  }

  get messageSuccess() {
    return ClientRegistrationController.messageSuccess;
  }

  // Detail Data
  get detailClient(): any {
    return ClientRegistrationController.clientRegistrationDetail;
  }

  get bankDetail(): any {
    return ClientRegistrationController.bankDetail;
  }

  get bankDetailSettlement(): any {
    return ClientRegistrationController.bankDetailSettlement;
  }

  formatNumber(value: string) {
    const newValue = value.replace(/^62|^0|[\D]+/g, "");
    return newValue.startsWith("0")
      ? newValue.slice(1, newValue.length)
      : newValue;
  }

  formatFloat(value: string) {
    return value
      .replace(/[^0-9.,]/, "")
      .replace(/\./g, ",")
      .replace(/,,/g, ",")
      .replace(/,\./g, ",")
      .replace(/,(\d+),/g, ",$1");
  }

  formatted(value: string) {
    return formattedNPWP(value.replace(/[\D]+/g, ""));
  }

  validateEmail(value: string) {
    this.error.email = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  validatePhone(value: string) {
    this.error.phone = !/^\d+$/.test(value) || value.length < 8;
    if (this.isFill) {
      this.detailClient.clientCodReject.clientCodPhone = value;
    }
  }

  validateContactEmail(value: string) {
    this.error.contactEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  validateContactPhone(value: string) {
    this.error.contactPhone = !/^\d+$/.test(value);
  }

  validateTaxNumber(value: string) {
    this.error.taxNumber = !/[0-9-.]+/.test(value);
    if (value.length < 20) {
      this.error.taxNumber = true;
    }
  }

  errorCaptionCommision = "";
  validateCommision(value: string) {
    value = value.replace(/,/g, ".");
    if (Number(value) < 0) {
      this.error.commission = true;
      this.errorCaptionCommision = "Komisi tidak boleh nol/kosong";
    } else if (Number(value) > 100) {
      this.error.commission = true;
      this.errorCaptionCommision = "Komisi tidak boleh lebih dari 100%";
    } else {
      this.error.commission = false;
    }
  }

  startDateSelected(value: Date) {
    ClientRegistrationController.setContractStartEdit(value);
    const secondDate = new Date(this.contractEndEdit);
    this.error.priceRateStartDate =
      value.getTime() > secondDate.getTime() ||
      value.getTime() === secondDate.getTime();
  }

  endDateSelected(value: any) {
    ClientRegistrationController.setContractEndEdit(value);
    const secondDate = new Date(this.contractStartEdit);
    this.error.priceRateEndDate =
      value.getTime() < secondDate.getTime() ||
      value.getTime() === secondDate.getTime();
  }

  openSave() {
    return this.modalSave;
  }

  openModalSave() {
    return ClientRegistrationController.setOpenModal(true);
  }

  closeModalSave() {
    return ClientRegistrationController.setOpenModal(false);
  }

  onCloseModalSuccess() {
    this.$router.push(`/client/client-registration/${this.$route.params.id}`);
  }

  //return config//
  returnConfigReasonIds = [];
  searchReason = "";
  onSearchAddObject(value: string) {
    this.searchReason = value;
  }

  get reasonList() {
    if (!PodDexController.reasonList.length) return []

    const ListReason = [{
      name: "Semua alasan",
      value: "all"
    }]

    return [...ListReason, ...PodDexController.reasonList.map(item => {
      return {
        name: item.statusCode + ' - ' + item.reasonDescription,
        value: item.reasonId,
      }
    })].filter(reason => reason.name.toLocaleLowerCase().includes(this.searchReason.toLocaleLowerCase()));
  }

  toggleReturnConfig() {
    this.detailClient.isReturnConfig = !this.detailClient.isReturnConfig;
  }

  //Convert Value
  convertToString(data: Array<any>, key: string) {
    return convertArrayToString(data, key);
  }

  payloadReturnConfigReasonIds(val: Array<any>) {
    let formattedVal = "";
    if (val.includes("all")) formattedVal = "all";
    else formattedVal = this.convertToString(val, "value").split(",").toString();
    return formattedVal;
  }

  get checkIds() {
    return [this.reasonList, this.detailClient.returnConfigReasonIds] 
  }
  //return config//

  async editClient() {
    this.closeModalSave();
    this.closeModalError();
    const payload = new EditClientManagementBasicInformationRequest({
      id: this.detailClient.id,
      companyName: this.detailClient.clientName,
      email: this.detailClient.clientEmail,
      phone: convertPhoneNumber(this.detailClient.clientPhone),
      address: this.detailClient.clientAddress,
      districtCode: this.detailClient.clientDistrict?.code,
      taxNumber:
        this.clientType === "induk"
          ? this.detailClient.clientTax.taxNumber
          : this.detailClient.clientTaxNumber,
      type: this.clientType === "induk" ? "parent" : "branch",
      category: this.detailClient.clientCategory,
      bankName: this.bankDetail.bankName?.value || this.bankDetail.bankName,
      bankAccountName: this.bankDetail.accountName,
      bankAccountNumber: this.bankDetail.accountNo,
      bankAccountEmail: this.bankDetail.email,
      bankAccountLabel: this.bankDetail.bankLabel,
      contactName: this.detailClient.clientContact.clientContactName,
      contactJobTitle: this.detailClient.clientContact.clientContactJobTitle,
      contactEmail: this.detailClient.clientContact.clientContactEmail,
      contactPhone: convertPhoneNumber(
        this.detailClient.clientContact.clientContactPhone
      ),
      partnerPosId: this.detailClient.clientPartner.clientPartnerId,
      partnerPosCommission: Number(
        this.replaceComma(
          `${this.detailClient.clientPartner.clientPartnerCommissionAmount}`
        )
      ),
      partnerPosQuantifierCommission: this.detailClient.clientPartner
        .clientPartnerQuantifierCommission,
      partnerPosNumeratorCommission: this.detailClient.clientPartner
        .clientPartnerNumeratorCommision,
      isDo: this.detailClient.clientIsDo,
      isCod: this.detailClient.clientIsCod,
      isDfod: this.detailClient.clientIsDfod,
      receiverName: this.detailClient.clientCodReject.clientCodName,
      receiverPhone: convertPhoneNumber(
        this.detailClient.clientCodReject.clientCodPhone
      ),
      receiverAddress: this.detailClient.clientCodReject.clientCodAddress,
      receiverCity: this.detailClient.clientCodReject.clientCodDistrict
        .cityCode,
      receiverDistrict: this.detailClient.clientCodReject.clientCodDistrict
        .code,
      codFee: Number(
        this.replaceComma(
          `${this.detailClient.clientCodReject.clientCodCommission}`
        )
      ),
      companySize: this.detailClient.clientCompanySize,
      isEfakturWithNik: this.detailClient.clientTax.isTaxPayer,
      nikId: this.detailClient.clientTax.NIK,
      nikName: this.detailClient.clientTax.NIKName,
      nikAddress: this.detailClient.clientTax.NIKAddress,
      taxpayerName: this.detailClient.clientTax.NIKName,
      taxpayerAddress: this.detailClient.clientTax.NIKAddress,
      billingWaNumber: convertPhoneNumber(
        this.detailClient.clientBilling.noWhatsApp
      ),
      billingEmail: convertArrayToString(
        this.detailClient.clientBilling.email,
        "name"
      ),
      billingScheduleSo: this.detailClient.clientBilling.billingSchedule.startsWith(
        "bi"
      )
        ? "Bi-Weekly"
        : `${startCase(this.detailClient.clientBilling.billingSchedule)}`,
      billingPaymentPeriod: `${this.detailClient.clientBilling.timeRangePayment} Days`,
      contractStartDate: formatDateNumber(
        this.detailClient.clientBilling.startDate
      ),
      contractEndDate: formatDateNumber(
        this.detailClient.clientBilling.endDate
      ),
      vaBankNumber: this.bankDetailSettlement.accountNo ?? "",
      vaBankAccountName: this.bankDetailSettlement.accountName ?? "",
      vaBankName: this.bankDetailSettlement.bankName
        ? this.bankDetailSettlement.bankName?.name ||
          this.bankDetailSettlement.bankName
        : "",
      vaBankLabel: this.bankDetailSettlement.bankName
        ? `${this.bankDetailSettlement.bankName?.name?.toUpperCase() ||
            this.bankDetailSettlement.bankName.toUpperCase()} Virtual Account`
        : "",
      contractAttachment: this.detailClient.clientBilling.attachment,
      isReuploadContract: this.detailClient.clientBilling.attachment
        ? true
        : false,
      clientPadFee: this.detailClient.clientPadFee,
      paymentMethod: this.isClientParent
        ? this.detailClient.clientPaymentMethod?.value
        : "",
      clientCodConfigAmount: this.detailClient.clientCodConfigAmount.value,
      clientCodShipmentDiscount:
        +this.detailClient.clientCodShipmentDiscount.replace(/,/g, ".") || "",
      clientBranchDoPaymentType: this.detailClient.clientBranchDoPaymentType,
      isReturnConfig: this.detailClient.isReturnConfig,
      returnConfigLimit: this.detailClient.isReturnConfig ? this.detailClient.returnConfigLimit : 0,
      returnConfigReasonIds: this.detailClient.isReturnConfig ? this.payloadReturnConfigReasonIds(this.returnConfigReasonIds) : "",
    });
    const resp = await ClientRegistrationController.editClientManagementBasicInformation(
      payload
    );
    if (resp) {
      this.handlerClose();
    }
  }

  replaceComma(str: string) {
    return str.replace(/,/g, ".");
  }

  // district list
  fetchDistrictList = debounce((search: string) => {
    ClientRegistrationController.getDistrictList({
      search: search
    });
  }, 250);

  get districtList() {
    return ClientRegistrationController.districtList;
  }

  get loadingDistrictList() {
    return ClientRegistrationController.loadingDistrictList;
  }

  get modalSuccess() {
    return ClientRegistrationController.openModalSuccess;
  }

  goBack() {
    this.$router.push(`/client/client-registration/${this.$route.params.id}`);
  }

  closeModalError() {
    ClientRegistrationController.setErrorEdit(false);
  }

  // Error Document
  get isErrorDocument() {
    return ClientRegistrationController.isErrorDocument;
  }

  // category client
  isOpenClientCategory = false;
  onOpenSelectClientCategory() {
    this.isOpenClientCategory = true;
  }
  onCloseSelectClientCategory() {
    this.isOpenClientCategory = false;
  }
  get clientCategoryList() {
    return [
      {
        name: "Business to Business",
        value: "B2B"
      },
      {
        name: "Business to Customer",
        value: "B2C"
      },
      {
        name: "Customer to Customer",
        value: "C2C"
      },
      {
        name: "Small Medium Business",
        value: "SMB"
      }
    ];
  }
  onChooseSelectClientCategory(name: string, value: string) {
    ClientRegistrationController.setDetailClientCategory(value);
    this.onCloseSelectClientCategory();
  }

  get modelPartnerPos() {
    if (this.detailClient.clientPartner.clientPartnerId !== 0) {
      return {
        id: this.detailClient.clientPartner.clientPartnerId,
        name: this.detailClient.clientPartner.clientPartnerName
      };
    }
    return "";
  }

  onChangePartnerPos(item: any) {
    ClientRegistrationController.setPartnerPos(item);
  }

  // pos
  filterPOS = debounce((search: string) => {
    PosController.getPosList(
      new RequestListPartner({
        page: 1,
        limit: 10,
        search: search,
        cityCode: this.detailClient.clientDistrict.cityCode,
        type: "pos",
        useLocation: true,
        useDefaultLocation: true
      })
    );
  }, 250);

  get posList() {
    return PosController.posList.data.map(e => ({
      id: e.id,
      name: `${e.name}`
    }));
  }

  get isLoadingPOS() {
    return PosController.isLoading;
  }

  commisionTypes = [
    {
      name: "Pilih tipe komisi",
      value: ""
    },
    {
      name: "Shipping surcharge",
      value: "shipping_surcharge"
    },
    {
      name: "Publish Rate",
      value: "publish_rate"
    },
    {
      name: "Publish Rate + Shipping Surcharge",
      value: "publish_rate_shipping_surcharge"
    }
  ];

  get commissionDisabled() {
    return this.modelPartnerPos === "";
  }

  autoFillColumnDisabled = false;
  openFill = false;
  isFill = false;
  autoFill() {
    this.error.codRejPhone = false;
    this.openFill = false;
    this.isFill = !this.isFill;

    if (this.isFill) {
      this.autoFillColumnDisabled = true;
      this.detailClient.clientCodReject.clientCodName = this.detailClient.clientName;
      this.detailClient.clientCodReject.clientCodAddress = this.detailClient.clientAddress;
      this.detailClient.clientCodReject.clientCodDistrict = this.detailClient.clientDistrict;
      this.detailClient.clientCodReject.clientCodPhone = this.detailClient.clientPhone;
    } else {
      this.autoFillColumnDisabled = false;
      this.detailClient.clientCodReject.clientCodName = this.detailClient.clientCodRejectAsDefault.defaultCodName;
      this.detailClient.clientCodReject.clientCodAddress = this.detailClient.clientCodRejectAsDefault.defaultCodAddress;
      this.detailClient.clientCodReject.clientCodDistrict = this.detailClient.clientCodRejectAsDefault.defaultCodDistrict;
      this.detailClient.clientCodReject.clientCodPhone = this.detailClient.clientCodRejectAsDefault.defaultCodPhone;
    }
  }

  isCodMandatory() {
    if (this.detailClient.clientIsCod && this.clientType === "cabang") {
      return (
        this.detailClient.clientCodReject.clientCodName &&
        this.detailClient.clientCodReject.clientCodAddress &&
        this.detailClient.clientCodReject.clientCodDistrict &&
        this.detailClient.clientCodReject.clientCodPhone &&
        this.detailClient.clientCodConfigAmount.value &&
        this.detailClient.clientCodShipmentDiscount
      );
    } else {
      return true;
    }
  }
  get clientCodShipmentDiscountTootltipDescription(): string {
    return "<ol class='ml-4 text-12px text-black-lp-300 number list-decimal'> <li> Klien akan dibebankan biaya booking STT COD sebesar <span class='font-bold'>ongkir klien setelah diskon.</span> </li> <li> Tipe COD amount harga barang + ongkir akan menggunakan <span class='font-bold'>ongkir klien sebelum diskon</span> </li> </ol>";
  }

  fullFilledCodReceiver(value: string) {
    if (this.isFill) {
      this.detailClient.clientCodReject.clientCodName = value;
    }
  }

  fullFilledCodAddressReceiver(value: string) {
    if (this.isFill) {
      this.detailClient.clientCodReject.clientCodAddress = value;
    }
  }

  errorCaptionCodRejCommision = "";
  validateCodRejCommision(value: string) {
    value = value.replace(/,/g, ".");
    if (Number(value) < 0) {
      this.error.codRejCommision = true;
      this.errorCaptionCodRejCommision = "Biaya COD tidak boleh nol/kosong";
    } else if (Number(value) > 100) {
      this.error.codRejCommision = true;
      this.errorCaptionCodRejCommision =
        "Biaya COD tidak boleh lebih dari 100%";
    } else {
      this.error.codRejCommision = false;
    }
  }

  errorCaptionCodShipmentDiscount = "";
  validateCodShipmentDiscount(value: string) {
    value = value.replace(/,/g, ".");
    if (Number(value) < 0) {
      this.error.codShipmentDiscount = true;
      this.errorCaptionCodShipmentDiscount =
        "Persentase Diskon COD tidak boleh nol/kosong";
    } else if (Number(value) > 30) {
      this.error.codShipmentDiscount = true;
      this.errorCaptionCodShipmentDiscount =
        "Persentase Diskon COD tidak boleh lebih dari 30%";
    } else {
      this.error.codShipmentDiscount = false;
      this.errorCaptionCodShipmentDiscount = "";
    }
  }

  errorCaptionPadCommision = "";
  validatePadCommision(value: string) {
    value = value.replace(/,/g, ".");
    if (Number(value) < 0) {
      this.error.padCommision = true;
      this.errorCaptionPadCommision = "Biaya PAD tidak boleh nol/kosong";
    } else if (Number(value) > 100) {
      this.error.padCommision = true;
      this.errorCaptionPadCommision = "Biaya PAD tidak boleh lebih dari 100%";
    } else {
      this.error.padCommision = false;
    }
  }

  validateCodRejPhone(value: string) {
    this.error.codRejPhone = !/^\d+$/.test(value) || value.length < 8;
  }

  // numerator commission
  numeratorCommissionList = [
    {
      name: "Pilih pembilang komisi",
      value: ""
    },
    {
      name: "Harga Retail",
      value: "retail-rate"
    },
    {
      name: "Harga Client",
      value: "client-rate"
    }
  ];

  isOpenNumeratorCommission = false;
  onOpenSelectNumeratorCommission() {
    this.isOpenNumeratorCommission = true;
  }

  onCloseSelectNumeratorCommission() {
    this.isOpenNumeratorCommission = false;
  }

  onSelectNumeratorCommission(key: string, value: string) {
    this.onCloseSelectNumeratorCommission();
    this.detailClient.clientPartner.clientPartnerNumeratorCommision = value;
  }

  get commissionRequired() {
    return this.modelPartnerPos ? true : false;
  }

  isOpenCommissionType = false;
  onOpenSelectCommissionType() {
    this.isOpenCommissionType = true;
  }

  onCloseSelectCommissionType() {
    this.isOpenCommissionType = false;
  }

  onSelectCommissionType(key: string, value: string) {
    this.onCloseSelectCommissionType();
    this.detailClient.clientPartner.clientPartnerQuantifierCommission = value;
  }

  //company size
  companySizeList = [
    {
      name: "Pilih company size",
      value: ""
    },
    {
      name: "Small",
      value: "Small"
    },
    {
      name: "Medium",
      value: "Medium"
    },
    {
      name: "Big",
      value: "Big"
    },
    {
      name: "Micro",
      value: "Micro"
    }
  ];

  isOpenCompanySize = false;
  onOpenSelectCompanySize() {
    this.isOpenCompanySize = true;
  }

  onCloseSelectCompanySize() {
    this.isOpenCompanySize = false;
  }

  onSelectCompanySize(key: string, value: string) {
    this.onCloseSelectCompanySize();
    this.detailClient.clientCompanySize = value;
  }

  get isClientParent(): boolean {
    return this.clientType === "induk";
  }

  get clientPaymentMethodData(): OptionsClass[] {
    return clientPaymentMethodData;
  }

  get clientCodConfigAmountDataName() {
    return clientCodConfigAmountData.map((key: any)=> key.name);
  }

  get clientCodConfigAmountDataValue() {
    return clientCodConfigAmountData.map((key: any)=> key.value);
  }
}
</script>

<style>
.date-error div {
  border-color: #b82025 !important;
}
.date-error input {
  border-color: #b82025 !important;
}
.edit-detail-form > ::v-deep(div) {
  height: auto !important;
}
.edit-body {
  max-height: 80vh;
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
