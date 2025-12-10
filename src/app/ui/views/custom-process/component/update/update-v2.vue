<template>
  <div
    class="pt-8 bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full"
  >
    <Breadcrumb />
    <DetailLayout
      :onBack="goBack"
      title="Update Status"
      :vertical-separator="false"
      fullPage
    >
      <template #data>
        <div class="grid gap-6 grid-cols-4 w-9/12">
          <DataWrapper
            v-show="false"
            :label="isInternal ? $t('Nama User') : $t('Nama Partner')"
            class="col-span-2"
          >
            <lp-input v-model="dataProfile.name" disabled />
          </DataWrapper>
          <DataWrapper
            v-show="false"
            :label="isInternal ? $t('Tipe User') : $t('Tipe Partner')"
            class="col-span-2"
          >
            <lp-input v-model="typeUser" disabled />
          </DataWrapper>
          <DataWrapper
            class="col-span-2"
            :label="$t('Tipe Konsol')"
            v-if="isInternal"
          >
            <Select
              :onOpenSelect="onOpenSelectPartnerType"
              :onCloseSelect="onCloseSelectPartnerType"
              :isOpenMenu="isOpenPartnerType"
              :value="form.partnerType"
              :onChooseSelect="onSelectPartnerType"
              :dataSelect="partnerAreaTypeList"
              class="w-full whitespace-no-wrap my-2 z-10"
            />
          </DataWrapper>
          <DataWrapper
            :label="$t('3LC')"
            class="col-span-2"
            v-if="isInternal"
          >
            <SelectSearchV2
              @focus="(search) => filterPartners(search, true)"
              @filter="(search) => filterPartners(search, true)"
              :isLoading="isLoadingPartners"
              :options="partnersData"
              keyName="name"
              keyValue="id"
              :placeholder="$t('Masukan 3LC')"
              v-model="form.partnerName"
              @change="onChangePartner"
              :isDisabled="!form.partnerType"
              class="mt-2"
            />
          </DataWrapper>
          <DataWrapper class="col-span-2" :label="$t('Status Terbaru')">
            <Select
              v-if="customProcessReasonList.length"
              :dataSelect="customProcessReasonList"
              :onOpenSelect="
                () =>
                  customProcessReasonList.length > 1 ? onStatusSelect(true) : {}
              "
              :onCloseSelect="() => onStatusSelect(false)"
              :onChooseSelect="onSelectStatus"
              :value="form.status"
              :isOpenMenu="isStatusSelect"
              :isShowDefault="false"
              heightOptions="360px"
              class="text-12px xxl:text-14px w-full my-1.5"
            />
          </DataWrapper>
          <DataWrapper
            v-if="
              !IS_REVERSE_JOURNEY &&
                !isHalCd &&
                !IS_CNXCD &&
                !isRejected &&
                !IS_INHUB_OR_OUTHUB
            "
            label="Remarks"
            class="col-span-2"
            :optional="form.status.includes('OCC')"
          >
            <Select
              v-if="IS_MISBOOKING && isInternal"
              :onOpenSelect="onOpenSelectRemarksMisbooking"
              :onCloseSelect="onCloseSelectRemarksMisbooking"
              :isOpenMenu="isOpenRemarksMisbooking"
              :value="form.remarks"
              :onChooseSelect="onSelectRemarksMisbooking"
              :dataSelect="remarksMisbooking"
              class="w-full whitespace-no-wrap my-2 z-10"
            />
          <DataWrapper
            v-else-if="IS_MISBOOKING && isConsole"
            class="col-span-2"
          >
            <lp-input
              v-model="form.remarks"
              :maxLength="disabledBackgroundMisbooking  ? 0 : 100"
              v-bind="remarksValidation"
              :disabled="disabledBackgroundMisbooking"
              :disableBackground="disabledBackgroundMisbooking"
              :isInputBlack="disabledBackgroundMisbooking"
          />
          <div v-if="disabledBackgroundMisbooking" @click="disabledBackgroundMisbooking = false" class="flex cursor-pointer">
            <img
              src="@/app/ui/assets/svg/edit-button-remark.svg"
              class="w-auto"
              alt="edit-button-remark"
            />
            <p class="text-12px text-red-lp-100 font-semibold">{{ $t("remarks.change") }}</p>
          </div>
          </DataWrapper>
            <lp-input
              v-else
              v-model="form.remarks"
              :placeholder="$t('Masukan STT pengganti atau catatan lainnya')"
              :maxLength="100"
              v-bind="remarksValidation"
            />
          </DataWrapper>
          <DataWrapper
            v-else-if="isLastStatusMisbooking && isUpdatedByInternal && isConsole"
            label="Remarks"
            class="col-span-2"
          >
            <lp-input
              :modelValue="dataSttToBeUpdate[0]?.reverseDestination.remarks"
              disabled
              disableBackground
              isInputBlack
            />
          </DataWrapper>
          <DataWrapper
            v-else-if="isHalCd || isRejected"
            :label="$t('Alasan')"
            class="col-span-2"
            asterisk
          >
            <Select
              :dataSelect="reasonList"
              :onOpenSelect="() => onOpenReasonSelect(true)"
              :onCloseSelect="() => onOpenReasonSelect(false)"
              :onChooseSelect="onSelectReasonType"
              :value="form.reasonCode"
              :isOpenMenu="reasonSelect"
              :isShowDefault="false"
              heightOptions="360px"
              class="text-12px xxl:text-14px w-full my-2"
            />
          </DataWrapper>
          <DataWrapper v-else-if="!IS_CNXCD && !IS_INHUB_OR_OUTHUB  && !isMYAccount" class="col-span-2 w-full">
            <div
              class="w-full flex flex-row bg-yellow-lp-400 col-span-2 rounded-md border-2 border-dashed p-4"
              style="border-color: #f5a324"
            >
              <Icons
                width="20"
                height="20"
                name="warning-circle"
                class="mr-2"
                color="#f5a324"
              />
              <p class="text-gray-lp-300 text-14px">
                Untuk status
                <span v-if="IS_RTS || IS_RTSHQ">
                  <strong>RTS</strong> dan <strong>RTSHQ</strong>
                </span>
                <strong v-else class="capitalize">
                  {{ form.status.toLowerCase() }}
                </strong>
                hanya bisa memperbaharui 1 No. STT
              </p>
            </div>
          </DataWrapper>
          <div
            v-if="IS_INHUB_OR_OUTHUB"
            class="col-span-2 w-full"
            :class="`${IS_OUTHUB ? 'flex flex-col space-y-6' : ''}`"
          >
            <DataWrapper
              v-if="IS_OUTHUB"
              label="Hub tujuan"
              asterisk
            >
              <SelectSearchV2
                id="select-search_hub-destination_update-custom-status"
                @filter="(search: any) => filterHubLists(search)"
                :options="filterHubList"
                keyName="name"
                keyValue="hubIndex"
                :placeholder="$t('Pilih hub tujuan')"
                v-model="form.hub"
                @change="onSelectHub"
                :isDisabled="hubList.length <= 1"
                class="my-2"
              />
            </DataWrapper>

            <DataWrapper
              label="Nomor kendaraan"
              optional
            >
              <lp-input
                v-model="form.remarks"
                :placeholder="$t('Masukkan nomor kendaraan')"
              />
            </DataWrapper>
          </div>
          <DataWrapper class="col-span-4" :label="$t(scanLabel)">
            <LpInput
              ref="inputStt"
              @enter="onValidateSttNumber"
              sizeInput="24px"
              :labelStacked="$t('Contoh : 99LP1234567890123/88-22-12345678')"
              v-model="form.sttNumber"
              :placeholder="$t('Masukan No. STT atau Scan Barcode/QR Code')"
              :bold="!!form.sttNumber"
              :error="!isPaid"
              @change="isPaid = true"
              :errorCaption="
                !isPaid
                  ? $t('customStatus.isPaid', { status: form.statusName })
                  : ''
              "
            />
          </DataWrapper>
        </div>
        <div class="w-2/12">
          <LpButton
            @click="addSttNumber"
            customClass="px-12 py-2.5"
            :title="$t('Tambah')"
            textColor="white"
            :disabled="isDisableAddSttNumberOutHub || isDisableAddSttNumber"
          />
        </div>

        <div :class="`grid gap-6 ${isUpdatedByInternal ? 'w-full grid-cols-5' : IS_MISBOOKING && this.isInternal ? 'w-full' : 'w-9/12 grid-cols-4'}`" v-if="showFilterPOS && !isMYAccount">
          <DataWrapper :label="IS_MISBOOKING && isInternal && isMYAccount ? '': 'POS'" class="col-span-2">
            <lp-input
              v-if="partnerSttReturn.name"
              :modelValue="partnerSttReturn.name"
              disabled
            />
          <div v-else>
            <SelectSearchV2
              v-if="!IS_MISBOOKING"
              @focus="filterPartners"
              @filter="filterPartners"
              :isLoading="isLoadingPartners"
              :options="partnersData"
              keyName="name"
              keyValue="id"
              placeholder="Pilih POS"
              v-model="form.partnerName"
              @change="onChangePartner"
              class="mt-2"
            />
          </div>
          </DataWrapper>
          <div :class="`${IS_MISBOOKING ? 'flex flex-row items-center gap-x-6 w-full' :'col-span-2 mt-6'}`">
          <DataWrapper>
            <LpButton
              v-show="IS_MISBOOKING && isInternal && !unableProcessMisbooking"
              outline
              iconV2Fill="#00875A"
              iconLeft="success-status"
              iconV2
              iconColor="green-lp-400"
              title="Ubah Alamat"
              textColor="red-lp-300"
              @click="showEditAddress"
            />
            <LpButton
              v-show="IS_REROUTE && isSubConsole && !isUpdatedByInternal"
              outline
              iconLeft="pencil-edit"
              iconColor="red-lp-300"
              iconV2
              title="Ubah Alamat Penerima"
              textColor="red-lp-300"
              @click="showEditAddress"
            />
            <LpButton
              v-show="
                isAbleToEditAddressReceiver &&
                (isLastStatusMisbooking && !isUpdatedByInternal) && !(IS_MISBOOKING && isInternal && !unableProcessMisbooking)
              "
              outline
              iconLeft="pencil-edit"
              iconColor="red-lp-300"
              :iconV2="true"
              title="Ubah Alamat Penerima"
              textColor="red-lp-300"
              :disabled="isLoadingfetchDetailStt"
              @click="showEditAddress"
            />
             <LpButton
              v-show="
                isAbleToEditAddressReceiver &&
                !isLastStatusMisbooking && !(IS_MISBOOKING && isInternal && !unableProcessMisbooking)
              "
              outline
              iconLeft="pencil-edit"
              iconColor="red-lp-300"
              :iconV2="true"
              title="Ubah Alamat Penerima"
              textColor="red-lp-300"
              :disabled="isLoadingfetchDetailStt"
              @click="showEditAddress"
            />
            <div
              v-if="isUpdatedByInternal && isLastStatusMisbooking"
              class="w-full h-12 px-4 py-3 bg-gray-lp-1500 rounded-md justify-start items-center gap-3 inline-flex"
            >
              <Icons name="warning-circle" class="w-6 text-red-lp-500" />
              <div
                class="grow shrink basis-0 text-gray-lp-300 text-xs font-normal"
              >
                Alamat penerima ini sudah diubah oleh backline, Anda bisa langsung proses saat update misbooking dari akun console
              </div>
            </div>
          </DataWrapper>
          <div
              v-if="IS_MISBOOKING && isInternal && unableProcessMisbooking"
              class="w-1/2 py-3 px-4 flex flex-row items-center rounded-lg"
              style="
                background-color: #f5f5f5;
                box-shadow: 0px 1px 4px 0px rgba(26, 20, 33, 0.15);
              "
            >
            <Icons width="24" height="24" class="mr-2" name="warning-circle" color="#C64D51" />
              <p class="text-14px font-normal font-montserrat text-gray-lp-300">
                Wajib ubah alamat penerima untuk memproses MISBOOKING.
              </p>
            </div>
          </div>
        </div>
        <template v-if="dataSttToBeUpdate.length > 0">
          <div class="py-3">
            <hr />
          </div>
          <div class="flex items-end justify-between">
            <div class="flex gap-x-16">
              <div class="space-y-2">
                <div class="font-semibold text-black-lp-300">Total STT</div>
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
                  {{ isValueDecimal(convertTotalKg(totalGrossWeight)) }} Kg
                </div>
              </div>
              <div class="space-y-2">
                <div class="font-semibold text-black-lp-300">
                  {{ $t("Total Berat Dimensi") }}
                </div>
                <div class="font-semibold text-20px text-red-lp-300">
                  {{ isValueDecimal(convertTotalKg(totalVolumeWeight)) }} Kg
                </div>
              </div>
              <div class="space-y-2">
                <div class="font-semibold text-black-lp-300">
                  {{ $t("Total Berat Dikenakan Biaya") }}
                </div>
                <div class="font-semibold text-20px text-red-lp-300">
                  {{
                    isValueDecimal(
                      convertTotalKg(calculatedStt.totalChargeableWeight)
                    )
                  }}
                  Kg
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
              <LpButton
                @click="togglePanel"
                :icon="
                  $refs.op?.visible ? 'chevron-up-white' : 'chevron-down-white'
                "
                :title="$t('Process')"
                textColor="white"
                :disabled="isDisableUpdateProcess"
              />
              <OverlayPanel ref="op" appendTo="body" style="width: auto">
                <LpButton
                  class="w-60"
                  @click="createAndPrint(false)"
                  flat
                  dense
                  iconLeft="shipment"
                  title="Update Status"
                />
                <LpButton
                  class="w-60"
                  @click="createAndPrint(true)"
                  flat
                  dense
                  iconLeft="printer"
                  :title="$t('Print PDF')"
                />
              </OverlayPanel>
            </div>
          </div>
          <TableV2
            :data="dataSttToBeUpdate"
            :columns="columns"
            :borderTop="false"
            :hidePagination="true"
            :isPinnedScrollBottom="false"
            isRightFreeze
            :total-column-freeze="0"
          />
        </template>
      </template>
    </DetailLayout>
  </div>

  <!-- Modal Edit Address -->
  <EditAddress
    v-if="editAddress"
    :defaultStt="formEditAddress"
    :posNameForInternal="form.cityName"
    :posIDForInternal="form.originDistrictCode"
    @close="closeEditAddress"
    @onSubmit="assignDataEditAddress"
  />

  <!-- modal Edit Reverse Journey -->
  <ModalBookingReverseJourney
    v-if="editAddressReverseJourney"
    :defaultStt="formEditAddress"
    :posNameForInternal="partnerPosData.name"
    :posIDForInternal="partnerPosData.id"
    @close="closeEditAddress"
    :rtsOrCnx="isRtsOrCnx"
    :isRTS="isRTS"
    :isREROUTE="IS_REROUTE"
    @onSubmit="assignDataEditAddress"
    isCustomProcess
  />

  <!-- Modal Popup -->
  <Modal
    v-if="isPopup"
    :onSubmit="
      alertPopup?.textCancel ? alertPopup?.onDownload : alertPopup?.onClick
    "
    :onClose="alertPopup?.textCancel ? alertPopup?.onClick : () => {}"
    :title="$t(alertPopup?.title)"
    :message="$t(alertPopup?.message)"
    :image="alertPopup?.image"
    :textSuccess="alertPopup?.textCancel ? !alertPopup?.isUsingText ? '' : 'Download' : alertPopup?.textSuccess || 'OK'"
    :textCancel="$t(alertPopup?.textCancel || '')"
    class="px-8"
    :customButton="alertPopup?.textCancel ? 'px-10' : 'px-6'"
  >
    <template v-if="!alertPopup?.hideCountError" #custom>
      <div
        class="flex-col grid col-gap-2 grid-cols-8 justify-center w-full mt-2"
      >
        <div class="col-span-2"></div>
        <div class="col-span-6 space-y-1">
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
    <template v-if="alertPopup?.customStyleButton" #custom-button>
      <lp-button
        v-bind="alertPopup?.customStyleButton"
        :icon="
          $refs['op-success']?.visible
            ? `chevron-up-white`
            : `chevron-down-white`
        "
        @click="togglePanelPrintSuccess"
      />
      <OverlayPanel
        v-if="alertPopup?.customStyleButton?.groupOptions.length"
        ref="op-success"
        appendTo="body"
        style="width: auto;"
      >
        <template
          v-for="(option, groupIndex) in alertPopup?.customStyleButton
            .groupOptions"
          :key="option.label"
        >
          <LpButton
            @click="
              () => {
                option.clickFunction();
                $refs['op-success'].hide();
              }
            "
            class="w-auto"
            flat
            dense
            :iconLeft="option.icon"
            :title="option.label"
          />
          <hr
            v-if="
              groupIndex < alertPopup?.customStyleButton.groupOptions.length - 1
            "
          />
        </template>
      </OverlayPanel>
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
    :onSubmit="onSave"
    :onClose="handleConfirmationSave"
    :title="handleConfirmationTitle?.title"
    :message="handleConfirmationTitle?.message"
    image="are-you-sure"
    :textSuccess="$t('Process')"
    :textCancel="$t('Kembali')"
    class="px-8"
  />

  <!-- Notification -->
  <Notification
    v-model="notification"
    @close="onCloseNotification"
    :data="detailSttNotification"
    :status="isUnpaidNotification ? 'error' : 'success'"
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
        alt="delete-success"
      />
      <div class="flex flex-col space-y-3">
        <div class="text-20px font-semibold text-black-lp-200">
          {{ $t("Hapus Barang") }}
        </div>
        <div class="space-y-1">
          <div
            class="text-12px xxl:text-14px text-gray-lp-600 pr-12"
            v-sanitize-html="$t(IS_INHUB_OR_OUTHUB ? 'customStatus.deleteInOutHub' : 'customStatus.delete', { status: form.status })"
          />
          <LpInput
            ref="deleteStt"
            :error="!!errorSttNumberDelete"
            :errorCaption="errorSttNumberDelete"
            @enter="onValidateDeleteSttNumber"
            v-model="sttNumberToDelete"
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
        :disabled="!sttNumberToDelete"
        @click="onDeleteSttNumber"
        customClass="px-10 py-2"
        textColor="white"
        :title="$t('Hapus')"
        class="mt-10"
      />
    </div>
  </Dialog>

  <!-- Generate Logo -->
  <img
    v-if="roleAccount"
    id="logo"
    :src="require(`@/app/ui/assets/images/logo-${roleAccount}.png`)"
    class="hidden"
    alt="logo"
  />

  <!-- Print PDF -->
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
import InputDimension from "@/app/ui/components/input-dimension/index.vue";
import InputAdornment from "@/app/ui/components/input-adornment/index.vue";
import convertDecimal from "@/app/infrastructures/misc/common-library/ConvertDecimal";
import convertDecimalAfterComma from "@/app/infrastructures/misc/common-library/ConvertDecimalAfterComma";
import convertPhoneNumberV2 from "@/app/infrastructures/misc/common-library/ConvertPhoneNumberV2";
import {
  CustomProcessEditAddressForm,
  CustomProcessSttDetail,
  RequestUpdate,
  ResponseUpdate,
  SttFailedDetail,
  CustomProcessSttData,
  CustomProcessReason,
  RequestPatchReverseDestination,
  STTDetail
} from "@/domain/entities/CustomProcess";
import DownloadCsv from "@/app/ui/views/out-going-shipment/out-going-mixin";
import { CustomProcessController } from "@/app/ui/controllers/CustomProcessController";
import Print from "../../modules/print.vue";
import { playNotification } from "@/app/infrastructures/misc/UtilsAudio";
import debounce from "lodash/debounce";
import { TrackingController } from "@/app/ui/controllers/TrackingController";
import SelectSearchV2 from "@/app/ui/components/select-search/index.vue";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import EditAddress from "./edit-address.vue";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { ClientPartnerOptions } from "@/domain/entities/CnManifest";
import { ShipmentBookingDetail } from "@/domain/entities/ShipmentBooking";
import { DistrictData } from "@/domain/entities/Location";
import { PartnerDetail } from "@/domain/entities/Partner";
import { UpdateStatusApiRequest } from "@/data/payload/api/CustomProcessApiRequest";
import { ERROR_SPESIFICATION } from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import {
  ErrorSpesificationModal,
  OptionsClass
} from "@/domain/entities/MainApp";
import { Commodity } from "@/domain/entities/Commodity";
import { ProductDeliveryData } from "@/domain/entities/Booking";
import { PodDexController } from "@/app/ui/controllers/PodDexController";
import { ReasonData } from "@/domain/entities/PodDex";
import { ReasonListDex } from "@/data/payload/api/PodDexRequest";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { HubController } from '@/app/ui/controllers/HubController';
import { getHubData } from '@/app/infrastructures/misc/Cookies';
import { Hub, RequestHubList } from "@/domain/entities/Hub";
import isFormatLiloBag from "@/app/infrastructures/misc/common-library/isFormatLiloBag";
import ModalBookingReverseJourney from "@/app/ui/views/shipment/booking/create-booking-v3/modal-booking-reverse-journey.vue";
import { SttDetailRequest } from "@/data/payload/api/BookingRequest";

