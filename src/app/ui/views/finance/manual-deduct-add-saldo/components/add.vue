<template>
  <div
    class="
      bg-white
      flex flex-col
      text-12px xxl:text-14px text-black-lp-300
      overflow-hidden
      h-screen
      relative
      w-full
    "
  >
    <DetailLayout
      :onBack="goBack"
      title="Buat Transaksi"
      :vertical-separator="false"
      fullPage
    >
      <template #data>
        <div class="grid gap-6 grid-cols-5">
          <DataWrapper class="col-span-2" label="Tipe Transaksi">
            <Select
              :onOpenSelect="onOpenSelectTransactionType"
              :onCloseSelect="onCloseSelectTransactionType"
              :isOpenMenu="isOpenTransactionType"
              :value="form.transactionType"
              :onChooseSelect="onSelectTransactionType"
              :dataSelect="transactionTypeList"
              class="w-full whitespace-no-wrap my-1.5"
            />
          </DataWrapper>
          <DataWrapper class="col-span-2" label="Tipe Akun">
            <Select
              :onOpenSelect="onOpenSelectAccountType"
              :onCloseSelect="onCloseSelectAccountType"
              :isOpenMenu="isOpenAccountType"
              :value="form.accountType"
              :onChooseSelect="onSelectAccountType"
              :dataSelect="accountTypeList"
              class="w-full whitespace-no-wrap my-1.5"
              :isDisabled="isAccountTypeDisabled"
            />
          </DataWrapper>
        </div>
        <div class="grid gap-6 grid-cols-5">
          <DataWrapper class="col-span-2" label="Nama Client/Partner">
            <SelectSearch
              class="my-1.5"
              @filter="fetchClientPartner"
              :isLoading="loadingClientPartner"
              :options="partnerClientData"
              keyName="name"
              keyValue="id"
              placeholder="Pilih client/partner"
              v-model="form.client"
              @change="changePartnerData"
              :isDisabled="partnerDisabled"
            />
          </DataWrapper>
          <DataWrapper class="col-span-2" label="Kode Client/Partner">
            <lp-input placeholder="XXXXX" v-model="form.partnerCode" disabled />
          </DataWrapper>
        </div>
        <div class="w-1/4">
          <DataWrapper label="Jumlah" class="w-full">
            <lp-input
              v-model="form.count"
              :prefix="prefixCurrency"
              @change="validateCount"
              :error="error.count"
              :errorCaption="errorCaptionCount"
              :format="formatCount"
              @keydown.space.prevent
              placeholder="e.g 20.000"
            />
          </DataWrapper>
        </div>
        <div class="grid gap-6 grid-cols-12">
          <DataWrapper
            class="col-span-10"
            label="Bukti Transaksi"
            :optional="true"
          >
            <UploadImageWide
              v-model:modelValue="form.archiveFile"
              v-model:isClear="isClearFile"
              caption=".jpg/.png maks. 2 MB"
              :maxSize="5"
            />
          </DataWrapper>
        </div>
        <div class="grid gap-6 grid-cols-5">
          <DataWrapper class="col-span-10" label="Catatan" :optional="true">
            <textarea
              v-model="form.notes"
              placeholder="Masukan catatan"
              cols="124"
              rows="3"
              :class="
                `py-1.5 xxl:py-3 px-4 rounded border focus:outline-none focus:shadow my-1
            text-black-lp-300`
              "
            />
          </DataWrapper>
        </div>
        <div class="grid gap-6 grid-cols-12">
          <DataWrapper class="col-span-10" label="Password Genesis">
            <div class="inline-block relative w-full">
              <input
                :type="passwordType"
                v-model="form.password"
                placeholder="*********"
                class="w-full mt-4 h-12 pl-4 border font-montserrat focus:outline-none rounded-md"
              />
              <button
                @click="showPassword"
                class="cursor-pointer absolute inset-y-0 right-0 flex items-center px-6 pt-4 text-gray-500 focus:outline-none"
              >
                <img
                  v-if="iconType === 'eye'"
                  src="@/app/ui/assets/svg/eye.svg"
                  alt=""
                  class="h-6"
                />
                <img
                  v-else
                  src="@/app/ui/assets/svg/invisible.svg"
                  alt=""
                  class="h-6"
                />
              </button>
            </div>
          </DataWrapper>
        </div>

        <div class="grid gap-6 grid-cols-12">
          <div class="col-span-10">
            <OtpDisclaimer
              :show="FlagsOtp.otp_adjust_manual_saldo.isEnabled()"
            />
          </div>
        </div>
        <div v-if="isErrorRequestOtp" class="grid gap-6 grid-cols-12">
          <div class="rounded-md w-full col-span-10 bg-pink-lp-200" style="padding: 8px 20px;">
            <div class="flex justify-start items-center" style="gap: 12px;">
              <div
                class="bg-white rounded-full flex justify-center items-center z-10"
                style="width: 36px; height: 36px;"
              >
                <Icons name="close-circle-fill" style="width: 24px; height: 24px;"  @click="isErrorRequestOtp = false;"/>
              </div>
              <div class="z-10">
                <p class="text-14px font-semibold text-red-lp-2200">
                  {{ errorMessageResendOtp }}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div class="grid gap-6 grid-cols-5">
          <button-fill
            title="Buat"
            class="px-4 bg-red-lp-300"
            custom="w-1/2"
            :isDisabled="!isFormValid || isLoading"
            @click="onOpenSave"
          />
        </div>
      </template>
    </DetailLayout>
    <ModalOtp
      v-model="showModalManualOtp"
      :password="form.password"
      :email="maskedEmail"
      :phone="maskedPhone"
      :action="actionType"
      @verify="onSubmitManualOtp"
      @update:modelValue="onUpdateOpenOtp"
    />
    <Modal
      v-show="isOpenSaveModal"
      :onSubmit="onSubmit"
      :onClose="onCloseSave"
      title="Konfirmasi Pembuatan"
      :message="
        `Pastikan kembali, seluruh detail transaksi sudah benar dan sesuai.`
      "
      image="are-you-sure"
      textSuccess="Buat"
      textCancel="Kembali"
      class="px-8"
      :isLoading="loadingSubmit"
    />
    <Modal
      v-show="openSuccess"
      :onSubmit="onCloseSuccess"
      title="Pembuatan Berhasil !"
      :message="`Transaksi “${transactionTypeName}” berhasil dibuat. `"
      image="image-modal-success"
      textSuccess="OK"
      class="px-8"
    />
    <Modal
      v-show="isAddTerminated"
      :onSubmit="handlerClose"
      :onClose="handlerCancelClose"
      title="Yakin Keluar Halaman ?"
      message="Anda belum selesai mengisi form. Permintaan tidak akan diproses jika Anda keluar dari halaman ini."
      image="are-you-sure"
      textSuccess="Keluar"
      textCancel="Kembali"
      class="px-8"
    />
  </div>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import debounce from "lodash/debounce";
