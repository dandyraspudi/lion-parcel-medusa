<template>
  <div
    class="pt-0 bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full partner-update"
  >
    <Breadcrumb />
    <DetailLayout
      scrollSidebar
      :title="getTitle"
      :onBack="goBack"
      :onConfirm="goBack"
      :loading="isLoading"
    >
      <template #top-right>
        <div>
          <div class="inline-flex">
            <button-fill
              :isDisabled="validateForm || validateParent"
              @click="updateConfirmation"
              title="Simpan"
              class="px-8 bg-red-lp-300"
            />
          </div>
        </div>
      </template>
      <template #data>
        <div class="w-17/20">
          <Title label="Detail Partner" />
          <div>
            <div class="flex flex-row mt-5">
              <div class="w-2/4 mr-6">
                <DataWrapper :label="'Kode ' + partnerName">
                  <lp-input
                    placeholder="XXXXXXX"
                    disabled
                    v-model="detailData.partnerCode"
                  />
                </DataWrapper>
              </div>
              <div class="w-2/4">
                <DataWrapper label="Kode Elexys">
                  <lp-input disabled v-model="detailData.partnerElexysCode" />
                </DataWrapper>
              </div>
            </div>
            <div class="grid grid-cols-2 mt-4 gap-6">
              <DataWrapper :label="'Nama ' + partnerName">
                <lp-input
                  v-model="detailData.partnerName"
                  placeholder="Masukan nama partner"
                />
              </DataWrapper>
              <DataWrapper
                label="POS Pengembalian STT"
                tooltipDescription="Akun untuk booking STT yang dikembalikan ke pengirim atau diteruskan ke alamat yang benar"
                optional
              >
                <SelectSearch
                  :options="posReverseJourney"
                  @filter="filterPartnerPosReverseJourney"
                  keyName="name"
                  keyValue="id"
                  placeholder="Pilih nama POS"
                  v-model="detailData.partnerPosReverseJourney"
                  :isLoading="isLoadingParentPos"
                  class="my-2"
                  :isDisabled="!detailData.partnerDistrictCode"
                  @change="filterPartnerPosReverseJourney"
                />
              </DataWrapper>
            </div>
          </div>
          <div class="flex flex-row mt-4">
            <div class="w-full">
              <DataWrapper label="Alamat">
                <lp-input
                  v-model="detailData.partnerAddress"
                  type="textarea"
                  placeholder="Masukan alamat partner"
                />
              </DataWrapper>
            </div>
          </div>
          <div class="flex flex-row mt-4">
            <div class="w-2/4 mr-6">
              <DataWrapper label="Kecamatan, Kota">
                <SelectSearch
                  :is-show-error-indicator="errorKecamatanKota"
                  :error-caption="errorCaptionKecamatanKota"
                  :options="districts"
                  @filter="fetchDistricts"
                  :isLoading="isLoadingDistricts"
                  keyName="name"
                  keyValue="id"
                  placeholder="Masukan atau pilih lokasi"
                  v-model="detailData.partnerDistrict"
                  @change="getConsolidatorsByCity"
                  class="my-2"
                />
              </DataWrapper>
            </div>
            <div class="w-2/4" v-if="detailData.partnerType === 'console'">
              <DataWrapper
                label="Kota Tambahan"
                icon="info"
                iconActive="info-red"
                tooltipTitle="Kota Tambahan"
                tooltipDescription="Masukan kota tambahan yang ingin ditangani. Partner dapat menangani lebih dari satu (1) kota."
              >
                <MultipleSelectSearch
                  :options="cityListData"
                  @filter="filterCityList"
                  v-model="detailData.partnerCity"
                  keyName="name"
                  keyValue="code"
                  :optionName="'Kota'"
                  :error="cityOver"
                  errorCaption="Kota tambahan maksimal 5"
                  placeholder="Masukan atau pilih kota tambahan"
                />
              </DataWrapper>
            </div>
            <div v-else class="w-2/4"></div>
          </div>
          <div v-if="detailData.partnerType === 'sub-console'" class="flex flex-row mt-4">
            <div
              class="w-2/4 mr-6"
            >
              <DataWrapper label="Nama Kepemilikan Subkonsolidator" optional>
                <SelectSearch
                  :options="consolidators"
                  @filter="filterSubconsolidators"
                  keyName="name"
                  keyValue="id"
                  placeholder="Masukan atau pilih kepemilikan subkonsolidator"
                  :modelValue="modelSubconsolidator"
                  @update:modelValue="onChangePartnerOwnership"
                  :isLoading="isLoadingConsolidators"
                  class="my-2"
                />
              </DataWrapper>
            </div>
            <div
              class="w-2/4"
            >
              <DataWrapper label="Nama Partner Area">
                <SelectSearch
                  :options="consolidators"
                  @filter="filterConsolidators"
                  keyName="name"
                  keyValue="id"
                  placeholder="Masukan atau pilih partner area"
                  :modelValue="modelPartnerParent"
                  @update:modelValue="onChangePartnerParent"
                  :isLoading="isLoadingConsolidators"
                  class="my-2"
                />
              </DataWrapper>
            </div>
          </div>
          <div
            class="flex flex-row mt-4"
            v-if="detailData.partnerType === 'console'"
          >
            <div class="w-2/4 mr-6">
              <DataWrapper label="No. Telepon">
                <lp-input
                  prefix="+62"
                  :debounce="500"
                  :format="formatNumber"
                  v-model="detailData.partnerPhoneNumber"
                  :error="error.phone || errorMinimalPhone()"
                  @change="validatePhone"
                  errorCaption="Masukan No. Telepon dengan benar"
                  maxLength="13"
                  placeholder="e.g 2112341234"
                />
              </DataWrapper>
            </div>
            <div class="w-2/4">
              <DataWrapper label="No. Registrasi Pajak (NPWP)">
                <lp-input
                  v-model="detailData.partnerTaxNumber"
                  :format="formatTax"
                  @change="validateTaxNumber"
                  errorCaption="Masukan No. Registrasi Pajak (NPWP) dengan benar"
                  :error="error.taxNumber"
                  placeholder="00.000.000.0-000.000"
                  maxLength="20"
                  show-max-length
                />
              </DataWrapper>
            </div>
          </div>
          <div
            class="flex flex-row mt-4"
            v-if="detailData.partnerType === 'pos'"
          >
            <div class="w-2/4 mr-6">
              <DataWrapper label="Tipe Partner Area">
                <Select
                  :onOpenSelect="onOpenSelectPartnerType"
                  :onCloseSelect="onCloseSelectPartnerType"
                  :isOpenMenu="isOpenPartnerType"
                  :value="detailData.partnerParentType"
                  :onChooseSelect="onSelectPartnerType"
                  :dataSelect="partnerAreaTypeList"
                  class="w-full whitespace-no-wrap my-2 z-10"
                />
              </DataWrapper>
            </div>
            <div class="w-2/4">
              <DataWrapper label="Nama Partner Area">
                <SelectSearch
                  :options="consolidators"
                  @filter="filterConsolidators"
                  keyName="name"
                  keyValue="id"
                  placeholder="Masukan atau pilih partner"
                  :modelValue="modelPartnerParent"
                  @update:modelValue="onChangePartnerParent"
                  :isLoading="isLoadingConsolidators"
                  class="my-2"
                />
              </DataWrapper>
            </div>
          </div>
          <div class="flex flex-row mt-4">
            <div class="w-2/4 mr-6">
              <DataWrapper label="Latitude">
                <lp-input
                  :format="formatLatLong"
                  v-model="detailData.partnerLatitude"
                  placeholder="Masukan Latitude"
                />
              </DataWrapper>
            </div>
            <div class="w-2/4">
              <DataWrapper label="Longitude">
                <lp-input
                  :format="formatLatLong"
                  v-model="detailData.partnerLongitude"
                  placeholder="Masukan Longitude"
                />
              </DataWrapper>
            </div>
          </div>
          <div
            class="flex flex-row mt-4"
            v-if="detailData.partnerType === 'pos'"
          >
            <div class="w-2/4 mr-6">
              <DataWrapper label="Tipe POS">
                <Select
                  class="w-full my-2"
                  :dataSelect="typePos"
                  :onOpenSelect="() => (openTypePos = true)"
                  :onCloseSelect="() => (openTypePos = false)"
                  :onChooseSelect="onChangeTypePos"
                  :value="detailData.partnerPosType"
                  :isOpenMenu="openTypePos"
                />
              </DataWrapper>
            </div>
            <div class="w-2/4" v-if="detailData.partnerPosType === 'branch' || detailData.partnerPosType === 'pickup'">
              <DataWrapper
                label="POS Parent"
              >
                <SelectSearch
                  :options="parentPos"
                  @filter="filterParentPos"
                  keyName="name"
                  keyValue="id"
                  placeholder="Ketik atau pilih pos induk"
                  v-model="detailData.partnerPosParentName"
                  :isLoading="isLoadingParentPos"
                  class="my-2"
                  :isDisabled="!detailData.partnerDistrict"
                  @change="setPartnerPosParentId"
                />
              </DataWrapper>
            </div>
            <div class="w-2/4" v-else-if="detailData.partnerPosType === 'parent' || !detailData.partnerPosType">
              <DataWrapper label="Nama Kepemilikan POS" optional>
                <SelectSearch
                  :options="subconsolidators"
                  @filter="filterSubconsolidators"
                  keyName="name"
                  keyValue="id"
                  placeholder="Ketik atau pilih kepemilikan pos"
                  v-model="detailData.partnerOwnershipName"
                  :isLoading="isLoadingConsolidators"
                  class="my-2"
                  :isDisabled="!detailData.partnerDistrict"
                  @change="setPartnerOwnershipId"
                />
              </DataWrapper>
            </div>
          </div>
          <div class="flex flex-row mt-4" v-if="detailData.partnerType === 'pos' && detailData.partnerPosType !== 'parent' && detailData.partnerPosType">
            <div class="w-2/4 mr-6">
              <DataWrapper label="Nama Kepemilikan POS" optional>
                <SelectSearch
                  :options="subconsolidators"
                  @filter="filterSubconsolidators"
                  keyName="name"
                  keyValue="id"
                  placeholder="Ketik atau pilih kepemilikan pos"
                  v-model="detailData.partnerOwnershipName"
                  :isLoading="isLoadingConsolidators"
                  class="my-2"
                  :isDisabled="!detailData.partnerDistrict"
                  @change="setPartnerOwnershipId"
                />
              </DataWrapper>
            </div>
            <div class="w-2/4"></div>
          </div>
          <div class="w-2/4">
            <DataWrapper
              label="Komisi POS Cabang"
              v-show="detailData.partnerPosType === 'branch'"
            >
              <lp-input
                placeholder="Masukkan komisi POS cabang"
                v-model="detailData.partnerPosBranchCommission"
                :format="formatCommission"
                :error="error.commision"
                @change="validateCommision"
                :errorCaption="errorCaptionCommision"
                min="0"
                max="100"
                suffix="%"
                disabled
              />
              <p class="text-red-lp-100 text-12px">Aturan baru: nilai Komisi POS Cabang berasal dari Komisi Cabang yang ada pada konfigurasi Komisi Booking</p>
            </DataWrapper>
          </div>
        </div>
        <div v-if="detailData.partnerType === 'pos'" class="flex flex-row mt-4 relative">
          <CheckboxV2
            label="COD Delivery Partner"
            class="w-2/4"
            hint="(Opsional)"
            :textSize="14"
            keyName="CODDeliveryPartnerUpdate"
            :value="detailData.partnerIsCodDelivery"
            @update:value="onCheckedCODDeliveryPartner"
          />

          <CheckboxV2
            label="COD Booking Partner"
            hint="(Opsional)"
            :textSize="14"
            keyName="CODBookingPartnerAdd"
            :value="detailData.partnerIsCodBooking"
            @update:value="onCheckedCODBookingPartner"
          />
        </div>
        <div v-if="detailData.partnerType === 'pos'" class="flex flex-row mt-4 relative">
          <CheckboxV2
            label="PCU"
            class="w-2/4"
            hint="(Opsional)"
            :textSize="14"
            keyName="PartnerPcuUpdate"
            :value="detailData.partnerIsPcu"
            @update:value="onCheckedPartnerIsPCU"
          />
          <CheckboxV2
            label="Booking Vippack"
            class="w-2/4"
            hint="(Opsional)"
            :textSize="14"
            keyName="partnerIsAllowBookVippack"
            :value="detailData.partnerIsAllowBookVippack"
            @update:value="onCheckedPartnerIsAllowBookVippack"
          />
        </div>

        <div class="border-t my-6 border-gray-lp-400" />
        <div class="w-17/20">
          <Title label="Informasi Kontak" />
          <div class="flex flex-row gap-x-6 mt-4">
            <div class="w-6/12 space-y-6">
              <DataWrapper label="Nama">
                <lp-input
                  v-model="detailData.partnerContactName"
                  placeholder="Masukan nama"
                />
              </DataWrapper>
              <div>
                <div
                  v-for="(phone, index) in detailData.partnerContactPhoneNumber"
                  :key="index"
                >
                  <DataWrapper
                    label="No. Telepon"
                    :class="index > 0 ? `my-4` : ``"
                  >
                    <div>
                      <lp-input
                        prefix="+62"
                        :debounce="500"
                        :format="formatNumber"
                        v-model="phone.no"
                        :error="phone.error || emptyContactPhone(index)"
                        @change="validateContactPhone(index)"
                        errorCaption="Masukan No. Telepon dengan benar"
                        maxLength="13"
                        placeholder="e.g 2112341234"
                      />
                    </div>
                  </DataWrapper>
                </div>
                <div
                  v-if="isMaxContactPhone"
                  @click="addPhone"
                  class="cursor-pointer flex gap-3 text-red-lp-300 my-4"
                >
                  <img
                    src="@/app/ui/assets/svg/plus-active.svg"
                    alt="plus-active"
                  />
                  Tambah No. Telp
                </div>
              </div>
            </div>
            <div class="w-6/12 space-y-6">
              <DataWrapper label="Jabatan">
                <lp-input
                  v-model="detailData.partnerContactJobTitle"
                  placeholder="Masukan jabatan"
                />
              </DataWrapper>
              <DataWrapper label="Email">
                <lp-input
                  v-model="detailData.partnerContactEmail"
                  @change="validateEmail"
                  errorCaption="Masukan format email dengan benar"
                  :error="error.contactEmail"
                  placeholder="e.g email@gmail.com"
                />
              </DataWrapper>
              <DataWrapper
                v-for="(phone, index) in detailData.partnerContactPhoneNumber"
                :key="index"
              >
                <img
                  src="@/app/ui/assets/svg/x-gray.svg"
                  class="cursor-pointer my-1"
                  @click="removePhoneNumber(index)"
                  v-show="index === 1"
                  alt="x-gray"
                />
                <img
                  src="@/app/ui/assets/svg/x-gray.svg"
                  class="cursor-pointer"
                  @click="removePhoneNumber(index)"
                  v-show="index > 1"
                  style="margin-top: 45px"
                  alt="x-gray."
                />
              </DataWrapper>
            </div>
          </div>
        </div>
        <div class="border-t my-6 border-gray-lp-400" />
        <div class="w-17/20">
          <Title label="Periode Kontrak" />
          <div class="text-12px text-gray-lp-500 w-8/12 my-2">
            Akun akan aktif dan berakhir sesuai dengan tanggal yang dipilih.
          </div>
          <div class="flex flex-row mt-4">
            <div class="w-2/4 mr-6">
              <DataWrapper label="Dimulai Dari">
                <DatePicker
                  class="my-2"
                  v-model="detailData.partnerStartContract"
                  :maxDate="new Date()"
                  disabled
                />
              </DataWrapper>
            </div>
            <div class="w-2/4">
              <DataWrapper label="Sampai">
                <DatePicker
                  class="my-2"
                  v-model="detailData.partnerEndContract"
                  :minDate="
                    new Date(new Date().setDate(new Date().getDate() + 1))
                  "
                />
              </DataWrapper>
            </div>
          </div>
          <div class="flex flex-row mt-4" v-if="detailData.partnerType === 'pos'">
            <div class="w-12/12">
              <FileAttachment 
                :photos="detailData.partnerPosAttachFiles" 
                @updateFiles="updateFiles" 
                @setLoadingUpload="setLoadingUpload"
              />
            </div>
          </div>
          <div v-if="detailData.partnerType === 'pos'">
            <div class="border-t my-6 border-gray-lp-400" />
            <Title label="Informasi Tambahan" />
            <div class="flex flex-row mt-4">
              <div class="w-2/4 mr-6">
                <DataWrapper label="Saldo Deposit">
                  <lp-input
                    v-model="detailData.partnerPosSaldoDepositFormated"
                    prefix="IDR"
                    :format="formatDebitBalance"
                    placeholder="Masukkan saldo deposit"
                  />
                </DataWrapper>
              </div>
            </div>
          </div>
        </div>
        <div class="border-t my-6 border-gray-lp-400" />
        <div class="grid gap-y-8 text-black-lp-300">
          <Title label="Informasi Bank" hint="(Opsional)" />
          <div
            class="flex items-center"
            v-if="beneficiaryDetail.bankAccountName"
          >
            <div class="w-28" v-if="beneficiaryDetail.bankAccountLogo">
              <img
                :src="beneficiaryDetail.bankAccountLogo"
                class="w-28"
                alt="bank"
              />
            </div>
            <div class="flex-grow">
              <p>{{ beneficiaryDetail.bankAccountLabel }}</p>
              <p>{{ beneficiaryDetail.bankAccountNumber }}</p>
              <p>
                a.n
                <span class="font-semibold">{{
                  beneficiaryDetail.bankAccountName
                }}</span>
              </p>
              <p>{{ beneficiaryDetail.bankAccountEmail }}</p>
            </div>
            <div style="width: 86px">
              <button-fill
                v-if="showAddOrDeleteBankAccountButton"
                @click="onDeleteBank(true)"
                title="Hapus"
                class="text-red-lp-300 px-8"
                style="background-color: white"
              />
            </div>
          </div>
          <template v-else>
            <span>Belum ada rekening bank yang tersimpan.</span>
            <button-fill
              v-if="showAddOrDeleteBankAccountButton"
              @click="onShowAddBank(true)"
              title="Tambah Rekening"
              class="bg-red-lp-300 px-8"
              style="width: 237px"
            />
          </template>
        </div>
        <div
          class="border-t my-5 border-gray-lp-400"
          v-if="detailData.partnerType === 'pos'"
        />
        <div
          class="grid gap-y-4 text-black-lp-300 w-17/20"
          v-if="detailData.partnerType === 'pos'"
        >
          <Title label="Kode Referral" />
          <div class="flex flex-row">
            <div class="w-2/4 mr-6">
              <DataWrapper label="Kode Referral">
                <lp-input disabled v-model="detailData.partnerReferralCode" />
              </DataWrapper>
            </div>
            <div class="w-2/4">
              <DataWrapper label="Kode Referrer">
                <lp-input disabled v-model="detailData.partnerReferrerCode" />
              </DataWrapper>
            </div>
          </div>
        </div>
      </template>
      <template #sub-data>
        <div class="text-black-lp-300 text-12px xxl:text-14px">
          <div class="font-semibold">Status Kontrak</div>
          <div class="my-1 font-normal">
            <div class="flex">
              <div
                class="rounded-full px-2 py-0 font-medium"
                :class="styleStatus"
              >
                <span class="capitalize">
                  {{ detailData.partnerContractStatus }}
                </span>
              </div>
            </div>
          </div>
          <div class="font-semibold mt-5">Status Partner</div>
          <div class="my-1 font-normal">
            <div class="flex">
              <div
                class="flex font-medium text-red-lp-300"
                v-if="detailData.partnerIsBanned"
              >
                <img
                  class="mr-1"
                  src="@/app/ui/assets/svg/ban.svg"
                  alt="ban"
                />Freezed
              </div>
              <div class="my-1 font-normal mt-2" v-else>-</div>
            </div>
          </div>
          <div class="border-t my-6 border-gray-lp-400" />
          <div class="text-black-lp-300 text-12px xxl:text-14px mt-4">
            <div class="font-semibold">Tanggal Dibuat</div>
            <div class="my-1 font-normal mt-2">
              {{ formatDate(detailData.partnerCreatedAt) }}
            </div>
            <div class="text-gray-lp-500">
              {{ detailData.partnerCreatedBy }}
            </div>
          </div>
          <div class="text-black-lp-300 text-12px xxl:text-14px mt-5">
            <div class="font-semibold">Tanggal Diubah</div>
            <div class="my-1 font-normal mt-2">
              {{ formatDate(detailData.partnerUpdatedAt) }}
            </div>
            <div class="text-gray-lp-500">
              {{ detailData.partnerUpdatedBy }}
            </div>
          </div>
        </div>
      </template>
    </DetailLayout>
  </div>

  <Modal
    v-show="openConfirmation"
    :onSubmit="onCreate"
    :onClose="onCloseConfirmation"
    title="Konfirmasi Perubahan"
    :message="
      `Anda yakin ingin menyimpan perubahan detail Partner “${detailData.partnerName}” ?`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />

  <Modal
    v-show="openSuccess"
    :onSubmit="onCloseSuccess"
    title="Perubahan Berhasil Disimpan !"
    :message="`Detail Partner “${detailData.partnerName}” berhasil diubah.`"
    image="image-modal-success"
    textSuccess="OK"
    class="px-8"
  />

  <Modal
    v-show="isEditTerminated"
    :onSubmit="handlerClose"
    :onClose="handlerCancelClose"
    title="Yakin ingin keluar ?"
    message="Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />

  <ModalAddBank v-if="showAddBank" formType="edit" />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import debounce from "lodash/debounce";