@Options({
  components: {
    DetailLayout,
    OverlayPanel,
    InputDimension,
    InputAdornment,
    Print,
    SelectSearchV2,
    EditAddress,
    ModalBookingReverseJourney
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
      next();
      this.setPartial(false);
      this.setOpenSuccess(false);
    }
  }
})
export default class UpdateV2 extends mixins(DownloadCsv) {
  refs: any = "";
  isLoadingfetchDetailStt = false;
  mounted() {
    AccountController.checkAccountLocation();
    this.getReason();
    this.refs = this.$refs;
    this.fetchDetailPartner();
    this.getReasonList();
    this.getHubList();
    this.getConsoleHub();
    CustomProcessController.setIsEditAddress(false)
    CustomProcessController.setConsigneePhone('');
    CustomProcessController.setUnableProccessMisbooking(true);
    CustomProcessController.setReverseDestination(new RequestPatchReverseDestination({}));
  }
  unmounted() {
    this.setPartial(false);
    this.setOpenSuccess(false);
    TrackingController.initTrackingStt();
  }

  get isRtsOrCnx() {
    return this.form.status === "RTS" || this.form.status === "CNX" || this.form.status !== "REROUTE";
  }

  get isRTS() {
    return this.form.status === "RTS";
  }

  // delete stt
  sttNumberListTrash: Array<string> = [];
  showDeleteSttNumber = false;
  sttNumberToDelete = "";
  sttNumberSuccessDelete = "";
  errorSttNumberDelete = "";
  partnerPosData = {
    id: "",
    name: "",
  };
  async onValidateDeleteSttNumber(val: any) {
    const splitVal = val.split("#");
    if (splitVal.length > 0) this.sttNumberToDelete = splitVal[0];
    this.onDeleteSttNumber();
  }

