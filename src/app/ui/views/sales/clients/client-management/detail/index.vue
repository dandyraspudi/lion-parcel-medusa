<template>
  <div
    class="pt-8 bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full"
  >
    <Breadcrumb />
    <DetailLayout
      :onBack="goBack"
      :loading="isLoading"
      :error="isError"
      :errorType="errorCause"
      :onTryAgain="getDetail"
      :title="detailData.clientName"
      :full-page="true"
      :vertical-separator="false"
    >
      <template #data>
        <Card v-if="isApproveAble && statusRenewal === 'requested'">
          <div class="p-6">
            <div class="text-16px font-semibold">
              Pembaruan Harga Induk Client
            </div>
            <div class="flex items-center justify-between">
              <div class="text-12px xxl:text-14px text-gray-lp-600 font-normal">
                Sebelum menyetujui permintaan ini, pastikan seluruh data Client
                sudah benar dan sesuai.
              </div>
              <div class="flex items-center gap-x-4">
                <lp-button
                  @click="confirmation(1)"
                  title="Tolak"
                  outline
                  textColor="red-lp-200"
                  color="red-lp-200"
                />
                <lp-button
                  @click="confirmation(0)"
                  title="Setujui"
                  textColor="white"
                  color="red-lp-300"
                />
              </div>
            </div>
          </div>
        </Card>
        <Card>
          <div class="flex flex-row items-center px-6 py-3">
            <div class="w-1/5 pr-6 text-center">
              <img
                class="mx-auto mb-2"
                src="@/app/ui/assets/svg/multi-people.svg"
                alt=""
              />
              <div class="text-20px font-semibold break-words ellipsis-2">
                {{ detailData.clientName }}
              </div>
              <template v-if="isParentClient">
                <div class="font-normal text-gray-lp-800 text-12px mt-6">
                  Saldo Tersedia
                </div>
                <div
                  v-if="!loadingBalance"
                  class="my-1 text-16px text-black-lp-300"
                >
                  {{ convertClientBalance }}
                </div>
                <skeleton v-else class="mx-auto my-1" width="10rem" />
              </template>
            </div>
            <div class="w-4/5 pl-6 border-l">
              <div class="grid grid-cols-3 gap-x-6">
                <div>
                  <DataWrapper label="Status Client">
                    <div class="flex items-center gap-x-4">
                      <Chips
                        class="my-2"
                        v-bind="
                          translateStatusClient(
                            detailData.clientIsBanned ? 'freeze' : 'active'
                          )
                        "
                        rounded
                      />
                      <lp-button
                        v-if="isEditAble"
                        compact
                        text-color="red-lp-100"
                        flat
                        title="Ubah"
                        @click="handleFreezeUnFreeze"
                      />
                    </div>
                  </DataWrapper>
                  <div
                    v-if="detailData.clientIsBanned"
                    class="rounded items-start flex text-12px bg-gray-lp-200 text-gray-lp-800 p-2 mt-2"
                  >
                    <img
                      class="mr-4"
                      src="@/app/ui/assets/svg/info-red.svg"
                      alt="info"
                    />
                    {{ detailData.clientBannedReason }}
                  </div>
                  <CreateUpdate
                    :createdAt="detailData.clientCreatedAt"
                    :createdBy="detailData.clientCreatedBy"
                    :updatedAt="detailData.clientUpdatedAt"
                    :updatedBy="detailData.clientUpdatedBy"
                  />
                </div>
                <div v-if="isParentClient">
                  <DataWrapper label="Status Harga Saat Ini">
                    <div class="flex items-center">
                      <Chips
                        class="my-2"
                        v-bind="translateStatusClient(statusRates)"
                        rounded
                      />
                    </div>
                  </DataWrapper>
                  <div
                    v-if="statusRatesCaption"
                    class="rounded items-start flex text-12px bg-gray-lp-200 text-gray-lp-800 p-2 mt-2"
                  >
                    <img
                      class="mr-4"
                      src="@/app/ui/assets/svg/info-red.svg"
                      alt="info"
                    />
                    {{ statusRatesCaption }}
                  </div>
                  <div class="py-3">
                    <div class="font-normal text-gray-lp-800 text-12px mb-2">
                      Tanggal Disetujui
                    </div>
                    <div class="my-1 text-black-lp-300">
                      {{ approvedAt }}
                    </div>
                    <div class="text-gray-lp-300">
                      {{ detailData.clientCurrentRate.clientStatusUpdatedBy }}
                    </div>
                  </div>
                </div>
                <div
                  v-if="
                    isParentClient &&
                      detailData.clientRenewalRate.clientCustomRateId !== 0
                  "
                >
                  <DataWrapper label="Status Pembaruan">
                    <div class="flex items-center">
                      <Chips
                        class="my-1"
                        v-bind="translateStatusClient(statusRenewal)"
                        :label="
                          statusRenewal === 'uploading'
                            ? `${translateStatusClient(statusRenewal).label} ${
                                detailData.dataProcessed
                              }/${detailData.totalData}`
                            : translateStatusClient(statusRenewal).label
                        "
                        rounded
                      />
                    </div>
                  </DataWrapper>
                  <div
                    v-if="statusRenewalCaptions"
                    class="rounded items-start flex text-12px bg-gray-lp-200 text-gray-lp-800 p-2 mt-2"
                  >
                    <img
                      class="mr-4"
                      src="@/app/ui/assets/svg/info-red.svg"
                      alt="info"
                    />
                    {{ statusRenewalCaptions }}
                  </div>
                  <div v-if="statusRenewal === 'rejected'" class="py-3">
                    <div class="font-normal text-gray-lp-800 text-12px mb-2">
                      Tanggal Ditolak
                    </div>
                    <div class="my-1 text-black-lp-300">
                      {{ statusRenewalUpdateAt }}
                    </div>
                    <div class="text-gray-lp-300">
                      {{ detailData.clientStatusUpdatedBy }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
        <div
          v-if="isParentClient"
          class="flex gap-x-6 text-16px border-b border-gray-lp-400"
        >
          <button
            v-for="tab in tabs"
            :key="tab.name"
            @click="changeTabs(tab.name)"
            :class="
              `pb-2 px-6 font-semibold hover:text-red-lp-100 focus:outline-none ${
                isTabActive(tab.name)
                  ? 'text-red-lp-100 border-b-2 border-red-lp-100'
                  : 'text-gray-lp-600'
              }`
            "
          >
            {{ tab.title }}
          </button>
        </div>
        <Card v-if="tabActive === 'detail-client'">
          <div class="p-6 space-y-6 relative">
            <div class="flex justify-between">
              <Title v-if="isParentClient" label="Detail Induk Client" />
              <Title v-else label="Detail Cabang Client" />
            </div>
            <lp-button
              v-if="isEditAble && statusRates !== 'expired'"
              class="absolute top-0 right-0 mr-6"
              text-color="red-lp-300"
              title="Ubah"
              outline
              iconLeft="pencil-alt"
              @click="setShowEditBasicInformation"
            />
            <DetailParentClient
              v-if="isParentClient"
              :detailData="detailData"
            />
            <DetailBranchClient v-else :detailData="detailData" />
            <div class="py-3">
              <div class="border-b-2"></div>
            </div>
            <template v-if="isParentClient">
              <DetailTaxInformation :detailData="detailData" />
              <div class="py-3">
                <div class="border-b-2"></div>
              </div>
            </template>
            <DetailContactInformation :detailData="detailData" />
            <DetailConfigRetur v-if="!isParentClient" :detailData="detailData" />
            <template v-if="isParentClient">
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

            <template v-if="detailData.clientIsDo">
              <div class="py-3">
                <div class="border-b-2" />
              </div>
              <DetailDeliveryOrder :detailData="detailData" />
            </template>

            <div v-if="!isParentClient" class="py-3">
              <div class="border-b-2"></div>
            </div>
            <DetailCodrej
              v-if="!isParentClient && detailData.clientIsCod"
              :detailData="detailData"
            />
            <div v-if="!isParentClient && detailData.clientIsCod" class="py-3">
              <div class="border-b-2"></div>
            </div>
            <DetailParentBranch
              v-if="!isParentClient"
              :detailData="detailData"
            />
            <template v-if="isParentClient">
              <div class="py-3">
                <div class="border-b-2"></div>
              </div>
              <DetailBillingInformation :detailData="detailData" />
              <div class="py-3">
                <div class="border-b-2"></div>
              </div>
              <DetailBankInformation :detailData="detailData" />
              <div class="py-3">
                <div class="border-b-2"></div>
              </div>
              <DetailBankSettlementInformation :detailData="detailData" />
            </template>
          </div>
        </Card>
        <template v-if="tabActive === 'detail-rates-client'">
          <div class="space-y-2">
            <div
              class="bg-gray-lp-200 text-gray-lp-800 text-12px xxl:text-14px font-medium py-1 px-4"
            >
              Harga saat ini
            </div>
            <Card>
              <div class="py-6">
                <div class="px-4 flex flex-row w-full gap-x-4">
                  <div class="flex flex-row w-5/12">
                    <DataWrapper
                      :padded="true"
                      class="w-4/12 whitespace-no-wrap"
                      label="Status Harga"
                    >
                      <Chips
                        class="my-1"
                        v-bind="translateStatusClient(statusRates)"
                        rounded
                      />
                    </DataWrapper>
                    <DataWrapper
                      :padded="true"
                      class="w-8/12 whitespace-no-wrap"
                      label="Periode Harga"
                    >
                      <div class="flex my-1 items-center">
                        <div>
                          {{ basicRatePeriod }}
                        </div>
                        <lp-button
                          v-if="statusRates !== 'expired' && isEditAble"
                          text-color="red-lp-300"
                          title="Ubah"
                          compact
                          class="ml-2"
                          flat
                          @click="setEditCurrentRate(true)"
                        />
                      </div>
                    </DataWrapper>
                  </div>
                  <div class="flex flex-row flex-wrap w-7/12">
                    <template
                      v-if="detailData.clientCurrentRate.clientFileNameBaseRate"
                    >
                      <DataWrapper
                        :padded="true"
                        class="w-5/12 break-words"
                        label="Versi Harga Normal"
                        :value="
                          detailData.clientCurrentRate.clientVersionBaseRate
                        "
                      >
                      </DataWrapper>
                      <DataWrapper
                        :padded="true"
                        class="w-3/12 whitespace-no-wrap"
                        label="Diskon"
                        :value="
                          `${detailData.clientCurrentRate.clientDiscountBaseRate}%`
                        "
                      />
                      <DataWrapper
                        :padded="true"
                        class="w-4/12 whitespace-no-wrap"
                        label="Berkas Lampiran"
                      >
                        <div class="flex my-1 items-start">
                          <img
                            src="@/app/ui/assets/svg/attachment.svg"
                            alt="attachment"
                          />
                          <div class="ml-2 w-40 truncate">
                            {{
                              detailData.clientCurrentRate
                                ?.clientFileNameBaseRate
                            }}
                          </div>
                          <lp-button
                            @click="
                              download(
                                detailData.clientCurrentRate.clientFileBaseRate,
                                detailData.clientCurrentRate
                                  .clientFileNameBaseRate
                              )
                            "
                            class="ml-2"
                            text-color="red-lp-300"
                            flat
                            compact
                            icon="download"
                          />
                        </div>
                      </DataWrapper>
                    </template>
                    <template
                      v-if="
                        detailData.clientCurrentRate
                          .clientFileNameCustomRate !== ''
                      "
                    >
                      <div
                        v-if="
                          detailData.clientCurrentRate.clientFileNameBaseRate
                        "
                        class="pt-2 pb-3 w-full"
                      >
                        <hr />
                      </div>
                      <DataWrapper
                        :padded="true"
                        class="w-5/12 break-words"
                        label="Versi Harga Khusus"
                        :value="
                          detailData.clientCurrentRate.clientVersionCustomRate
                        "
                      />
                      <div class="w-3/12"></div>
                      <DataWrapper
                        :padded="true"
                        class="w-4/12 whitespace-no-wrap"
                        label="Berkas Lampiran Asli"
                      >
                        <div class="flex items-start my-1">
                          <img
                            src="@/app/ui/assets/svg/attachment.svg"
                            alt="attachment"
                          />
                          <div class="ml-2 w-40 truncate">
                            {{
                              detailData.clientCurrentRate
                                ?.clientFileNameCustomRate
                            }}
                          </div>
                          <lp-button
                            @click="
                              download(
                                detailData.clientCurrentRate
                                  .clientFileCustomRate,
                                detailData.clientCurrentRate
                                  .clientFileNameCustomRate
                              )
                            "
                            text-color="red-lp-300"
                            class="ml-2"
                            flat
                            compact
                            icon="download"
                          />
                        </div>
                      </DataWrapper>
                    </template>
                  </div>
                </div>
              </div>
            </Card>
          </div>
          <div class="space-y-2">
            <div
              class="flex flex-row items-center space-x-4 bg-gray-lp-200 text-gray-lp-800 text-12px xxl:text-14px font-medium py-2 px-4 rounded"
            >
              <span>Pembaruan Harga :</span>
              <lp-button
                iconV2
                icon-left="bill-add"
                icon-color="white"
                text-color="white"
                :text-size="10"
                small
                title="Harga baru"
                @click="onAddRenewRates(true)"
                :disabled="unableToRenewRates"
              />
              <lp-button
                iconV2
                icon-left="reload"
                icon-size="4"
                icon-color="red-lp-100"
                text-color="red-lp-100"
                :text-size="10"
                small
                outline
                title="Perbarui Harga Saat Ini"
                @click="onUpdateRates(true)"
                :disabled="isDisableUpdateRates"
              />
            </div>
            <Card v-if="detailData.clientRenewalRate.clientCustomRateId !== 0">
              <div class="py-6">
                <div class="px-4 flex flex-row w-full gap-x-4">
                  <div class="flex flex-row w-5/12">
                    <DataWrapper
                      :padded="true"
                      class="w-4/12 whitespace-no-wrap"
                      :class="
                        `${statusRenewal === 'uploading' ? 'w-8/12' : 'w-4/12'}`
                      "
                      label="Status Harga"
                    >
                      <div class="flex w-full items-center gap-x-4">
                        <Chips
                          class="my-1"
                          v-bind="translateStatusClient(statusRenewal)"
                          :label="
                            statusRenewal === 'uploading'
                              ? `${
                                  translateStatusClient(statusRenewal).label
                                } ${detailData.dataProcessed}/${
                                  detailData.totalData
                                }`
                              : translateStatusClient(statusRenewal).label
                          "
                          rounded
                        />
                        <lp-button
                          v-if="
                            statusRenewal === 'uploading' &&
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
                    <DataWrapper
                      v-if="statusRenewal !== 'uploading'"
                      :padded="true"
                      class="w-8/12 whitespace-no-wrap"
                      label="Periode Harga"
                    >
                      <div class="my-1">
                        {{ customRatePeriod }}
                      </div>
                    </DataWrapper>
                  </div>
                  <div
                    v-if="statusRenewal !== 'uploading'"
                    class="flex flex-row flex-wrap w-7/12"
                  >
                    <template
                      v-if="detailData.clientRenewalRate.clientVersionBaseRate"
                    >
                      <DataWrapper
                        :padded="true"
                        class="w-5/12 break-words"
                        label="Versi Harga Normal"
                        :value="
                          detailData.clientRenewalRate.clientVersionBaseRate
                        "
                      />
                      <DataWrapper
                        :padded="true"
                        class="w-3/12 whitespace-no-wrap"
                        label="Diskon"
                        :value="
                          `${
                            detailData.clientRenewalRate.clientDiscountBaseRate
                              ? detailData.clientRenewalRate
                                  .clientDiscountBaseRate
                              : '0'
                          }%`
                        "
                      />
                      <DataWrapper
                        :padded="true"
                        class="w-4/12 whitespace-no-wrap"
                        label="Berkas Lampiran"
                      >
                        <div class="flex items-start my-1">
                          <img
                            src="@/app/ui/assets/svg/attachment.svg"
                            alt="attachment"
                          />
                          <div class="ml-2 w-40 truncate">
                            {{
                              detailData.clientRenewalRate
                                ?.clientFileNameBaseRate
                            }}
                          </div>
                          <lp-button
                            @click="
                              download(
                                detailData.clientRenewalRate
                                  ?.clientFileBaseRate,
                                detailData.clientRenewalRate
                                  ?.clientFileNameBaseRate
                              )
                            "
                            text-color="red-lp-300"
                            class="ml-2"
                            flat
                            compact
                            icon="download"
                          />
                        </div>
                      </DataWrapper>
                      <DataWrapper
                        :padded="true"
                        class="w-5/12 break-words"
                        label="Tanggal Aktif Harga"
                        :value="formatDateWithoutTime(getDetail.rateActiveDate)"
                      />
                    </template>
                    <template
                      v-if="
                        detailData.clientRenewalRate?.clientVersionCustomRate
                      "
                    >
                      <div
                        v-if="
                          detailData.clientRenewalRate?.clientVersionBaseRate
                        "
                        class="pt-2 pb-3 w-full"
                      >
                        <hr />
                      </div>
                      <DataWrapper
                        :padded="true"
                        class="w-5/12 break-words"
                        label="Versi Harga Khusus"
                        :value="
                          detailData.clientRenewalRate.clientVersionCustomRate
                        "
                      />
                      <div class="w-3/12"></div>
                      <DataWrapper
                        :padded="true"
                        class="w-4/12 whitespace-no-wrap"
                        label="Berkas Lampiran Asli"
                      >
                        <div class="flex items-start my-1">
                          <img
                            src="@/app/ui/assets/svg/attachment.svg"
                            alt="attachment"
                          />
                          <div class="ml-2 w-40 truncate">
                            {{
                              detailData.clientRenewalRate
                                ?.clientFileNameCustomRate
                            }}
                          </div>
                          <lp-button
                            @click="
                              download(
                                detailData.clientRenewalRate
                                  .clientFileCustomRate,
                                detailData.clientRenewalRate
                                  .clientFileNameCustomRate
                              )
                            "
                            text-color="red-lp-300"
                            class="ml-2"
                            flat
                            compact
                            icon="download"
                          />
                        </div>
                      </DataWrapper>
                      <template
                        v-if="
                          detailData.clientRenewalRate
                            ?.clientStatusCustomRate === 'rejected' &&
                            detailData.clientRenewalRate
                              ?.clientErrorFileCustomRate
                        "
                      >
                        <div class="w-5/12"></div>
                        <div class="w-3/12"></div>
                        <DataWrapper
                          :padded="true"
                          :border-failed="true"
                          class="w-4/12 whitespace-no-wrap"
                          label="Berkas Lampiran Gagal"
                        >
                          <div class="flex items-start my-1">
                            <img
                              src="@/app/ui/assets/svg/attachment.svg"
                              alt="attachment"
                            />
                            <div class="ml-2 w-40 truncate">
                              {{
                                detailData.clientRenewalRate
                                  ?.clientErrorNameCustomRate
                              }}
                            </div>
                            <lp-button
                              @click="
                                download(
                                  detailData.clientRenewalRate
                                    .clientErrorFileCustomRate,
                                  detailData.clientRenewalRate
                                    .clientErrorNameCustomRate
                                )
                              "
                              text-color="red-lp-300"
                              class="ml-2"
                              flat
                              compact
                              icon="download"
                            />
                          </div>
                        </DataWrapper>
                      </template>
                    </template>
                    <template
                      v-if="
                        statusRenewal !== 'approved' &&
                          statusRenewal !== 'uploading' &&
                          isEditAble
                      "
                    >
                      <div class="w-5/12"></div>
                      <div class="w-3/12"></div>
                      <div class="w-4/12 pt-6 text-right">
                        <lp-button
                          v-bind="styleButtonEditRenewRates"
                          @click="onEditRenewRates"
                        />
                      </div>
                    </template>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </template>
      </template>
    </DetailLayout>
  </div>
  <Confirmation
    @success="getDetail"
    v-model:isShow="isConfirmShow"
    :typeConfirm="typeConfirm"
    :clientName="detailData.clientName"
    :renewRatesId="detailData?.clientRenewalRate?.clientCustomRateId"
  />
  <!-- edit basic information -->
  <edit-basic-information
    v-model:show="showEditBasicInformation"
    v-model="detailClient"
    @success="getDetail"
    @resetData="getDetail"
  />

  <!-- Edit Current Rates Periode -->
  <EditCurrentPeriode
    :ModalShow="isEditCurrentRate"
    :onClose="() => setEditCurrentRate(false)"
    :onSubmit="onOpenSave"
  />

  <!-- Edit Renew Rates -->
  <RenewRates
    v-if="isAddRenewRates || isUpdateRenewalRates || isUpdateRates"
    :isUpdateRates="!isAddRenewRates && !isUpdateRenewalRates && isUpdateRates"
    @close="onCloseRates"
    :isAdd="isAddRenewRates && !isUpdateRenewalRates && !isUpdateRates"
    @success="getDetail"
  />

  <!-- Modal Success current rate periode -->
  <Modal
    v-show="openSuccess"
    :onSubmit="onCloseSuccess"
    title="Perubahan Berhasil Disimpan !"
    :message="`Periode harga Client “${clientName}” berhasil diubah`"
    image="image-modal-success"
    textSuccess="OK"
    class="px-8"
  />
  <!-- Save data current rate periode-->
  <Modal
    v-show="openSave"
    :onSubmit="_onEditPeriode"
    :onClose="onCloseSave"
    title="Konfirmasi Perubahan"
    :message="
      `Anda yakin ingin menyimpan perubahan Periode harga Client '${clientName}' ?`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Close when changed -->
  <Modal
    v-show="isEditTerminated"
    :onSubmit="() => onAddRenewRates(false)"
    :onClose="() => setEditTerminated(false)"
    title="Yakin Keluar Halaman ?"
    message="Anda belum selesai mengisi form. Permintaan tidak akan diproses jika Anda keluar dari halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
  />

  <freeze-unfreeze-popup
    v-if="freezeUnFreezeModal"
    v-model="freezeUnFreezeModal"
    v-bind="detailClientFreezeUnFreeze"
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
  ellipsisString,
  downloadFile,
  formatDateNumber,
  formatPrice
} from "@/app/infrastructures/misc/Utils";
import { CLIENT } from "@/app/infrastructures/misc/RolePermission";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import CreateUpdate from "@/app/ui/components/data-wrapper/create-update.vue";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import Confirmation from "../component/confirmation.vue";
import EditBasicInformation from "../component/edit-basic-information.vue";
import EditCurrentPeriode from "../component/edit-current-rate-periode.vue";
import RenewRates from "../component/popup-renew-rates.vue";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import DetailParentClient from "./detail-client-information/detail-parent-client.vue";
import DetailParentBranch from "./detail-client-information/detail-parent-branch.vue";
import DetailBranchClient from "./detail-client-information/detail-branch-client.vue";
import DetailContactInformation from "./detail-client-information/detail-contact-information.vue";
import DetailConfigRetur from "./detail-client-information/detail-config-retur.vue";
import DetailBankInformation from "./detail-client-information/detail-bank-information.vue";
import DetailCodrej from "./detail-client-information/detail-codrej-section.vue";
import DetailDeliveryOrder from "./detail-client-information/detail-delivery-order.vue";
import FreezeUnfreezePopup from "@/app/ui/views/sales/clients/client-management/component/freeze-unfreeze-popup.vue";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import { BeneficiaryAccountController } from "@/app/ui/controllers/BeneficiaryAccountController";
import { translateStatusClient } from "@/app/ui/views/sales/clients/client-management/utils-client-management";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ClientController } from "@/app/ui/controllers/ClientController";
import DetailTaxInformation from "@/app/ui/views/sales/clients/client-management/detail/detail-client-information/detail-tax-information.vue";
import DetailBillingInformation from "@/app/ui/views/sales/clients/client-management/detail/detail-client-information/detail-billing-information.vue";
import DetailBankSettlementInformation from "@/app/ui/views/sales/clients/client-management/detail/detail-client-information/detail-bank-settlement-information.vue";
import {
  ClientTax,
  ClientBilling,
  BankDetail
} from "@/domain/entities/ClientManagement";
import { FlagsPermissionClient } from "@/feature-flags/flags-permission-client";

