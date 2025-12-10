<template>
  <DetailLayout
    :onBack="goBack"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="getDetail"
    :title="detailData.clientName"
    fullPage
    :verticalSeparator="false"
  >
    <template #data>
      <!-- Approval section -->
      <Card v-if="isApproveAble">
        <div class="p-6">
          <div class="flex justify-between w-full">
            <div class="font-semibold text-12px xxl:text-14px">
              Pembuatan {{ type }} Client
              <div class="text-12px opacity-50">
                Sebelum menyetujui permintaan ini, pastikan seluruh data Client
                sudah benar dan sesuai. Persetujuan ini mencakup pembuatan
                Client dan pengajuan harga.
              </div>
            </div>
            <div class="flex gap-x-6 w-1/6">
              <button-outline
                title="Tolak"
                @click="openRejectConfirmation"
                class="text-red-lp-300"
              />
              <button-fill
                title="Setujui"
                @click="openApprovalConfirmation"
                class="bg-red-lp-300"
              />
            </div>
          </div>
        </div>
      </Card>
      <!-- Status section -->
      <Card>
        <div class="p-6 flex flex-row items-center">
          <div class="w-2/12 text-center">
            <img
              class="mx-auto"
              :src="require(`@/app/ui/assets/svg/client-ilustration.svg`)"
              alt=""
            />
            <div
              class="py-2 break-words elipsis-2 text-xl text-black-lp-300 font-semibold"
            >
              {{ detailData.clientName }}
            </div>
          </div>
          <div class="pl-6 border-l">
            <DataWrapper label="Status Client" class="pb-2">
              <div class="flex my-1">
                <div
                  :class="
                    `rounded-full px-2 py-0 text-center ${
                      detailData.clientStatus.toLowerCase() === 'approved'
                        ? 'bg-green-lp-300 text-green-lp-200'
                        : detailData.clientStatus.toLowerCase() === 'waiting'
                        ? 'bg-yellow-lp-200 text-yellow-lp-100'
                        : 'bg-red-300 text-red-lp-200'
                    }`
                  "
                >
                  <span class="capitalize">
                    {{
                      detailData.clientStatus.toLowerCase() === "waiting"
                        ? "Pending"
                        : "Rejected"
                    }}
                  </span>
                </div>
              </div>
            </DataWrapper>
            <div
              v-if="detailData.clientStatus.toLowerCase() === 'rejected'"
              class="rounded bg-gray-lp-200 text-black-lp-300 p-4 space-y-4"
            >
              <div class="flex space-x-2">
                <img
                  :src="require(`@/app/ui/assets/svg/info-red.svg`)"
                  alt=""
                />
                <div>
                  {{ detailData.clientStatusUpdatedReason }}
                </div>
              </div>
            </div>
            <CreateUpdate
              :createdAt="detailData.clientCreatedAt"
              :createdBy="detailData.clientCreatedBy"
              :updatedAt="detailData.clientUpdatedAt"
              :updatedBy="detailData.clientUpdatedBy"
            />
          </div>
        </div>
      </Card>
      <div
        v-if="type === 'Induk'"
        class="flex gap-x-6 text-16px border-b border-gray-lp-400"
      >
        <button
          v-for="tab in tabs"
          :key="tab.name"
          @click="changeTabs(tab.isRatesTab, tab.name)"
          :class="
            `pb-4 font-semibold hover:text-red-lp-100 focus:outline-none ${
              isTabActive(tab.name)
                ? 'text-red-lp-100 border-b-2 border-red-lp-100'
                : 'text-gray-lp-600'
            }`
          "
        >
          {{ tab.title }}
        </button>
      </div>
      <!-- Detail client section -->
      <Card v-show="activeTab === 'detail-induk-client'">
        <div class="space-y-6 p-6">
          <div class="flex justify-between">
            <Title :label="`Detail ` + type + ` Client`" />
            <div class="w-1/12">
              <button-outline
                v-if="isEditAble"
                @click="goEdit"
                iconLeft="pencil-alt"
                title="Ubah"
              />
            </div>
          </div>
          <DataWrapper label="Tipe Client" :value="type + ' Client'" />
          <div class="flex">
            <DataWrapper class="w-1/2" label="ID Client" :value="idClient" />
            <DataWrapper
              class="w-1/2"
              label="Kode Client"
              :value="detailData.clientCode"
            />
          </div>
          <div class="flex">
            <DataWrapper
              class="w-6/12"
              :label="'Nama ' + type + ' Client'"
              :value="detailData.clientName"
            />
            <DataWrapper
              class="w-6/12"
              v-if="type === 'Induk'"
              label="Kategori Client"
              :value="clientCategory"
            />
          </div>
          <DataWrapper
            class="w-7/12 capitalize"
            v-if="type === 'Induk'"
            label="Company Size"
            :value="detailData.clientCompanySize"
          />
          <DataWrapper
            class="w-7/12"
            label="Alamat"
            :value="detailData.clientAddress"
          />
          <DataWrapper
            class="w-7/12"
            label="Kecamatan, Kota"
            :value="
              detailData.clientDistrict?.name +
                ' , ' +
                detailData.clientCity.name
            "
          />
          <div class="flex">
            <DataWrapper
              class="w-1/2"
              label="Email"
              :value="detailData.clientEmail"
            />
            <DataWrapper
              class="w-1/2"
              label="No. Telepon"
              :value="'+' + convertPhoneNumber(detailData.clientPhone)"
            />
          </div>
          <template v-if="type === 'Cabang'">
            <div class="flex">
              <DataWrapper
                class="w-1/2"
                label="COD"
                :value="detailData.clientIsCod ? 'Ya' : 'Tidak'"
              />
              <DataWrapper
                class="w-1/2"
                label="Delivery Order"
                :value="detailData.clientIsDo ? 'Ya' : 'Tidak'"
              />
            </div>
            <DataWrapper
              class="w-6/12"
              label="No. Registrasi Pajak (NPWP)"
              :value="detailData.clientTaxNumber"
            />
          </template>
          <div class="py-3">
            <div class="border-b-2"></div>
          </div>
          <template v-if="type === 'Induk'">
            <DetailTaxInformation :detailData="detailData" />
            <div class="py-3">
              <div class="border-b-2"></div>
            </div>
          </template>

          <tempalte v-if="type === 'Cabang'">
            <Title label="Konfigurasi retur" />
            <DataWrapper
              class="w-1/2 py-2"
              label="Batas konfirmasi retur"
              :value="detailData.returnConfigLimit + ' hari'"
              v-if="detailData.isReturnConfig"
            />
            <DataWrapper
              class="w-1/2 py-2"
              label="Alasan retur perlu dikonfirmasi"
              :value="getReasonList(detailData.returnConfigReasonIds)"
              v-if="detailData.isReturnConfig"
            >
              <div class="flex flex-wrap gap-2 pt-2">
                <Chips
                  v-for="(reason, id) of getReasonList(detailData.returnConfigReasonIds)"
                  :key="id"
                  :label="reason"
                />
              </div>
            </DataWrapper>
            <div v-if="!detailData.isReturnConfig" class="text-14px font-semibold text-gray-lp-300">Tidak ada konfigurasi</div>
            <div class="py-3">
              <div class="border-b-2"></div>
            </div>
          </tempalte>

          <Title label="Informasi Kontak" />
          <div class="flex">
            <DataWrapper
              class="w-1/2"
              label="Nama"
              :value="detailData.clientContact.clientContactName"
            />
            <DataWrapper
              class="w-1/2"
              label="Jabatan"
              :value="detailData.clientContact.clientContactJobTitle"
            />
          </div>
          <div class="flex">
            <DataWrapper
              class="w-1/2"
              label="Email"
              :value="detailData.clientContact.clientContactEmail"
            />
            <DataWrapper
              class="w-1/2"
              label="No. Telepon"
              :value="
                '+' +
                  convertPhoneNumber(
                    detailData.clientContact.clientContactPhone
                  )
              "
            />
          </div>

          <template v-if="isClientParent">
            <div class="py-3">
              <div class="border-b-2"></div>
            </div>
            <Title label="Informasi Pembayaran" />
            <div class="flex">
              <DataWrapper
                class="w-1/2"
                label="Metode Pembayaran"
                :value="detailData.clientPaymentMethod?.name"
              />
            </div>
          </template>

          <template v-if="type === 'Cabang'">
            <template v-if="detailData.clientIsDo">
              <div class="py-3">
                <div class="border-b-2"></div>
              </div>
              <DetailDeliveryOrder :detailData="detailData" />
            </template>
            <div class="py-3">
              <div class="border-b-2"></div>
            </div>
            <template v-if="detailData.clientIsCod">
              <Title label="Pengembalian STT return" />
              <Title label="Detail Penerima" :fontSize="14" />
              <div class="grid grid-cols-2 gap-6">
                <DataWrapper
                  class="col-span-2"
                  label="Nama Penerima"
                  :value="detailData.clientCodReject.clientCodName"
                />
                <DataWrapper
                  class="col-span-2"
                  label="Alamat Penerima"
                  :value="detailData.clientCodReject.clientCodAddress"
                />
                <DataWrapper
                  label="Kecamatan, Kota"
                  :value="detailData.clientCodReject.clientCodDistrict?.name"
                />
                <DataWrapper
                  label="No. Telepon"
                  :value="
                    '+' +
                      convertPhoneNumber(
                        detailData.clientCodReject.clientCodPhone
                      )
                  "
                />
                <div v-if="isEnableCodOngkir" class="py-3 col-span-2">
                  <div class="py-3 col-span-2">
                    <div class="border-b-2"></div>
                  </div>
                  <Title label="Tipe COD" :fontSize="14" class="col-span-2"/>
                  <DataWrapper v-if="detailData.clientIsCod" class="col-span-2">
                    <div class="p-field-checkbox mt-3 ml-2 flex flex-row">
                      <img
                        src="@/app/ui/assets/images/cod-logo.png"
                        class="max-w-none w-16"
                        alt="cod-logo"
                      />
                      <label for="cod" class="mt-4 ml-2.5">Cash on delivery</label>
                    </div>
                  </DataWrapper>
                  <div
                  class="flex w-2/12 bg-gray-lp-200 py-4 rounded-md text-black-lp-300 justify-center mb-6 mt-4"
                  >
                    <span>{{ detailData.clientCodConfigAmount.name }}</span> 
                  </div>
                  <DataWrapper v-if="detailData.clientIsDfod" class="col-span-2">
                    <div class="p-field-checkbox mt-3 ml-2 mb-2 flex flex-row">
                      <img
                        src="@/app/ui/assets/images/dfod-logo.png"
                        class="max-w-none w-16"
                        alt="cod-logo"
                      />
                      <label for="cod" class="mt-2 ml-2.5">Delivery fee on delivery</label>
                    </div>
                  </DataWrapper>
                </div>
                <div class="py-3 col-span-2">
                  <div class="border-b-2"></div>
                </div>
                <Title label="Biaya & Persentase COD" :fontSize="14" class="col-span-2" />
                <DataWrapper
                  label="Biaya COD"
                  :value="detailData.clientCodReject.clientCodCommission + '%'"
                />
                <DataWrapper
                  v-if="isEnableCodOngkir"
                  label="Persentase Diskon COD"
                  :value="detailData.clientCodShipmentDiscount + '%'"
                />
                <DataWrapper
                  v-if="isEnableCodBooking"
                  class="w-1/2"
                  label="Biaya PAD"
                  :value="detailData.clientPadFee + '%'"
                />
              </div>
              <div class="py-3">
                <div class="border-b-2"></div>
              </div>
            </template>
            <Title label="Detail Induk Client" />
            <div class="flex">
              <DataWrapper
                class="w-1/2"
                label="Nama Induk Client"
                :value="
                  detailData.clientParentName.length === 0
                    ? '-'
                    : detailData.clientParentName
                "
              />
              <DataWrapper
                class="w-1/2"
                label="Nama Partner POS"
                :value="
                  detailData.clientPartner.clientPartnerName.length === 0
                    ? '-'
                    : detailData.clientPartner.clientPartnerName
                "
              />
            </div>
            <div class="flex">
              <DataWrapper
                class="w-1/2"
                label="Komisi POS"
                :value="posCommision + '%'"
              />
              <DataWrapper class="w-1/2" label="Tipe Komisi">
                <div class="my-1">
                  <div class="text-black-lp-300 capitalize">
                    {{
                      detailData.clientPartner
                        .clientPartnerQuantifierCommission ===
                      "publish_rate_shipping_surcharge"
                        ? "Publish Rate + Shipping Surcharge"
                        : startCase(
                            detailData.clientPartner.clientPartnerQuantifierCommission.replace(
                              /_/g,
                              " "
                            )
                          )
                    }}
                  </div>
                </div>
              </DataWrapper>
            </div>
            <div class="flex">
              <DataWrapper class="w-1/2" label="Pembilang Komisi">
                <div>
                  {{
                    startCase(
                      detailData.clientPartner.clientPartnerNumeratorCommision
                    )
                  }}
                </div>
              </DataWrapper>
            </div>
          </template>
          <template v-if="type === 'Induk'">
            <div class="py-3">
              <div class="border-b-2"></div>
            </div>
            <DetailBillingInformation :detailData="detailData" />
            <div class="py-3">
              <div class="border-b-2"></div>
            </div>
            <Title label="Informasi Bank" />
            <div class="flex">
              <DataWrapper
                class="w-1/2"
                label="Nama Rekening"
                :value="beneficiaryDetail[0]?.bankAccountName"
              />
              <DataWrapper
                class="w-1/2 capitalize"
                label="Nama Bank"
                :value="beneficiaryDetail[0]?.bankName"
              />
            </div>
            <div class="flex">
              <DataWrapper
                class="w-1/2"
                label="No Rekening"
                :value="beneficiaryDetail[0]?.bankAccountNumber"
              />
              <DataWrapper
                class="w-1/2"
                label="Email"
                :value="beneficiaryDetail[0]?.bankAccountEmail"
              />
            </div>
            <div class="py-3">
              <div class="border-b-2"></div>
            </div>
            <DetailBankSettlementInformation :detailData="detailData" />
          </template>
        </div>
      </Card>
      <div v-show="activeTab === 'harga'">
        <div class="bg-gray-lp-1100 p-2 opacity-75 mb-2">Pengajuan Harga</div>
        <Card>
          <div class="p-6 flex">
            <DataWrapper label="Status Harga" class="pb-2 w-1/6">
              <div class="flex my-1 gap-x-4">
                <div
                  :class="
                    `rounded-full px-2 py-0 text-center ${
                      detailData.clientCurrentRate.clientStatusCustomRate.toLowerCase() ===
                      'approved'
                        ? 'bg-green-lp-300 text-green-lp-200'
                        : detailData.clientCurrentRate.clientStatusCustomRate.toLowerCase() ===
                          'requested'
                        ? 'bg-yellow-lp-200 text-yellow-lp-100'
                        : detailData.clientCurrentRate.clientStatusCustomRate.toLowerCase() ===
                          'uploading'
                        ? 'bg-yellow-lp-300 text-white'
                        : 'bg-red-300 text-red-lp-200'
                    }`
                  "
                >
                  <span class="capitalize">
                    {{ detailData.clientCurrentRate.clientStatusCustomRate }}
                    <span
                      v-if="
                        detailData.clientCurrentRate.clientStatusCustomRate.toLowerCase() ===
                          'uploading'
                      "
                    >
                      {{ detailData.dataProcessed }} /
                      {{ detailData.totalData }}
                    </span>
                  </span>
                </div>
                <lp-button
                  v-if="
                    detailData.clientCurrentRate.clientStatusCustomRate.toLowerCase() ===
                      'uploading' &&
                      detailData.dataProcessed < detailData.totalData &&
                      priceTypeRenewRates !== 'basic'
                  "
                  compact
                  text-color="red-lp-100"
                  flat
                  title="Coba Lagi"
                  @click="retryUploadClientRate"
                />
              </div>
            </DataWrapper>
            <template
              v-if="
                detailData.clientCurrentRate.clientStatusCustomRate.toLowerCase() !==
                  'uploading'
              "
            >
              <DataWrapper
                class="w-2/6"
                label="Periode Harga"
                :value="basicRatePeriod"
                v-if="type === 'Induk'"
              />
              <div class="w-3/5 flex flex-col">
                <div
                  class="w-full flex"
                  v-if="detailData.clientCurrentRate.clientVersionBaseRate"
                >
                  <DataWrapper
                    class="w-2/6 pr-1"
                    label="Versi Harga Normal"
                    :value="detailData.clientCurrentRate.clientVersionBaseRate"
                  />
                  <DataWrapper
                    class="w-1/6"
                    label="Diskon"
                    :value="
                      `${detailData.clientCurrentRate.clientDiscountBaseRate}%`
                    "
                  />
                  <DataWrapper
                    label="Berkas Lampiran"
                    class="w-3/5"
                    v-if="type === 'Induk'"
                  >
                    <div class="my-1">
                      <DownloadAttachment
                        :name="
                          detailData.clientCurrentRate.clientFileNameBaseRate
                        "
                        :url="detailData.clientCurrentRate.clientFileBaseRate"
                        :img="true"
                        :maxLength="40"
                        :bordered="false"
                      />
                    </div>
                  </DataWrapper>
                </div>
                <template
                  v-if="
                    detailData.clientIsCustomRate !== 'basic' &&
                      type === 'Induk'
                  "
                >
                  <div
                    v-if="detailData.clientCurrentRate.clientVersionBaseRate"
                    class="py-3"
                  >
                    <div class="border-b-2"></div>
                  </div>
                  <div class="flex w-full">
                    <DataWrapper
                      class="w-6/12 pr-6"
                      label="Versi Harga Khusus"
                      :value="
                        detailData.clientCurrentRate.clientVersionCustomRate
                      "
                    />
                    <div class="w-3/5 flex flex-col">
                      <DataWrapper
                        :label="
                          `Berkas Lampiran ${
                            detailData.clientCurrentRate.clientVersionBaseRate
                              ? 'Asli'
                              : ''
                          }`
                        "
                        class="w-full"
                      >
                        <div class="my-1">
                          <DownloadAttachment
                            :name="
                              detailData.clientCurrentRate
                                .clientFileNameCustomRate
                            "
                            :url="
                              detailData.clientCurrentRate.clientFileCustomRate
                            "
                            :maxLength="40"
                            :img="true"
                            :bordered="false"
                          />
                        </div>
                      </DataWrapper>
                      <DataWrapper
                        label="Berkas Lampiran gagal"
                        class="w-full"
                        v-if="
                          detailData.clientCurrentRate.clientErrorFileCustomRate
                        "
                      >
                        <div class="my-1">
                          <DownloadAttachment
                            :name="
                              detailData.clientCurrentRate
                                .clientErrorNameCustomRate
                            "
                            :url="
                              detailData.clientCurrentRate
                                .clientErrorFileCustomRate
                            "
                            :img="true"
                            :maxLength="40"
                            error
                            errorCaption="Terdapat kesalahan pada berkas"
                          />
                        </div>
                      </DataWrapper>
                    </div>
                  </div>
                </template>
                <div class="w-full flex justify-between">
                  <div />
                  <div class="w-1/5">
                    <button-fill
                      v-if="isEditAble"
                      title="Perbaiki"
                      @click="() => onConfirmFixingRates(true)"
                      class="bg-red-lp-300 w-1/5"
                    />
                  </div>
                </div>
              </div>
            </template>
          </div>
        </Card>
      </div>
    </template>
  </DetailLayout>

  <!-- Approval Confirmation -->
  <Modal
    v-if="isShowModal"
    :onSubmit="confirmationModal?.onSubmit"
    :onClose="onResetModal"
    :title="confirmationModal?.title"
    :message="confirmationModal?.message"
    image="warning"
    :textSuccess="confirmationModal?.textSuccess"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Rejected To Edit Confirmation -->
  <Modal
    v-show="rejectToEditConfirmation"
    :onSubmit="onRejectToEdit"
    :onClose="closeRejectToEditConfirmation"
    title="Sudahkah Anda Download Berkas Failed ?"
    message="Silahkan download berkas terlebih dahulu untuk melihat kesalahan."
    image="warning"
    textSuccess="Ubah"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Reject Confirmation -->
  <Modal
    v-show="rejectConfirmation"
    :onSubmit="onRejected"
    :onClose="closeRejectConfirmation"
    title="Konfirmasi Penolakan Client"
    :message="
      `${
        type === 'Induk' ? 'Pilih' : 'Masukan'
      } alasan penolakan agar mempermudah dalam perbaikan aktivitas`
    "
    image="warning"
    :isDisabled="isDisableReject"
    textSuccess="Tolak"
    textCancel="Kembali"
    class="px-8"
  >
    <template #custom>
      <div class="pt-3">
        <lp-input
          v-if="type === 'Cabang'"
          type="textarea"
          text-area-rows="1"
          v-model="selectedReason"
          placeholder="Masukan alasan penolakan"
        />
        <Select
          v-else
          class="w-full text-left"
          :dataSelect="rejectedReasons"
          :value="selectedReason"
          :isOpenMenu="openSelect"
          :onOpenSelect="() => (openSelect = true)"
          :onCloseSelect="() => (openSelect = false)"
          :onChooseSelect="
            (name, val) => {
              selectedReason = val;
              openSelect = false;
            }
          "
        />
      </div>
    </template>
  </Modal>

  <!-- Modal Success -->
  <Modal
    v-show="approvalSuccess"
    :onSubmit="onApprovalSuccess"
    :title="titleSuccess"
    :message="messageSuccess"
    image="image-modal-success"
    textSuccess="Ok"
    class="px-8"
  />

  <!-- modal error -->
  <ErrorMessage
    v-show="isErrorRenewRates"
    :onCancel="handleError"
    :errorType="errorCause"
    :onTryAgain="
      () => {
        selectedReason === '' ? onApproved() : onRejected();
      }
    "
    modal
  />

  <!-- Edit Detail -->
  <ModalEditDetail v-model="isEditDetail" @resetData="getDetail" />

  <!-- Edit Renew Rates -->
  <RenewRates
    v-if="isRenewRates"
    @close="onResetModal"
    :isManagement="false"
    @success="getDetail"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import {
  checkRolePermission,
  formatDateWithoutTime,
  formatDate,
  convertPhoneNumber
} from "@/app/infrastructures/misc/Utils";
import { CLIENT } from "@/app/infrastructures/misc/RolePermission";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import CreateUpdate from "@/app/ui/components/data-wrapper/create-update.vue";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { BeneficiaryAccountController } from "@/app/ui/controllers/BeneficiaryAccountController";
import ModalEditDetail from "../component/modal-edit-detail.vue";
import RenewRates from "../../client-management/component/popup-renew-rates.vue";
import { BankDetail } from "@/domain/entities/ClientRegistration";
import { ClientController } from "@/app/ui/controllers/ClientController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import startCase from "lodash/startCase";
import DetailTaxInformation from "@/app/ui/views/sales/clients/client-registration/detail/detail-tax-information.vue";
import DetailBillingInformation from "@/app/ui/views/sales/clients/client-registration/detail/detail-billing-information.vue";
import DetailBankSettlementInformation from "@/app/ui/views/sales/clients/client-registration/detail/detail-bank-settlement-information.vue";
import DetailDeliveryOrder from "@/app/ui/views/sales/clients/client-registration/detail/detail-delivery-order.vue";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { PodDexController } from "@/app/ui/controllers/PodDexController";
import { ReasonListDex } from "@/data/payload/api/PodDexRequest";
@Options({
  components: {
    DetailBankSettlementInformation,
    DetailBillingInformation,
    DetailTaxInformation,
    DetailLayout,
    CreateUpdate,
    Title,
    ModalEditDetail,
    RenewRates,
    DetailDeliveryOrder
  },
  computed: {
    isEditAble() {
      const clientStatus =
        this.type === "Induk"
          ? this.detailData.clientCurrentRate.clientStatusCustomRate.toLowerCase() ===
              "requested" ||
            this.detailData.clientCurrentRate.clientStatusCustomRate.toLowerCase() ===
              "rejected"
          : this.detailData.clientStatus.toLowerCase() === "waiting" ||
            this.detailData.clientStatus.toLowerCase() === "rejected";
      return checkRolePermission(CLIENT.REGISTRATION_EDIT) && clientStatus;
    },
    isApproveAble() {
      const clientStatus =
        this.type === "Induk"
          ? this.detailData.clientCurrentRate.clientStatusCustomRate.toLowerCase() ===
            "requested"
          : this.detailData.clientStatus.toLowerCase() === "waiting";
      return checkRolePermission(CLIENT.REGISTRATION_APPROVAL) && clientStatus;
    }
  }
})
export default class DetailClient extends Vue {
  mounted() {
    PodDexController.getReasonList(new ReasonListDex({statusCode: '', reasonStatus: 'active', isCreateTicketSf: true}))
  }
  getReasonList(val: string) {
    const ListReason = PodDexController.reasonList.map(item => {
      return {
        name: item.statusCode + ' - ' + item.reasonDescription,
        value: item.reasonId,
      }
    })

    if (val === "all") { return ["Semua alasan"] }
    else {
      const ids = val.split(",").map(Number);
      const reasons = ListReason.filter(item => ids.includes(item.value));
      return reasons.map(item => item.name);
    }
  }

