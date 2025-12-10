<template>
  <div
    class="flex flex-row justify-between items-center border-b border-gray-lp-400 font-montserrat"
  >
    <div class="flex flex-row my-4">
      <img
        src="@/app/ui/assets/svg/arrow-left.svg"
        @click="goBack"
        class="w-5 mr-3 cursor-pointer"
        alt="back"
      />
      <div class="font-semibold text-20px mr-4 text-black-lp-200">
        {{ getTitle }}
      </div>
    </div>
    <div class="inline-flex">
      <button-fill
        @click="createConfirmation()"
        :isDisabled="isFormValid"
        title="Simpan"
        class="bg-red-lp-300 px-8"
      >
      </button-fill>
    </div>
  </div>
  <div
    ref="formAddPos"
    class="w-full px-4 text-12px xxl:text-14px overflow-y-auto pb-20 mt-6"
  >
    <div class="w-14/20">
      <Title label="Detail Partner" />
      <div class="grid grid-cols-2 mt-4 gap-6">
        <div class="w-full">
          <DataWrapper :label="partnerName">
            <lp-input
              v-model="form.consolidatorName"
              placeholder="Masukan nama partner"
            />
          </DataWrapper>
        </div>
        <div class="w-full" v-if="formType !== 'pos'">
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
              v-model="form.partnerPosReverseJourney"
              :isLoading="isLoadingParentPos"
              class="my-2"
              :isDisabled="!form.districts"
            />
          </DataWrapper>
        </div>
      </div>
      <div class="flex flex-row mt-4">
        <div class="w-full">
          <DataWrapper label="Alamat">
            <lp-input
              v-model="form.consolidatorAddress"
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
              v-model="form.districts"
              @change="getConsolidatorsByCity"
              class="my-2"
              @close="onCloseSelectConsolidatorsByCity"
            />
          </DataWrapper>
        </div>
        <div class="w-2/4" v-if="formType === 'consolidator'">
          <div class="font-semibold text-black-lp-300 flex flex-row">
            <p>Kota Tambahan</p>
            <div class="ml-1 relative">
              <img
                @mouseenter="isOpenTooltipAddCity = true"
                @mouseleave="isOpenTooltipAddCity = false"
                :src="
                  isOpenTooltipAddCity
                    ? require('@/app/ui/assets/svg/info-red.svg')
                    : require('@/app/ui/assets/svg/info.svg')
                "
                alt=""
              />
              <Tooltip
                v-show="isOpenTooltipAddCity"
                title="Kota Tambahan"
                message="Masukan kota tambahan yang ingin ditangani. Partner dapat menangani lebih dari satu (1) kota."
                footer=""
                style="width: 280px; margin-left: 2.6em; margin-top: -2.6em"
              />
            </div>
          </div>
          <MultipleSelectSearch
            :options="cityListData"
            @filter="filterCityList"
            v-model="form.cityExclude"
            :error="cityOver"
            errorCaption="Kota tambahan maksimal 5"
            keyName="name"
            keyValue="code"
            placeholder="Masukan atau pilih kota tambahan"
          />
        </div>
        <div class="w-2/4" v-if="formType === 'pos'"></div>
      </div>
      <div class="flex flex-row mt-4" v-if="formType === 'sub-consolidator'">
        <div class="w-2/4 mr-6">
          <DataWrapper label="Nama Kepemilikan Subkonsolidator" optional>
            <SelectSearch
              :options="consolidatorsWithouCityCode"
              @filter="filterConsolidatorsWithoutCode"
              keyName="name"
              keyValue="id"
              placeholder="Masukan atau pilih kepemilikan subkonsolidator"
              v-model="form.subconsolidators"
              :isLoading="isLoadingConsolidators"
              class="my-2"
              @close="onCloseSelectSearchConsolidatorWithoutCode"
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
              placeholder="Masukan atau pilih partner area"
              v-model="form.consolidators"
              :isLoading="isLoadingConsolidators"
              class="my-2"
              @close="onCloseSelectSearchConsolidator"
            />
          </DataWrapper>
        </div>
      </div>
      <div class="flex flex-row mt-4" v-if="formType === 'consolidator'">
        <div class="w-2/4 mr-6">
          <DataWrapper label="No. Telepon">
            <lp-input
              prefix="+62"
              :debounce="500"
              :format="formatNumber"
              v-model="form.phone"
              :error="error.phone"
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
              v-model="form.taxNumber"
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
      <div class="flex flex-row mt-4" v-if="formType === 'pos'">
        <div class="w-2/4 mr-6">
          <DataWrapper label="Tipe Partner Area">
            <Select
              :onOpenSelect="onOpenSelectPartnerType"
              :onCloseSelect="onCloseSelectPartnerType"
              :isOpenMenu="isOpenPartnerType"
              :value="form.partnerArea"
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
              v-model="form.consolidators"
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
              placeholder="Masukan Latitude"
              v-model="form.latitude"
              :format="formatLongLat"
            />
          </DataWrapper>
        </div>
        <div class="w-2/4">
          <DataWrapper label="Longitude">
            <lp-input
              placeholder="Masukan Longitude"
              v-model="form.longitude"
              :format="formatLongLat"
            />
          </DataWrapper>
        </div>
      </div>
      <div class="flex flex-row mt-4" v-if="formType === 'pos'">
        <div class="w-2/4 mr-6">
          <DataWrapper label="Tipe POS">
            <Select
              class="w-full my-2"
              :dataSelect="typePos"
              :onOpenSelect="() => (openTypePos = true)"
              :onCloseSelect="() => (openTypePos = false)"
              :onChooseSelect="onChangeTypePos"
              :value="form.typePos"
              :isOpenMenu="openTypePos"
            />
          </DataWrapper>
        </div>
        <div class="w-2/4" v-if="form.typePos === 'branch' || form.typePos === 'pickup'">
          <DataWrapper label="POS Parent">
            <SelectSearch
              :options="parentPos"
              @filter="filterParentPos"
              keyName="name"
              keyValue="id"
              placeholder="Ketik atau pilih pos parent"
              v-model="form.parentPos"
              :isLoading="isLoadingParentPos"
              class="my-2"
              :isDisabled="!form.districts"
              @change="filterParentPos('')"
            />
          </DataWrapper>
        </div>
        <div class="w-2/4" v-else-if="form.typePos === 'parent' || !form.typePos">
          <DataWrapper label="Nama Kepemilikan POS" optional>
            <SelectSearch
              :options="consolidatorConsolePos"
              @filter="filterSubconsolidators"
              keyName="name"
              keyValue="id"
              placeholder="Ketik atau pilih kepemilikan pos"
              v-model="form.subconsolidators"
              :isLoading="isLoadingConsolidators"
              class="my-2"
            />
          </DataWrapper>
        </div>
      </div>
      <div class="flex flex-row mt-4" v-if="formType === 'pos' && form.typePos !== 'parent' && form.typePos">
        <div class="w-2/4 mr-6">
          <DataWrapper label="Nama Kepemilikan POS" optional>
            <SelectSearch
              :options="consolidatorConsolePos"
              @filter="filterSubconsolidators"
              keyName="name"
              keyValue="id"
              placeholder="Ketik atau pilih kepemilikan pos"
              v-model="form.subconsolidators"
              :isLoading="isLoadingConsolidators"
              class="my-2"
            />
          </DataWrapper>
        </div>
        <div class="w-2/4"></div>
      </div>
      <div class="w-2/4">
        <DataWrapper
          label="Komisi POS Cabang"
          v-show="false"
        >
          <lp-input
            placeholder="Masukkan komisi POS cabang"
            v-model="form.branchCommission"
            :format="formatCommission"
            :error="error.commision"
            @change="validateCommision"
            :errorCaption="errorCaptionCommision"
            min="0"
            max="100"
            suffix="%"
          />
        </DataWrapper>
      </div>
      <div v-if="formType === 'pos'" class="flex flex-row mt-4 relative">
        <CheckboxV2
          label="COD Delivery Partner"
          class="w-2/4"
          hint="(Opsional)"
          :textSize="14"
          keyName="CODDeliveryPartnerAdd"
          :value="form.partnerIsCodDelivery"
          @update:value="onCheckedCODDeliveryPartner"
        />
        <CheckboxV2
          label="COD Booking Partner"
          hint="(Opsional)"
          :textSize="14"
          keyName="CODBookingPartnerAdd"
          :value="form.partnerIsCodBooking"
          @update:value="onCheckedCODBookingPartner"
        />
      </div>
      <div v-if="formType === 'pos'" class="flex flex-row mt-4 relative">
        <CheckboxV2
          label="PCU"
          class="w-2/4"
          hint="(Opsional)"
          :textSize="14"
          keyName="PartnerIsPCU"
          :value="form.partnerIsPcu"
          @update:value="onCheckedPartnerIsPCU"
        />
        <CheckboxV2
          label="Booking VIPPACK"
          hint="(Opsional)"
          :textSize="14"
          keyName="BookingVipPack"
          :value="form.partnerIsAllowBookVippack"
          @update:value="onCheckedPartnerIsAllowBookVippack"
        />
      </div>

      <div class="border-t my-6 border-gray-lp-400" />
      <Title label="Informasi Kontak" />
      <div class="flex flex-row mt-4">
        <div class="w-2/4 mr-6">
          <DataWrapper label="Nama">
            <lp-input v-model="form.contactName" placeholder="Masukan nama" />
          </DataWrapper>
        </div>
        <div class="w-2/4">
          <DataWrapper label="Jabatan">
            <lp-input
              v-model="form.contactLevel"
              placeholder="Masukan jabatan"
            />
          </DataWrapper>
        </div>
      </div>
      <div class="flex flex-row mt-4">
        <div class="w-2/4 mr-6">
          <div v-for="(phone, index) in form.contactPhones" :key="index">
            <DataWrapper label="No. Telepon" :class="index > 0 ? `my-4` : ``">
              <lp-input
                prefix="+62"
                :debounce="500"
                :format="formatNumber"
                v-model="phone.no"
                :error="phone.error"
                @change="validateContactPhone(index)"
                errorCaption="Masukan No. Telepon dengan benar"
                maxLength="13"
                placeholder="e.g 2112341234"
              />
            </DataWrapper>
          </div>
          <div
            v-if="isMaxContactPhone"
            @click="addPhone"
            class="cursor-pointer flex gap-3 text-red-lp-300 my-4"
          >
            <img src="@/app/ui/assets/svg/plus-active.svg" alt="plus" />
            Tambah No. Telp
          </div>
        </div>
        <div class="w-2/4">
          <div v-for="(phone, index) in form.contactPhones" :key="index">
            <DataWrapper label="Email" v-if="index === 0">
              <lp-input
                v-model="form.contactEmail"
                @change="validateEmail"
                errorCaption="Masukan format email dengan benar"
                :error="error.contactEmail"
                placeholder="e.g email@gmail.com"
              />
            </DataWrapper>
            <div
              @click="removePhone(index)"
              :class="
                `${
                  index === 1 ? 'close-gap-one' : 'close-gap-two'
                } self-center cursor-pointer relative`
              "
              v-if="index > 0"
            >
              <div class="img-close-icon"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="border-t my-6 border-gray-lp-400" />
      <Title label="Periode Kontrak" />
      <div class="text-12px text-gray-lp-500 w-8/12 my-2">
        Akun akan aktif dan berakhir sesuai dengan tanggal yang dipilih.
      </div>
      <div class="flex flex-row mt-4">
        <div class="w-2/4 mr-6">
          <DataWrapper label="Dimulai Dari">
            <DatePicker
              class="my-2"
              v-model="form.startDate"
              :maxDate="new Date()"
            />
          </DataWrapper>
        </div>
        <div class="w-2/4">
          <DataWrapper label="Sampai">
            <DatePicker
              class="my-2"
              v-model="form.endDate"
              :minDate="new Date(new Date().setDate(new Date().getDate() + 1))"
            />
          </DataWrapper>
        </div>
      </div>

      <div class="flex flex-row mt-4" v-if="isFormTypePos">
        <div class="w-12/12">
          <FileAttachment 
            @updateFiles="updateFiles" 
            @setLoadingUpload="setLoadingUpload"
          />
        </div>
      </div>

      <div v-if="isFormTypePos">
        <div class="border-t my-6 border-gray-lp-400" />
        <Title label="Informasi Tambahan" />
        <div class="flex flex-row mt-4">
          <div class="w-2/4 mr-6">
            <DataWrapper label="Saldo Deposit">
              <lp-input
                v-model="form.debitBalance"
                prefix="IDR"
                :format="formatDebitBalance"
                placeholder="Masukkan saldo deposit"
              />
            </DataWrapper>
          </div>
        </div>
      </div>

      <div class="border-t my-6 border-gray-lp-400" />
      <div class="grid gap-y-8 text-black-lp-300">
        <Title label="Informasi Bank" hint="(Opsional)" />
        <div class="flex items-center" v-if="form.bank.accountName">
          <div class="w-28" v-if="form.bank.bankLogo">
            <img :src="form.bank.bankLogo" class="w-28" alt="bank_logo" />
          </div>
          <div class="flex-grow">
            <p>{{ form.bank.bankName }}</p>
            <p>{{ form.bank.accountNo }}</p>
            <p>
              a.n <span class="font-semibold">{{ form.bank.accountName }}</span>
            </p>
            <p>{{ form.bank.accountEmail }}</p>
          </div>
          <div style="width: 86px">
            <button-fill
              v-if="showAddOrDeleteBankAccountButton"
              @click="onDeleteBank()"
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

      <template v-if="formType === 'pos'">
        <div class="border-t my-6 border-gray-lp-400" />
        <div class="grid gap-y-8 text-black-lp-300">
          <Title label="Kode Referral" hint="(Opsional)" />
          <DataWrapper class="w-1/2" label="Kode Referral">
            <LpInput
              class="my-2"
              v-model="form.referralCode"
              @change="onChangeReferralCode"
              placeholder="Masukan kode referral"
              :error="!validateReferralCode"
              errorCaption="Kode Referral tidak ditemukan"
            />
          </DataWrapper>
        </div>
      </template>
    </div>
  </div>

  <Modal
    v-show="openConfirmation"
    :onSubmit="onCreate"
    :onClose="onCloseConfirmation"
    title="Konfirmasi Pembuatan"
    :message="
      `Anda yakin ingin menyimpan pembuatan Partner “${form.consolidatorName}”?`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />

  <Modal
    v-show="openSuccess || openSuccessFromState"
    :onSubmit="onCloseSuccess"
    title="Pembuatan Berhasil !"
    :message="`Partner “${form.consolidatorName}” berhasil dibuat.`"
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />

  <Modal
    v-show="isEditTerminated"
    :onSubmit="handlerClose"
    :onClose="handlerCancelClose"
    title="Yakin ingin keluar?"
    message="Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />

  <ModalAddBank v-if="showAddBank" />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import debounce from "lodash/debounce";