@Options({
  components: {
    DetailBankSettlementInformation,
    DetailBillingInformation,
    DetailTaxInformation,
    DetailLayout,
    CreateUpdate,
    Title,
    Confirmation,
    EditBasicInformation,
    EditCurrentPeriode,
    RenewRates,
    DetailParentClient,
    DetailContactInformation,
    DetailBankInformation,
    DetailBranchClient,
    DetailParentBranch,
    FreezeUnfreezePopup,
    DetailCodrej,
    Skeleton,
    DetailDeliveryOrder,
    DetailConfigRetur
  },
  computed: {
    isEditAble() {
      return checkRolePermission(CLIENT.MANAGEMENT_EDIT);
    },
    isApproveAble() {
      return checkRolePermission(CLIENT.MANAGEMENT_APPROVAL);
    },
    statusRatesCaption() {
      switch (this.statusRates) {
        case "active":
          return "Permintaan Client berhasil disetujui. Diskon & Harga Khusus sudah memenuhi syarat.";
        case "nearly_expired":
          return "Harga sudah mendekati tanggal kadaluwarsa atau periode akan berakhir. Segera ajukan pembaruan harga.";
        case "pending":
          return `Pengajuan harga telah disetujui. Harga akan aktif pada ${formatDateWithoutTime(
            this.detailData.clientCurrentRate.clientRateversionStartDate
          )}.`;
        case "expired":
          return "Harga Anda sudah kadaluwarsa atau periode sudah berakhir.\n";
        default:
          return "";
      }
    }
  }
})
export default class DetailClient extends Vue {
  get isParentClient() {
    return this.detailData.clientType === "Client Induk";
  }