  onDeleteSttNumber() {
    if (!this.sttNumberToDelete) return;

    this.sttNumberToDelete = this.sttNumberToDelete.toUpperCase();
    this.errorSttNumberDelete = "";
    this.sttNumberSuccessDelete = "";

    // Find STT index
    const indexSttNumber = this.dataSttToBeUpdate.findIndex(
      data =>
        data.sttNo === this.sttNumberToDelete ||
        data.demNo === this.sttNumberToDelete ||
        data.bagNo === this.sttNumberToDelete
    );

    // STT not found
    if (indexSttNumber < 0) {
      this.errorSttNumberDelete = this.$t(
        this.IS_INHUB_OR_OUTHUB
          ? "No. STT/bag/DEM tidak ditemukan atau sudah terhapus."
          : "No. STT tidak ditemukan/sudah terhapus."
      );
      return;
    } else if (this.isHubBagNo(this.sttNumberToDelete) && this.IS_INHUB_OR_OUTHUB) {
      this.errorSttNumberDelete = this.$t(
        "STT ini ada didalam bag, anda harus menghapus no.bag."
      );
      return;
    } else {
      this.delBagOrDem(indexSttNumber);
      return;
    }
  }

  delBagOrDem(indexSttNumber: number) {
    const isDemNumber = this.sttNumberToDelete.startsWith("DEM");
    const isBagNumber =
      /^[A-Za-z]{3}-/.test(this.sttNumberToDelete) ||
      isFormatLiloBag(this.sttNumberToDelete);
    if (isDemNumber && this.IS_INHUB_OR_OUTHUB) {
      this.deleteDemNumber();
      return;
    } else if (isBagNumber && this.IS_INHUB_OR_OUTHUB) {
      this.deleteBagNumber();
      return;
    } else {
      this.deleteStt(indexSttNumber);
      return;
    }
  }

  // Helper function to delete DEM number by index
  deleteDemNumber() {
    // Iterate over the dataSttToBeUpdate array
    for (let i = this.dataSttToBeUpdate.length - 1; i >= 0; i--) {
      // If the DEM number matches the one to delete, push the STT number to trash
      if (this.sttNumberToDelete === this.dataSttToBeUpdate[i].demNo) {
        this.sttNumberListTrash.push(this.dataSttToBeUpdate[i].sttNo);
        // Use splice to remove the item by its index
        this.dataSttToBeUpdate.splice(i, 1);
      }
    }
  }


  // Helper function to delete Bag number
  deleteBagNumber() {
    for (let i = this.dataSttToBeUpdate.length - 1; i >= 0; i--) {
      if (this.sttNumberToDelete === this.dataSttToBeUpdate[i].bagNo) {
        this.sttNumberListTrash.push(this.dataSttToBeUpdate[i].sttNo);
        this.dataSttToBeUpdate.splice(i, 1); // No skipping occurs when iterating backwards
      }
    }
  }

  // Helper function to handle regular STT deletion
  deleteStt(indexSttNumber: number) {
    this.sttNumberListTrash.push(this.sttNumberToDelete);
    this.dataSttToBeUpdate.splice(indexSttNumber, 1);
    this.sttNumberSuccessDelete = this.sttNumberToDelete;
    this.sttNumberToDelete = "";
  }
  
  // helper function is one bag scan
  isHubBagNo(sttNoDelete: string) {
    return this.dataSttToBeUpdate.find(
      item => item.isOneBagScan && item.sttNo === sttNoDelete
    );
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
  }

  // get profile account
  get dataProfile() {
    return CustomProcessController.dataProfile;
  }
  get parentId() {
    return AccountController.accountData.account_type_detail.id;
  }
  get detailDistrict() {
    return LocationController.districtDetail;
  }
  get typeUser() {
    return CustomProcessController.typeUser;
  }
  get isMYAccount() {
    return AccountController.accountData.account_type_detail.countryCode?.toLowerCase() === "my";
  }
  isStatusSelect = false;
  onStatusSelect(value: boolean) {
    this.isStatusSelect = value;
  }

  get isReverseJourneyAndMissbooking() {
    return this.IS_REVERSE_JOURNEY || this.IS_MISBOOKING
  }

  get missbookingAndConsole() {
    return this.IS_MISBOOKING && this.isConsole
  }

  onSelectStatus(name: string, value: string) {
    this.refreshTable(value)
    this.form.status = value;
    this.form.statusName = name;
    this.form.remarks = '';
    this.form.reasonCode = '';
    this.getReasonListAfterSelect();
    if (this.isReverseJourneyAndMissbooking) {
      this.assignDataEditAddress(new CustomProcessEditAddressForm());
      this.form.cityCode = this.IS_MISBOOKING && this.isInternal ? this.form.partnerName?.key?.cityCode : ""
      if (this.missbookingAndConsole) {
        this.disabledBackgroundMisbooking = true;
        this.form.remarks = this.$t("remarks.misbooking");
      }
    }
    CustomProcessController.setReverseDestination(new RequestPatchReverseDestination({}));
    CustomProcessController.setIsEditAddress(false)
    this.setHubDestination()
  }

  refreshTable(value: string) {
    if (this.form.status != value) {
      this.dataSttToBeUpdate = [];
      this.form.hub = "";
    }
  }

  disabledBackgroundMisbooking = false;

  getReasonListAfterSelect() {
    if (this.isHalCd || this.isRejected) {
      this.getReasonList();
    }
  }

  get consoleHubList() {
    return HubController.hubList.data;
  }

  get isConsoleNonHub() {
    return !this.consoleHubList.length;
  }

  getReason() {
    CustomProcessController.fetchCustomProcessReasonList();
  }

  get customProcessReasonList() {
    if (CustomProcessController.customProcessReasonListStatus.length) {
      return CustomProcessController.customProcessReasonListStatus
        .filter((item: CustomProcessReason) => {
          return FlagsMedusa.custom_status_halcd.isEnabled()
            ? item
            : item.value !== "HALCD";
        })
        .filter(item => {
          if (this.isConsoleNonHub) {
            return item.value !== "IN-HUB" && item.value !== "OUT-HUB";
          }

          return item;
        });
    }

    return [];
  }

  isSttNumber(sttNumber: string) {
    return /^\d{1,2}LP\w+$/g.test(sttNumber?.trim());
  }

  // handle stt number
  isPaid = true;
  isUnpaidNotification = false;
  errorSttNumber = "";
  isValidateScan = false;

  onCloseNotification() {
    this.isUnpaidNotification = false;
    this.notification = false;
  }

