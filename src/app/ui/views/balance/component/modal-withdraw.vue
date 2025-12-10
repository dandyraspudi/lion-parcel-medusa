<template>
  <div class="font-montserrat">
    <div
      class="justify-end items-center flex overflow-hidden fixed inset-0 z-40 outline-none focus:outline-none"
    >
      <div
        class="relative w-screen md:w-8/12 lg:w-5/12 h-screen flex flex-col justify-between bg-white"
      >
        <div>
          <div class="border-b border-gray-lp-400 py-4">
            <div class="px-8 inline-flex justify-between w-full">
              <div class="font-semibold text-20px mr-4">Withdraw</div>
              <img
                src="@/app/ui/assets/svg/x.svg"
                class="w-4 cursor-pointer"
                @click="onClose"
                alt="x"
              />
            </div>
          </div>
          <div
            v-if="!isLoadingData"
            class="px-8 py-6 overflow-auto h-screen pb-32"
          >
            <p
              class="text-12px xxl:text-14px font-montserrat font-normal opacity-50"
            >
              {{ balanceTitle }}
            </p>
            <div class="flex flex-row gap-x-3 items-center mt-2">
              <img
                :src="
                  require(`@/app/ui/assets/svg/${
                    balanceType === 'balance' ? 'coin' : 'cod'
                  }-red.svg`)
                "
                style="width: 22px; height: auto"
                alt="balance"
              />
              <p class="text-20px font-semibold">{{ formatPrice(balance) }}</p>
            </div>
            <div class="mt-12">
              <DataWrapper label="Jumlah Penarikan Saldo" class="w-full">
                <div class="inline-flex flex-row w-full">
                  <div
                    :class="
                      `bg-gray-lp-700 rounded-l-md text-black-lp-300 text-center my-1.5 ${errorAmountWithdrawal &&
                        'border-red-lp-100'} border outline-none focus:shadow items-center py-2 xxl:py-3 text-12px xxl:text-14px px-3`
                    "
                  >
                    Rp
                  </div>
                  <input
                    type="text"
                    @keydown.space.prevent
                    @input="e => formatted(e.target.value)"
                    v-model="amountWithdrawal"
                    placeholder="e.g. 100.000"
                    :class="
                      `py-1.5 xxl:py-3 px-3 mr-4 rounded-l-none rounded-r-md border ${
                        errorAmountWithdrawal
                          ? 'border-red-lp-100'
                          : 'border-gray-lp-400'
                      } focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full`
                    "
                  />
                </div>
                <div
                  v-show="errorMinWithdraw"
                  class="text-red-lp-100 text-12px xxl:text-14px"
                >
                  Minimum penarikan adalah
                  {{ formatPrice(balanceRules[0]?.minWithdraw) }}
                </div>
                <div
                  v-show="errorMinBalance && balanceType === 'balance'"
                  class="text-red-lp-100 text-12px xxl:text-14px"
                >
                  Sisa saldo anda dibawah
                  {{ formatPrice(balanceRules[0]?.minBalance) }}
                </div>
                <div
                  v-show="errorMinBalance && balanceType === 'cod'"
                  class="text-red-lp-100 text-12px xxl:text-14px"
                >
                  Saldo anda kurang
                </div>
              </DataWrapper>
              <ul class="list-disc px-6">
                <li class="text-12px xxl:text-14px opacity-50 mt-2">
                  Min. penarikan
                  {{ formatPrice(balanceRules[0]?.minWithdraw) }}
                </li>
                <li
                  v-if="balanceType === 'balance'"
                  class="text-12px xxl:text-14px opacity-50"
                >
                  Maks. penarikan seminggu 1x
                </li>
                <li
                  v-if="balanceType === 'balance'"
                  class="text-12px xxl:text-14px opacity-50"
                >
                  Maks. penarikan yaitu total saldo -
                  {{ formatPrice(balanceRules[0]?.minBalance) }}
                </li>
                <li
                  v-if="balanceType === 'cod'"
                  class="text-12px xxl:text-14px opacity-50"
                >
                  Maks. penarikan yaitu total saldo
                </li>
                <li v-if="isAnyCashbackConfigActive" class="text-12px xxl:text-14px opacity-50">
                  Program cashback saldo hanya dapat digunakan untuk transaksi pengiriman
                  (booking STT) dan mitra tidak dapat melakukan penarikan saldo cashback.
                </li>
              </ul>
              <DataWrapper label="Nomor Rekening Tujuan" class="mt-8 w-full">
                <lp-input
                  :model-value="beneficiaryModelValue"
                  :disabled="true"
                />
              </DataWrapper>
              <DataWrapper label="Password Genesis" class="mt-6 w-full">
                <div class="inline-block relative w-full">
                  <input
                    @input="validatePasswordAccount"
                    :type="passwordType"
                    v-model="password"
                    autocomplete="current-password"
                    placeholder="Masukkan password akun"
                    class="block appearance-none w-full bg-white border px-4 py-3 pr-8 my-2 rounded shadow leading-tight focus:outline-none"
                    :class="{
                      'border-red-lp-700': isWrongPassword,
                      'border-2': !isWrongPassword
                    }"
                  />
                  <button
                    type="button"
                    @click="showPassword"
                    class="cursor-pointer absolute inset-y-0 right-0 flex items-center px-6 text-gray-500 focus:outline-none"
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
                  <div
                    v-show="isWrongPassword"
                    class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 mr-10"
                  >
                    <img
                      src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                      class="w-5 mr-3"
                      alt="warning"
                    />
                  </div>
                </div>
                <div
                  v-show="isWrongPassword"
                  class="text-red-lp-100 text-12px xxl:text-14px"
                >
                  Password anda salah
                </div>
              </DataWrapper>

              <OtpDisclaimer :show="isRolloutOn" />

              <div
                v-if="errorMessageOtp"
                class="text-sm text-red-lp-100 font-semibold bg-red-lp-1300 rounded-md px-5 py-2.5 text-center flex items-center gap-x-3 mt-4"
              >
                <div class="rounded-full bg-white p-2">
                  <div
                    class="rounded-full bg-red-lp-100 flex items-center justify-center p-1"
                  >
                    <Icons name="close" class="w-3 h-3 text-white" />
                  </div>
                </div>

                {{ errorMessageOtp }}
              </div>
            </div>
          </div>
          <div v-else class="px-8 py-6 overflow-auto h-screen pb-32">
            <div class="pb-8">
              <skeleton width="8rem" class="my-2" />
              <skeleton height="2rem" />
            </div>
            <div class="pb-8">
              <skeleton width="8rem" class="my-2" />
              <skeleton height="2rem" />
            </div>
            <div class="pb-8">
              <skeleton width="8rem" class="my-2" />
              <skeleton height="2rem" />
            </div>
          </div>
        </div>
      </div>
      <div
        class="w-full md:w-5/12 z-20 absolute bottom-0 items-center flex flex-row rounded-b-md text-xs bg-gray-lp-700 justify-center md:justify-end px-8 py-4"
        :style="`${isShowRunningText ? 'bottom: 16px;' : ''}`"
      >
        <button-outline
          custom="bg-white px-12 border border-gray-lp-500 text-gray-lp-500 mr-4"
          title="Cancel"
          @click="onClose"
        />
        <button-fill
          v-if="isVisibleRequest"
          custom="px-12 bg-red-lp-200"
          title="Withdraw"
          @click="onSubmitWithdraw"
          :isDisabled="isDisabled"
        />
      </div>
    </div>
    <div class="opacity-50 fixed inset-0 z-30 bg-black"></div>
  </div>

  <ModalOtp
    v-model="isModalOtp"
    @update:modelValue="onUpdateOpenOtp"
    :email="emailUser"
    :phone="phoneUser"
    :password="password"
    :action="actionRequestOtp"
    @verify="onVerify"
    isWithdraw
  />