  get id(): number {
    return Number(this.$route.params.id);
  }

  // Get Data
  created() {
    this.getDetail();
  }

  getDetail() {
    ClientManagementController.getDetail(this.id);
  }

  ellipsis(value: string, long: number) {
    return ellipsisString(value, long);
  }

  // Detail Data
  get detailData() {
    return ClientManagementController.detailClientManagement;
  }

  get loadingBalance() {
    return ClientManagementController.loadingBalance;
  }
  get convertClientBalance() {
    return formatPrice(this.detailData.clientBalance);
  }

  get basicRatePeriod() {
    return `${formatDateWithoutTime(
      this.detailData.clientCurrentRate.clientRateversionStartDate
    )} - ${formatDateWithoutTime(
      this.detailData.clientCurrentRate.clientRateVersionEndDate
    )}`;
  }

  get customRatePeriod() {
    return `${formatDateWithoutTime(
      this.detailData.clientRenewalRate?.clientRateversionStartDate
    )} - ${formatDateWithoutTime(
      this.detailData.clientRenewalRate?.clientRateVersionEndDate
    )}`;
  }

  // misc variable
  get statusRates() {
    return this.detailData?.clientCurrentRate?.clientStatusCustomRate;
  }
  get statusRenewal() {
    return this.detailData?.clientRenewalRate?.clientStatusCustomRate;
  }
  get statusRenewalCaptions() {
    if (this.statusRenewal === "rejected") {
      return this.detailData.clientRenewalRate?.clientStatusUpdatedReason;
    }
    return "";
  }
  get unableToRenewRates() {
    if (
      !FlagsPermissionClient.permission_client_management_renew_rate.isEnabled()
    ) {
      return true;
    }
    return !(
      (this.statusRates === "expired" ||
        this.statusRates === "active" ||
        this.statusRates === "nearly_expired") &&
      this.statusRenewal === ""
    );
  }