import { formatInputMoneyWithDecimal } from "@/app/infrastructures/misc/Utils";
import UploadImageWide from "@/app/ui/components/upload-image-wide/index.vue";
import { ClientController } from "@/app/ui/controllers/ClientController";
import { ManualDeductAddSaldoController } from "@/app/ui/controllers/ManualDeductAddSaldoController";
import { ClientPartnerData } from "@/domain/entities/Client";
import { recaptchaV3 } from "@/app/infrastructures/misc/common-library/RecaptchaV3";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import { FlagsOtp } from "@/feature-flags/flags-otp";
import ModalOTP from "@/app/ui/components/modal-otp/index.vue";
import { AuthController } from "@/app/ui/controllers/AuthController";
import { OtpRequest } from "@/data/payload/api/AuthRequest";
import OtpDisclaimer from "@/app/ui/components/modal-otp/otp-disclaimer.vue";

@Options({
  components: {
    DetailLayout,
    UploadImageWide,
    ModalOTP,
    OtpDisclaimer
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
      ManualDeductAddSaldoController.setOpenSuccess(false);
      next();
    }
  }
})
export default class Add extends Vue {
  isAddTerminated = false;
  newPath = "";
  answer = false;

  onOpenClosePage(to: any) {
    this.isAddTerminated = true;
    this.newPath = to.path;
  }

  handlerClose() {
    this.isAddTerminated = false;
    this.answer = true;
    this.$router.push(this.newPath);
  }