  get isEnableCodBooking() {
    return FlagsMedusa.config_new_cod_booking_enable.isEnabled();
  }
  get isEnableCodOngkir() {
    return FlagsMedusa.config_cod_ongkir_enable.isEnabled();
  }
  get isElexys() {
    return FlagsMedusa.config_extra_receipt.isEnabled();
  }

  // misc variable
  approvalConfirmation = false;
  convertPhoneNumber: any = convertPhoneNumber;
  get approvalSuccess() {
    return ClientRegistrationController.openModalSuccess;
  }
  rejectConfirmation = false;
  rejectToEditConfirmation = false;
  openSelect = false;
  titleSuccess = "";
  messageSuccess = "";
  rejectedReasons = [
    {
      name: "Pilih alasan penolakan",
      value: ""
    },
    {
      name: "Diskon Tidak Disetujui",
      value: "Diskon Tidak Disetujui"
    },
    {
      name: "Custom Rates Tidak Disetujui",
      value: "Custom Rates Tidak Disetujui"
    },
    {
      name: "Diskon & Custom Rate Tidak Disetujui",
      value: "Diskon & Custom Rate Tidak Disetujui"
    }
  ];
  selectedReason = "";

  get id(): number {
    return Number(this.$route.params.id);
  }

  // Get Data
  created() {
    this.getDetail();
  }