  get createdAt() {
    return formatDate(this.detailData.clientCreatedAt);
  }

  get updatedAt() {
    return formatDate(this.detailData.clientUpdatedAt);
  }

  get approvedAt() {
    return formatDate(this.detailData.clientCurrentRate?.clientStatusUpdatedAt);
  }

  get statusRenewalUpdateAt() {
    return formatDate(this.detailData.clientRenewalRate?.clientStatusUpdatedAt);
  }

  // Loading
  get isLoading() {
    return ClientManagementController.isLoading;
  }

  // route navigation
  goBack() {
    this.$router.push("/client/client-management");
  }
  goEdit() {
    this.$router.push(
      `/client/client-management/${this.$route.params.id}/edit`
    );
  }

  // Handle Error
  get isError() {
    return ClientManagementController.isError;
  }
  get errorCause() {
    return ClientManagementController.isErrorCause;
  }

  // download file
  download(url: string, fileName: string) {
    const newFileName = fileName
      .split(".")
      .slice(0, -1)
      .join(".");
    const fileExt = fileName.split(".").pop();
    downloadFile(url, newFileName, `.${fileExt}`);
  }

  // confirmation
  isConfirmShow = false;
  typeConfirm = 0;

  confirmation(type: number) {
    this.isConfirmShow = true;
    this.typeConfirm = type;
  }
  // edit basic information
  showEditBasicInformation = false;
  detailClient = {
    clientType: "",
    clientId: 0,
    clientCode: "",
    clientName: "",
    clientCategory: "",
    clientAddress: "",
    clientDistrict: {},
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
    clientParentPos: {},
    clientParentPOSCommision: "",
    clientParentCommisionType: {},
    clientParentNumeratorCommision: "",
    clientOdooId: 0,
    clientCompanySize: "",
    clientTax: new ClientTax(),
    clientBilling: new ClientBilling(),
    bankSettlement: new BankDetail(),
    clientBranchDoPaymentType: "",
    isReturnConfig: false,
    returnConfigLimit: 0,
    returnConfigReasonIds: ""
  };
  getBeneficiaryAccount() {
    BeneficiaryAccountController.getBeneficiaryAccList({
      page: 1,
      limit: 1,
      bankAccType: "beneficiary",
      actortype: "client",
      actorId: this.detailData.id
    });
  }
  setShowEditBasicInformation() {
    MainAppController.setSnackbar(false);
    this.getBeneficiaryAccount();
    this.detailClient.clientType =
      this.detailData.clientType.toLowerCase() === "client induk"
        ? "Induk Client"
        : "Cabang Client";
    this.detailClient.clientId = this.detailData.id;
    this.detailClient.clientCode = this.detailData.clientCode;
    this.detailClient.clientName = this.detailData.clientName;
    this.detailClient.clientCategory = this.detailData.clientCategory;
    this.detailClient.clientAddress = this.detailData.clientAddress;
    this.detailClient.clientDistrict = this.detailData.clientDistrict;
    this.detailClient.clientCityCode = this.detailData.clientCity.code;
    this.detailClient.clientEmail = this.detailData.clientEmail;
    this.detailClient.clientPhone = this.detailData.clientPhone.replace(
      /^0|^62/g,
      ""
    );
    this.detailClient.clientNpwp = this.detailData.clientTaxNumber;
    this.detailClient.clientContactName = this.detailData.clientContactName;
    this.detailClient.clientContactJobTitle = this.detailData.clientContactJobTitle;
    this.detailClient.clientContactEmail = this.detailData.clientContactEmail;
    this.detailClient.clientContactPhone = this.detailData.clientContactPhone.replace(
      /^0|^62/g,
      ""
    );
    this.detailClient.clientBankAccountName = this.detailData.clientAccountName;
    this.detailClient.clientBankName = this.detailData.clientBankName;
    this.detailClient.clientBankAccountNumber = this.detailData.clientAccountNumber;
    this.detailClient.clientBankEmail = this.detailData.clientBeneficiaryEmail;
    this.detailClient.clientIsCod = this.detailData.clientIsCod;
    this.detailClient.clientIsDeliveryOrder = this.detailData.clientIsDo;
    this.detailClient.clientParentName = this.detailData.clientParentName;
    this.detailClient.clientParentPos = this.detailData.clientPartnerName
      ? {
          name: this.detailData.clientPartnerName,
          id: this.detailData.clientPartnerId
        }
      : "";
    this.detailClient.clientParentPOSCommision = this.detailData.clientPartnerCommissionAmountPercentage;
    this.detailClient.clientParentCommisionType = this.detailData.clientPartnerQuantifierCommission;
    this.detailClient.clientParentNumeratorCommision = this.detailData.clientPartnerNumeratorCommission;
    this.showEditBasicInformation = true;
    this.detailClient.clientOdooId = this.detailData.clientOdooId;
    this.detailClient.clientCompanySize = this.detailData.clientCompanySize;
    this.detailClient.clientTax = this.detailData.clientTax;
    this.detailClient.clientBilling = this.detailData.clientBilling;
    this.detailClient.bankSettlement = this.detailData.bankSettlement;
    this.detailClient.clientBranchDoPaymentType = this.detailData.clientBranchDoPaymentType;
    this.detailClient.isReturnConfig = this.detailData.isReturnConfig;
    this.detailClient.returnConfigLimit = this.detailData.returnConfigLimit;
    this.detailClient.returnConfigReasonIds = this.detailData.returnConfigReasonIds;

  }