import formattedNPWP from "@/app/infrastructures/misc/common-library/FormattedNPWP";
import formatInputFloat from "@/app/infrastructures/misc/common-library/FormatInputFloat";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import router from "@/app/ui/router";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import ModalAddBank from "./modal-add-bank.vue";
import { PosController } from "@/app/ui/controllers/PosController";
import { RequestListPartner } from "@/data/payload/api/PartnerApiRequest";
import { PosData } from "@/domain/entities/Pos";
import FileAttachment from "./file-attachment.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import formatInputMoney from "@/app/infrastructures/misc/common-library/FormatInputMoney";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { FlagsPermissionPartnerManagement } from "@/feature-flags/flags-permission-partner-management";

@Options({
  components: {
    Title,
    Tooltip,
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
export default class Add extends Vue {
  props: any = this.$props;

  get formType() {
    return this.$route.meta.form;
  }

  // add bank midtrans enhancement
  get showAddBank() {
    return PartnerController.showAddBank;
  }
  onShowAddBank(val: boolean) {
    PartnerController.setShowAddBank(val);
  }

  onDeleteBank() {
    PartnerController.deleteBank();
  }

  get configAutoCheckbox() {
    return FlagsMedusa.config_auto_checkbox_cod_pos.isEnabled();
  }

  created() {
    if (this.formType === 'pos' && this.configAutoCheckbox) {
      PartnerController.setAutoCheckBookingCodPartner(this.configAutoCheckbox);
    }
  }

  mounted() {
    this.fetchDistricts("");
    this.filterConsolidators("");
    this.filterConsolidatorsWithoutCode("");
    this.filterSubconsolidators("");
    this.fecthCityListData();
  }

  unmounted() {
    PartnerController.onResetForm();
  }

  // back
  goBack() {
    router.push(`/partner/${this.$route.meta.form}`);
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

  // saving
  openConfirmation = false;
  createConfirmation() {
    this.openConfirmation = true;
  }

  get partnerCity() {
    return this.form.cityExclude.length > 0
      ? this.form.cityExclude.map((city: any) => city.code)
      : undefined;
  }

  get partnerPosBranchCommission() {
    return this.form.typePos === "branch"
      ? Number(this.form.branchCommission?.replace(",", "."))
      : 0;
  }

  get partnerPosAttachFile() {
    return this.formType === 'pos' ? this.form.partnerPosAttachFiles?.filter((item: string) => item) : []
  }

  get partnerPosSaldoDeposit() {
    return this.formType === 'pos' ? Number(this.form.debitBalance?.replaceAll(".", "")) : 0
  }

  get partnerOwnershipId() {
    return this.form.subconsolidators ? this.form.subconsolidators?.id : 0
  }

  get paramsCreate() {
    return {
      type: this.extractAccountType(),
      version: this.extractAccountType() === "pos" ? "v2" : "v1",
      partnerName: this.form.consolidatorName,
      partnerExternalCode: "",
      partnerAddress: this.form.consolidatorAddress,
      partnerDefaultDistrict: this.form.districts.code,
      partnerContractStart: new Date(this.form.startDate.setUTCHours(24))
        .toISOString()
        .slice(0, 10),
      partnerContractEnd: new Date(this.form.endDate.setUTCHours(24))
        .toISOString()
        .slice(0, 10),
      partnerContactName: this.form.contactName,
      partnerContactJobTitle: this.form.contactLevel,
      partnerContactEmail: this.form.contactEmail,
      partnerContactPhoneNumber: this.form.contactPhones
        .map((phone: any) => phone.no)
        .join(", "),
      partnerBeneficiaryBankName: this.form.bank.bankCode,
      partnerBeneficiaryAccountNumber: this.form.bank.accountNo,
      partnerBeneficiaryAccountName: this.form.bank.accountName,
      partnerBeneficiaryEmail: this.form.bank.accountEmail,
      partnerBeneficialAccountLabel: this.form.bank.bankName,
      partnerPhoneNumber: this.form.phone,
      partnerTaxNumber: this.form.taxNumber,
      partnerParentId: this.form.consolidators.id || undefined,
      partnerCity: this.partnerCity,
      partnerLatitude: this.form.latitude,
      partnerLongitude: this.form.longitude,
      partnerReferrerCode: this.form.referralCode,
      partnerPosType: this.form.typePos,
      partnerPosParentId: this.form.parentPos?.id,
      partnerIsCodDelivery: this.form.partnerIsCodDelivery,
      partnerIsPcu: this.form.partnerIsPcu,
      partnerPosBranchCommission: this.partnerPosBranchCommission,
      partnerPosReverseJourney: this.form.partnerPosReverseJourney.id || 0,
      partnerIsCodBooking: this.form.partnerIsCodBooking,
      partnerPosAttachFiles: this.partnerPosAttachFile,
      partnerPosSaldoDeposit: this.partnerPosSaldoDeposit,
      partnerIsAllowBookVippack: this.form.partnerIsAllowBookVippack,
      partnerOwnershipId: this.partnerOwnershipId
    }
  }

  openSuccess = false;
  async onCreate() {
    this.openConfirmation = false;
    const response = await PartnerController.addPartner(this.paramsCreate);
    if (this.errorMessageAdd === "Referal Code not found") {
      this.checkReferralCodeResult = false;
      const refs: any = this.$refs;
      refs.formAddPos.scroll({
        top: refs.formAddPos.scrollHeight - refs.formAddPos.offsetHeight,
        behavior: "smooth"
      });
    }
    this.openSuccess = !!response;
  }

  extractAccountType() {
    const route = this.$route.meta.form as string;
    const accounType: any = {
      "consolidator": "console",
      "sub-consolidator": "sub-console"
    }
    
    return accounType[route] ?? "pos"
  }

  get isLoading() {
    return PartnerController.isLoading;
  }

  get isError() {
    return PartnerController.isError;
  }

  get errorCause() {
    return PartnerController.errorCause;
  }

  get openSuccessFromState() {
    return PartnerController.modalSuccess;
  }

  handleError() {
    PartnerController.setIsError(false);
    PartnerController.setErrorCause("");
  }

  onCloseConfirmation() {
    this.openConfirmation = false;
  }

  onCloseSuccess() {
    this.openSuccess = true;
    PartnerController.setModalSuccess(false);
    this.goBack();
  }

  setModalSuccess(value: boolean) {
    PartnerController.setModalSuccess(false);
    this.openSuccess = value;
  }

  //partner name
  get partnerName() {
    if (this.$route.meta.form === "consolidator") {
      return "Nama Consolidator";
    } else if (this.$route.meta.form === "sub-consolidator") {
      return "Nama Sub Consolidator";
    } else {
      return "Nama POS";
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
  get form() {
    return PartnerController.formAdd;
  }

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

  fecthCityListData() {
    LocationController.getCityList({
      search: "",
      status: "",
      page: 1,
      limit: 10
    });
  }

  get cityListData() {
    return LocationController.cityData.cityData.map(e => ({
      code: e.code,
      name: `${e.name}`
    }));
  }

  filterCityList(search: string) {
    if (search.length > 2 || !search) {
      LocationController.getCityList({
        search: search,
        status: "",
        page: 1,
        limit: 10
      });
    }
  }

  onCloseSelectSearchConsolidator() {
    this.filterConsolidators("");
  };

   onCloseSelectSearchConsolidatorWithoutCode() {
    this.filterConsolidatorsWithoutCode("");
  };

  onCloseSelectConsolidatorsByCity() {
    this.form.subconsolidators = "";
    this.form.consolidators = "";
  }

  // subconsolidators
  filterSubconsolidators = debounce((search: string) => {
      PartnerController.getConsolidatorsByCity({
        search: search,
        page: 1,
        limit: 10,
        cityCode: "",
        type: "console",
        status: this.partnerStatus
      });
  }, 250);
  
  // consolidators
  filterConsolidators = debounce((search: string) => {
    if (this.cityCode) {
      PartnerController.getConsolidatorsByCity({
        search: search,
        page: 1,
        limit: 10,
        cityCode: this.cityCode === undefined ? "" : this.cityCode,
        type: !this.partnerType ? "console" : this.partnerType,
        status: this.partnerStatus
      });
    }
  }, 250);

  filterConsolidatorsWithoutCode = debounce((search: string) => {
      PartnerController.getConsolidatorsByCity({
        search: search,
        page: 1,
        limit: 10,
        cityCode: "",
        type: !this.partnerType ? "console" : this.partnerType,
        status: this.partnerStatus
      });
  }, 250);

  get consolidators() {
    if (this.$route.meta.form === "sub-consolidator" && this.form.districts) {
      return PartnerController.consolidatorsByCity.consolidatorByCityData.map(
        e => ({
          id: e.id,
          name: `${e.name}`
        })
      );
    } else if (this.$route.meta.form === "pos") {
      if (this.partnerType) {
        return PartnerController.consolidatorsByCity.consolidatorByCityData.map(
          e => ({
            id: e.id,
            name: `${e.name}`
          })
        );
      }

      return [];
    } else {
      return [];
    }
  }

  get consolidatorConsolePos() {
      return PartnerController.consolidatorsActiveByCity.consolidatorByCityData.map(
        e => ({
          id: e.id,
          name: `${e.name}`
        })
      );
    }

    get consolidatorsWithouCityCode() {
    if (this.$route.meta.form === "sub-consolidator") {
      return PartnerController.consolidatorsByCity.consolidatorByCityData.map(
        e => ({
          id: e.id,
          name: `${e.name}`
        })
      );
    } else if (this.$route.meta.form === "pos") {
      if (this.partnerType) {
        return PartnerController.consolidatorsByCity.consolidatorByCityData.map(
          e => ({
            id: e.id,
            name: `${e.name}`
          })
        );
      }

      return [];
    } else {
      return [];
    }
  }

  get isLoadingConsolidators() {
    return PartnerController.loadingConsolidatorsByCity;
  }

  cityCode = "";
  partnerType = "";
  partnerStatus = "";
  getConsolidatorsByCity(obj: any) {
    this.form.consolidators = "";
    this.form.subconsolidators = "";
    this.errorKecamatanKota = false;
    this.errorCaptionKecamatanKota = "";
    this.cityCode = obj.cityCode;

    PartnerController.getConsolidatorsByCity({
      search: "",
      page: 1,
      limit: 10,
      cityCode: this.cityCode === undefined ? "" : this.cityCode,
      type:
        this.$route.meta.form === "sub-consolidator"
          ? "console"
          : this.partnerType,
      status: this.partnerStatus
    });

    PosController.setDefaultPosList();
    this.form.parentPos = "";
    this.form.partnerPosReverseJourney = "";
    if (this.$route.meta.form !== "pos") {
      this.filterPartnerPosReverseJourney("");
    }
  }
  
  // partners area type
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
    this.form.partnerArea = value;
    this.form.consolidators = "";
    this.partnerType = value;
    PartnerController.getConsolidatorsByCity({
      search: "",
      page: 1,
      limit: 10,
      cityCode: this.cityCode === undefined ? "" : this.cityCode,
      type: this.partnerType === "" ? "" : this.partnerType,
      status: this.partnerStatus
    });
  }

  formatLongLat(value: string) {
    return value.replace(/[^0-9+-.]+/g, "").replace(",", "");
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

  // phone
  formatNumber(value: string) {
    return value.replace(/[\D]+/g, "");
  }

  validatePhone(value: string) {
    this.error.phone = !/^\d+$/.test(value);
  }

  validateContactPhone(index: number) {
    this.form.contactPhones[index].error = !/^\d+$/.test(
      this.form.contactPhones[index].no
    );
  }

  addPhone() {
    if (this.form.contactPhones.length > 2) {
      return;
    }

    this.form.contactPhones.push({
      no: "",
      error: false
    });
  }

  removePhone(index: number) {
    this.form.contactPhones.splice(index, 1);
  }

  get isMaxContactPhone() {
    return this.form.contactPhones.length < 3;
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

  // bank
  get bankList() {
    return PartnerController.partnerBank.map(bank => {
      return { name: bank.bankName, value: bank.bankCode };
    });
  }
  fetchListBank() {
    PartnerController.getListPartnerBank();
  }
  get loadingBank() {
    return PartnerController.isLoadingBank;
  }

  // email
  validateEmail(value: string) {
    this.error.contactEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  validateEmailBank(value: string) {
    this.error.bankEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  // account bank no
  validateAccountNo(value: string) {
    this.error.accountBankNo = !/^\d+$/.test(value);
  }

  // validator
  get isFormValid() {
    if (
      this.$route.meta.form === "consolidator" &&
      this.form.consolidatorName &&
      this.form.consolidatorAddress &&
      this.form.districts?.id &&
      this.form.phone &&
      this.form.contactName &&
      this.form.contactLevel &&
      this.form.contactEmail &&
      this.form.contactPhones[0].no &&
      this.form.startDate &&
      this.form.endDate &&
      this.form.latitude &&
      this.form.longitude &&
      !this.error.phone &&
      !this.error.taxNumber &&
      !this.error.contactEmail
    ) {
      return false;
    } else if (
      this.$route.meta.form === "sub-consolidator" &&
      this.form.consolidatorName &&
      this.form.consolidatorAddress &&
      this.form.consolidators?.id &&
      this.form.districts?.id &&
      this.form.contactName &&
      this.form.contactLevel &&
      this.form.contactEmail &&
      this.form.contactPhones[0].no &&
      this.form.startDate &&
      this.form.endDate &&
      this.form.latitude &&
      this.form.longitude &&
      !this.error.contactEmail
    ) {
      return false;
    } else
      return !(
        this.$route.meta.form === "pos" &&
        this.form.consolidatorName &&
        this.form.consolidatorAddress &&
        this.form.districts?.id &&
        this.form.contactName &&
        this.form.contactLevel &&
        this.form.contactEmail &&
        this.form.contactPhones[0].no &&
        this.form.startDate &&
        this.form.endDate &&
        this.form.partnerArea &&
        this.form.consolidators?.id &&
        this.form.latitude &&
        this.form.longitude &&
        !this.error.contactEmail &&
        this.validateReferralCode &&
        this.form.typePos &&
        !this.isParentPosDipickup &&
        !this.isParentPos &&
        !this.validateFiles &&
        !this.isLoadingUpload
      );
  }

  get validateFiles() {
    const newFiles = this.form.partnerPosAttachFiles?.filter((item: string) => item);
    return newFiles?.length < 3
  }

  errorCaptionKecamatanKota = "";
  errorKecamatanKota = false;
  get errorMessageAdd() {
    if (
      PartnerController.errorMessageAdd ===
      "Sub Console di district ini sudah ada"
    ) {
      this.errorCaptionKecamatanKota = "Kecamatan Sudah Tersedia";
      this.errorKecamatanKota = true;
      return "Kecamatan kota yang Anda pilih sudah tersedia untuk Sub Consolidator lain.";
    }
    return PartnerController.errorMessageAdd;
  }

  checkReferralCodeResult = true;
  onChangeReferralCode = debounce(async (value: string) => {
    if (!value) {
      this.checkReferralCodeResult = true;
      return;
    }
    if (value.length < 6 || value.length > 6) {
      this.checkReferralCodeResult = false;
      return;
    }
    this.checkReferralCodeResult = await PartnerController.checkReferralCode(
      this.form.referralCode
    );
  }, 500);
  get validateReferralCode() {
    if (!this.form.referralCode) return true;
    return this.checkReferralCodeResult;
  }

  onCheckedCODDeliveryPartner(value: any) {
    this.form.partnerIsCodDelivery = value;
  }

  onCheckedCODBookingPartner(value: any) {
    this.form.partnerIsCodBooking = value;
  }

  onCheckedPartnerIsPCU(value: any) {
    this.form.partnerIsPcu = value;
  }

  onCheckedPartnerIsAllowBookVippack(value: any) {
    this.form.partnerIsAllowBookVippack = value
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
    this.form.typePos = val;
    this.form.parentPos = "";
    this.form.subconsolidators = "";
    this.openTypePos = false;
  }

  filterPartnerPosReverseJourney = debounce((search: string) => {
    PosController.getPosList(
      new RequestListPartner({
        page: 1,
        limit: 10,
        type: "pos",
        cityCode: this.form.districts?.cityCode,
        search: search,
        posType: "parent",
        contractStatus: "active"
      })
    );
  }, 250);

  get posReverseJourney() {
    return PosController.posList.data?.map((data: PosData) => ({
      id: data.id,
      name: `${data.code}-${data.name}`
    }));
  }

  // parent pos
  get isParentPos() {
    if (this.form.typePos) {
      return (
        this.form.typePos === "branch" &&
        !this.form.parentPos?.id &&
        !this.form.branchCommission
      );
    }

    return true;
  }

  get isParentPosDipickup() {
    if (this.form.typePos) {
      return (
        this.form.typePos === "pickup" &&
        !this.form.parentPos?.id 
      );
    }

    return true;
  }

  filterParentPos = debounce((search: string) => {
    PosController.getPosList(
      new RequestListPartner({
        page: 1,
        limit: 10,
        type: "pos",
        cityCode: this.form.districts?.cityCode,
        search: search,
        posType: "parent"
      })
    );
  }, 250);

  get isLoadingParentPos() {
    return PosController.isLoading;
  }

  get isLoadingSubPos() {
    return PosController.isLoading;
  }

  get parentPos() {
    return PosController.posList.data;
  }

  updateFiles(files: string[]) {
    this.form.partnerPosAttachFiles = files;
  }

  isLoadingUpload = false;
  setLoadingUpload(status: boolean) {
    this.isLoadingUpload = status;
  }

  formatDebitBalance(value: string) {
    return formatInputMoney(value.replace(/[\D]+/g, ""));
  }

  get isFormTypePos() {
    return this.formType === 'pos';
  }

  get showAddOrDeleteBankAccountButton() {
    return FlagsPermissionPartnerManagement.show_hide_bank_section.isEnabled();
  }
}
</script>
<style>
.img-close-icon {
  height: 1.3rem;
  width: 1.3rem;
  background-image: url("../../../assets/svg/x-gray.svg");
}
.img-close-icon:hover {
  background-image: url("../../../assets/svg/x-red.svg");
}
.close-gap-one {
  margin-top: 3.5rem;
}
.close-gap-two {
  margin-top: 4rem;
}
</style>