  handlerCancelClose() {
    this.answer = false;
    this.isAddTerminated = false;
  }

  goBack() {
    this.$router.push("/finance/manual-deduct");
  }

  public showPassword() {
    if (this.passwordType === "password" && this.iconType === "eye-slash") {
      this.passwordType = "text";
      this.iconType = "eye";
    } else {
      this.passwordType = "password";
      this.iconType = "eye-slash";
    }
  }

  public passwordType = "password";
  public iconType = "eye-slash";
  isClearFile = false;
  form: any = {
    accountType: "",
    client: "",
    partnerCode: "",
    transactionType: "",
    archiveFile: "",
    notes: "",
    count: "",
    currency: "",
    password: ""
  };

  errorCaptionCount = "";
  error = {
    count: false
  };

  get isFormValid() {
    let result = false;
    if (
      this.validation
    ) {
      result = true;
    }
    return result;
  }

  get validation() {
    return this.form.accountType && 
    this.form.client &&
    this.form.partnerCode &&
    this.form.transactionType &&
    this.form.count &&
    !this.error.count &&
    this.form.password
  }

  get isOpenSaveModal() {
    return ManualDeductAddSaldoController.openModal;
  }

  onOpenSave() {
    ManualDeductAddSaldoController.setOpenModal(true);
  }

  onCloseSave() {
    ManualDeductAddSaldoController.setOpenModal(false);
  }

  get checkFlagOtpManualSaldo() {
    return FlagsOtp.otp_adjust_manual_saldo.isEnabled();
  }

  onUpdateOpenOtp(value: boolean) {
    this.showModalManualOtp = value;
  }

  onSubmitManualOtp(otp: string, token: string) {
    this.onUpdateOpenOtp(false);
    this.onCreateDeduct(otp, token || this.tokenRequestOtp);
  }

  onCreateDeduct(otp: string, token: string) {
    ManualDeductAddSaldoController.createDeductSaldo({
      actorType:
        this.form.accountType === "partner" ? "pos" : this.form.accountType,
      actorId: this.form.client.id,
      adjustmentType: this.form.transactionType,
      amount: this.form.count.split(".").join(""),
      notes: this.form.notes,
      proofFile: this.form.archiveFile,
      currency: this.form.currency,
      token: token,
      otp: otp,
      password: this.form.password
    })
  }