  // handle Edit Current rates periode
  isEditCurrentRate = false;
  setEditCurrentRate(value: boolean) {
    this.isEditCurrentRate = value;
  }

  // handle renew rates
  isAddRenewRates = false;
  setRenewRates() {
    ClientManagementController.setRenewalRateStart(
      new Date(
        this.detailData.clientRenewalRate?.clientRateversionStartDate ||
          new Date(
            new Date().getFullYear(),
            new Date().getMonth(),
            new Date().getDate() + 1
          )
      )
    );
    ClientManagementController.setRenewalRateEnd(
      new Date(
        this.detailData.clientRenewalRate?.clientRateVersionEndDate ||
          new Date(
            new Date().getFullYear(),
            new Date().getMonth(),
            new Date().getDate() + 2
          )
      )
    );
  }

  onAddRenewRates(value: boolean) {
    MainAppController.setSnackbar(false);
    this.isAddRenewRates = value;
    this.setRenewRates();
  }

  // update current rates
  isUpdateRates = false;
  onUpdateRates(value: boolean) {
    this.isUpdateRates = value;
    this.setRenewRates();
  }

  // update renewal rates
  isUpdateRenewalRates = false;
  onUpdatRenewaleRates(value: boolean) {
    this.isUpdateRenewalRates = value;
    this.setRenewRates();
  }
  onCloseRates(value: boolean) {
    this.onAddRenewRates(value);
    this.onUpdateRates(value);
    this.onUpdatRenewaleRates(value);
  }
  get isDisableUpdateRates() {
    if (
      !FlagsPermissionClient.permission_client_management_update_live_rate.isEnabled()
    ) {
      return true;
    }
    return (
      !!this.detailData.clientRenewalRate?.clientCustomRateId ||
      !(this.statusRates === "active" || this.statusRates === "nearly_expired")
    );
  }

