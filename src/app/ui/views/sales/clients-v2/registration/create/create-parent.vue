<template>
  <DetailLayout
    :onBack="goBack"
    :title="getTitle"
    :vertical-separator="false"
    :full-page="true"
    customClass="pr-0"
  >
    <template #top-right>
      <div class="inline-flex">
        <button-fill
          v-if="isFirstStep"
          :isDisabled="!isFormFirstStepValid"
          @click="switchStep(1)"
          title="Selanjutnya"
          class="bg-red-lp-300 px-8"
        />

        <button-fill
          v-else
          :isDisabled="!isFormSecondStepValid"
          @click="onOpenSave"
          title="Simpan"
          class="bg-red-lp-300 px-8"
        />
      </div>
    </template>
    <template #data>
      <!-- stepper -->
      <div class="flex justify-center border-b pb-6">
        <div class="flex justify-center items-center max-w-max">
          <div class="mr-4 flex items-center">
            <div v-if="isFirstStep" class="border border-red-lp-100 rounded-full text-red-lp-100 text-xs w-5 h-5 mr-2 flex items-center justify-center font-bold">
              1
            </div>
            <CheckCircle v-else class="w-6 h-6 mr-1 flex items-center justify-center check-circle-create-client-parent-red-lp-100" />
            <div
              class="cursor-pointer font-semibold text-base text-black-lp-300"
              style="font-size: 16px;"
              @click="switchStep(0)"
            >
              Detail klien induk
            </div>
          </div>
          <hr class="w-24 m-auto">
          <div class="ml-4 flex items-center">
            <div
              :class="
                `${
                  !isFirstStep
                    ? 'border border-red-lp-100 text-red-lp-100'
                    : 'bg-gray-lp-400 text-gray-lp-600'
                } rounded-full text-xs w-5 h-5 mr-2 flex items-center justify-center font-bold`
              "
            >
              2
            </div>
            <div
              :class="
                `${
                  isFormFirstStepValid
                    ? 'cursor-pointer'
                    : ''
                } font-semibold text-base text-black-lp-300`
              "
              style="font-size: 16px;"
              @click="isFormFirstStepValid ? switchStep(1) : null"
            >
              Kustomisasi harga
            </div>
          </div>
        </div>
      </div>
      <!-- stepper -->
      <div v-if="isFirstStep" class="pb-6">
        <!-- Detail client parent -->
        <Card rounded="xl" customClass="border border-gray-lp-400 p-4 mb-6" :isShadow="false">
          <DetailClientParent :model-value="form.clientParent" :error="error.clientParent" />
        </Card>
        <!-- Tax, Payment, Billing -->
        <Card rounded="xl" customClass="border border-gray-lp-400 p-4 mb-6" :isShadow="false">
          <Tax :model-value="form.tax" :error="error.tax" />
          <hr style="margin: 16px -16px;">
          <ContactInfo :model-value="form.contact" :error="error.contact" />
          <hr style="margin: 16px -16px;">
          <PaymentInfo :model-value="form.payment"/>
          <hr style="margin: 16px -16px;">
          <BillingInfo :model-value="form.billing" :error="error.billing" />
        </Card>
        <!-- Agreement -->
        <Card rounded="xl" customClass="border border-gray-lp-400 p-4 mb-6" :isShadow="false">
          <Agreement :model-value="form.agreement" :error="error.agreement" />
        </Card>
        <!-- Bank -->
        <Card rounded="xl" customClass="border border-gray-lp-400 p-4 mb-6" :isShadow="false">
          <BankInfo />
        </Card>
      </div>
      <div v-else class="pb-6">
        <PriceTypeForm
          v-model="form"
          v-model:error="error"
          :customPriceOption="customPriceOption"
          :validateStartEndDate="validateStartEndDate"
        />
      </div>
    </template>
  </DetailLayout>

  <!-- Close when changed -->
  <Modal
    v-show="isAddTerminated"
    :onSubmit="handlerClose"
    :onClose="handlerCancelClose"
    title="Yakin Keluar Halaman ?"
    message="
      Anda belum selesai mengisi form. Permintaan tidak akan diproses jika Anda keluar dari halaman ini.
    "
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Save data -->
  <Modal
    v-show="openSave"
    :onSubmit="_onAdd"
    :onClose="onCloseSave"
    title=""
    :message="customConfirmMesage"
    image="badge-confirmation-general"
    textSuccess="Ya, daftar"
    textCancel="Batalkan"
    class="px-8"
    customWidth="515px"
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
import CheckCircle from "@/app/ui/components/icons/modules/check-circle.vue";
import Card from "@/app/ui/components/card/index.vue";
import DetailClientParent from "../../global-components/form-sections/client-parent.vue";
import Tax from "../../global-components/form-sections/tax.vue";
import ContactInfo from "../../global-components/form-sections/contact-information.vue";
import PaymentInfo from "../../global-components/form-sections/payment-information.vue";
import BillingInfo from "../../global-components/form-sections/billing-information.vue";
import Agreement from "../../global-components/form-sections/agreement.vue";
import BankInfo from "../../global-components/form-sections/bank-information.vue";
import PriceTypeForm from "../../global-components/price-type-form.vue";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import { convertArrayToString, convertPhoneNumber, formatDateNormal, formatDateNumber } from "@/app/infrastructures/misc/Utils";
import { capitalize } from "vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { BankDetail } from "@/domain/entities/ClientRegistration";