import {
  dateToDateString,
  dateToTime,
  formattedNPWP
} from "@/app/infrastructures/misc/Utils";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { BeneficiaryAccountController } from "@/app/ui/controllers/BeneficiaryAccountController";
import ModalAddBank from "./modal-add-bank.vue";
import { PosController } from "@/app/ui/controllers/PosController";
import { RequestListPartner } from "@/data/payload/api/PartnerApiRequest";
import { PosData } from "@/domain/entities/Pos";
import formatInputFloat from "@/app/infrastructures/misc/common-library/FormatInputFloat";
import FileAttachment from "./file-attachment.vue";
import formatInputMoney from "@/app/infrastructures/misc/common-library/FormatInputMoney";
import { FlagsPermissionPartnerManagement } from "@/feature-flags/flags-permission-partner-management";
import {
  UpdatePartnerApiRequest
} from "@/data/payload/api/PartnerApiRequest";

@Options({
  components: {
    Title,
    Tooltip,
    DetailLayout,
    ModalAddBank,
    FileAttachment
  },
  computed: {
    getTitle() {
      return this.$route.meta.name;
    }
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.openSuccess) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      this.setModalSuccess(false);
      next();
    }
  }
})
export default class Update extends Vue {
  props: any = this.$props;

  // add bank midtrans enhancement
  get showAddBank() {
    return PartnerController.showAddBank;
  }
  onShowAddBank(val: boolean) {
    PartnerController.setShowAddBank(val);
  }