  // Edit Terminated
  isEditTerminated = false;
  setEditTerminated(value: boolean) {
    this.isEditTerminated = value;
  }

  // Confirm Save
  isConfirmSave = false;
  setConfirmSave(value: boolean) {
    this.isConfirmSave = value;
  }

  // Save data
  detailRenewRates: any = {
    id: 0,
    companyName: "",
    email: "",
    phone: "",
    address: "",
    taxNumber: "",
    versionBasic: "",
    isCustomRate: false,
    discount: "",
    versionName: "",
    archiveFile: "",
    rateVersionId: ""
  };

  onEditRenewRates() {
    MainAppController.setSnackbar(false);
    const data: any = this.detailData.clientRenewalRate;
    this.onUpdatRenewaleRates(true);
    ClientRegistrationController.getVersionRateList({
      search: data.clientVersionBaseRate
    });
  }

  get errorAddRenewRates() {
    return (
      ClientManagementController.errorAddRenewRates ||
      ClientManagementController.isErrorEdit
    );
  }

  setErrorAddRenewRates(val: boolean) {
    ClientManagementController.setErrorAddRenewRates(val);
    ClientManagementController.setErrorEdit(val);
  }

  get clientName() {
    return ClientManagementController.detailClientManagement.clientName;
  }
  get rateVersionId() {
    return ClientManagementController.detailClientManagement.clientCurrentRate
      .clientCustomRateId;
  }
  // Modal Success
  get openSuccess() {
    return ClientManagementController.successCurrentRate;
  }
  onCloseSuccess() {
    ClientManagementController.setSuccessCurrentRate(false);
    this.getDetail();
  }
  // Save data
  get openSave() {
    return ClientManagementController.openModal;
  }
  onOpenSave() {
    MainAppController.setSnackbar(false);
    ClientManagementController.setOpenModal(true);
    this.setEditCurrentRate(false);
  }
  onCloseSave() {
    ClientManagementController.setOpenModal(false);
    this.setEditCurrentRate(true);
  }
  get priceRateStartDate() {
    return ClientManagementController.convertPeriodeStart;
  }
  get priceRateEndDate() {
    return ClientManagementController.convertPeriodeEnd;
  }