@Options({
  components: {
    CheckCircle,
    Card,
    DetailClientParent,
    Tax,
    ContactInfo,
    PaymentInfo,
    BillingInfo,
    Agreement,
    BankInfo,
    PriceTypeForm,
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (this.hasChanged && !this.openSuccess && !this.isErrorDocument) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      ClientRegistrationController.setOpenModalSuccess(false);
      ClientRegistrationController.setErrorDocument(false);
      next();
    }
  },
})
export default class AddClientRegistration extends Vue {
  mounted() {
    this.form.priceRateStartDate = new Date(
      this.$moment()
        .add(1, "days")
        .toDate()
    );
    this.form.priceRateEndDate = new Date(
      this.$moment()
        .add(2, "days")
        .toDate()
    );
    ClientRegistrationController.setBankDetail(new BankDetail());
    ClientRegistrationController.setBankDetailSettlement(new BankDetail());
  }

  // route navigation
  async goBack() {
    await this.$router.push("/client/client-registration");
  }

  get getTitle() {
    return this.$route.meta.name;
  }

  isFirstStep = true;
  switchStep(step: number) {
    if (step === 0) {
      this.isFirstStep = true;
    } else {
      this.isFirstStep = false;
    }
  }

  get isFormFirstStepValid() {
  return (
    this.isClientParentValid() &&
    this.isTaxValid() &&
    this.isContactValid() &&
    this.isPaymentValid() &&
    this.isBillingValid() &&
    this.isAgreementValid() &&
    !this.anyFormError
  );
}

get anyFormError() {
  const hasError = (obj: any): boolean => {
    return Object.values(obj).some(value =>
      typeof value === 'object' ? hasError(value) : value
    );
  };
  return hasError(this.error);
}

  get _isClientParentValidOne() {
    const { clientParent } = this.form;
    return (
      clientParent.companyName &&
      clientParent.companyAlias &&
      clientParent.clientCategory
    );
  }

  get _isClientParentValidTwo() {
    const { clientParent } = this.form;
    return (
      clientParent.companySize?.value &&
      clientParent.address &&
      clientParent.district
    );
  }

  get _isClientParentValidThree() {
    const { clientParent } = this.form;
    return clientParent.email && clientParent.phone;
  }

  get isUsingNik() {
    const { tax } = this.form;
    return (
      !!tax.NIK &&
      !!tax.NIKAddress &&
      !!tax.NIKName &&
      !!tax.transactionCode?.value &&
      !!tax.attachment
    );
  }
  
  get isWithoutUsingNik() {
    const { tax } = this.form;
    return (
      !!tax.taxNumber &&
      !!tax.taxName &&
      !!tax.taxAddress &&
      !!tax.transactionCode?.value &&
      !!tax.attachment
    );
  }