</template>

<script lang="ts">
import { PropType } from "vue";
import { Vue, Options } from "vue-class-component";
import formatInputMoney from "@/app/infrastructures/misc/common-library/FormatInputMoney";
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";
import parseInputFloatToFloat from "@/app/infrastructures/misc/common-library/ParseInputFloatToFloat";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { BalanceLimitController } from "@/app/ui/controllers/BalanceLimitController";
import { BeneficiaryAccountController } from "@/app/ui/controllers/BeneficiaryAccountController";
import { AuthController } from "@/app/ui/controllers/AuthController";
import debounce from "lodash/debounce";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { FlagsPermissionSaldo } from "@/feature-flags/flags-permission-saldo";
import { FlagsPermissionCodBalance } from "@/feature-flags/flags-permission-cod-balance";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { FlagsOtp } from "@/feature-flags/flags-otp";
import { recaptchaV3 } from "@/app/infrastructures/misc/common-library/RecaptchaV3";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import { OtpRequest } from "@/data/payload/api/AuthRequest";
import { WithdrawBalanceRequest } from "@/data/payload/api/BalanceRequest";
import OtpDisclaimer from "@/app/ui/components/modal-otp/otp-disclaimer.vue";
@Options({
  components: {
    OtpDisclaimer
  },
  props: {
    onClose: {
      default: Function as PropType<() => void>,
      type: Function
    },
    balanceType: {
      default: "balance",
      type: String
    }
  },
  computed: {
    isVisibleRequest() {
      if (this.props.balanceType === "cod") {
        return FlagsPermissionCodBalance.permission_cod_balance_withdraw_request_detail.isEnabled();
      }
      return FlagsPermissionSaldo.permission_saldo_withdraw_request_detail.isEnabled();
    }
  }
})
export default class ModalWithdraw extends Vue {
  props: any = this.$props;
  created() {
    this.getBalanceList();
    this.getBeneficiaryAccount();
  }