  async _onEditPeriode() {
    ClientManagementController.setOpenModal(false);
    const resp = await ClientManagementController.editCurrentRatePeriode({
      id: this.rateVersionId,
      endDate: formatDateNumber(this.priceRateEndDate)
    });
    if (resp) {
      MainAppController.setSnackbarMessage("Perubahan periode harga berhasil");
      MainAppController.setSnackbarTimeout(2000);
      MainAppController.setSnackbar(true);
    }
  }

  // freeze unfreeze
  freezeUnFreezeModal = false;
  detailClientFreezeUnFreeze: any = "";
  handleFreezeUnFreeze() {
    MainAppController.setSnackbar(false);
    this.freezeUnFreezeModal = true;
    this.detailClientFreezeUnFreeze = {
      id: this.detailData.id,
      name: this.detailData.clientName,
      type: this.detailData.clientType,
      status: this.detailData.clientIsBanned
    };
  }

  translateStatusClient(status: string) {
    return translateStatusClient(status);
  }

  // tab
  tabActive = "detail-client";
  tabs = [
    { name: "detail-client", title: "Detail Induk Client" },
    { name: "detail-rates-client", title: "Pilihan Harga" }
  ];
  changeTabs(value: string) {
    this.tabActive = value;
  }
  isTabActive(name: string) {
    return name === this.tabActive;
  }