  isClientParentValid() {
    return (
      this._isClientParentValidOne &&
      this._isClientParentValidTwo &&
      this._isClientParentValidThree
    );
  }

  isTaxValid() {
    const { tax } = this.form;
    if (tax.isEfakturWithNik) {
      return this.isUsingNik
    } else {
      return this.isWithoutUsingNik
    }
  }

isContactValid() {
  const { contact } = this.form;
  return (
    contact.name &&
    contact.level &&
    contact.email &&
    contact.phone
  );
}

isPaymentValid() {
  return this.form.payment.paymentMethod?.value;
}

isBillingValid() {
  const { billing } = this.form;
  return (
    billing.noWhatsApp &&
    billing.billingSchedule?.value &&
    billing.timeRangePayment?.value &&
    billing.email?.length
  );
}

isAgreementValid() {
  const { agreement } = this.form;
  return (
    agreement.startDate &&
    agreement.endDate &&
    agreement.attachment
  );
}



  get isFormSecondStepValid() {
    let result = false;

    if (this.form.isCustomRate === "retail") {
      if (!this.form.isInsurance || (this.form.isInsurance && this.form.insurance && !this.error.customRates)) result = true;
    }

    if (this.form.isCustomRate === "normal") {
      if (
        (this.form.versionBasic && this.form.originCities.length && this.form.discount && !this.error.discount && !this.form.isInsurance) ||
        (this.form.versionBasic && this.form.originCities.length && this.form.discount && !this.error.discount && this.form.isInsurance && this.form.insurance && !this.error.customRates)
      ) result = true;
    }

    if (this.form.isCustomRate === "khusus") {
      if (
        this.form.versionName && this.form.archiveFile.name && !this.form.isInsurance ||
        (this.form.versionName && this.form.archiveFile.name && this.form.isInsurance && this.form.insurance && !this.error.customRates)
      ) result = true;
    }

    if (this.form.isCustomRate === "kombinasi") {
      if (
        this.form.versionName && this.form.versionBasic && this.form.originCities.length && this.form.discount && !this.error.discount && this.form.archiveFile.name && !this.form.isInsurance ||
        (this.form.versionName && this.form.versionBasic && this.form.originCities.length && this.form.discount && !this.error.discount && this.form.archiveFile.name && this.form.isInsurance && this.form.insurance && !this.error.customRates)
      ) result = true;
    }

    return result && !this.error.priceRateStartDate && !this.error.priceRateEndDate;
  }

  form: any = {
    clientParent: {
      companyName: "",
      clientCategory: "",
      companySize: "",
      address: "",
      district: "",
      email: "",
      phone: "",
      isNeedAssessment: true
    },
    tax: {
      NIK: "",
      NIKAddress: "",
      NIKName: "",
      taxNumber: "",
      taxPayerName: "",
      taxPayerAddress: "",
      transactionCode: "",
      isEfakturWithNik: false
    },
    contact: {
      name: "",
      level: "",
      email: "",
      phone: ""
    },
    payment: {
      paymentMethod: "",
    },
    billing: {
      noWhatsApp: "",
      billingSchedule: "",
      timeRangePayment: "",
      email: [],
    },
    agreement: {
      startDate: "",
      endDate: "",
      attachment: "",
      fileNameAttachment: "",
      attachmentUrl: "",
    },
    isInsurance: false,
    customRates: 2,
    insurance: "",
    originCities: [{ name: "Semua 3LC", value: "All" }],
    retailBasedDistrict: false,
    versionBasic: "",
    isCustomRate: "retail",
    discount: "",
    priceRateStartDate: "",
    priceRateEndDate: "",
    versionName: "",
    archiveFile: "",
    parent: {
      parentName: "",
      posName: "",
      commision: "",
      commisionType: "",
      numeratorCommission: ""
    },
    cod: false,
    do: false,
    codRej: {
      receiverName: "",
      receiverAddress: "",
      district: "",
      commision: "",
      padCommision: "",
      phone: "",
      codAmountType: "",
      codShipmentDiscount: ""
    },
    clientBranchDoPaymentType: "",
    clientIsDfod: false,
    isReturnConfig: false,
    returnConfigLimit: 7,
    returnConfigReasonIds: [{ "name": "Semua alasan", "value": "all" }],
  };