  onResetForm() {
    this.form.sttNumber = "";
    this.isValidateScan = false;
    this.isErrorValidationScan = false;
    this.errorSttNumber = "";
    this.isErrorTyping = false;

    // re focus
    const inputStt: any = this.refs.inputStt;
    inputStt.focus();
  }

  onValidateSttNumber = debounce(async (val: any) => {
    if (!this.isDisableAddSttNumber && !this.isDisableAddSttNumberOutHub) {
      this.isScan = true;
      this.isValidateScan = true;
      const splitVal = val.split("#");
      if (splitVal.length > 0) this.form.sttNumber = splitVal[0];

      await this.addSttNumber();
    }
  }, 500);

  // add stt number
  isScan = false;
  async trackStt(): Promise<boolean> {
    if (!this.isSttNumber(this.form?.sttNumber) && !this.IS_BAG_OR_DEM) {
      return await TrackingController.trackStt({
        sttNo: this.form.sttNumber,
        isGetSla: false
      });
    }
    return false;
  }
  async addSttNumber() {
    if (!this.isDisableAddSttNumber) {
      this.onCloseNotification();
      this.isScan = false;
      let getTracking = false;
      getTracking = await this.trackStt();

      const sttTrackingData = TrackingController.trackingSttData.sttDetail.sttNo;
      let sttDetail = new STTDetail({
        sttNo: getTracking ? sttTrackingData : this.inHubOutHubPayload.sttNo,
        scanNo: this.inHubOutHubPayload.scanNo,
        customProcessStatus: this.form.status,
        cityCode: AccountController.accountData.account_location.city_code
      })
      sttDetail = this.isInternal
        ? new STTDetail({ ...sttDetail, partnerId: this.form.partnerId })
        : sttDetail;
      if (this.IS_OUTHUB) {
        sttDetail = this.getOuthubScanPayload(sttDetail);
      }
      if (this.IS_INHUB) {
        sttDetail = new STTDetail({
          ...sttDetail,
          ...this.getSelectHubPayloadOrigin()
        })
      }
      const payload: any = {
        sttDetail: sttDetail,
        callback: async (detailStt: CustomProcessSttData) => {
          this.addSttNumberToUpdate(detailStt);
          if (detailStt.stt.length) {
            try {
              this.isLoadingfetchDetailStt = true;
              await this.getDetailStt(detailStt.stt[0]);
            } catch (error) {
              // error
            } finally {
              this.isLoadingfetchDetailStt = false;
            }
          }
        }
      };
      await CustomProcessController.getCustomProcessSttDetail(payload);
    }
  }

  addSttNumberToUpdate(detailStts: any) {
    if (detailStts.isAllowUpdateStatus) {
      if (this.validationBagNo(detailStts)) return;

      for (const detailStt of detailStts.stt) {
        this.onValidateSttResult(detailStts, detailStt);
      }

      if (!this.isErrorTyping && !this.isErrorValidationScan) {
        // reset form
        this.onResetForm();
        this.notification = this.isValidateScan;
        if (!this.isErrorValidationScan) {
          this.isValidateScan = false;
        }

        // remove notification after 15 second
        if (this.isPaid) {
          setTimeout(() => {
            this.notification = false;
          }, 15000);
        }
      }
    } else {
      this.onDisallowedUpdateStatus(detailStts);
    }
  }
  onDisallowedUpdateStatus(detailStts: any) {
    this.isErrorValidationScan = this.isValidateScan;
    this.isErrorTyping = !this.isValidateScan;
    this.errorSttNumber = detailStts.errorMessage || detailStts.message.id;
    playNotification("error");
  }

  onValidateSttResult(detailStts: any, detailStt: any) {
    const indexCurrentSttNumber = this.dataSttToBeUpdate.findIndex(
      data => !this.IS_SCAN_DEM && data.sttNo === detailStt.sttNo
    );

    // check if dem number is in current table
    if (this.findDemNoInCurrentTable(detailStts, detailStt)) return;

    if (indexCurrentSttNumber > -1) {
      this.showErrorAlreadyScan();
    } else {
      this.isPaid = detailStts.isPaid;
      if (this.isPaid) {
        // store to data table
        this.dataSttToBeUpdate.push(
          this.mappingSttDetailResponse(detailStts, detailStt)
        );
        playNotification("success");
      } else {
        playNotification("error");
        this.isUnpaidNotification = !detailStt.isPaid;
      }
      this.isValidateScan = true;
      this.detailSttNotification = {
        sttElexysNumber: detailStt.sttElexysNo,
        sttNumber: detailStt.sttNo,
        destinationCity: detailStt.sttDestinationCityName,
        originCity: detailStt.sttOriginCityName,
        lastStatus: detailStt.sttLastStatusId,
        totalPieces: detailStt.sttTotalPiece,
        chargeableWeight: detailStt.sttChargeableWeight
      };
    }
  }

  validationBagNo(detailStts: CustomProcessSttData) {
    if (this.IS_SCAN_BAG) {
      const isSttAlreadyScan = detailStts.stt.some(
        (detail: CustomProcessSttDetail) =>
          this.dataSttToBeUpdate.some(data => data.sttNo === detail.sttNo)
      );
      if (isSttAlreadyScan) {
        this.showErrorAlreadyScan();
        return true;
      }
    }
    return false;
  }
  showErrorAlreadyScan() {
    playNotification("error");
    this.errorSttNumber = "No. STT sudah di input";
    this.isErrorValidationScan = this.isValidateScan;
    this.isErrorTyping = !this.isValidateScan;
    this.isValidateScan = false;
  }

  get totalStt() {
    return this.dataSttToBeUpdate.length;
  }
  get calculatedStt() {
    return this.dataSttToBeUpdate.reduce(
      (a: any, b: any) => {
        return {
          totalPieces: a.totalPieces + b.sttTotalPiece,
          totalGrossWeight: a.totalGrossWeight + b.sttGrossWeight,
          totalVolumeWeight: a.totalVolumeWeight + b.sttVolumeWeight,
          totalChargeableWeight:
            a.totalChargeableWeight + b.sttChargeableWeight,
        };
      },
      {
        totalPieces: 0,
        totalGrossWeight: 0,
        totalVolumeWeight: 0,
        totalChargeableWeight: 0
      }
    );
  }
  get totalPieces() {
    return this.calculatedStt.totalPieces;
  }
  get totalGrossWeight() {
    return this.calculatedStt.totalGrossWeight;
  }
  get totalVolumeWeight() {
    return this.calculatedStt.totalVolumeWeight;
  }

  // pagination
  pagination = {
    page: 1,
    limit: 50
  };

  // alert popup
  isErrorTyping = false;
  isErrorValidationScan = false;
  isPartial = false;
  setPartial(value: boolean) {
    this.isPartial = value;
  }
  get isPopup(): boolean {
    return (
      this.openSuccess ||
      this.isErrorTyping ||
      this.isFailed ||
      this.isPartial ||
      this.isErrorValidationScan
    );
  }
  onDownloadCsvFailed() {
    this.downloadCsvFailedStt({
      fileName: "custom_process_stt_failed.csv",
      listStt: this.sttFailedList,
      withBag: this.IS_INHUB_OR_OUTHUB
    });
  }

  togglePanelPrintSuccess(event: any) {
    const refs: any = this.$refs;
    refs["op-success"]?.toggle(event);
  }
  async print(type: string, language = "id") {
    this.setOpenSuccess(false);
    const book: any = await import(
      "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue"
    );
    const printType: any = {
      thermal: () =>
        book.default.methods.printBasic(this.sttReturn.sttId, 0, language, false, true, this.sttReturn.newSttNo),
      basic: () => book.default.methods.printBasic(this.sttReturn.sttId, 1, undefined, undefined, undefined, this.sttReturn.newSttNo)
    };
    await printType[type]();
    this.setOpenSuccess(true);
  }

  get alertPopup() {
    // if success
    if (this.openSuccess) return this.onSuccessData;
    // if success partially
    else if (this.isPartial) {
      return {
        onClick: this.onCloseSuccess,
        onDownload: this.onDownloadCsvFailed,
        title: this.$t("customStatus.titleSuccess"),
        message: this.$t("customStatus.partialMessage", {
          status: this.form.status
        }),
        image: "image-modal-warning",
        textCancel: "OK",
        isUsingText: true
      };
    }
    // if input by typing
    else if (this.isErrorTyping) {
      return {
        onClick: this.onResetForm,
        title: `${this.isScan ? "Scan" : "Tambah"} No. STT Gagal`,
        message: this.errorSttNumber,
        image: "image-modal-failed"
      };
    }
    // if input by scan
    else if (this.isErrorValidationScan) {
      return {
        onClick: this.onResetForm,
        title: "Scan No. STT Gagal",
        message: this.errorSttNumber,
        image: "image-modal-failed"
      };
    }
    // failed
    else if (this.isFailed) return this.onFailedData;

    return {
      onClick: undefined,
      onDownload: undefined,
      title: "",
      message: "",
      image: "image-modal-failed"
    };
  }

  get onSuccessData() {
    const data: any = this.IS_INHUB_OR_OUTHUB
      ? {
      onClick: this.onCloseSuccess,
      title: "Perubahan Status Berhasil",
      message: `Status No.STT berhasil diupdate menjadi "${this.form.status}"`,
      image: "badge-success",
      textSuccess: "OKE"
    } : {
      onClick: this.onCloseSuccess,
      title: this.$t("customStatus.titleSuccess", {
        status: this.form.status,
      }),
      message: this.IS_REVERSE_JOURNEY && !this.isMYAccount
        ? this.$t("customStatus.successMessageNewStt", {
            listStt: this.listSttNumber.toString(),
            newStt: this.sttReturn.newSttNo
          })
        : this.$t("customStatus.successMessage", {
            status: this.form.status
          }),
      image: "image-modal-success",
      textCancel: this.$t("customStatus.buttonCancel"),
      isUsingText: false
    };

    if (this.sttReturn.newSttNo?.match(/^66|^77|^78|^89|^94/gi)) {
      data["textCancel"] = "OK";
      data["customStyleButton"] = {
        title: "Print Resi",
        textColor: "white",
        color: "red-lp-100",
        groupOptions: [
          {
            icon: "printer",
            label: "Print Thermal Resi",
            clickFunction: () => this.print("thermal")
          },
          {
            icon: "document-download-outline-grey",
            label: "Print Basic/Save to PDF",
            clickFunction: () => this.print("basic")
          }
        ]
      };
    }
    return data;
  }