  // get style button edit renew rates
  get styleButtonEditRenewRates() {
    if (this.statusRenewal === "requested") {
      return {
        outline: true,
        textColor: "red-lp-300",
        iconLeft: "pencil-alt",
        title: "Ubah"
      };
    }
    return {
      title: "Perbaiki",
      textColor: "white"
    };
  }

  get priceTypeRenewRates() {
    if (
      this.detailData.clientRenewalRate?.clientVersionBaseRate &&
      this.detailData.clientRenewalRate?.clientVersionCustomRate
    ) {
      return "mix";
    }
    if (
      !this.detailData.clientRenewalRate?.clientVersionBaseRate &&
      this.detailData.clientRenewalRate?.clientVersionCustomRate
    ) {
      return "custom";
    }
    return "basic";
  }

  async retryUploadClientRate() {
    const resp = await ClientController.retryUploadClientRate({
      clientId: this.detailData.id,
      rateVersionId: this.detailData.clientRenewalRate?.clientCustomRateId || 0
    });
    if (resp) {
      MainAppController.setSnackbarMessage("Upload ulang client rate berhasil");
      MainAppController.setSnackbarTimeout(2000);
      MainAppController.setSnackbar(true);
      this.getDetail();
    }
  }

  formatDateWithoutTime(val: string) {
    return formatDateWithoutTime(val);
  }
}
</script>