  error = {
    clientParent: {
      email: false,
      phone: false,
      alias: false
    },
    tax: {
      taxNumber: false,
      taxFile: false
    },
    contact: {
      contactEmail: false,
      contactPhone: false,
    },
    billing: {
      emailBilling: false,
      contactWhatsApp: false,
    },
    agreement: {
      invalidDate: false,
      documentFrp: false,
      documentPks: false
    },
    customRates: false,
    versionBasic: false,
    discount: false,
    priceRateStartDate: false,
    priceRateEndDate: false,
    versionName: false,
    archiveFile: false,
    commision: false,
    codRejdistrict: false,
    codRejCommision: false,
    codRejPhone: false,
    padCommision: false,
    codRejShipmentDiscount: false
  };

  customPriceOption = [
    {
      label: "Harga Retail",
      value: "retail",
      description: "Harga akan mengikuti harga retail.",
      disabled: false,
    },
    {
      label: "Harga Normal",
      value: "normal",
      description: "Harga akan mengikat selama periode harga yang ditentukan.",
      disabled: false,
    },
    {
      label: "Harga Khusus",
      value: "khusus",
      description:
        "Harga akan mengikuti harga kecamatan/kota yang Anda upload.",
      disabled: false,
    },
    {
      label: "Harga Kombinasi",
      value: "kombinasi",
      description:
        "Harga akan mengikuti harga kecamatan/kota yang Anda upload & harga retail.",
      disabled: false,
    },
  ];

  get validateStartEndDate() {
    const endDate = new Date(
      this.form.priceRateEndDate.getFullYear(),
      this.form.priceRateEndDate.getMonth(),
      this.form.priceRateEndDate.getDate()
    );
    const startDate = new Date(
      this.form.priceRateStartDate.getFullYear(),
      this.form.priceRateStartDate.getMonth(),
      this.form.priceRateStartDate.getDate()
    );
    const value =
      startDate.getTime() > endDate.getTime() ||
      startDate.getTime() === endDate.getTime() ||
      endDate.getTime() < startDate.getTime() ||
      endDate.getTime() === startDate.getTime();
    this.error.priceRateStartDate = value;
    this.error.priceRateEndDate = value;
    return value;
  };

  // close/back from create
  isAddTerminated = false;
  newPath = "";
  answer = false;

  get hasChanged() {
    return !!(
      this.form.clientParent.companyName ||
      this.form.clientParent.address ||
      this.form.clientParent.email ||
      this.form.archiveFile ||
      this.form.discount ||
      this.form.clientParent.phone ||
      this.form.tax.taxNumber ||
      this.form.versionBasic ||
      this.form.priceRateStartDate ||
      this.form.priceRateEndDate ||
      this.form.versionName
    );
  }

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

  handleErrorClose() {
    ClientRegistrationController.setErrorEdit(false);
  }

  // Error Document
  get isErrorDocument() {
    return ClientRegistrationController.isErrorDocument;
  }

  get bankDetail(): any {
    return ClientRegistrationController.bankDetail;
  }

  get bankDetailSettlement(): any {
    return ClientRegistrationController.bankDetailSettlement;
  }

  // get Price Type
  get priceType() {
    let priceTypeVal = "";
    const lowerCustomRate = this.form.isCustomRate.toLowerCase();
    if (lowerCustomRate === 'retail') priceTypeVal = 'retail';
    if (lowerCustomRate === 'normal' && this.form.originCities[0].value === 'All') priceTypeVal = 'normal';
    if (lowerCustomRate === 'normal' && this.form.originCities[0].value !== 'All') priceTypeVal = 'normal_custom_3lc';
    if (lowerCustomRate === 'khusus' && !this.form.retailBasedDistrict) priceTypeVal = 'custom_client';
    if (lowerCustomRate === 'khusus' && this.form.retailBasedDistrict) priceTypeVal = 'custom_client_retail_district';
    if (lowerCustomRate === 'kombinasi' && this.form.originCities[0].value === 'All') priceTypeVal = 'combination';
    if (lowerCustomRate === 'kombinasi' && this.form.originCities[0].value !== 'All') priceTypeVal = 'combination_custom_3lc';
    return priceTypeVal;
  }