  get onFailedData() {
    if (this.IS_REVERSE_JOURNEY_OR_INHUB_OUTHUB) {
      const errorResponse = (this.sttReturn.sttFailed[0] as SttFailedDetail)
        ?.error;
      // error RTS on booking shipment
      if (errorResponse) {
        let ERROR_DETAIL: ErrorSpesificationModal = new ErrorSpesificationModal();

        if (this.IS_REVERSE_JOURNEY_OR_INHUB_OUTHUB) {
          ERROR_DETAIL = ERROR_SPESIFICATION(errorResponse);
        }
        return {
          onClick: () => this.setFailed(false),
          title: ERROR_DETAIL?.headerError,
          message: ERROR_DETAIL?.errorMsg,
          image: "image-modal-warning",
          hideCountError: true
        };
      }
    }
    // default is failed
    return {
      onClick: () => this.setFailed(false),
      onDownload: this.onDownloadCsvFailed,
      title: this.$t("Perubahan Status Gagal !"),
      message: this.$t("customStatus.failedMessage", {
        status: this.form.status
      }),
      image: "image-modal-failed",
      textCancel: "OK",
      isUsingText: true
    };
  }

  get isDisableAddSttNumberOutHub() {
    if (!this.IS_OUTHUB) return false;
    return !this.form.hub;
  }

  get isDisableAddSttNumber(): boolean {
    return (
      !this.form.sttNumber ||
      (this.IS_REVERSE_JOURNEY && !this.isMYAccount
        ? this.totalStt && this.totalStt < 2
        : this.totalStt >= 250) ||
      (this.IS_MISBOOKING && !this.isMYAccount && this.totalStt && this.totalStt < 2) ||
      !this.form.status ||
      this.remarksValidation.disable ||
      (this.isInternal &&
        !(
          this.form.partnerType &&
          this.form.partnerName &&
          this.form.partnerId
        )) ||
      this.validateReasonCode
    );
  }

  get isLoadingShipmentDetail () {
    return ShipmentBookingController.isLoading;
  }

  get isDisabledMisbookingProcess() {
    return (this.IS_MISBOOKING && this.isInternal && this.unableProcessMisbooking);
  }
  get isDisableUpdateProcess() {
    return this.isDisabledMisbookingProcess || !this.form.status || this.remarksValidation.disable;
  }

  // convert value decimal
  isValueDecimal(value: number): number | string {
    return convertDecimal(value);
  }

  // format total kg
  convertTotalKg(value: number) {
    return convertDecimalAfterComma(value, 1);
  }

  // panel pickup
  togglePanel(event: any) {
    if (this.form.status) {
      const refs: any = this.$refs;
      refs.op?.toggle(event);
    }
  }

  // notification handler
  notification = false;
  detailSttNotification: any = null;

  // table
  get columnTemp() {
    return [
      {
        name: "Origin",
        styleHead: "w-20 text-left whitespace-no-wrap",
        render: (item: CustomProcessSttDetail) => {
          return `<div class="text-black-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                      ${item.sttOriginCityId}
                  </div>
                </div>`;
        }
      },
      {
        name: this.$t("Dest."),
        styleHead: "w-20 text-left whitespace-no-wrap",
        render: (item: CustomProcessSttDetail) => {
          return `<div class="text-black-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                      ${
                        item.isUpdatedByInternal
                          ? item.reverseDestination.returnCityCode
                          : item.sttDestinationCityId
                      }
                  </div>
                </div>`;
        }
      },
      {
        name: this.$t("Status Terakhir"),
        styleHead: "w-44 text-left whitespace-no-wrap",
        render: (item: CustomProcessSttDetail) => {
          return `<div class="text-black-lp-300">${item.sttLastStatusId}</div>`;
        }
      },
      {
        name: this.$t("Berat Kotor"),
        styleHead: "w-56 text-left whitespace-no-wrap",
        render: (item: CustomProcessSttDetail) => {
          return `<div class="text-black-lp-300">${convertDecimalAfterComma(
            Number(item.sttGrossWeight),
            2
          )} Kg</div>`;
        }
      },
      {
        name: this.$t("Berat Dimensi"),
        styleHead: "w-56 text-left whitespace-no-wrap",
        render: (item: CustomProcessSttDetail) => {
          return `<div class="text-black-lp-300">${convertDecimalAfterComma(
            Number(item.sttVolumeWeight),
            2
          )} Kg</div>`;
        }
      },
      {
        name: this.$t("Berat Dikenakan Biaya"),
        styleHead: "w-56 text-left whitespace-no-wrap",
        render: (item: CustomProcessSttDetail) => {
          return `<div class="text-black-lp-300">${convertDecimalAfterComma(
            Number(item.sttChargeableWeight),
            2
          )} Kg</div>`;
        }
      }
    ]
  }
  get columns() {
    return [
      {
        name: "No.",
        styleHead: "w-10 text-left whitespace-no-wrap",
        styleCustom: "align-top",
        render: (item: CustomProcessSttDetail, index: number) => {
          return `<div class="text-black-lp-300">${index + 1}</div>`;
        }
      },
      {
        name: "No. bag/DEM",
        styleHead: "w-56 text-left whitespace-no-wrap",
        render: (item: CustomProcessSttDetail) => {
          return `<div class="text-black-lp-300">${item.bagNo ||
            item.demNo ||
            "-"}</div>`;
        }
      },
      {
        name: `No. STT`,
        styleHead: "w-56 text-left whitespace-no-wrap",
        render: (item: CustomProcessSttDetail) => {
          return `<div class="text-black-lp-300">${item.sttNo}</div>`;
        }
      },
      {
        name: this.$t("No. Referensi"),
        styleHead: "w-56 text-left whitespace-no-wrap",
        render: (item: CustomProcessSttDetail) => {
          return `<div class="text-black-lp-300">${item.sttNoRefExternal ||
            "-"}</div>`;
        }
      },
      {
        name: this.$t("Kota Asal"),
        styleHead: "w-44 text-left whitespace-no-wrap",
        render: (item: CustomProcessSttDetail) => {
          return `<div class="text-black-lp-300">${item.sttOriginCityName}</div>`;
        }
      },
      {
        name: this.$t("Kota Tujuan"),
        styleHead: "w-44 text-left whitespace-no-wrap",
        render: (item: CustomProcessSttDetail) => {
          return `<div class="text-black-lp-300">${item.sttDestinationCityName}</div>`;
        }
      },
      ...this.columnTemp
    ];
  }

  // role account user
  get roleAccount() {
    if (
      this.dataProfile.account_type ||
      this.dataProfile.account_type_detail.type
    ) {
      if (
        this.dataProfile.isCustomerService ||
        this.dataProfile.isInternalAccount
      ) {
        return "internal";
      } else if (this.dataProfile.account_type.toLowerCase() === "partner") {
        return this.dataProfile.account_type_detail.type;
      }
      return this.dataProfile.account_type;
    }
    return "";
  }

  get listSttNumber() {
    return this.dataSttToBeUpdate.map(e => e.sttNo);
  }

  withPrint = false;
  countSuccess = 0;
  countFailed = 0;
  sttFailedList: Array<any> = [];
  sttReturn: ResponseUpdate = new ResponseUpdate();
  bookedById = 0;

  get IS_RTS(): boolean {
    return !!this.form.status.match(/^RTS$/gi);
  }
  get IS_RTSHQ(): boolean {
    return !!this.form.status.match(/^RTSHQ$/gi);
  }
  get IS_REROUTE(): boolean {
    return !!this.form.status.match(/^REROUTE$/gi);
  }

  get isEditAddress() {
    return CustomProcessController.isEditAddress;
  }

  onCheckRTSConsigneePhone() {
    if (this.isEditAddress && CustomProcessController.consigneePhone) {
      return CustomProcessController.consigneePhone?.value;
    } else {
      return this.formEditAddress.consigneePhone[0]?.value;
    }
  }

  get isUpdatedByInternal() {
    return !!this.dataSttToBeUpdate[0].isUpdatedByInternal
  }
  get isLastStatusMisbooking() {
    return this.dataSttToBeUpdate[0]?.sttLastStatusId === "MISBOOKING"
  }
  get IS_MISBOOKING(): boolean {
    return !!this.form.status.match(/^MISBOOKING$/gi);
  }

  getMisbookingPayload(payload: RequestUpdate): RequestUpdate {
    return new RequestUpdate({
      ...payload,
      reverseDestination: this.reverseDestinationMissBooking
    })
  }

  getOuthubUpdateStatusPayload(payload: RequestUpdate): RequestUpdate {
    const hubData = this.hubList.find(
      (_, index) => index == this.form.hub.hubIndex
    ) || new Hub();

    const consoleUnselectHub = {
      hubDestinationId: this.hubList.length ? hubData.hubId : 0,
      hubDestinationType: this.hubList.length ? hubData.hubType : "console",
      hubDestinationName: this.hubList.length ? hubData.hubName : AccountController.accountData.account_location.city_name,
      hubDestinationCity: this.hubList.length ? hubData.hubCityCode : AccountController.accountData.account_location.city_code
    }

    return new RequestUpdate({
      ...payload,
      ...consoleUnselectHub
    });
  }