  getDetail() {
    ClientRegistrationController.getDetail(this.id);
  }

  get beneficiaryDetail() {
    return BeneficiaryAccountController.beneficiaryList.data;
  }

  get clientCategory() {
    if (this.detailData.clientCategory === "B2B") {
      return "Business to Business";
    } else if (this.detailData.clientCategory === "B2C") {
      return "Business to Customer";
    } else if (this.detailData.clientCategory === "C2C") {
      return "Customer to Customer";
    } else {
      return "Small Medium Business";
    }
  }

  get idClient() {
    return String(this.detailData.id);
  }

  get posCommision() {
    return String(this.detailData.clientPartner.clientPartnerCommissionAmount);
  }

  // Detail Data
  get detailData() {
    return ClientRegistrationController.clientRegistrationDetail;
  }
  get clientStatus() {
    return ClientRegistrationController.clientStatus;
  }

  get convertCreatedAt() {
    return formatDateWithoutTime(this.detailData.clientCreatedAt);
  }

  get convertUpdatedAt() {
    return formatDateWithoutTime(this.detailData.clientUpdatedAt);
  }

  get basicRatePeriod() {
    return `${formatDateWithoutTime(
      this.detailData.clientCurrentRate.clientRateVersionStartDate
    )} - ${formatDateWithoutTime(
      this.detailData.clientCurrentRate.clientRateVersionEndate
    )}`;
  }

