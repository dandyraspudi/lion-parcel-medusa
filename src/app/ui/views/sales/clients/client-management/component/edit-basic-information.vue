<template>
  <Dialog
    :footer="true"
    :modelValue="show"
    :persistent="true"
    title="Ubah Client"
    class="edit-detail-form"
    @update:modelValue="
      () => {
        emit('update:show', false);
        showCloseConfirmModal = true;
        back = false;
      }
    "
  >
    <div style="width: 42rem;" class="relative edit-body overflow-y-auto">
      <div class="font-semibold text-xl mt-3 text-gray-lp-300">
        {{
          modelValue.clientType.toLowerCase() === "induk client"
            ? "Detail Induk Client"
            : "Detail Cabang Client"
        }}
      </div>
      <div class="flex flex-row w-full pt-8">
        <DataWrapper label="Tipe Client" class="w-1/2 pr-3">
          <lp-input
            v-model="modelValue.clientType"
            placeholder="Tipe Client"
            :disabled="true"
          />
        </DataWrapper>
        <DataWrapper
          label="Odoo ID"
          class="w-1/2 pl-3"
          v-if="modelValue.clientType.toLowerCase() === 'induk client'"
        >
          <lp-input
            v-model="modelValue.clientOdooId"
            placeholder="Tipe Client"
            :disabled="true"
          />
        </DataWrapper>
      </div>
      <div class="flex flex-row w-full pt-5">
        <div class="w-1/2 pr-3">
          <DataWrapper label="ID Client">
            <lp-input
              v-model="modelValue.clientId"
              placeholder="Masukan nama Client"
              :disabled="true"
            />
          </DataWrapper>
        </div>
        <div class="w-1/2 pl-3">
          <DataWrapper label="Kode Client">
            <lp-input
              v-model="modelValue.clientCode"
              placeholder="Masukan kode Client"
              :disabled="true"
            />
          </DataWrapper>
        </div>
      </div>
      <div class="flex flex-row w-full pt-5">
        <div
          v-if="modelValue.clientType.toLowerCase() === 'induk client'"
          :class="
            modelValue.clientType.toLowerCase() === 'induk client'
              ? 'w-1/2 pr-3'
              : 'w-full'
          "
        >
          <DataWrapper label="Nama Induk Client" asterisk>
            <lp-input
              v-model="modelValue.clientName"
              placeholder="Masukan nama client"
            />
          </DataWrapper>
        </div>
        <div
          v-else
          :class="
            modelValue.clientType.toLowerCase() === 'induk client'
              ? 'w-1/2 pr-3'
              : 'w-full'
          "
        >
          <DataWrapper label="Nama Cabang Client" asterisk>
            <lp-input
              v-model="modelValue.clientName"
              placeholder="Masukan nama client"
              @change="fullFilledCodReceiver"
            />
          </DataWrapper>
        </div>
        <div
          v-if="modelValue.clientType.toLowerCase() === 'induk client'"
          class="w-1/2 pl-3"
        >
          <DataWrapper label="Kategori Client">
            <div class="py-1.5">
              <Select
                :onOpenSelect="onOpenSelectClientCategory"
                :onCloseSelect="onCloseSelectClientCategory"
                :isOpenMenu="isOpenClientCategory"
                :value="modelValue.clientCategory"
                :onChooseSelect="onSelectClientCategory"
                :dataSelect="clientCategoryList"
                class="w-full whitespace-no-wrap z-10"
                style="margin:0;"
              />
            </div>
          </DataWrapper>
        </div>
      </div>
      <div
        v-if="modelValue.clientType.toLowerCase() === 'induk client'"
        class="pt-5"
      >
        <DataWrapper label="Company Size" class="w-1/2" asterisk>
          <Select
            :onOpenSelect="onOpenSelectCompanySize"
            :onCloseSelect="onCloseSelectCompanySize"
            :isOpenMenu="isOpenCompanySize"
            :value="modelValue.clientCompanySize"
            :onChooseSelect="onSelectCompanySize"
            :dataSelect="companySizeList"
            class="w-full whitespace-no-wrap my-2"
          />
        </DataWrapper>
      </div>
      <div class="w-full pt-5">
        <DataWrapper label="Alamat" asterisk>
          <lp-input
            v-model="modelValue.clientAddress"
            placeholder="Masukan alamat Client"
            type="textarea"
            @change="fullFilledCodAddressReceiver"
          />
        </DataWrapper>
      </div>
      <div class="w-full pt-5">
        <DataWrapper label="Kecamatan, Kota" class="w-1/2 pr-3" asterisk>
          <SelectSearch
            class="my-1"
            @filter="fetchDistrictList"
            :isLoading="loadingDistrictList"
            :options="districtList"
            keyName="name"
            keyValue="code"
            placeholder="Ketik atau pilih lokasi"
            v-model="modelValue.clientDistrict"
            @change="fullFilledCodDistrict"
          />
        </DataWrapper>
        <div class="w-6/12" />
      </div>
      <div class="flex flex-row w-full pt-5">
        <div class="w-1/2 pr-3">
          <DataWrapper label="Email" asterisk>
            <lp-input
              v-model="modelValue.clientEmail"
              placeholder="e.g email@gmail.com"
              type="email"
              :error="errorFormEmail"
              errorCaption="Masukan Email dengan benar"
            />
          </DataWrapper>
        </div>
        <div class="w-1/2 pl-3">
          <DataWrapper label="No. Telepon" asterisk>
            <lp-input
              prefix="+62"
              :format="formatPhoneNumber"
              @change="validatePhone"
              v-model="modelValue.clientPhone"
              placeholder="81119600999"
              :debounce="500"
              :maxLength="13"
              :error="errorFormPhoneNumber"
              errorCaption="Masukan No. Telepon dengan benar"
            />
          </DataWrapper>
        </div>
      </div>
      <TaxSection
        v-if="modelValue.clientType.toLowerCase() === 'induk client'"
        :form="modelValue.clientTax"
        :error="error"
        type="edit"
        styleWrapper="w-full pt-5 pb-2"
      />
      <div class="w-1/2 pt-5 pr-3" v-else>
        <DataWrapper label="No. Registrasi Pajak (NPWP)">
          <lp-input
            :format="formatNPWP"
            v-model="modelValue.clientNpwp"
            placeholder="00.000.000.0-000.000"
            :maxLength="20"
            :showMaxLength="true"
            :error="errorFormNPWP"
            errorCaption="Masukan No. Registrasi Pajak (NPWP) dengan benar"
          />
        </DataWrapper>
      </div>
      <template v-if="modelValue.clientType.toLowerCase() !== 'induk client'">
        <div class="py-3">
          <div class="border-b-2"></div>
        </div>
        <div class="flex justify-between">
          <Title label="Konfigurasi retur" class="mt-1" />
          <ToggleV2 
            @click="() => toggleReturnConfig()"
            :model-value="modelValue.isReturnConfig"
            :style-active="toggle-active"
          />
        </div>
        <DataWrapper label="Batas konfirmasi retur" optional v-if="modelValue.isReturnConfig">
          <LpInput
            v-model="modelValue.returnConfigLimit"
            placeholder="Batas konfirmasi retur"
            :max-length="3"
            suffix="hari"
          />
        </DataWrapper>
        <DataWrapper label="Alasan retur perlu dikonfirmasi" optional v-if="modelValue.isReturnConfig">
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
              v-model="modelValue.clientIsCod"
              @change="()=> {!modelValue.clientIsCod ? modelValue.clientIsDfod = false : null}"
              :binary="true"
            />
            <label class="ml-2.5 text-12px xxl:text-14px cursor-pointer"
              >COD</label
            >
          </div>
          <div class="p-field-checkbox relative flex flex-row">
            <Checkbox
              id="clientDeliveryOrder"
              v-model="modelValue.clientIsDo"
              @click="modelValue.clientBranchDoPaymentType = ''"
              :binary="true"
            />
            <label class="ml-2.5 text-12px xxl:text-14px cursor-pointer"
              >Delivery Order</label
            >
          </div>
        </div>
      </template>
      <div
        class="w-full"
        v-if="modelValue.clientType.toLowerCase() !== 'induk client'"
      >
        <div class="py-5"><div class="border-b-2"></div></div>
        <div class="font-semibold text-xl mt-3 text-gray-lp-300">
          Layanan COD & Delivery Order <br />
          <span
            class="text-gray-lp-500 font-normal"
            style="font-size: 0.85rem;"
          >
            Setiap barang yang dibooking oleh klien akan menyesuaikan dengan
            layanan yang telah dipilih.
          </span>
        </div>
        <div class="w-full flex flex-row pt-5">
          <div class="p-field-checkbox relative mr-32 flex flex-row">
            <Checkbox
              id="clientIsCod"
              v-model="modelValue.clientIsCod"
              :binary="true"
              @change="()=> {!modelValue.clientIsCod ? detailClient.clientIsDfod = false : null}"
            />
            <label
              class="ml-2.5 text-12px xxl:text-14px cursor-pointer"
              for="clientIsCod"
              >COD</label
            >
          </div>
          <div class="p-field-checkbox relative flex flex-row">
            <Checkbox
              id="clientDeliveryOrder"
              v-model="modelValue.clientIsDeliveryOrder"
              @click="modelValue.clientBranchDoPaymentType = ''"
              :binary="true"
            />
            <label
              class="ml-2.5 text-12px xxl:text-14px cursor-pointer"
              for="clientDeliveryOrder"
              >Delivery Order</label
            >
          </div>
        </div>
        <template
          v-if="
            modelValue.clientIsDeliveryOrder &&
              modelValue.clientType.toLowerCase() !== 'induk client'
          "
        >
          <div class="py-8">
            <div class="border-b-2"></div>
          </div>
          <div class="space-y-6">
            <DetailDeliveryOrder :detailData="modelValue" isForm />
          </div>
        </template>
        <template
          v-if="
            modelValue.clientIsCod &&
              modelValue.clientType.toLowerCase() !== 'induk client'
          "
        >
          <div class="py-8">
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
          <div class="space-y-3 pt-3">
            <Title label="Detail Penerima" class="mb-6 mt-2" />
            <DataWrapper label="Nama Penerima" class="w-full pt-2">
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
                  :format="formatPhoneNumber"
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
          <div class="flex flex-row items-center gap-x-2 mt-4">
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
            class="p-field-checkbox mt-3 space-x-4 flex flex-row items- my-2"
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
              <div class="border-b-2"/>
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
                  v-model="detailClient.clientCodReject.clientCodCommissionPercentage"
                  :error="errorCodCommission.error"
                  :errorCaption="errorCodCommission.caption"
                  placeholder="e.g 20"
                  suffix="%"
                />
              </DataWrapper>
              <DataWrapper
                v-if="isEnableCodOngkir"
                label="Persentase Diskon COD"
                icon="info"
                iconActive="info-red"
                tooltipTitle="Info Persentase Diskon COD"
                :tooltipDescription="
                  clientCodShipmentDiscountTootltipDescription
                "
              >
                <lp-input
                  :format="formatFloat"
                  v-model="detailClient.clientCodShipmentDiscountPercentage"
                  :error="errorClientCodShipmentDiscount.error"
                  :errorCaption="errorClientCodShipmentDiscount.caption"
                  placeholder="Masukkan persentase diskon COD"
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
                  v-model="detailClient.clientPadFeePercentage"
                  :error="errorPadFee.error"
                  :errorCaption="errorPadFee.caption"
                  placeholder="e.g 20"
                  min="0"
                  max="100"
                  suffix="%"
                />
              </DataWrapper>
            </div>
            <div class="py-3">
              <div class="border-b-2"/>
            </div>
          </div>
        </template>
      </div>
      <div
        v-if="modelValue.clientType.toLowerCase() !== 'induk client'"
        class="w-full"
      >
        <div class="py-5"><div class="border-b-2"></div></div>
        <div class="font-semibold text-xl mt-3 text-gray-lp-300">
          Detail Induk Client
        </div>
        <div class="flex flex-row w-full pt-8">
          <div class="w-1/2 pr-3">
            <DataWrapper label="Nama Induk Client" asterisk>
              <lp-input
                v-model="modelValue.clientParentName"
                :disabled="true"
              />
            </DataWrapper>
          </div>
          <div class="w-1/2 pl-3">
            <DataWrapper label="Nama Partner Pos">
              <SelectSearch
                class="my-1"
                @filter="fetchPOSList"
                @focus="fetchPOSList"
                :isLoading="loadingPosList"
                :options="posList"
                keyName="name"
                keyValue="id"
                placeholder="Ketik atau pilih POS"
                v-model="modelValue.clientParentPos"
              />
            </DataWrapper>
          </div>
        </div>
        <div class="flex flex-row w-full pt-5">
          <div class="w-1/2 pr-3">
            <DataWrapper label="Komisi POS" asterisk>
              <lp-input
                :format="formatFloat"
                v-model="modelValue.clientParentPOSCommision"
                suffix="%"
                @change="validateErrorcommission"
                :error="errorFormCommision.error"
                :errorCaption="errorFormCommision.errorCaption"
              />
            </DataWrapper>
          </div>
          <div class="w-1/2 pl-3">
            <DataWrapper label="Tipe Komisi" asterisk>
              <div class="py-1.5">
                <Select
                  :onOpenSelect="onOpenSelectCommissionType"
                  :onCloseSelect="onCloseSelectCommissionType"
                  :isOpenMenu="isOpenCommissionType"
                  :onChooseSelect="onSelectCommissionType"
                  :dataSelect="clientParentCommisionTypeList"
                  :value="modelValue.clientParentCommisionType"
                  class="w-full whitespace-no-wrap"
                  style="margin:0;"
                />
              </div>
            </DataWrapper>
          </div>
        </div>
        <div class="w-1/2 pr-3">
          <DataWrapper label="Pembilang Komisi" asterisk>
            <div class="py-1.5">
              <Select
                :onOpenSelect="onOpenSelectNumeratorCommision"
                :onCloseSelect="onCloseSelectNumeratorCommision"
                :isOpenMenu="isOpenSelectNumeratorCommision"
                :value="modelValue.clientParentNumeratorCommision"
                :onChooseSelect="onSelectNumeratorCommision"
                :dataSelect="numeratorCommisionList"
                class="w-full whitespace-no-wrap z-10"
                style="margin: 0"
              />
            </div>
          </DataWrapper>
        </div>
      </div>
      <div class="py-5"><div class="border-b-2"></div></div>
      <div class="font-semibold text-xl mt-3 text-gray-lp-300">
        Informasi Kontak
      </div>
      <div class="flex flex-row w-full pt-8">
        <div class="w-1/2 pr-3">
          <DataWrapper label="Nama" asterisk>
            <lp-input
              v-model="modelValue.clientContactName"
              placeholder="Masukan nama"
            />
          </DataWrapper>
        </div>
        <div class="w-1/2 pl-3">
          <DataWrapper label="Jabatan" asterisk>
            <lp-input
              v-model="modelValue.clientContactJobTitle"
              placeholder="Masukan jabatan"
            />
          </DataWrapper>
        </div>
      </div>
      <div class="flex flex-row w-full pt-5">
        <div class="w-1/2 pr-3">
          <DataWrapper label="Email" asterisk>
            <lp-input
              v-model="modelValue.clientContactEmail"
              placeholder="e.g email@gmail.com"
              type="email"
              :error="errorFormContactEmail"
              errorCaption="Masukan Email dengan benar"
            />
          </DataWrapper>
        </div>
        <div class="w-1/2 pl-3">
          <DataWrapper label="No. Telepon" asterisk>
            <lp-input
              v-model="modelValue.clientContactPhone"
              placeholder="81119600999"
              prefix="+62"
              :format="formatPhoneNumber"
              :debounce="500"
              :maxLength="13"
            />
          </DataWrapper>
        </div>
      </div>

      <template v-if="isClientParent">
        <div class="py-5">
          <div class="border-b-2" />
        </div>
        <Title label="Informasi Pembayaran" />
        <div class="flex flex-row gap-x-8 w-full py-5">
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

      <div
        v-if="modelValue.clientType.toLowerCase() === 'induk client'"
        class="space-y-3"
      >
        <BillingSection
          :form="modelValue.clientBilling"
          :back="back"
          :error="error"
          type="edit"
          styleWrapper="w-full pt-5"
        />
        <BankSection type="management" :isClearDefault="false" />
        <BankSettlementSection type="management" :isClearDefault="false" />
      </div>
    </div>
    <template #footer>
      <div class="flex flex-row justify-end">
        <button-fill
          :isDisabled="!isEditDetailInvalid || anyFormError"
          @click="
            () => {
              emit('update:show', false);
              showConfirmModal = true;
            }
          "
          title="Simpan"
          class="bg-red-lp-300"
          style="width:135px;"
        />
      </div>
    </template>
  </Dialog>

  <!-- modal Confirmation -->
  <Modal
    v-show="showConfirmModal"
    :onSubmit="
      () => {
        onSubmit();
        back = false;
      }
    "
    :onClose="
      () => {
        back = true;
        emit('update:show', true);
        showConfirmModal = false;
      }
    "
    title="Konfirmasi Perubahan"
    :message="
      `Anda yakin ingin menyimpan perubahan Detail Client “${modelValue.clientName}“?`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Success -->
  <Modal
    v-show="isSuccessSubmit"
    :onSubmit="
      () => {
        setSuccessSubmit(false);
      }
    "
    title="Perubahan Berhasil Disimpan !"
    :message="`Detail Client “${modelValue.clientName}” berhasil diubah.`"
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />

  <!-- handle close edit -->
  <Modal
    v-show="showCloseConfirmModal"
    :onSubmit="handlerClose"
    :onClose="
      () => {
        back = true;
        showCloseConfirmModal = false;
        emit('update:show', true);
      }
    "
    title="Yakin ingin keluar?"
    message="Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
  />
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import formattedNPWP from "@/app/infrastructures/misc/common-library/FormattedNPWP";
import parseInputFloatToFloat from "@/app/infrastructures/misc/common-library/ParseInputFloatToFloat";
import convertPhoneNumber from "@/app/infrastructures/misc/common-library/ConvertPhoneNumber";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import debounce from "lodash/debounce";
import Checkbox from "primevue/checkbox";
import { PosController } from "@/app/ui/controllers/PosController";
import { BeneficiaryAccountController } from "@/app/ui/controllers/BeneficiaryAccountController";
import BankSection from "../../client-registration/component/bank-section.vue";
import { RequestListPartner } from "@/data/payload/api/PartnerApiRequest";
import TaxSection from "../../component/tax-section.vue";
import BillingSection from "../../component/billing-section.vue";
import BankSettlementSection from "../../component/bank-settlement-section.vue";
import {
  BankDetail,
  ClientBilling,
  ClientTax
} from "@/domain/entities/ClientManagement";
import { EditClientManagementBasicInformationRequest } from "@/data/payload/api/ClientManagementApiRequest";
import convertArrayToString from "@/app/infrastructures/misc/common-library/ConvertArrayToString";
import formatDateNumber from "@/app/infrastructures/misc/common-library/FormatDateNumber";
import { startCase } from "lodash";
import {
  clientCodConfigAmountData,
  clientPaymentMethodData
} from "@/domain/entities/ClientRegistration";
import { OptionsClass } from "@/domain/entities/MainApp";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import DetailDeliveryOrder from "@/app/ui/views/sales/clients/client-management/detail/detail-client-information/detail-delivery-order.vue";
import LpRadio from "@/app/ui/components/lp-radio/index.vue";
import ToggleV2 from "@/app/ui/components/toggle-v2/index.vue";
import { PodDexController } from "@/app/ui/controllers/PodDexController";