  getOuthubScanPayload(payload: STTDetail): STTDetail {
    const hubData = this.hubList.find(
      (_, index) => index == this.form.hub.hubIndex
    ) || new Hub();

    const consoleUnselectHub = {
      hubDestinationId: this.hubList.length ? hubData.hubId : 0,
      hubDestinationType: this.hubList.length ? hubData.hubType : "console",
      hubDestinationName: this.hubList.length ? hubData.hubName : AccountController.accountData.account_location.city_name,
      hubDestinationCity: this.hubList.length ? hubData.hubCityCode : AccountController.accountData.account_location.city_code
    }
    const hubPayload = getHubData()?.hubId === 0 ? consoleUnselectHub : { ...this.getSelectHubPayloadOrigin(), ...consoleUnselectHub }

    return new STTDetail({
      ...payload,
      ...hubPayload
    });
  }

  getSelectHubPayloadOrigin() {
    const origin = {
      hubId: getHubData()?.hubId,
      hubName: getHubData()?.hubName,
      hubDistrictCode: getHubData()?.hubDistrictCode,
      hubOriginCity: getHubData()?.originCity,
    }
    return origin
  }

  get consignePhone() {
    if (Array.isArray(this.formEditAddress.consigneePhone) && this.IS_RTS) {
      return this.onCheckRTSConsigneePhone()
    }

    if (this.isNewFormEditAddress) {
      return (
        this.formEditAddress.sttRecipientPhoneCode.replace("+", "") +
        this.formEditAddress.consigneePhone
      );
    }

    return this.formEditAddress.consigneePhone;
  }
  async onSave() {
    this.handleConfirmationSave(false);
    let payload: RequestUpdate = new RequestUpdate();
    const isRerouteMisbooking = this.IS_REROUTE && this.isLastStatusMisbooking
    if (isRerouteMisbooking) {
      this.form.remarks = this.dataSttToBeUpdate[0]?.reverseDestination.remarks
    }

    if (this.IS_RTS || this.IS_RTSHQ || this.IS_REROUTE) {
      payload = new RequestUpdate({
        sttDestinationDistrictId: (this.formEditAddress
          .destinationCity as DistrictData).code,
        sttReceiptName: this.formEditAddress.consigneeName,
        sttReceiptAddress: this.formEditAddress.consigneeAddress,
        sttReceiptAddressType: this.formEditAddress.addressType || "home",
        sttReceiptPhone: this.consignePhone,
        isNewForm: this.formEditAddress.isNewForm,
        sttPiecePerPack: this.formEditAddress.sttPiecePerPack,
        sttNextCommodity: this.formEditAddress.sttNextCommodity,
      });
    }

    if (this.isUpdatedByInternal && ((this.IS_REROUTE || this.IS_MISBOOKING))) {
      payload = new RequestUpdate({
        ...payload,
        isUpdatedByInternal: this.isUpdatedByInternal,
        reverseDestination: this.dataSttToBeUpdate[0].reverseDestination,
        sttDestinationDistrictId: this.dataSttToBeUpdate[0].reverseDestination
          .returnDistrictCode
      });
    }

    if (this.IS_MISBOOKING) {
      payload = this.getMisbookingPayload(payload);
    }

    if (this.IS_OUTHUB) {
      payload = this.getOuthubUpdateStatusPayload(payload);
    }

    const res: ResponseUpdate = await CustomProcessController.onUpdate(
      new UpdateStatusApiRequest({
        payload: new RequestUpdate({
          ...payload,
          customProcessStatus: this.form.status,
          sttNo: this.listSttNumber,
          remarks: this.isHalCd ? this.form.reasonCode : this.form.remarks,
          partnerId: this.isInternal ? Number(this.form.partnerId) : 0,
          sttBookedBy: this.IS_REVERSE_JOURNEY_OR_INHUB_OUTHUB
            ? this.partnerDetail.partnerIdSttReturn ||
              (this.form.partnerName as any)?.id
            : 0,
          sttProductTypeCode: this.isUpdatedByInternal
            ? this.dataSttToBeUpdate[0].reverseDestination?.sttProductType
            : (this.formEditAddress.product as ProductDeliveryData).name ||
              String(this.formEditAddress.product),
          sttCommodityCode: (this.formEditAddress.commodity as Commodity)
            .commodity_code,
          sttGoodsStatus:
            (this.formEditAddress.goodsStatus as OptionsClass).value ||
            String(this.formEditAddress.goodsStatus),
          sttTaxNumber: this.formEditAddress.taxNumber,
          sttDestinationZipCode: this.formEditAddress.postalCode,
          cityCode: AccountController.accountData.account_location.city_code,
          sttFtzCipl: this.formEditAddress.isFtz ? this.formEditAddress.sttFtzCipl : [],
          isNewForm: this.isNewFormEditAddress,
          sttFtzRecipientEmail: this.formEditAddress.sttFtzRecipientEmail,
          sttFtzIdentityNumber: this.formEditAddress.sttFtzIdentityNumber,
          sttFtzTaxImage: this.formEditAddress.sttFtzTaxImage,
          sttFtzKtpImage: this.formEditAddress.sttFtzKtpImage,
          sttFtzAttachFiles: this.formEditAddress.sttFtzAttachFiles as string[]
        })
      })
    );
    this.onHaveResults(res);
  }

  get unableProcessMisbooking() {
    return CustomProcessController.unableProccessMisbooking;
  }

  onHaveResults(res: ResponseUpdate) {
    if (res?.totalSttFailed || res?.totalSttSuccess) {
      this.sttReturn = res;
      // checking for update data
      if (res.totalSttFailed) this.sttFailedList = res.sttFailed;
      if (res.totalSttSuccess && res.totalSttFailed) {
        this.countFailed = res.totalSttFailed;
        this.countSuccess = res.totalSttSuccess;
        this.isPartial = true;
      } else if (res.totalSttFailed) {
        this.countFailed = res.totalSttFailed;
        this.setFailed(true);
      } else {
        this.setOpenSuccess(true);
      }
    }

    // with print
    if (this.withPrint && res?.totalSttSuccess) {
      this.refs.print.printManifest(res.customProcessId);
    }
  }


  get reverseDestination() {
      return CustomProcessController.reverseDestination;
  }

  get reverseDestinationMissBooking() {
    return {
      remarks: this.reverseDestination.remarks || this.form.remarks || this.form.remarks?.remarks ||  "",
      sttProductType: this.reverseDestination.sttProductType,
      returnCityCode: this.reverseDestination.returnCityCode,
      returnCityName: this.formEditAddress.destinationCity?.cityName || "",
      returnDistrictCode: this.reverseDestination.returnDistrictCode,
      returnDistrictName: this.reverseDestination.returnDistrictName,
      returnReceiptAddress: this.reverseDestination.returnReceiptAddress,
      returnReceiptAddressType: this.reverseDestination.returnReceiptAddressType,
      returnReceiptName: this.reverseDestination.returnReceiptName,
      returnReceiptPhone: this.reverseDestination.returnReceiptPhone,
      sttDestinationZipCode: this.reverseDestination.sttDestinationZipCode,
      sttCommodityCode: this.reverseDestination.sttCommodityCode,
      sttGoodsStatus: this.reverseDestination.sttGoodsStatus,
      sttTaxNumber: this.reverseDestination.sttTaxNumber,
      sttPiecePerPack: this.formEditAddress.sttPiecePerPack,
      sttNextCommodity: this.formEditAddress.sttNextCommodity,
    };
  }

  get shipmentDetail() {
    return CustomProcessController.shipmentDetail;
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
    return CustomProcessController.isOpenSuccess;
  }
  setOpenSuccess(value: boolean) {
    CustomProcessController.setOpenSuccess(value);
  }