  get customRatePeriod() {
    return `${formatDateWithoutTime(new Date())} - ${formatDateWithoutTime(
      new Date()
    )}`;
  }

  get rejectedBy() {
    return this.detailData.clientStatusUpdatedBy
      ? this.detailData.clientStatusUpdatedBy
      : this.detailData.clientUpdatedBy;
  }

  get rejectedAt() {
    return this.detailData.clientStatusUpdatedAt
      ? formatDate(this.detailData.clientStatusUpdatedAt)
      : formatDate(this.detailData.clientUpdatedAt);
  }

  // Loading
  get isLoading() {
    return ClientRegistrationController.isLoading;
  }

  // route navigation
  goBack() {
    this.$router.push("/client/client-registration");
  }

  // edit
  isRenewRates = false;
  setRenewRates(value: boolean) {
    this.isRenewRates = value;
  }

  isEditDetail = false;
  isEditRate = false;
  goEdit() {
    if (this.beneficiaryDetail.length) {
      ClientRegistrationController.setBankDetail(
        new BankDetail({
          bankLabel: this.beneficiaryDetail[0]?.bankAccountLabel,
          bankName: this.beneficiaryDetail[0]?.bankName,
          accountNo: this.beneficiaryDetail[0]?.bankAccountNumber,
          accountName: this.beneficiaryDetail[0]?.bankAccountName,
          email: this.beneficiaryDetail[0]?.bankAccountEmail,
          logo: this.beneficiaryDetail[0]?.bankAccountLogo
        })
      );
    } else {
      ClientRegistrationController.setBankDetail(new BankDetail());
    }

    this.isEditDetail = true;
  }