  onDeleteBank() {
    this.beneficiaryDetail.bankAccountLogo = "";
    this.beneficiaryDetail.bankAccountName = "";
    this.beneficiaryDetail.bankAccountLabel = "";
    this.beneficiaryDetail.bankName = "";
    this.beneficiaryDetail.bankAccountNumber = "";
    this.beneficiaryDetail.bankAccountEmail = "";
  }

  // Get Data
  async mounted() {
    await this.getDetail();
    this.filterConsolidators("");
    this.filterSubconsolidators("");
    this.fetchDistricts("");
    await this.fecthCityListData();
    this.getBeneficiaryAccount();
    if (this.detailData.partnerPosType === 'branch' ||this.detailData.partnerPosType === 'pickup'){
      this.filterParentPos(this.detailData.partnerPosParentName);
    }
    if (this.$route.meta.form !== "pos") {
      this.filterPartnerPosReverseJourney(
        this.detailData.partnerPosReverseJourneyName
      );
    }
  }

  async getDetail() {
    await PartnerController.getPartnerDetail({
      id: Number(this.$route.params.id),
      tieringLevel: this.$route.name === "edit-partner-pos"
    });
  }

  get partnerTypeForm() {
    const type = this.$route.meta.form as string;
    const accountType: any = {
      "consolidator": "console",
      "sub-consolidator": "sub-console"
    }

    return accountType[type] ?? "pos";
  }