  // failed for create
  get isFailed(): boolean {
    return CustomProcessController.isFailed;
  }
  setFailed(value: boolean) {
    CustomProcessController.setFailed(value);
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
    this.$router.push("/custom-status");
  }
  onOpenClosePage(to: any) {
    this.handleConfirmationLeave(true);
    this.newPath = to.path;
  }
  handlerClose() {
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

  // check remarks stt
  get remarksValidation() {
    return {
      error: false,
      errorCaption: "",
      disable:
        !this.IS_REVERSE_JOURNEY &&
        !this.form.remarks &&
        !this.isHalCd &&
        !this.isRejected &&
        !this.IS_CNXCD &&
        !this.form.status.includes("OCC") && 
        !this.IS_INHUB_OR_OUTHUB,
      inputChecked: false,
      showMaxLength: true
    };
  }

  // partners area type
  partnerAreaTypeList = [
    {
      name: "Pilih Tipe konsol",
      value: ""
    },
    {
      name: "Consolidator",
      value: "console"
    },
    {
      name: "Sub Consolidator",
      value: "sub-console"
    }
  ];

  isOpenPartnerType = false;
  onOpenSelectPartnerType() {
    this.isOpenPartnerType = true;
  }

  onCloseSelectPartnerType() {
    this.isOpenPartnerType = false;
  }

  onSelectPartnerType(_: string, value: string) {
    this.onCloseSelectPartnerType();
    this.form.partnerType = value;
    this.form.partnerId = "";
    this.form.partnerName = "";
    PartnerController.getConsolidatorsByCity({
      search: "",
      page: 1,
      limit: 10,
      cityCode: "",
      type: this.form.partnerType,
      status: ""
    });
  }

  get remarksMisBookingCust() {
    return this.form.remarks.includes('Customer') && this.IS_MISBOOKING;
  }

  get remarksMisBookingPOS() {
    return this.form.remarks.includes('POS') && this.IS_MISBOOKING;
  }

  get handleConfirmationTitle() {
    let result = { title: "", message: "" }
    switch (this.form.status) {
      case "MISBOOKING":
      result = {title: this.$t("customProcess.titleModalMisbooking"), message: this.$t("customProcess.msgModalRerouteMisbooking")}
      break
      case "REROUTE":
      result = {title: this.$t("customProcess.titleModalReroute"), message: this.$t("customProcess.msgModalRerouteMisbooking")}
      break;
      case "REJECTED":
      result = {title: this.$t("customProcess.titleModalRejected"), message: this.$t("customProcess.msgModalRejected")}
      break;
      default:
      result = {title: this.$t("customProcess.titleModalDefault"), message: this.$t("customProcess.msgModalDefault")}
    }
    return result;
  }

// partners area type
  remarksMisbooking = [
    {
      name: "Pilih Remarks",
      value: ""
    },
    {
      name: "Permintaan perubahan alamat dari Customer",
      value: "Permintaan perubahan alamat dari Customer"
    },
    {
      name: "Permintaan perubahan alamat dari POS",
      value: "Permintaan perubahan alamat dari POS"
    }
  ];

  isOpenRemarksMisbooking = false;
  onOpenSelectRemarksMisbooking() {
    this.isOpenRemarksMisbooking = true;
  }

  onCloseSelectRemarksMisbooking() {
    this.isOpenRemarksMisbooking = false;
  }

  onSelectRemarksMisbooking(_: string, value: string) {
    this.onCloseSelectRemarksMisbooking();
    this.form.remarks = value;
    CustomProcessController.setRemarksMisbooking(value);
  }


  isLoadingPartners = true;
  partnersData: any[] = [];
  filterPartners = debounce(async (search: string, isSearchBy3LC = false) => {
    this.isLoadingPartners = true;
    const resp : any = await PartnerController.fetchPartnerApi({
      search: search,
      page: 1,
      limit: 10,
      type: this.IS_REVERSE_JOURNEY ? "pos" : this.form.partnerType,
      parentId: this.IS_REVERSE_JOURNEY ? this.parentId : "",
      status: "not-banned",
      "search_by_3lc" : isSearchBy3LC,
      "use_location": true
    });
    this.partnersData = resp.filter((key: ClientPartnerOptions) =>
      key.contractStatus.match(/^active|^nearly-expired/gi)
    );
    if (isSearchBy3LC) {
      this.partnersData = resp.map((key: any) => ({name: key.cityCode, id: key.id, key}))
    }
    this.isLoadingPartners = false;
  }, 250);

  onChangePartner(value: any) {
    this.form.partnerName = value;
    this.form.partnerId = value.id;
    this.partnerPosData = {
      id: value.id,
      name: value.name,
    };
    this.form.cityName = value.key?.cityName;
    this.form.originDistrictCode = value?.key?.districtCode || "";
    if (this.IS_MISBOOKING) {
      this.form.cityCode = value?.key.cityCode || "";
    }
  }

  get showFilterPOS() {
    return (this.IS_RTS || this.IS_RTSHQ || this.IS_REROUTE || this.IS_MISBOOKING) && this.totalStt;
  }


  get IS_REVERSE_JOURNEY() {
    return !!this.form.status.match(/RTS/gi) || this.IS_REROUTE;
  }

  get IS_CNXCD() {
    return !!this.form.status.match(/^CNXCD$/gi) || this.IS_REROUTE;
  }

  // get account type
  get isInternal() {
    return (
      CustomProcessController.isInternal || this.dataProfile.isCustomerService
    );
  }

  get isConsole() {
    return CustomProcessController.isConsole
  }

  get isSubConsole() {
    return CustomProcessController.isSubConsole;
  }

  get sttId() {
    return this.dataSttToBeUpdate[0]?.sttId || "";
  }

  isNewFormEditAddress = false;
  sttBookedById = 0
  async getDetailStt(sttFromCustomProcess: CustomProcessSttDetail) {
    const params = new SttDetailRequest({
      id: Number(this.sttId),
      isAuth: false,
      pageType: "reverse_journey",
      sttNo: sttFromCustomProcess.sttNo
    });
    const response: ShipmentBookingDetail = await ShipmentBookingController.getBookingDetailByStt(params);
    const districtData: DistrictData[] = await LocationController.getDistrictList(
      {
        search: response.sttDestinationDistrictName,
        status: "active",
        page: 1,
        limit: 10,
        cache: false
      }
    );

    this.sttBookedById = response.sttBookedById

    const isFtzLocation = !!AccountController.accountData.account_location.city_free_trade_zone.match(
      /yes/gi
    );

    const isFtzDestinationByInternal = this.isInternal && this.IS_MISBOOKING && districtData[0].isFtz === "yes";
    const isEligibleShowFtz = [
      !!response.sttPiecePerPack,
      !!response.sttNextCommodity,
      !!response.sttFtzCipl.length
    ].includes(true);

    const isFtz = [
      isFtzLocation,
      isEligibleShowFtz,
      isFtzDestinationByInternal
    ].includes(true);
    const sttIsInterpack = !!response.sttProductTypeName.match(/^INTERPACK$/);

    if (!response.sttFtzAttachFiles.length) {
      response.sttFtzAttachFiles = ["", ""];
    }

    if (response.sttFtzAttachFiles.length == 1) response.sttFtzAttachFiles.push("");

    this.isNewFormEditAddress = response.isNewForm;
    let tempData: CustomProcessEditAddressForm = new CustomProcessEditAddressForm(
      {
        isFtz,
        isFtzEditable:
          isFtzLocation || !!response.sttOriginCityId.match(/^BTH$/gi) || isFtzDestinationByInternal,
        sttPiecePerPack: response.sttPiecePerPack,
        sttNextCommodity: response.sttNextCommodity || (isFtz ? "0" : ""),
        sttIsInterpack: !this.IS_RTS && sttIsInterpack,
        postalCode: response.postalCodeDestination,
        addressType: response.sttRecipientAddressType,
        destinationCity: new DistrictData({
          isCod: districtData[0]?.isCod.toLowerCase()
        }),
        product:
          (this.IS_RTS || this.IS_REROUTE || this.IS_RTSHQ) &&
          !!response.sttProductTypeName.match(
            /^ONEPACK$|^BOSSPACK$|^REGPACK|^VIPPACK$/gi
          )
            ? "REGPACK"
            : response.sttProductTypeName,
        commodity: new Commodity({
          commodity_id: response.sttCommodityId,
          commodity_name: response.sttCommodityName,
          commodity_code: response.sttCommodityCode
        }),
        goodsStatus: response.sttSenderStatus,
        taxNumber: response.sttTaxNumber,
        sttNumber: response.sttNo,
        remarks: this.IS_MISBOOKING ? this.form.remarks : "",
        sttPieces: response.SttPiecesInitial,
        sttGoodsEstimatePrice: response.sttGoodsEstimatePrice,
        sttFtzCipl: response.sttFtzCipl,
        sttFtzAttachFiles: response.sttFtzAttachFiles,
        sttFtzIdentityNumber: response.sttFtzIdentityNumber,
        sttFtzKtpImage: response.sttFtzKtpImage,
        sttFtzRecipientEmail: response.sttFtzRecipientEmail,
        sttFtzTaxImage: response.sttFtzTaxImage,
        sttTaxNumber: response.sttTaxNumber,
        sttSenderStatus: response.sttSenderStatus,
        sttSenderPhoneCode: response.sttSenderPhoneCode,
        sttRecipientPhoneCode: response.sttRecipientPhoneCode,
        isNewForm: response.isNewForm,
        sttBookedFor: response.sttBookedFor,
        insurance: response.sttInsuranceName.toLowerCase().includes("basic")
          ? "basic"
          : "free",
        shipmentId: response.sttShipmentId, sttSource: response.sttSource,
        sttIsCod: response.sttIsCod ? "yes" : "no",
        sttIsDfod: response.sttIsDfod
      }
    );

    if (this.IS_REROUTE || this.IS_MISBOOKING) {
      tempData = new CustomProcessEditAddressForm({
        ...tempData,
        sttIsCod: response.sttCod.toLowerCase(),
        destinationCity: new DistrictData({
          isCod: districtData[0].isCod.toLowerCase(),
          destinationZipCode: districtData[0].originZipCode,
          cityCode: response.sttDestinationCityId,

        }),
        sttIsDo: response.sttClient.clientIsDo,
        statusStt: this.IS_MISBOOKING ? "MISBOOKING" : "REROUTE",
        sttBookedForType: response.sttBookedForType
      });
    }
    if (this.IS_RTS) {
      const isReferToOrigin = sttFromCustomProcess.isReturnToOriginAddress;
      this.formEditAddress = new CustomProcessEditAddressForm({
        ...tempData,
        senderName: response.sttRecipientName,
        senderAddress: response.sttRecipientAddress,
        senderPhone: convertPhoneNumberV2(response.sttRecipientPhone),
        consigneePhone: this.onHandleConsigneePhoneRTS(response, sttFromCustomProcess),
        consigneeName: isReferToOrigin
          ? sttFromCustomProcess.sttReturnReceiptName
          : response.sttSenderName,
        consigneeAddress: isReferToOrigin
          ? sttFromCustomProcess.sttReturnReceiptAddress
          : response.sttSenderAddress,
        originCity: new DistrictData({
          name: response.sttDestinationDistrictName,
          cityName: response.sttDestinationCityName,
          code: response.sttDestinationDistrictId
        }),
        destinationCity: new DistrictData({
          ...(tempData.destinationCity as DistrictData),
          name: isReferToOrigin
            ? sttFromCustomProcess.sttReturnDistrictName
            : response.sttOriginAddress,
          cityName: isReferToOrigin
            ? sttFromCustomProcess.sttReturnCityName
            : response.sttOriginCityName,
          code: isReferToOrigin
            ? sttFromCustomProcess.sttReturnDistrictCode
            : response.sttOriginDistrictId,
          id: (isReferToOrigin ? sttFromCustomProcess.sttReturnDistrictCode : response.sttOriginDistrictId) as any,
          destinationZipCode: response.postalCodeDestination
        }),
        sttIsDo: response.sttClient.clientIsDo,
        sttIsCod: response.sttCod.toLowerCase(),
        sttIsDfod: response.sttIsDfod,
        statusStt: "RTS",
        shipmentId: response.sttReverseJourneyShipmentId
          ? response.sttReverseJourneyShipmentId
          : response.sttShipmentId,
        codHandling: response.codHandling,
        sttBookedForType: response.sttBookedForType,rootReverseJourneySttNo: this.getRootReverseJourneySttNo(response)
      });
    } else {
      this.formEditAddress = new CustomProcessEditAddressForm({
        ...tempData,
        senderName: response.sttSenderName,
        senderAddress: response.sttSenderAddress,
        senderPhone: convertPhoneNumberV2(response.sttSenderPhone),
        consigneePhone: convertPhoneNumberV2(response.sttRecipientPhone),
        consigneeName: response.sttRecipientName,
        consigneeAddress: response.sttRecipientAddress,
        originCity: new DistrictData({
          name: response.sttOriginAddress,
          cityName: response.sttOriginCityName,
          code: response.sttOriginDistrictId
        }),
        destinationCity: new DistrictData({
          ...(tempData.destinationCity as DistrictData),
          name: response.sttDestinationDistrictName,
          cityName: response.sttDestinationCityName,
          code: response.sttDestinationDistrictId,
          id: response.sttDestinationDistrictId as any,
        }),
        sttBookedForType: response.sttBookedForType
      });
    }
  }
  
  getRootReverseJourneySttNo(response: ShipmentBookingDetail) {
    return response.isReverseJourney
      ? response.isReverseJourney.root_reverse_stt_no
      : "";
  }

  onHandleConsigneePhoneRTS(
    response: ShipmentBookingDetail,
    sttFromCustomProcess: CustomProcessSttDetail
  ) {
    // isReturnToOriginAdress = true, ketika stt last statusnya STI-DEST
    if (!sttFromCustomProcess.isReturnToOriginAddress) return convertPhoneNumberV2(response.sttSenderPhone);
    const result: any = sttFromCustomProcess.sttReturnReceiptPhone.split(",");
    return result.length > 1
      ? result.map((name: any) => {
          return { name, value: convertPhoneNumberV2(name) };
        })
      : convertPhoneNumberV2(result?.toString());
  }

  formEditAddress: CustomProcessEditAddressForm = new CustomProcessEditAddressForm();
  async assignDataEditAddress(newData: CustomProcessEditAddressForm) {
    this.formEditAddress = newData;
  }
  
  editAddressReverseJourney = false;
  editAddress = false;
  showEditAddress() {
    this.isNewFormEditAddress && !this.IS_MISBOOKING
      ? this.editAddressReverseJourney = true
      : this.editAddress = true;
  }

  closeEditAddress(status: boolean) {
    this.isNewFormEditAddress && !this.IS_MISBOOKING
      ? this.editAddressReverseJourney = status
      : this.editAddress = status;
  }

  get isAbleToEditAddressReceiver() {
    return this.IS_RTS ||
      (this.IS_REROUTE && this.isConsole) ||
      (this.IS_MISBOOKING && this.isInternal);
  }

  partnerDetail: PartnerDetail = new PartnerDetail();
  get partnerSttReturn() {
    return {
      id: this.partnerDetail.partnerIdSttReturn,
      name: this.partnerDetail.partnerNameSttReturn
    };
  }
  async fetchDetailPartner() {
    if (this.dataProfile.account_type_detail.partnerIdSttReturn) {
      try {
        this.partnerDetail = await PartnerController.fetchPartnerDetail({
          id: this.parentId,
          tieringLevel: false
        });
      } catch (err) {
        this.partnerDetail = new PartnerDetail();
      }
    }
  }

  get isHalCd() {
    return this.form.status === "HALCD";
  }

  get isRejected(): boolean {
    return !!this.form.status.match(/^REJECTED$/gi);
  }

  getReasonList() {
    PodDexController.getReasonList(
      new ReasonListDex({
        statusCode: this.form.status,
        reasonStatus: "active"
      })
    );
  }

  getHubList() {
    HubController.getHubListByBaggingGroup();
  }

  getConsoleHub() {
    HubController.getHubList(
      new RequestHubList({
        city:
          AccountController.accountData.account_type_detail?.partnerLocation
            ?.city_code,
        status: "active",
        partnerId: AccountController.accountData.account_type_detail?.id
      })
    );
  }

  get reasonList() {
    const res = [{ name: this.$t("customProcess.reasonPlaceholder"), value: "" }];
    PodDexController.reasonList.forEach((key: ReasonData) => {
      res.push({
        name: key.reasonDescription,
        value: key.reasonCode
      });
    });
    return res;
  }

  hubListSelect = false;
  get hubList() {
    return HubController.hubListByBaggingGroup.filter(hub => {
      const hubIdExcluded = getHubData()?.hubId !== 0 ? hub.hubId !== getHubData()?.hubId : true;
      return hubIdExcluded
    })
  }
  get filterHubList() {
    return [
      ...this.hubList.map((hub, index) => {
        return {
          name: hub.hubType === "hub" ? hub.hubName : `${hub.hubCityCode} - ${hub.hubName}`,
          hubIndex: index,
          id: hub.hubId
        };
      })
    ].filter(hub => {
      const matchesSearch = this.searchHub
        ? hub.name.toLowerCase().includes(this.searchHub.toLowerCase())
        : true;

      return matchesSearch;
    });
  }

  onSelectHub(value: any) {
    if (value) {
      this.form.hub = {
        id: value.id,
        name: value.name,
        hubIndex: value.hubIndex
      };
    } else {
      this.form.hub = ""
    }
    this.dataSttToBeUpdate = [];
  }

  searchHub = ""
  filterHubLists(search: any) {
    this.searchHub = search
  }

  reasonSelect = false;
  onOpenReasonSelect(value: boolean) {
    this.reasonSelect = value;
  }

  onSelectReasonType(name: string, value: string) {
    this.form.reasonCode = value;
    this.form.remarks = name;
    this.reasonSelect = false;
  }

  get validateReasonCode() {
    return (this.isHalCd && !this.form.reasonCode) || (this.isRejected && !this.form.remarks);
  }

  setHubDestination() {
    if (this.hubList.length <= 1) {
      const hub = this.hubList[0]
      const id = !this.hubList.length ? 0 : hub.hubId
      const name = !this.hubList.length ? 
        `${AccountController.accountData.account_location.city_code} - ${AccountController.accountData.account_location.city_name}`
        : hub.hubType === "hub" ? hub.hubName : `${hub.hubCityCode} - ${hub.hubName}`
      const value = {
        id: id,
        hubIndex: 0,
        name: name
      }
      this.form = { ...this.form, hub: value }
    }
  }

  // this logic create due to codescene
  get IS_REVERSE_JOURNEY_OR_INHUB_OUTHUB() {
    return this.IS_REVERSE_JOURNEY || this.IS_INHUB_OR_OUTHUB;
  }

  form = {
    status: "",
    statusName: "",
    sttNumber: "",
    remarks: "" as any,
    reasonCode: "",
    hub: "" as any,
    partnerName: "" as any,
    partnerType: "" as any,
    partnerId: "" as any,
    cityCode: "",
    cityName: "",
    originDistrictCode: ""
  };

  get IS_INHUB(): boolean {
    return !!this.form.status.match(/^IN-HUB$/gi);
  }

  get IS_OUTHUB(): boolean {
    return !!this.form.status.match(/^OUT-HUB$/gi);
  }

  get IS_INHUB_OR_OUTHUB() {
    return this.IS_INHUB || this.IS_OUTHUB;
  }

  get scanLabel(): string {
    return this.IS_INHUB_OR_OUTHUB ? "No. STT/bag/DEM" : "No. STT";
  }

  get IS_SCAN_BAG(): boolean {
    return (
      (/^[A-Za-z]{3}-/.test(this.form.sttNumber) ||
        isFormatLiloBag(this.form.sttNumber)) &&
      this.IS_INHUB_OR_OUTHUB
    );
  }

  get IS_SCAN_DEM(): boolean {
    return this.form.sttNumber.startsWith("DEM") && this.IS_INHUB_OR_OUTHUB;
  }

  get IS_BAG_OR_DEM(): boolean {
    return this.IS_SCAN_BAG || this.IS_SCAN_DEM;
  }

  dataSttToBeUpdate: Array<CustomProcessSttDetail> = [];
  findDemNoInCurrentTable(
    detailStts: CustomProcessSttData,
    detail: CustomProcessSttDetail
  ) {
    if (!detail.demNo) return false;

    const demNoIndex = this.dataSttToBeUpdate.findIndex(
      item => item.sttNo === detail.sttNo
    );

    if (demNoIndex > -1) {
      this.dataSttToBeUpdate[demNoIndex] = this.mappingSttDetailResponse(
        detailStts,
        detail
      );
      return true;
    }

    return false;
  }
  isSttHaveDemInExistingTable(indexCurrentSttNumber: number) {
    return !!(this.dataSttToBeUpdate?.length && indexCurrentSttNumber > -1
      ? this.dataSttToBeUpdate?.[indexCurrentSttNumber]?.demNo
      : false);
  }

  mappingSttDetailResponse(
    detailStts: CustomProcessSttData,
    detailStt: CustomProcessSttDetail
  ): CustomProcessSttDetail {
    return {
      ...detailStt,
      isOneBagScan: detailStts.isOneBagScan,
      sttNoRefExternal: /^\d{1,2}LP\w+$/g.test(this.form.sttNumber?.trim())
        ? "-"
        : this.form.sttNumber
    };
  }

  get inHubOutHubPayload(): STTDetail {
    return new STTDetail({
      sttNo: !this.IS_SCAN_BAG && !this.IS_SCAN_DEM ? this.form.sttNumber : "",
      scanNo: this.IS_SCAN_BAG || this.IS_SCAN_DEM ? this.form.sttNumber : ""
    });
  }
}
</script>