  errorExecuteRecaptchaMessage = "";
  showModalManualOtp = false;
  isLoading = false;
  async onSubmit() {
    if (this.isLoading) return;
    this.isLoading = true;

    try {
      const token = await recaptchaV3.executeRecaptcha("otp_adjust_manual_saldo");

      if (!token) {
        throw new Error("Recaptcha token kosong.");
      }

      if (this.checkFlagOtpManualSaldo) {
        await this.requestOtp(token);
      } else {
        await this.onCreateDeduct("", token);
      }
    } catch (error) {
      console.error("Error during form submission process:", error);
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Gagal membuat transaksi!")
      );
    } finally {
      this.isLoading = false;
    }
  }

  maskedEmail = "";
  maskedPhone = "";
  actionType = "saldo_adjustment";
  errorMessageResendOtp:any = "";
  tokenRequestOtp = "";
  isErrorRequestOtp = false;
  async requestOtp(captchaToken: string) {
    try {
      this.isErrorRequestOtp = false;
      ManualDeductAddSaldoController.setOpenModal(false);
      MainAppController.showLoading();
      await AuthController.requestOtp(
        new OtpRequest({
          password: this.form.password,
          captchaToken,
          action: this.actionType
        })
      ).then((res) => {
        this.maskedEmail = res.emailUser;
        this.maskedPhone = res.phoneUser;
        this.tokenRequestOtp = res.token;
        this.onUpdateOpenOtp(true);
      })
      .catch((error) => {
        this.errorMessageResendOtp = error.response?.data?.message?.id;
        this.isErrorRequestOtp = true;
        console.error("Error during form submission process:", error);
      });
    } catch (error) {
      console.error("Error during form submission process:", error);
    } finally {
      MainAppController.closeLoading();
    }
  }

  get loadingSubmit() {
    return ManualDeductAddSaldoController.isLoading;
  }

  get openSuccess() {
    return ManualDeductAddSaldoController.openSuccess;
  }

  onCloseSuccess() {
    this.goBack();
  }

  handleErrorClose() {
    ManualDeductAddSaldoController.setError(false);
  }

  // error handle
  validateCount(value: string) {
    const newValue = value.replace(".", "").replace(",", ".");
    if (Number(newValue) <= 0) {
      this.error.count = true;
      this.errorCaptionCount = "Jumlah tidak boleh nol/kosong";
    } else {
      this.error.count = false;
    }
  }

  formatCount(value: any) {
    return formatInputMoneyWithDecimal(value);
  }

  partnerDisabled = true;
  clientPartnerStatus = "partner";

  // client
  fetchClientPartner = debounce((search: string) => {
    ClientController._onGetListPartner({
      page: 1,
      limit: 100,
      search: search,
      partnerType: this.clientPartnerStatus === "partner" ? "pos" : "",
      type: this.clientPartnerStatus === "partner" ? "partner" : "client",
      isParent: this.clientPartnerStatus != "partner"
    });
  }, 250);

  get loadingClientPartner() {
    return ClientController.isLoading;
  }

  get partnerClientData() {
    return ClientController.clientPartnerData.map((e) => ({
      id: e.id,
      name: `${e.name}`,
      code: e.code,
      country: e.country
    }));
  }

  changePartnerData(item: ClientPartnerData) {
    this.form.partnerCode = item.code;
    this.form.currency = item.country?.toUpperCase() === "MY" ? "MYR" : "IDR";
  }

  // account type
  get isAccountTypeDisabled() {
    return (
      this.form.transactionType === "stt_deduct_adjustment_saldo_cod" ||
      this.form.transactionType === "stt_add_adjustment_saldo_cod" ||
      this.form.transactionType === ""
    );
  }
  accountTypeList = [
    {
      name: "Pilih client/partner",
      value: ""
    },
    {
      name: "Partner",
      value: "partner"
    },
    {
      name: "Client",
      value: "client"
    }
  ];

  isOpenAccountType = false;
  onOpenSelectAccountType() {
    this.isOpenAccountType = true;
  }

  onCloseSelectAccountType() {
    this.isOpenAccountType = false;
  }

  onSelectAccountType(key: string, value: string) {
    this.onCloseSelectAccountType();
    this.form.accountType = value;
    this.partnerDisabled = false;
    this.form.client = "";
    this.form.partnerCode = "";

    this.fetchClientPartner("");

    if (value === "partner") {
      this.clientPartnerStatus = "partner";
    } else {
      this.clientPartnerStatus = "client";
    }
  }

  // transaction type
  transactionTypeList = [
    {
      name: "Pilih",
      value: ""
    },
    {
      name: "Rekonsiliasi Pengurangan Saldo",
      value: "stt_deduct_adjustment_saldo"
    },
    {
      name: "Rekonsiliasi Penambahan Saldo",
      value: "stt_add_adjustment_saldo"
    },
    {
      name: "Rekonsiliasi Pengurangan Penghasilan COD",
      value: "stt_deduct_adjustment_saldo_cod"
    },
    {
      name: "Rekonsiliasi Penambahan Penghasilan COD",
      value: "stt_add_adjustment_saldo_cod"
    }
  ];

  isOpenTransactionType = false;
  onOpenSelectTransactionType() {
    this.isOpenTransactionType = true;
  }

  onCloseSelectTransactionType() {
    this.isOpenTransactionType = false;
  }

  transactionTypeName: any = "";
  onSelectTransactionType(key: string, value: string) {
    const theType: any = this.transactionTypeList.find(
      (item: any) => item.value === value
    );
    this.transactionTypeName = theType.name;
    this.onCloseSelectTransactionType();
    this.form.transactionType = value;
    if (
      value === "stt_deduct_adjustment_saldo_cod" ||
      value === "stt_add_adjustment_saldo_cod"
    ) {
      this.onSelectAccountType(
        this.accountTypeList[2].name,
        this.accountTypeList[2].value
      );
    }
  }

  get prefixCurrency() {
    return this.form.currency === "MYR" ? "RM" : "IDR";
  }

  FlagsOtp = FlagsOtp;
}
</script>