  getBeneficiaryAccount() {
    BeneficiaryAccountController.getBeneficiaryAccList({
      page: 1,
      limit: 1,
      bankAccType: "beneficiary",
      actortype: this.partnerTypeForm,
      actorId: Number(this.$route.params.id)
    });
  }

  get beneficiaryDetail() {
    return BeneficiaryAccountController.beneficiaryDetail;
  }

  get styleStatus() {
    switch (this.detailData.partnerContractStatus.toLowerCase()) {
      case "expired":
        return "bg-red-lp-600 text-red-lp-500 font-medium px-5";
      case "nearly-expired":
        return "font-medium bg-yellow-lp-100 text-yellow-lp-200 font-medium px-5";
      case "waiting":
        return "text-yellow-lp-100 font-medium bg-yellow-lp-200 font-medium px-5";
      default: {
        return "font-medium bg-green-lp-300 text-green-lp-200 font-medium px-5";
      }
    }
  }

  // back
  get partnerTypeUser() {
    if (this.detailData.partnerType === "console") {
      return "consolidator";
    } else if (this.detailData.partnerType === "sub-console") {
      return "sub-consolidator";
    } else {
      return "pos";
    }
  }

  get partnerNameParams() {
    return this.detailData.partnerName;
  }

  goBack() {
    this.$router.push(
      `/partner/${this.partnerTypeUser}/detail/${this.detailData.partnerId}?params=${this.partnerNameParams}`
    );
  }