  get isLoadingData() {
    return this.loadingBeneficiary || this.loadingBalanceRules;
  }

  form = {
    accountNumber: "" as any
  };

  amountWithdrawal = "";
  passwordType = "password";
  iconType = "eye-slash";
  password = "";
  isModalOtp = false;
  tokenFromOTP = "";
  otp = "";
  emailUser = "";
  phoneUser = "";
  errorMessageOtp = "";

  get isDisabled() {
    return (
      this.amountWithdrawal === "" ||
      !this.isPasswordValidate ||
      this.errorAmountWithdrawal ||
      this.beneficiaryModelValue === "-"
    );
  }

  get errorAmountWithdrawal() {
    return this.errorMinWithdraw || this.errorMinBalance;
  }
  get errorMinWithdraw() {
    const minWithdrawal = Number(this.balanceRules[0]?.minWithdraw);
    const amountToWithdraw = parseInputFloatToFloat(this.amountWithdrawal);
    return amountToWithdraw < minWithdrawal;
  }
  get errorMinBalance() {
    const minBalance = Number(this.balanceRules[0]?.minBalance);
    const amountToWithdraw = parseInputFloatToFloat(this.amountWithdrawal);
    const balanceAvailable = this.balance;
    if (this.props.balanceType === "balance") {
      return balanceAvailable - amountToWithdraw < minBalance;
    }
    return amountToWithdraw > balanceAvailable;
  }

  showPassword() {
    if (this.passwordType === "password" && this.iconType === "eye-slash") {
      this.passwordType = "text";
      this.iconType = "eye";
    } else {
      this.passwordType = "password";
      this.iconType = "eye-slash";
    }
  }

  // Only number
  formatted() {
    if (/^0/.test(this.amountWithdrawal)) {
      this.amountWithdrawal = this.amountWithdrawal.replace(/^0/, "");
    } else {
      this.amountWithdrawal = this.amountWithdrawal.replace(/\D+/g, "");
      this.amountWithdrawal = formatInputMoney(this.amountWithdrawal);
    }
  }
  formatPrice(val: any) {
    return formatPrice(val);
  }

  // balance
  get balance() {
    return this.props.balanceType === "balance"
      ? BalanceController.balanceData.walletBalance
      : BalanceController.balanceData.walletBalanceCod;
  }
  get balanceTitle() {
    return this.props.balanceType === "balance"
      ? "Saldo Tersedia"
      : "Penghasilan COD";
  }

  get accountType() {
    if (AccountController.accountData.account_type === "partner") {
      return AccountController.accountData.account_type_detail.type;
    }
    return AccountController.accountData.account_type;
  }

  // get limit rules
  async getBalanceList() {
    BalanceLimitController.getBalanceList({
      page: 1,
      limit: 10
    });
  }
  get loadingBalanceRules() {
    return BalanceLimitController.isLoading;
  }
  get balanceData() {
    return BalanceLimitController.balanceData.data;
  }
  get balanceRules() {
    if (this.accountType === "pos") {
      return this.balanceData.filter((item: any) => {
        return (
          item.appliedTo.toLowerCase() === this.accountType &&
          item.metaCodDelivery ===
            this.dataProfile.account_type_detail.isCodDelivery
        );
      });
    }
    return this.balanceData.filter((item: any) => {
      return item.appliedTo.toLowerCase() === this.accountType;
    });
  }