  // Handle Error
  get isError() {
    return ClientRegistrationController.isError;
  }

  get isErrorRenewRates() {
    return ClientRegistrationController.isErrorRenewRates;
  }

  get errorCause() {
    return ClientRegistrationController.isErrorCause;
  }

  get type() {
    if (this.detailData.clientType === "Client Induk") {
      return "Induk";
    } else {
      return "Cabang";
    }
  }

  handleError() {
    ClientRegistrationController.handleError();
  }

  // handle approval
  onApproved() {
    this.approvalConfirmation = false;
    this.messageSuccess = `Permintaan Client “${this.detailData.clientName}” berhasil disetejui`;
    this.titleSuccess = "Permintaan Client Berhasil Disetujui !";
    ClientRegistrationController.approveClientRegistration({ id: this.id });
  }
  openApprovalConfirmation() {
    this.approvalConfirmation = true;
  }
  closeApprovalConfirmation() {
    this.approvalConfirmation = false;
  }
  onApprovalSuccess() {
    ClientRegistrationController.setOpenModalSuccess(false);
    this.goBack();
  }

  get isDisableReject() {
    return this.selectedReason === "";
  }
  onRejected() {
    this.rejectConfirmation = false;
    this.messageSuccess = `Permintaan Client “${this.detailData.clientName}” berhasil ditolak. Alasan penolakan akan terlihat pada detail status aktivitas.`;
    this.titleSuccess = "Permintaan Client Berhasil Ditolak !";
    ClientRegistrationController.rejectClientRegistration({
      id: this.id,
      rejectReason: this.selectedReason
    });
  }
  openRejectConfirmation() {
    this.rejectConfirmation = true;
  }
  closeRejectConfirmation() {
    this.rejectConfirmation = false;
    this.selectedReason = "";
  }