  get errorCause() {
    return PartnerController.errorCause;
  }

  get detailData(): any {
    return PartnerController.partnerDetail;
  }

  get isLoading() {
    return PartnerController.isLoading;
  }

  // Format Date
  formatDate(date: string) {
    return `${dateToDateString(date)}, ${dateToTime(date)} WIB`;
  }

  isEditTerminated = false;
  newPath = "";
  answer = false;

  onOpenClosePage(to: any) {
    this.isEditTerminated = true;
    this.newPath = to.path;
  }

  removePhoneNumber(index: number) {
    this.tempIndexToRemove = index;
    if (this.tempIndexToRemove > -1) {
      this.detailData.partnerContactPhoneNumber.splice(
        this.tempIndexToRemove,
        1
      );
      this.tempIndexToRemove = -1;
    }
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

  // saving
  openConfirmation = false;
  updateConfirmation() {
    this.openConfirmation = true;
  }

  get updatePartnerRequest() {
    const detail = this.detailData;
    const beneficiary = this.beneficiaryDetail;
  
    return new UpdatePartnerApiRequest(
      detail.partnerId,
      detail.partnerName,
      detail.partnerAddress,
      new Date(detail.partnerEndContract.setUTCHours(24))
        .toISOString()
        .substr(0, 10),
      detail.partnerContactName,
      detail.partnerContactJobTitle,
      detail.partnerContactEmail,
      detail.partnerContactPhoneNumber
        .map((e: any) => {
          return e.no;
        })
        .toString(),
      beneficiary.bankName,
      beneficiary.bankAccountNumber,
      beneficiary.bankAccountName,
      beneficiary.bankAccountEmail,
      beneficiary.bankAccountLabel,
      typeof detail.partnerDistrict === "object"
        ? (detail.partnerDistrict as any).code
        : detail.partnerDistrictCode,
      detail.partnerLatitude,
      detail.partnerLongitude,
      typeof detail.partnerPosReverseJourney === "object"
        ? (detail.partnerPosReverseJourney as any).id
        : 0,
      detail.partnerPosType,
      detail.partnerPosParentId,
      detail.partnerPhoneNumber.replace(/^0|^62/g, "+62"),
      detail.partnerTaxNumber,
      detail.partnerParentId,
      detail.partnerParentType,
      detail.partnerCity.map((e: any) => {
        return e.code;
      }),
      detail.partnerIsCodDelivery,
      Number(
        detail.partnerPosBranchCommission
          ? detail.partnerPosBranchCommission.toString().replace(",", ".")
          : detail.partnerPosBranchCommission
      ),
      detail.partnerIsCodBooking,
      detail.partnerIsPcu,
      detail.partnerIsAllowBookVippack,
      detail.partnerPosAttachFiles.filter((item: string) => item),
      Number(detail.partnerPosSaldoDepositFormated.replaceAll(".", "")),
      Number(detail.partnerOwnershipId ? detail.partnerOwnershipId : 0)
    );
  }

  openSuccess = false;
  async onCreate() {
    this.openConfirmation = false;
    const resp = await PartnerController.updatePartner(this.updatePartnerRequest);
    this.openSuccess = resp;
  }

  onCloseConfirmation() {
    this.openConfirmation = false;
  }

  onCloseSuccess() {
    this.goBack();
  }

  setModalSuccess(value: boolean) {
    this.openSuccess = value;
  }

  //partner name
  get partnerName() {
    if (this.detailData.partnerType === "console") {
      return "Consolidator";
    } else if (this.detailData.partnerType === "sub-console") {
      return "Sub Consolidator";
    } else {
      return "POS";
    }
  }

  // tooltip
  isOpenTooltipAddCity = false;

  // error
  error = {
    phone: false,
    taxNumber: false,
    contactPhone: false,
    contactEmail: false,
    bankEmail: false,
    accountBankNo: false,
    commision: false
  };
  // form
  form = {
    consolidators: "",
    cityExclude: [],
    phone: "",
    taxNumber: "",
    contactPhones: [
      {
        no: "",
        error: false
      }
    ]
  };
  tempIndexToRemove = 0;

  // districts
  fetchDistricts = debounce((search: string) => {
    LocationController.getDistrictList({
      search: search,
      status: "",
      page: 1,
      limit: 10,
      cache: true
    });
  }, 250);

  get districts() {
    return LocationController.districtData.districtData.map(e => ({
      id: e.id,
      name: `${e.name}, ${e.cityName}`,
      code: `${e.code}`,
      cityCode: `${e.cityCode}`
    }));
  }

  get isLoadingDistricts() {
    return LocationController.isLoadingDistrict;
  }

  // districts toppings
  get cityOver() {
    if (this.form.cityExclude.length > 5) {
      this.form.cityExclude.pop();
      return true;
    }

    return false;
  }

  get isLoadingCity() {
    return LocationController.isLoading;
  }

  async fecthCityListData() {
    LocationController.getCityList({
      search: "",
      status: "",
      page: 1,
      limit: 10
    });
  }

  get cityListData() {
    return LocationController.cityData.cityData.map(e => {
      return {
        code: e.code,
        name: e.name
      };
    });
  }

  filterCityList = debounce((search: string) => {
    if (search.length > 2 || !search) {
      LocationController.getCityList({
        search: search,
        status: "",
        page: 1,
        limit: 10
      });
    }
  }, 250);

  // subconsolidators
  filterSubconsolidators = debounce((search: string) => {
    if (this.detailData.partnerParentType !== undefined) {
      PartnerController.getConsolidatorsByCity({
        search: search,
        page: 1,
        limit: 10,
        cityCode: "",
        type: "console",
        status: this.partnerStatus
      });
    }
  }, 250);
  
  // consolidators
  filterConsolidators = debounce((search: string) => {
    if (this.detailData.partnerParentType !== undefined) {
      PartnerController.getConsolidatorsByCity({
        search: search,
        page: 1,
        limit: 10,
        cityCode: this.detailData.partnerLocationCityCode,
        type: this.detailData.partnerParentType,
        status: this.partnerStatus
      });
    }
  }, 250);

  get consolidators() {
    if (
      this.$route.meta.form === "sub-consolidator" ||
      this.$route.meta.form === "pos"
    ) {
      return PartnerController.consolidatorsByCity.consolidatorByCityData.map(
        e => ({
          id: e.id,
          name: `${e.name}`
        })
      );
    }
    return null;
  }
  
  get subconsolidators() {
      return PartnerController.consolidatorsActiveByCity.consolidatorByCityData.map(
        e => ({
          id: e.id,
          name: `${e.name}`
        })
      );
    }

  get modelSubconsolidator() {
    if (this.detailData.partnerOwnershipId) {
      return {
        id: this.detailData.partnerOwnershipId,
        name: this.detailData.partnerOwnershipName
      };
    }
    return "";
  }

  get modelPartnerParent() {
    if (this.detailData.partnerParentId) {
      return {
        id: this.detailData.partnerParentId,
        name: this.detailData.partnerParentName
      };
    }
    return "";
  }

  onChangePartnerParent(item: any) {
    PartnerController.setPartnerParent(item);
  }

  onChangePartnerOwnership(item: any) {
    PartnerController.setPartnerOwnership(item);
  }

  get isLoadingConsolidators() {
    return PartnerController.loadingConsolidatorsByCity;
  }

  cityCode = "";
  partnerStatus = "";
  getConsolidatorsByCity(obj: any) {
    this.onChangePartnerParent("");
    this.onChangePartnerOwnership("");
    this.form.consolidators = "";
    this.detailData.partnerLocationCityCode =
      typeof obj === "object"
        ? obj.cityCode
        : this.detailData.partnerLocationCityCode;
    this.filterConsolidators("");
    this.filterSubconsolidators("");
    PosController.setDefaultPosList();
    this.detailData.partnerPosParentId = undefined as number | undefined;
    this.detailData.partnerPosParentName = "";
    this.detailData.partnerPosReverseJourney = "";
    if (this.$route.meta.form !== "pos") {
      this.filterPartnerPosReverseJourney("");
    }
  }

  // partners area
  partnerAreaTypeList = [
    {
      name: "Pilih partner area",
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

  onSelectPartnerType(key: string, value: string) {
    this.onCloseSelectPartnerType();
    PartnerController.setPartnerParentType(value);
    this.onChangePartnerParent("");
    this.onChangePartnerOwnership("");
    PartnerController.getConsolidatorsByCity({
      search: "",
      page: 1,
      limit: 10,
      cityCode: this.detailData.partnerLocationCityCode,
      type: this.detailData.partnerParentType,
      status: this.partnerStatus
    });
  }

  // phone
  formatNumber(value: string) {
    return value.replace(/[\D]+/g, "");
  }

  validatePhone(value: string) {
    this.error.phone = !/^\d+$/.test(value);
  }

  errorMinimalPhone() {
    this.error.phone = this.detailData.partnerPhoneNumber.length < 4;
  }

  errorContactPhone = false;
  validateContactPhone(index: number) {
    this.detailData.partnerContactPhoneNumber[index].error =
      this.detailData.partnerContactPhoneNumber[index].no.length !== 0 &&
      this.detailData.partnerContactPhoneNumber[index].no === false;
    this.errorContactPhone = this.detailData.partnerContactPhoneNumber[
      index
    ].error;
  }

  emptyContactPhone(idx: number) {
    let result = false;
    const check = this.detailData.partnerContactPhoneNumber
      ? this.detailData.partnerContactPhoneNumber
      : [];
    if (check.length !== 0) {
      this.detailData.partnerContactPhoneNumber.map(
        (key: any, index: number) => {
          if (idx === index) {
            if (key.no === "" || key.no.length < 4) {
              result = true;
              this.errorContactPhone = true;
            }
          }
        }
      );
    }
    return result;
  }

  addPhone() {
    if (this.detailData.partnerContactPhoneNumber.length > 2) {
      return;
    }

    this.detailData.partnerContactPhoneNumber.push({
      no: "",
      error: false
    });
  }

  get isMaxContactPhone() {
    return this.detailData.partnerContactPhoneNumber?.length < 3;
  }

  // npwp
  formatTax(value: string) {
    return formattedNPWP(value.replace(/[\D]+/g, ""));
  }

  validateTaxNumber(value: string) {
    this.error.taxNumber = !/[0-9-.]+/.test(value);
    if (value.length < 20) {
      this.error.taxNumber = true;
    }
  }

  formatLatLong(val: string) {
    return val.replace(/[^0-9+-.]+/g, "").replace(",", "");
  }

  // bank
  get bankModelValue() {
    if (this.beneficiaryDetail.bankName) {
      return {
        name: this.beneficiaryDetail.bankAccountLabel,
        value: this.beneficiaryDetail.bankName
      };
    }
    return "";
  }
  fetchListBank() {
    PartnerController.getListPartnerBank();
  }
  get bankList() {
    return PartnerController.partnerBank.map(bank => {
      return { name: bank.bankName, value: bank.bankCode };
    });
  }
  get loadingBank() {
    return PartnerController.isLoadingBank;
  }
  onSelectBank(model: any) {
    this.beneficiaryDetail.bankName = model.value;
    this.beneficiaryDetail.bankAccountLabel = model.name;
  }

  // email
  validateEmail(value: string) {
    this.error.contactEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  validateEmailBank(value: string) {
    this.error.bankEmail =
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length !== 0;
  }

  // account bank no
  validateAccountNo(value: string) {
    this.error.accountBankNo = !/^\d+$/.test(value) && value.length !== 0;
  }

  get validateForm() {
    const validateRequired = !(
      this.detailData.partnerName &&
      this.detailData.partnerAddress &&
      this.detailData.partnerContactPhoneNumber &&
      this.detailData.partnerContactName &&
      this.detailData.partnerContactJobTitle &&
      this.detailData.partnerContactEmail &&
      this.detailData.partnerLongitude &&
      this.detailData.partnerLatitude &&
      !this.isParentPos &&
      !this.isParentPosDipickup &&
      this.validateFormUploadForPos
    );
    const validateError =
      this.error.accountBankNo ||
      this.error.bankEmail ||
      this.error.contactEmail ||
      this.error.phone ||
      this.error.taxNumber ||
      this.error.contactPhone ||
      this.errorContactPhone;
    return validateRequired || validateError;
  }

  get validateFormUploadForPos() {
    if (this.detailData.partnerType === "pos") {
      return !this.validateFiles && !this.isLoadingUpload;
    }

    return true;
  }

  get validateParent() {
    if (this.detailData.partnerType === "console") {
      return false;
    }
    return !(
      this.detailData.partnerParentId && this.detailData.partnerParentName
    );
  }

  // kecamatan kota
  errorCaptionKecamatanKota = "";
  errorKecamatanKota = false;

  onCheckedCODDeliveryPartner(value: any) {
    this.detailData.partnerIsCodDelivery = value;
  }

  onCheckedPartnerIsPCU(value: any) {
    this.detailData.partnerIsPcu = value;
  }

  onCheckedCODBookingPartner(value: any) {
    this.detailData.partnerIsCodBooking = value;
  }

  onCheckedPartnerIsAllowBookVippack(value: any) {
    this.detailData.partnerIsAllowBookVippack = value;
  }

  // tipe pos
  openTypePos = false;
  typePos = [
    { name: "Pilih tipe", value: "" },
    { name: "POS Parent", value: "parent" },
    { name: "POS Child", value: "branch" },
    { name: "POS Dipickup", value: "pickup" }
  ];

  onChangeTypePos(name: string, val: string) {
    const partnerPos: any = {
      "": {
        id: undefined as number | undefined,
        name: ""
      },
      parent: {
        id: undefined as number | undefined,
        name: ""
      },
      branch: {
        id: this.detailData.partnerPosParentIdDefault,
        name: this.detailData.partnerPosParentNameDefault
      },
      pickup: {
        id: this.detailData.partnerPosParentIdDefault,
        name: this.detailData.partnerPosParentNameDefault
      }
    };

    this.detailData.partnerPosParentId = partnerPos[val].id;
    this.detailData.partnerPosParentName = partnerPos[val].name;
    this.detailData.partnerPosType = val;
    this.openTypePos = false;
  }

  // parent pos
  get isParentPos() {
    if (this.detailData.partnerType === "pos") {
      if (this.detailData.partnerPosType) {
        return (
          this.detailData.partnerPosType === "branch" &&
          !this.detailData.partnerPosParentId
        );
      } else {
        return true;
      }
    }

    return false;
  }

  get isParentPosDipickup() {
    if (this.detailData.partnerType === "pos") {
      if (this.detailData.partnerPosType) {
        return (
          this.detailData.partnerPosType === "pickup" &&
          !this.detailData.partnerPosParentId
        );
      } else {
        return true;
      }
    }

    return false;
  }

  filterParentPos = debounce((search: string) => {
    PosController.getPosList(
      new RequestListPartner({
        page: 1,
        limit: 10,
        type: "pos",
        cityCode: this.detailData.partnerLocationCityCode,
        search: search,
        posType: "parent"
      })
    );
  }, 250);

  get isLoadingParentPos() {
    return PosController.isLoading;
  }

  get parentPos() {
    return PosController.posList.data.map((item: PosData) => ({
      id: item.id,
      name: item.name
    }));
  }

  setPartnerPosParentId(obj: any) {
    this.detailData.partnerPosParentId = obj.id;
  }
  
  setPartnerOwnershipId(obj: any) {
    this.detailData.partnerOwnershipId = obj.id;
  }

  formatCommission(value: string) {
    return formatInputFloat(value, 2);
  }

  errorCaptionCommision = "";
  validateCommision(value: string) {
    value = value.replace(/,/g, ".");
    if (Number(value) < 0) {
      this.error.commision = true;
      this.errorCaptionCommision = "Komisi tidak boleh nol/kosong";
    } else if (Number(value) > 100) {
      this.error.commision = true;
      this.errorCaptionCommision = "Komisi tidak boleh lebih dari 100%";
    } else {
      this.error.commision = false;
    }
  }
  filterPartnerPosReverseJourney = debounce((search: string) => {
    PosController.getPosList(
      new RequestListPartner({
        page: 1,
        limit: 10,
        type: "pos",
        cityCode:
          typeof this.detailData.partnerDistrict === "object"
            ? this.detailData.partnerDistrict.city_code
            : this.detailData.partnerLocationCityCode,
        search: search,
        posType: "parent",
        contractStatus: "active"
      })
    );
  }, 250);

  get posReverseJourney() {
    return PosController.posList.data?.map((data: any) => {
      return {
        name: `${data.code}-${data.name}`,
        id: data.id
      };
    });
  }

  updateFiles(files: string[]) {
    this.detailData.partnerPosAttachFiles = files;
  }

  get validateFiles() {
    const newFiles = this.detailData.partnerPosAttachFiles.filter((item: string) => item);
    return newFiles.length < 3
  }

  formatDebitBalance(value: string) {
    return formatInputMoney(value.replace(/[\D]+/g, ""));
  }

  isLoadingUpload = false;
  setLoadingUpload(status: boolean) {
    this.isLoadingUpload = status;
  }

  get showAddOrDeleteBankAccountButton() {
    return FlagsPermissionPartnerManagement.show_hide_bank_section.isEnabled();
  }
}
</script>
<style scoped>
.partner-update ::v-deep(.detail-parent) {
  height: calc(100% - 80px);
}
</style>