@Options({
  emits: ["update:show", "success"],
  components: {
    Checkbox,
    Title,
    BankSection,
    TaxSection,
    BillingSection,
    BankSettlementSection,
    DetailDeliveryOrder,
    LpRadio,
    ToggleV2
  },
  props: {
    modelValue: {
      default: {}
    },
    show: {
      default: false,
      type: Boolean
    }
  },
  watch: {
    "checkIds": {
      handler(val) {
        const ids = this.modelValue.returnConfigReasonIds.split(",").map((item:string) => item)
        this.returnConfigReasonIds = val[0].filter((item:{ name: string, value: string }) => ids.includes(item.value.toString()))
      },
    }
  },
})
export default class EditBasicInformation extends Vue {
  get isEnableCodOngkir() {
    return FlagsMedusa.config_cod_ongkir_enable.isEnabled();
  }

  props: any = this.$props;
  emit = this.$emit;
  modelValue = {
    clientType: "",
    clientId: 0,
    clientCode: "",
    clientName: "",
    clientCategory: "",
    clientAddress: "",
    clientDistrict: { name: "", code: "", cityCode: "" },
    clientCityCode: "",
    clientEmail: "",
    clientPhone: "",
    clientNpwp: "",
    clientContactName: "",
    clientContactJobTitle: "",
    clientContactEmail: "",
    clientContactPhone: "",
    clientBankAccountName: "",
    clientBankName: "",
    clientBankAccountNumber: "",
    clientBankEmail: "",
    clientIsCod: false,
    clientIsDeliveryOrder: false,
    clientParentName: "",
    clientParentPos: { name: "", id: 0 },
    clientParentPOSCommision: "",
    clientParentCommisionType: "",
    clientParentNumeratorCommision: "",
    clientOdooId: 0,
    clientCompanySize: "",
    clientTax: new ClientTax(),
    clientBilling: new ClientBilling(),
    bankSettlement: new BankDetail(),
    clientBranchDoPaymentType: "",
    isReturnConfig: false,
    returnConfigLimit: "",
    returnConfigReasonIds: ""
  };

