<template>
  <Dialog
    :modelValue="showAddBank"
    :persistent="true"
    :title="`Tambah Rekening Bank`"
    class="add-bank"
    @update:modelValue="
      () => {
        onShowAddBank(false);
      }
    "
  >
    <div
      v-if="isErrorValidationBank && errorCauseValidationBank !== 'client'"
      class="grid gap-y-6"
      style="width: 582px"
    >
      <error-message
        :errorType="errorCauseValidationBank"
        :onTryAgain="onValidateBank"
      />
    </div>
    <template v-else>
      <div class="grid gap-y-6" style="width: 582px">
        <DataWrapper label="Nama Bank" asterisk>
          <select-search
            placeholder="Pilih bank"
            v-model="form.bank.bankName"
            :options="bankList"
            key-name="name"
            key-value="value"
            :server-side="false"
            :is-loading="loadingBank"
            @focus="fetchListBank"
            class="w-full my-2 z-10"
            @change="resetBank"
          />
        </DataWrapper>
        <DataWrapper label="No. Rekening" asterisk>
          <div class="flex">
            <div class="flex-grow pr-3">
              <lp-input
                v-model="form.bank.accountNo"
                :placeholder="isDisabled ? '' : 'Masukan No. Rekening'"
                :error="isErrorValidationBank"
                @change="validateAccountNo"
                :errorCaption="error.accountBankNoMessage"
                :disabled="isDisabled"
                :disableBackground="isDisabled"
                :format="formatNumber"
              />
            </div>
            <div class="py-1.5">
              <button-fill
                @click="onValidateBank"
                title="Periksa"
                class="bg-red-lp-300 px-8"
                style="width: 117px"
                :isLoading="isLoadingValidationBank"
                :isDisabled="isDisabledValidate"
              />
            </div>
          </div>
          <div
            v-if="form.bank.accountName"
            class="flex mt-6 mb-1.5 items-center"
          >
            <img
              :src="require('@/app/ui/assets/svg/bank-red.svg')"
              class="mr-3"
              style="width: 42px"
              alt="bank"
            />
            <span class="text-20px font-semibold text-black-lp-300 uppercase">{{
              maskedBankAccountName
            }}</span>
          </div>
        </DataWrapper>
        <DataWrapper label="Email" optional>
          <lp-input
            v-model="form.bank.accountEmail"
            :placeholder="isDisabled ? '' : 'e.g email@gmail.com'"
            @change="validateEmailBank"
            errorCaption="Masukan format email dengan benar"
            :error="error.bankEmail"
            :disabled="isDisabled"
            :disableBackground="isDisabled"
          />
        </DataWrapper>
      </div>
      <div class="flex justify-end mt-10">
        <button-fill
          @click="onAddBank"
          title="Simpan"
          class="bg-red-lp-300 px-8"
          style="width: 164px"
          :isDisabled="isDisabledSave"
        />
      </div>
    </template>
  </Dialog>
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import { maskBankAccountName } from "@/app/infrastructures/misc/Utils";
import { BeneficiaryAccountController } from "@/app/ui/controllers/BeneficiaryAccountController";
import { ValidateBankAccountApiRequest } from "@/data/payload/api/BeneficiaryApiRequest";

@Options({
  components: {},
  props: {
    formType: {
      default: "add",
      type: String
    }
  }
})
export default class ModalAddBank extends Vue {
  props: any = this.$props;
  mounted() {
    PartnerController.getListPartnerBank();
  }
  // add bank midtrans enhancement
  get showAddBank() {
    return PartnerController.showAddBank;
  }
  onShowAddBank(val: boolean) {
    PartnerController.setShowAddBank(val);
  }

  // form
  form = {
    bank: {
      bankLogo: "",
      accountName: "",
      bankName: "" as any,
      accountNo: "",
      accountEmail: ""
    }
  };
  get formAdd() {
    return PartnerController.formAdd;
  }
  get bankDetail() {
    return BeneficiaryAccountController.beneficiaryDetail;
  }

  resetBank() {
    this.allowSave = false;
    this.form.bank.accountName = "";
    this.form.bank.accountNo = "";
    this.handleError();
  }

  get isDisabled() {
    return !this.form.bank.bankName;
  }

  allowValidate = false;

  get isDisabledValidate() {
    return (
      !this.form.bank.bankName ||
      !this.form.bank.accountNo ||
      !this.allowValidate
    );
  }

  allowSave = false;

  get isDisabledSave() {
    return !this.allowSave || this.error.bankEmail;
  }

  get maskedBankAccountName() {
    return maskBankAccountName(this.form.bank.accountName);
  }

  formatNumber(value: string) {
    return value.replace(/[\D]+/g, "");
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

  async onValidateBank() {
    this.handleError();
    if (this.isDisabledValidate || this.isLoadingValidationBank) {
      return;
    }
    const result: any = await BeneficiaryAccountController.validateBankAccount(
      new ValidateBankAccountApiRequest(
        this.form.bank.bankName.value,
        this.form.bank.accountNo
      )
    );
    if (result?.accountName) {
      this.form.bank.accountName = result.accountName || "";
      this.allowSave = true;
      this.allowValidate = false;
    } else {
      this.error.accountBankNoMessage =
        result?.response?.data?.message.id || "";
    }
  }

  onAddBank() {
    this.onShowAddBank(false);
    if (this.isDisabledSave) {
      return;
    }
    if (this.props.formType === "edit") {
      this.bankDetail.bankAccountLogo = this.form.bank.bankLogo;
      this.bankDetail.bankAccountName = this.form.bank.accountName;
      this.bankDetail.bankAccountLabel = this.form.bank.bankName.name;
      this.bankDetail.bankName = this.form.bank.bankName.value;
      this.bankDetail.bankAccountNumber = this.form.bank.accountNo;
      this.bankDetail.bankAccountEmail = this.form.bank.accountEmail;
      return;
    }
    this.formAdd.bank = {
      ...this.form.bank,
      bankName: this.form.bank.bankName.name,
      bankCode: this.form.bank.bankName.value
    };
  }

  // error
  error = {
    bankEmail: false,
    accountBankNo: false,
    accountBankNoMessage: ""
  };

  validateEmailBank(value: string) {
    this.error.bankEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && !!value;
  }

  handleError() {
    BeneficiaryAccountController.setErrorCauseValidationBank("");
    BeneficiaryAccountController.setIsErrorValidationBank(false);
  }

  // account bank no
  validateAccountNo(value: string) {
    this.handleError();
    this.allowSave = false;
    this.allowValidate = true;
    this.error.accountBankNo = !/^\d+$/.test(value);
  }

  get errorCauseValidationBank() {
    return BeneficiaryAccountController.errorCauseValidationBank;
  }
  get isErrorValidationBank() {
    return BeneficiaryAccountController.isErrorValidationBank;
  }
  get isLoadingValidationBank() {
    return BeneficiaryAccountController.isLoadingValidationBank;
  }
}
</script>
<style scoped>
.add-bank ::v-deep(.dialog) {
  padding: 32px 24px;
}
</style>