  get insurancePercentage() {
    return this.form.isInsurance && this.form.insurance === 'custom-rates' ? Number(Number('0.' + this.form.customRates).toFixed(2)) : 0
  }

  // Save data
  /* eslint-disable @typescript-eslint/camelcase */

  async _onAdd() {
    this.onCloseSave();
    this.handleErrorClose();

    const add = await ClientRegistrationController.addClientRegistration(this.payloadOnAdd);

    if (add) {
      this.openSuccess = true;
      await this.goBack();
      MainAppController.setSnackbarMessage(
        `Pembuatan klien induk “${this.form.clientParent.companyName}” berhasil! Tunggu Admin menyetujui permintaan Anda.`
      );
      MainAppController.setAutoClose(true);
      MainAppController.setSnackbar(true);
      MainAppController.setSnackbarTimeout(3000);
      ClientRegistrationController.setBankDetailSettlement(new BankDetail({}));
      ClientRegistrationController.setBankDetail(new BankDetail({}));
    }
  }

  get payloadOnAdd() {
    const payload = {
      ...this.getClientParentPayload(),
      ...this.getTaxPayload(),
      ...this.getContactPayload(),
      ...this.getPaymentPayload(),
      ...this.getBillingPayload(),
      ...this.getAgreementPayload(),
      ...this.getPricePayload(),
      ...this.getBankPayload(),
      ...this.getOtherPayload(),
    };

    return payload;
  }