  back = false;

  get isEnableCodBooking() {
    return FlagsMedusa.config_new_cod_booking_enable.isEnabled();
  }

  mounted() {
    this.fetchDistrictList("");
    this.fetchPOSList("");
  }

  // Validation
  formatPhoneNumber(value: string) {
    const newValue = value.replace(/^62|^0|[\D]+/g, "");
    return newValue.startsWith("0")
      ? newValue.slice(1, newValue.length)
      : newValue;
  }
  formatNPWP(value: string) {
    return formattedNPWP(value.replace(/[\D]+/g, ""));
  }
  formatRekening(value: string) {
    return value.replace(/[\D]+/g, "");
  }
  get errorFormEmail() {
    return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.modelValue.clientEmail);
  }
  get errorFormContactEmail() {
    return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      this.modelValue.clientContactEmail
    );
  }
  get errorFormBankEmail() {
    return (
      this.modelValue.clientBankEmail !== "" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.modelValue.clientBankEmail)
    );
  }

  get errorFormPhoneNumber() {
    return this.modelValue.clientPhone.length < 6;
  }
  get errorFormNPWP() {
    return this.modelValue.clientNpwp.replace(/[.|-]/g, "").length < 15;
  }
  get isEditDetailInvalid() {
    if (this.modelValue.clientType.toLowerCase() === "induk client") {
      return (
        this.modelValue.clientName &&
        this.modelValue.clientCategory &&
        this.modelValue.clientCompanySize &&
        this.modelValue.clientDistrict &&
        this.isFormValidTaxSection &&
        this.isFormValidBillingSection &&
        this.modelValue.clientAddress &&
        this.modelValue.clientDistrict &&
        this.modelValue.clientEmail &&
        this.modelValue.clientPhone &&
        this.modelValue.clientContactName &&
        this.modelValue.clientContactJobTitle &&
        this.modelValue.clientContactEmail &&
        this.modelValue.clientContactPhone &&
        !this.errorFormEmail &&
        !this.errorFormContactEmail &&
        !this.errorFormPhoneNumber
      );
    }
    return (
      this.modelValue.clientName &&
      this.modelValue.clientAddress &&
      this.modelValue.clientDistrict &&
      this.modelValue.clientEmail &&
      this.modelValue.clientPhone &&
      this.modelValue.clientParentName &&
      this.modelValue.clientParentPOSCommision !== "" &&
      this.modelValue.clientParentCommisionType &&
      this.modelValue.clientParentNumeratorCommision &&
      this.modelValue.clientContactName &&
      this.modelValue.clientContactJobTitle &&
      this.modelValue.clientContactEmail &&
      this.modelValue.clientContactPhone &&
      !this.errorFormEmail &&
      !this.errorFormContactEmail &&
      !this.errorFormPhoneNumber &&
      this.isCodMandatory &&
      !this.errorFormCommision.error &&
      !this.errorClientCodShipmentDiscount.error &&
      (this.modelValue.clientIsDeliveryOrder
        ? this.modelValue.clientBranchDoPaymentType
        : true)
    );
  }
  // modal
  showConfirmModal = false;
  showCloseConfirmModal = false;
  get isSuccessSubmit() {
    return ClientRegistrationController.succesEditBasicInformation;
  }
  setSuccessSubmit(val: boolean) {
    ClientManagementController.getDetail(this.modelValue.clientId);
    ClientRegistrationController.setSuccesEditBasicInformation(val);
  }

  // bank detail
  get bankDetail(): any {
    return ClientRegistrationController.bankDetail;
  }

  get bankDetailSettlement(): any {
    return ClientRegistrationController.bankDetailSettlement;
  }

  get clientTypeValue() {
    return this.modelValue.clientType.toLowerCase() === "induk client"
      ? "parent"
      : "branch";
  }

  async onSubmit() {
    this.showConfirmModal = false;
    const payload = new EditClientManagementBasicInformationRequest({
      id: this.modelValue.clientId,
      companyName: this.modelValue.clientName,
      category: this.modelValue.clientCategory,
      address: this.modelValue.clientAddress,
      districtCode: this.modelValue.clientDistrict?.code || "",
      phone: convertPhoneNumber(this.modelValue.clientPhone),
      email: this.modelValue.clientEmail,
      taxNumber:
        this.modelValue.clientType.toLowerCase() === "induk client"
          ? this.modelValue.clientTax.taxNumber
          : this.modelValue.clientNpwp,
      contactName: this.modelValue.clientContactName,
      contactJobTitle: this.modelValue.clientContactJobTitle,
      contactEmail: this.modelValue.clientContactEmail,
      contactPhone: convertPhoneNumber(this.modelValue.clientContactPhone),
      bankName: this.bankDetail.bankName.value || this.bankDetail.bankName,
      bankAccountName: this.bankDetail.accountName,
      bankAccountNumber: this.bankDetail.accountNo,
      bankAccountEmail: this.bankDetail.email,
      bankAccountLabel: this.bankDetail.bankLabel,
      isCod: this.modelValue.clientIsCod,
      isDfod: this.detailClient.clientIsDfod,
      isDo: this.modelValue.clientIsDeliveryOrder,
      partnerPosId: this.modelValue.clientParentPos
        ? this.modelValue.clientParentPos.id
        : 0,
      partnerPosQuantifierCommission: this.modelValue.clientParentCommisionType,
      partnerPosNumeratorCommission: this.modelValue
        .clientParentNumeratorCommision,
      partnerPosCommission: this.parseToNumber(
        this.modelValue.clientParentPOSCommision.toString()
      ),
      type: this.clientTypeValue,
      receiverName: this.detailClient.clientCodReject.clientCodName,
      receiverPhone: convertPhoneNumber(
        this.detailClient.clientCodReject.clientCodPhone
      ),
      receiverAddress: this.detailClient.clientCodReject.clientCodAddress,
      receiverDistrict:
        this.detailClient.clientCodReject.clientCodDistrict?.code || "",
      receiverCity:
        this.detailClient.clientCodReject.clientCodDistrict?.cityCode || "",
      codFee: this.parseToNumber(
        this.detailClient.clientCodReject.clientCodCommissionPercentage.toString()
      ),
      companySize: this.modelValue.clientCompanySize,
      isEfakturWithNik: this.modelValue.clientTax.isTaxPayer,
      nikId: this.modelValue.clientTax.NIK,
      nikName: this.modelValue.clientTax.NIKName,
      nikAddress: this.modelValue.clientTax.NIKAddress,
      taxpayerName: this.modelValue.clientTax.NIKName,
      taxpayerAddress: this.modelValue.clientTax.NIKAddress,
      billingWaNumber: convertPhoneNumber(
        this.modelValue.clientBilling.noWhatsApp
      ),
      billingEmail: convertArrayToString(
        this.modelValue.clientBilling.email,
        "name"
      ),
      billingScheduleSo: this.modelValue.clientBilling.billingSchedule.startsWith(
        "bi"
      )
        ? "Bi-Weekly"
        : `${startCase(this.modelValue.clientBilling.billingSchedule)}`,
      billingPaymentPeriod: `${this.modelValue.clientBilling.timeRangePayment} Days`,
      contractStartDate: formatDateNumber(
        this.modelValue.clientBilling.startDate
      ),
      contractEndDate: formatDateNumber(this.modelValue.clientBilling.endDate),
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
      contractAttachment: this.modelValue.clientBilling.attachment,
      isReuploadContract: !!this.modelValue.clientBilling.attachment,
      clientPadFee: this.parseToNumber(this.detailClient.clientPadFeePercentage.toString()),
      paymentMethod: this.isClientParent
        ? this.detailClient.clientPaymentMethod?.value
        : "",
      clientCodConfigAmount: this.detailClient.clientCodConfigAmount.value,
      clientCodShipmentDiscount: this.parseToNumber(this.detailClient.clientCodShipmentDiscountPercentage.toString()),
      clientBranchDoPaymentType: this.modelValue.clientBranchDoPaymentType,
      isReturnConfig: this.modelValue.isReturnConfig,
      returnConfigLimit: this.modelValue.isReturnConfig ? this.modelValue.returnConfigLimit : 0,
      returnConfigReasonIds: this.modelValue.isReturnConfig ? this.payloadReturnConfigReasonIds(this.returnConfigReasonIds) : "",
    });
    this.submitPayload(payload);
  }

  formatNumber(value: string): number | string {
    return +value.replace(/,/g, ".") || "";
  }

  async submitPayload(payload: EditClientManagementBasicInformationRequest) {
    const resp = await ClientRegistrationController.editClientManagementBasicInformation(
      payload
    );
    if (resp) {
      this.$emit("success");
    }
  }

  get detailClient(): any {
    return ClientManagementController.detailClientManagement;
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

  // pos list
  fetchPOSList = debounce((search: string) => {
    PosController.getPosList(
      new RequestListPartner({
        page: 1,
        limit: 10,
        search: search,
        cityCode: this.props.modelValue.clientCityCode,
        type: "pos",
        useLocation: true,
        useDefaultLocation: true
      })
    );
  });

  get posList() {
    return PosController.posList.data;
  }

  get loadingPosList() {
    return PosController.isLoading;
  }

  // kategori client
  get clientCategoryList() {
    const clientCategoryList: any[] = [
      {
        name: "Pilih kategori client",
        value: ""
      },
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
    return clientCategoryList;
  }

  isOpenClientCategory = false;
  onOpenSelectClientCategory() {
    this.isOpenClientCategory = true;
  }

  onCloseSelectClientCategory() {
    this.isOpenClientCategory = false;
  }

  onSelectClientCategory(key: string, value: string) {
    this.onCloseSelectClientCategory();
    this.modelValue.clientCategory = value;
  }

  // pembilang komisi
  isOpenSelectNumeratorCommision = false;
  onOpenSelectNumeratorCommision() {
    this.isOpenSelectNumeratorCommision = true;
  }

  onCloseSelectNumeratorCommision() {
    this.isOpenSelectNumeratorCommision = false;
  }

  onSelectNumeratorCommision(key: string, value: string) {
    this.onCloseSelectNumeratorCommision();
    this.modelValue.clientParentNumeratorCommision = value;
  }

  get numeratorCommisionList() {
    const numeratorCommisionList: any[] = [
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
    return numeratorCommisionList;
  }

  // Tipe Komisi
  isOpenCommissionType = false;
  onOpenSelectCommissionType() {
    this.isOpenCommissionType = true;
  }

  onCloseSelectCommissionType() {
    this.isOpenCommissionType = false;
  }

  onSelectCommissionType(key: string, value: string) {
    this.onCloseSelectCommissionType();
    this.modelValue.clientParentCommisionType = value;
  }

  get clientParentCommisionTypeList() {
    const clientParentCommisionTypeList: any[] = [
      {
        name: "Pilih Tipe Komisi",
        value: ""
      },
      {
        name: "Shipping Surcharge",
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
    return clientParentCommisionTypeList;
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
    invalidDate: false
  };

  get anyFormError() {
    let result = false;
    Object.entries(this.error).forEach(([, value]) => {
      if (value) {
        result = value;
      }
    });
    return result;
  }

  get clientType() {
    if (this.detailClient.clientType === "Client Induk") {
      return "induk";
    }
    return "cabang";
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
      this.detailClient.clientCodReject.clientCodName = this.modelValue.clientName;
      this.detailClient.clientCodReject.clientCodAddress = this.modelValue.clientAddress;
      this.detailClient.clientCodReject.clientCodDistrict = this.modelValue.clientDistrict;
      this.detailClient.clientCodReject.clientCodPhone = this.modelValue.clientPhone;
    } else {
      this.autoFillColumnDisabled = false;
      this.detailClient.clientCodReject.clientCodName = this.detailClient.clientCodRejectAsDefault.defaultCodName;
      this.detailClient.clientCodReject.clientCodAddress = this.detailClient.clientCodRejectAsDefault.defaultCodAddress;
      this.detailClient.clientCodReject.clientCodDistrict = this.detailClient.clientCodRejectAsDefault.defaultCodDistrict;
      this.detailClient.clientCodReject.clientCodPhone = this.detailClient.clientCodRejectAsDefault.defaultCodPhone;
    }
  }

  validatePhone(value: string) {
    this.error.phone = !/^\d+$/.test(value) || value.length < 8;
    if (this.isFill) {
      this.detailClient.clientCodReject.clientCodPhone = value;
    }
  }

  fullFilledCodDistrict(obj: any) {
    if (this.isFill) {
      this.detailClient.clientCodReject.clientCodDistrict = obj;
    }
  }

  get isCodMandatory() {
    if (this.modelValue.clientIsCod && this.clientType === "cabang") {
      return (
        this.detailClient.clientCodReject.clientCodName !== "" &&
        this.detailClient.clientCodReject.clientCodAddress !== "" &&
        this.detailClient.clientCodReject.clientCodDistrict !== "" &&
        this.detailClient.clientCodReject.clientCodPhone !== "" &&
        this.detailClient.clientCodReject.clientCodCommissionPercentage !== "" &&
        !this.errorCodCommission.error
      );
    } else {
      return true;
    }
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

  get errorClientCodShipmentDiscount() {
    let errorCaption = "";
    const clientCodShipmentDiscount = this.parseToNumber(
      this.detailClient.clientCodShipmentDiscountPercentage.toString()
    );
    if (clientCodShipmentDiscount < 0) {
      errorCaption = "Persentase Diskon COD tidak boleh nol/kosong";
    } else if (clientCodShipmentDiscount > 30) {
      errorCaption = "Persentase Diskon COD tidak boleh lebih dari 30%";
    }
    return {
      error: !!errorCaption,
      caption: errorCaption
    };
  }

  get errorCodCommission() {
    let errorCaption = "";
    const codCommission = this.parseToNumber(
      this.detailClient.clientCodReject.clientCodCommissionPercentage.toString()
    );
    if (codCommission < 0) {
      errorCaption = "Biaya COD tidak boleh kosong";
    } else if (codCommission > 100) {
      errorCaption = "Biaya COD tidak boleh lebih dari 100%";
    }
    return {
      error: !!errorCaption,
      caption: errorCaption
    };
  }

  get errorPadFee() {
    let errorCaption = "";
    const padFee = this.parseToNumber(
      this.detailClient.clientPadFeePercentage.toString()
    );
    if (padFee < 0) {
      errorCaption = "Biaya PAD tidak boleh kosong";
    } else if (padFee > 100) {
      errorCaption = "Biaya PAD tidak boleh lebih dari 100%";
    }
    return {
      error: !!errorCaption,
      caption: errorCaption
    };
  }

  validateCodRejPhone(value: string) {
    this.error.codRejPhone = !/^\d+$/.test(value) || value.length < 8;
  }

  getBeneficiaryAccount() {
    BeneficiaryAccountController.getBeneficiaryAccList({
      page: 1,
      limit: 1,
      bankAccType: "beneficiary",
      actortype: "client",
      actorId: this.modelValue.clientId
    });
  }

  formatFloat(value: string) {
    return value
      .replace(/[^0-9.,]/, "")
      .replace(/\./g, ",")
      .replace(/,,/g, ",")
      .replace(/,\./g, ",")
      .replace(/,(\d+),/g, ",$1");
  }

  parseToNumber(str: string) {
    return parseInputFloatToFloat(str);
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
    this.modelValue.clientCompanySize = value;
  }

  get isFormValidTaxSection() {
    let res: any = true;
    if (this.modelValue.clientTax.isTaxPayer) {
      res = this.modelValue.clientTax.NIK;
    }
    return (
      this.modelValue.clientTax.NIKName &&
      this.modelValue.clientTax.NIKAddress &&
      this.modelValue.clientTax.taxNumber &&
      res
    );
  }

  get isFormValidBillingSection() {
    return (
      this.modelValue.clientBilling.noWhatsApp &&
      this.modelValue.clientBilling.billingSchedule &&
      this.modelValue.clientBilling.timeRangePayment &&
      this.modelValue.clientBilling.email.length &&
      this.modelValue.clientBilling.startDate &&
      this.modelValue.clientBilling.endDate &&
      (this.modelValue.clientBilling.attachment ||
        this.modelValue.clientBilling.attachmentUrl)
    );
  }

  handlerClose() {
    this.$emit("resetData");
    this.showCloseConfirmModal = false;
  }

  get isClientParent(): boolean {
    return this.clientType === "induk";
  }

  get clientCodShipmentDiscountTootltipDescription(): string {
    return "<ol class='ml-4 text-12px text-black-lp-300 number list-decimal'> <li> Klien akan dibebankan biaya booking STT COD sebesar <span class='font-bold'>ongkir klien setelah diskon.</span> </li> <li> Tipe COD amount harga barang + ongkir akan menggunakan <span class='font-bold'>ongkir klien sebelum diskon</span> </li> </ol>";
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

  errorFormCommision = {
    error: false,
    errorCaption: ""
  }
  validateErrorcommission(value: string) {
    const newValue = value === "" ? "" : Number(value.replace(/,/g, "."));
    if (newValue > 100 && newValue !== "") {
      this.errorFormCommision.error = true;
      this.errorFormCommision.errorCaption = "Komisi POS tidak boleh lebih dari 100%";
    } else {
      this.errorFormCommision.error = false;
      this.errorFormCommision.errorCaption = "";
    }
  }

  returnConfigReasonIds = [];
  searchReason = "";
  onSearchAddObject(value: string) {
    this.searchReason = value;
  }

  get checkIds() {
    return [this.reasonList, this.modelValue.returnConfigReasonIds] 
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

  payloadReturnConfigReasonIds(val: Array<any>) {
    let formattedVal = "";
    if (val.includes("all")) formattedVal = "all";
    else formattedVal = this.convertToString(val, "value").split(",").toString();
    return formattedVal;
  }

  convertToString(data: Array<any>, key: string) {
    return convertArrayToString(data, key);
  }

  toggleReturnConfig() {
    this.modelValue.isReturnConfig = !this.modelValue.isReturnConfig;
  }
}
</script>
<style scoped>
.edit-detail-form > ::v-deep(div) {
  height: auto !important;
}
.edit-detail-form > ::v-deep(div > div:last-child) {
  height: auto !important;
}
input:disabled {
  background-color: white;
  color: #9e9e9e;
}
.edit-body {
  max-height: 60vh;
}
.edit-detail-form ::v-deep(.p-checkbox .p-checkbox-box.p-highlight) {
  background-color: #b82025 !important;
  border-color: #b82025 !important;
}
.edit-detail-form ::v-deep(.p-focus) {
  border-color: #b82025 !important;
  box-shadow: 0 0 0 0.2rem #f9bdc8 !important;
}
.edit-detail-form ::v-deep(.p-checkbox:hover) {
  border-color: #f9bdc8 !important;
}
</style>