  onRejectToEdit() {
    this.rejectToEditConfirmation = false;
    this.goEdit();
  }
  openRejectToEditConfirmation() {
    this.rejectToEditConfirmation = true;
  }
  closeRejectToEditConfirmation() {
    this.rejectToEditConfirmation = false;
  }

  // fixing confirm
  isConfirmFixingRates = false;
  onConfirmFixingRates(value: boolean) {
    this.isConfirmFixingRates = value;
  }

  get isShowModal() {
    return this.approvalConfirmation || this.isConfirmFixingRates;
  }
  onResetModal() {
    this.closeApprovalConfirmation();
    this.onConfirmFixingRates(false);
    this.setRenewRates(false);
  }
  get confirmationModal() {
    if (this.approvalConfirmation) {
      return {
        title: "Konfirmasi Persetujuan Client",
        message:
          "Sebelum menyetujui permintaan ini, pastikan seluruh data client sudah benar dan sesuai.",
        textSuccess: "Approve",
        onSubmit: this.onApproved
      };
    } else if (this.isConfirmFixingRates) {
      return {
        title: "Konfirmasi Perbaikan",
        message: `Anda yakin ingin memperbaiki harga Client<br/>“${this.detailData.clientName}” ?`,
        textSuccess: "Perbaiki",
        onSubmit: () => {
          this.onConfirmFixingRates(false);
          this.setRenewRates(true);
        }
      };
    }
    return null;
  }