  // Helper method for clientParent payload
  getClientParentPayload() {
    const { clientParent } = this.form;
    return {
      companyName: clientParent.companyName,
      client_alias: clientParent.companyAlias,
      category: clientParent.clientCategory.value,
      company_size: capitalize(clientParent.companySize.value),
      address: clientParent.address,
      district: clientParent.district,
      email: clientParent.email,
      phone: convertPhoneNumber(clientParent?.phone),
      isNeedAssessment: clientParent.isNeedAssessment,
    };
  }

// Helper method for tax payload
getTaxPayload() {
  const { tax } = this.form;
  return {
    taxpayer_name: tax.taxName,
    taxpayer_address: tax.taxAddress,
    taxNumber: tax.taxNumber,
    transaction_code: tax.transactionCode.value,
    taxAttachment: tax.attachment,
    isEfakturWithNik: tax.isEfakturWithNik,
    nikId: tax.NIK,
    nikName: tax.NIKName,
    nikAddress: tax.NIKAddress
  };
}

// Helper method for contact payload
getContactPayload() {
  const { contact } = this.form;
  return {
    contactName: contact.name,
    contactJobTitle: contact.level,
    contactEmail: contact.email,
    contactPhone: convertPhoneNumber(contact?.phone),
  };
}

// Helper method for payment payload
getPaymentPayload() {
  return {
    payment_method: this.form.payment.paymentMethod.value,
  };
}

// Helper method for billing payload
getBillingPayload() {
  const { billing } = this.form;
  return {
    billing_wa_number: convertPhoneNumber(billing?.noWhatsApp),
    billing_schedule_so: billing.billingSchedule.value.startsWith("bi") 
      ? "Bi-Weekly" 
      : capitalize(billing.billingSchedule.value),
    billing_payment_periode: `${billing.timeRangePayment.value} Days`,
    billing_email: convertArrayToString(billing.email, "name"),
  };
}

// Helper method for agreement payload
getAgreementPayload() {
  const { agreement } = this.form;
  return {
    contract_start_date: formatDateNumber(agreement.startDate),
    contract_end_date: formatDateNumber(agreement.endDate),
    contract_attachment: agreement.attachment,
    pksAttachment: agreement.pksAttachment,
  };
}

getAdjustedEndDate() {
  let endDate = this.form.priceRateEndDate;
  if (this.form.isCustomRate === "retail") {
    endDate = this.form.agreement.endDate;
  }
  return new Date(endDate.setDate(endDate.getDate())).toLocaleDateString("fr-CA");
}

formatDateForPayload(date: Date) {
  return new Date(date.setDate(date.getDate())).toLocaleDateString("fr-CA");
}

// Helper method for price payload
getPricePayload() {
  const startDate = this.formatDateForPayload(this.form.priceRateStartDate);
  const endDate = this.getAdjustedEndDate();

  const { isCustomRate, versionBasic, versionName, archiveFile, discount, insurance, originCities } = this.form;
  return {
    versionBasic: isCustomRate === 'khusus' || isCustomRate === 'retail'
      ? { rateVersionName: "" }
      : versionBasic,
    isCustomRate: isCustomRate === 'kombinasi',
    isCustomRateOnly: isCustomRate === 'khusus',
    discount: Number(discount.replace(/,/g, ".")),
    priceRateStartDate: startDate,
    priceRateEndDate: endDate,
    versionName: isCustomRate ? versionName : "",
    archiveFile: isCustomRate ? archiveFile : "",
    custom_price_type: isCustomRate.toUpperCase(),
    price_type: this.priceType,
    insurance_type: this.form.isInsurance ? insurance === 'custom-rates' ? 'custom' : 'bundling' : '',
    insurance_percentage: this.insurancePercentage,
    lc_origin: originCities[0].value === 'All' ? '' : originCities.map((oc: any) => oc.name).join(', '),
  };
}

// Helper method for bank payload
getBankPayload() {
  const { bankDetail, bankDetailSettlement } = this;
  return {
    bankName: bankDetail.bankName.value || bankDetail.bankName,
    bankAccountName: bankDetail.accountName,
    bankAccountNumber: bankDetail.accountNo,
    bankAccountEmail: bankDetail.email,
    bankAccountLabel: bankDetail.bankLabel,
    va_bank_name: bankDetailSettlement.bankName.name ?? "",
    va_bank_account_name: bankDetailSettlement.accountName ?? "",
    va_bank_number: bankDetailSettlement.accountNo ?? "",
    va_bank_email: bankDetailSettlement.email,
    va_bank_label: bankDetailSettlement.bankLabel
      ? `${bankDetailSettlement.bankLabel.toUpperCase()} Virtual Account`
      : "",
  };
}

// Helper method for other payload fields
getOtherPayload() {
  return {
    type: "parent",
    client_type: "parent",
    is_efaktur_with_nik: false,
    nik_id: "",
    nik_name: "",
    nik_address: "",
    version: "v2",
  };
}

  openSuccess = false;

  get openSave() {
    return ClientRegistrationController.openModal;
  }
  onOpenSave() {
    ClientRegistrationController.setOpenModal(true);
  }
  onCloseSave() {
    ClientRegistrationController.setOpenModal(false);
  }

  formateRatePeriod(start: string, end: string) {
    const isSameMonthYear =
      formatDateNormal(start, "MMMM-YYYY") ===
      formatDateNormal(end, "MMMM-YYYY");

    return `${formatDateNormal(
      start,
      isSameMonthYear ? "DD" : "DD MMMM YYYY"
    )} - ${formatDateNormal(end, "DD MMMM YYYY")}`;
  }

  get periodeHarga() {
    let endDate = this.form.priceRateEndDate;

    if (this.form.isCustomRate === "retail") {
      endDate = this.form.agreement.endDate;
    }

    return this.formateRatePeriod(this.form.priceRateStartDate, endDate);
  }