  // get beneficiary account
  async getBeneficiaryAccount() {
    BeneficiaryAccountController.getBeneficiaryAccList({
      page: 1,
      limit: 10,
      bankAccType: "beneficiary",
      actortype: "",
      actorId: ""
    });
  }
  get loadingBeneficiary() {
    return BeneficiaryAccountController.isLoading;
  }
  get beneficiaryDetail() {
    return BeneficiaryAccountController.beneficiaryList.data.filter(
      (beneficiary: any) => {
        return beneficiary.bankAccountType === "beneficiary";
      }
    );
  }
  get beneficiaryModelValue() {
    if (this.beneficiaryDetail.length > 0) {
      return `${this.beneficiaryDetail[0]?.bankAccountName} - ${this.beneficiaryDetail[0].bankAccountNumber}`;
    }
    return "-";
  }

  get dataProfile() {
    return AccountController.accountData;
  }
  isPasswordValidate = false;
  validatePasswordAccount = debounce(async (e: any) => {
    const value = e.target.value;
    if (value.length === 0) {
      AuthController.setErrorPassword(false);
      this.isPasswordValidate = false;
      return;
    }
    this.isPasswordValidate = await AuthController._onCheckPassword({
      email: this.dataProfile.username || this.dataProfile.email,
      password: e.target.value
    });
  }, 500);
  get isWrongPassword() {
    return AuthController.isErrorWrongPassword;
  }

  FlagsOtp = FlagsOtp;
  onSubmitWithdraw() {
    if (this.isRolloutOn) {
      this.onCheckCaptchaAndValidAccount();
      return;
    }

    this.onCallWithdraw();
  }

  onUpdateOpenOtp(value: boolean) {
    this.isModalOtp = value;
  }

  onVerify(otp: string, token: string) {
    this.onCallWithdraw(otp, token);

    this.isModalOtp = false;
  }

  get actionRequestOtp() {
    return this.props.balanceType === "balance" ? "withdraw" : "withdraw_cod";
  }

  async onCheckCaptchaAndValidAccount() {
    const action =
      this.props.balanceType === "balance"
        ? "otp_enable_wd_saldo"
        : "otp_enable_wd_cod";
    try {
      const captchaToken = await recaptchaV3.executeRecaptcha(action);
      MainAppController.showLoading();
      const res = await AuthController.requestOtp(
        new OtpRequest({
          password: this.password,
          captchaToken,
          action: this.actionRequestOtp
        })
      );

      this.tokenFromOTP = res.token;
      this.emailUser = res.emailPartnerClient;
      this.phoneUser = res.phoneNumberPartnerClient;
      this.onUpdateOpenOtp(true);
      this.errorMessageOtp = "";
    } catch (error) {
      this.errorMessageOtp = (error as any)?.response?.data?.message?.id;
    } finally {
      MainAppController.closeLoading();
    }
  }

  async onCallWithdraw(otp = "", token = "") {
    if (this.isDisabled) {
      return;
    }
    const response = await BalanceController.withdrawBalance(
      new WithdrawBalanceRequest({
        amount: parseInputFloatToFloat(this.amountWithdrawal),
        version: AccountController.accountData.isPosAccount
          ? FlagsMedusa.config_version_endpoint_withdraw_pos.getValue()
          : "v1",
        token: token || this.tokenFromOTP,
        otp,
        password: this.password
      })
    );
    if (response) {
      this.props.onClose();
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: "Permintaan Berhasil !",
          message:
            "Permintaan penarikan saldo berhasil. Mohon menunggu proses pencairan dalam waktu maks. 14 hari kerja.",
          textSuccess: "OK",
          onSubmit: () => this.onSubmitSuccessModal(),
          image: "image-modal-success"
        })
      );
      await BalanceController.getBalance(true);
    }
  }

  onSubmitSuccessModal() {
    MainAppController.closeMessageModal();
    this.props.onClose();
  }

  get activeCashbackConfig() {
    return AccountController.activeCashback.data;
  }

  get isAnyCashbackConfigActive() {
    return AccountController.accountData.isPosAccount && this.activeCashbackConfig.ccbId && this.activeCashbackConfig.ccbStatus.toLowerCase() === 'active'
  }

  get isShowRunningText() {
    return !!FlagsMedusa.information_running_text.getValue().replace(" | ", "");
  }

  get isRolloutOn() {
    const isBalanceWithOTP =
      FlagsOtp.otp_enable_wd_saldo.isEnabled() &&
      this.props.balanceType === "balance";
    const isCodWithOTP =
      FlagsOtp.otp_enable_wd_cod.isEnabled() &&
      this.props.balanceType === "cod";

    return isBalanceWithOTP || isCodWithOTP;
  }
}
</script>