  // tabs
  isRatesTab = false;
  activeTab = "detail-induk-client";
  tabs = [
    {
      name: "detail-induk-client",
      title: "Detail Induk Client",
      isRatesTab: false
    },
    { name: "harga", title: "Pilihan Harga", isRatesTab: true }
  ];

  changeTabs(value: boolean, name: string) {
    this.isRatesTab = value;
    this.activeTab = name;
  }

  isTabActive(name: string) {
    return name === this.activeTab;
  }

  get priceTypeRenewRates() {
    if (
      this.detailData.clientCurrentRate.clientVersionBaseRate &&
      this.detailData.clientCurrentRate.clientVersionCustomRate
    ) {
      return "mix";
    }
    if (
      !this.detailData.clientCurrentRate.clientVersionBaseRate &&
      this.detailData.clientCurrentRate.clientVersionCustomRate
    ) {
      return "custom";
    }
    return "basic";
  }

  async retryUploadClientRate() {
    const resp = await ClientController.retryUploadClientRate({
      clientId: this.detailData.id,
      rateVersionId: this.detailData.clientCurrentRate?.clientCustomRateId || 0
    });
    if (resp) {
      MainAppController.setSnackbarMessage("Upload ulang client rate berhasil");
      MainAppController.setSnackbarTimeout(2000);
      MainAppController.setSnackbar(true);
      this.getDetail();
    }
  }

  get isClientParent(): boolean {
    return this.type === "Induk";
  }

  startCase(str: string) {
    return startCase(str);
  }
}
</script>