  get customConfirmMesage() {
    let template = '';
    if (this.form.isCustomRate === 'retail') {
      template = `
        <div class='font-semibold text-base mb-4'>Konfirmasi pendaftaran klien induk?</div>
        <div class='bg-gray-lp-1000 rounded-xl py-4 px-6 flex text-sm justify-between text-left flex-wrap'>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold mr-2'>Periode harga</div>
          <div class ='mr-2'>${this.periodeHarga || '-'}</div>
        </div>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold ml-2'>Harga</div>
          <div class='ml-2'>Harga retail</div>
        </div>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold mr-2'>Perhitungan asuransi</div>
          <div class='mr-2'>${this.form.isInsurance ? this.form.insurance === 'custom-rates' ? 'Custom Rates 0,' + this.form.customRates + '%' : 'Free' : 'Retail (Tiering)'}</div>
        </div>
      `
    }
    if (this.form.isCustomRate === 'normal') {
      template = `
        <div class='font-semibold text-base mb-4'>Konfirmasi pendaftaran klien induk?</div>
        <div class='bg-gray-lp-1000 rounded-xl py-4 px-6 flex text-sm justify-between text-left flex-wrap'>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold mr-2'>Periode harga</div>
          <div class='mr-2'>${this.periodeHarga}</div>
        </div>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold ml-2'>Tipe kustomisasi harga</div>
          <div class='ml-2'>Harga normal</div>
        </div>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold mr-2'>Harga</div>
          <div class='mr-2'>Harga normal</div>
        </div>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold ml-2'>Harga Normal</div>
          <div class='ml-2'>${this.form.versionBasic?.rateVersionName}</div>
        </div>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold mr-2'>Perhitungan asuransi</div>
          <div class='mr-2'>${this.form.isInsurance ? this.form.insurance === 'custom-rates' ? 'Custom Rates 0,' + this.form.customRates + '%' : 'Free' : 'Retail (Tiering)'}</div>
        </div>
      `
    }
    if (this.form.isCustomRate === 'khusus') {
      template = `
        <div class='font-semibold text-base mb-4'>Konfirmasi pendaftaran klien induk?</div>
        <div class='bg-gray-lp-1000 rounded-xl py-4 px-6 flex text-sm justify-between text-left flex-wrap'>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold mr-2'>Periode harga</div>
          <div class='mr-2'>${this.periodeHarga}</div>
        </div>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold ml-2'>Tipe kustomisasi harga</div>
          <div class='ml-2'>Harga khusus</div>
        </div>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold mr-2'>Harga</div>
          <div class='mr-2'>Diupload</div>
        </div>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold ml-2'>Harga khusus</div>
          <div class='ml-2'>${this.form.archiveFile.name}</div>
        </div>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold mr-2'>Perhitungan berat</div>
          <div class='mr-2'>Chargeable Weight (Pembulatan aktif)</div>
        </div>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold ml-2'>Perhitungan asuransi</div>
          <div class='ml-2'>${this.form.isInsurance ? this.form.insurance === 'custom-rates' ? 'Custom Rates 0,' + this.form.customRates + '%' : 'Free' : 'Retail (Tiering)'}</div>
        </div>
      `
    }
    if (this.form.isCustomRate === 'kombinasi') {
      template = `
        <div class='font-semibold text-base mb-4'>Konfirmasi pendaftaran klien induk?</div>
        <div class='bg-gray-lp-1000 rounded-xl py-4 px-6 flex text-sm justify-between text-left flex-wrap'>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold mr-2'>Periode harga</div>
          <div class='mr-2'>${this.periodeHarga}</div>
        </div>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold ml-2'>Tipe kustomisasi harga</div>
          <div class='ml-2'>Harga kombinasi</div>
        </div>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold mr-2'>Harga</div>
          <div class='mr-2'>Diupload</div>
        </div>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold ml-2'>Harga khusus</div>
          <div class='ml-2'>${this.form.archiveFile.name}</div>
        </div>
        <div class='w-1/2 mb-2'>
          <div class='font-semibold mr-2'>Perhitungan asuransi</div>
          <div class='mr-2'>${this.form.isInsurance ? this.form.insurance === 'custom-rates' ? 'Custom Rates 0,' + this.form.customRates + '%' : 'Free' : 'Retail (Tiering)'}</div>
        </div>
      `
    }

    return template;
  }
}
</script>
<style>
.check-circle-create-client-parent-red-lp-100 {
  @apply text-red-lp-100;
}
</style>
