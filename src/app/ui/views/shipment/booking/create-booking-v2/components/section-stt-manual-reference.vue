<template>
  <div class="flex flex-col p-6 rounded-xl border border-gray-lp-1300">
    <DataWrapper
      v-if="isFormClient"
      class="w-full mr-4"
      :label="$t('bookingShipment.column.shipmentId')"
      :tooltipDescription="$t('bookingShipment.tooltip.shipmentId')"
      optional
      isDarkMode
    >
      <lp-input
        class="my-2"
        :isFirstInput="isFirstInput"
        :error="error.sttShipmentId"
        :errorCaption="errorCaptionSttShipmentId"
        :disabled="isDisabledSttShipmentId"
        :errorIcon="false"
        :placeholder="$t('bookingShipment.placeholder.shipmentId')"
        @change="
            (value: string) => {
              validateSttShipmentId(value, modelValue);
            }"
        v-model="modelValue.sttShipmentId"
      />
    </DataWrapper>
    <div class="flex flex-row gap-x-4">
      <DataWrapper class="w-full mr-4">
        <div class="font-semibold text-black-lp-300 flex flex-row">
          <p>
            {{ $t("bookingShipment.column.manualSttNumber") }}
            <span class="text-gray-lp-500 font-normal"
              >({{ $t("optional") }})</span
            >
          </p>
        </div>
        <lp-input
          class="my-2"
          :isFirstInput="isFirstInput"
          :error="error.sttManual"
          :errorCaption="errorCaptionSttManual"
          :disabled="isDisabledSttManual"
          :errorIcon="false"
          @change="
            (value: string) => {
              validateSttManual(value, modelValue);
            }"
          v-model="modelValue.sttManual"
        />
      </DataWrapper>
    
  
      <DataWrapper
        :label="$t('bookingShipment.column.externalRefNumber')"
        :optional="refNumberOpsionalOrAsterik"
        class="w-full"
      >
        <lp-input
          v-model="modelValue.referenceExternal"
          placeholder="DOR00989"
          :errorIcon="false"
          :errorCaption="errorReferenceNumber"
          :showMaxLength="true"
          :maxLength="100"
          @change="validateRefNumber"
          :error="this.getErrorMandatory"
          @focus="setErroMandatory"
        />
      </DataWrapper>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import isDisableSttManual from "@/app/infrastructures/misc/common-library/IsDisableSttManual";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import router from "@/app/ui/router";
import { debounce } from "lodash";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { RequestValidateShipmentId } from "@/data/payload/api/ShipmentBookingRequest";
import { MainAppController } from "@/app/ui/controllers/MainAppController";

class Props {
  modelValue = prop<any>({
    required: true
  });
  error = prop<any>({
    required: true
  });
  formType = prop<string>({
    default: "",
    type: String
  });
  isFirstInput = prop<boolean>({
    default: false,
    type: Boolean
  });
  isClientDO = prop<boolean>({
    default: false,
    type: Boolean
  });
  errorMandatory = prop<any>({
    default: false,
    type: Boolean
  });
  isDO = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  emits:["setFieldIndex"],
  watch: {
    "modelValue.clientName.clientCode": {
      handler() {
        this.validateSttShipmentId(this.modelValue.shipmentId, this.modelValue);
      },
      immediate: true,
      deep: true
    }
  }
})
export default class SectionSTTManualReference extends Vue.with(Props) {
  errorCaptionSttManual = ""
  errorCaptionSttShipmentId = ""
  errorReferenceNumber = ""
  isErrorRefNumber = false

  get isSelectClient() {
    if (this.formType !== "manual") {
      return this.modelValue.clientName == ""
    } else {
      return false
    }
  }

  get isDisabledSttManual() {
    return isDisableSttManual(this.formType) && this.isSelectClient;
  }

  get isDisabledSttShipmentId() {
    return this.getAccount.accountType === "client"
      ? false
      : !this.modelValue.clientName;
  }

  validateSttManual = debounce(async (value: string, modelValue: any) => {
    if (value === "") {
      this.errorCaptionSttManual = "";
      this.error.sttManual = false;
      return;
    } else if (value.length < 3) {
      this.errorCaptionSttManual = "Format nomor STT manual minimum 3 angka.";
      this.error.sttManual = true;
    } else {
    const result = await BookingController.validateSttManual({
      clientId: this.getValidateSttManual(modelValue),
      sttManual: value,
      bookingType:
        router.currentRoute.value.meta.formType === "manual" &&
        this.getAccount.accountType === "partner"
          ? "pos"
          : "client",
      productType: modelValue.productName
    });
    this.error.sttManual = !result.isAllowBooking;
    this.errorCaptionSttManual = result.errorMessage;
    }
  }, 250);

  get isFormClient() {
    return (
      this.formType === "client" || this.getAccount.accountType === "client"
    );
  }

  validateSttShipmentId = debounce(async (value: string, modelValue: any) => {
    try {
      this.errorCaptionSttShipmentId = "";
      this.error.sttShipmentId = false;
      MainAppController.showLoading();
      if (!value) return;
      if (value.length <= 3) return;
      await ShipmentBookingController.validateShipmentId(
        new RequestValidateShipmentId({
          clientCode:
            this.getAccount.accountType === "client"
              ? this.getAccount.accountClientCode
              : modelValue.clientName.clientCode,
          shipmentId: value
        })
      );
    } catch (error) {
      this.error.sttShipmentId = true;
      const { id, en } = (error as { response: { data: { message: { id: string; en: string } } } }).response.data.message;
      this.errorCaptionSttShipmentId = this.getAccount.accountIsForeign
        ? en
        : id;
    } finally {
      MainAppController.closeLoading();
    }
  }, 250);

  validateRefNumber(value: string) {
    if (value === "") {
      this.errorReferenceNumber = "";
      this.isErrorRefNumber = false;
      this.error.errorRefExternal = false;
    } else if (value.length < 3) {
      this.errorReferenceNumber = this.$t('bookingShipment.error.minimumRef');
      this.isErrorRefNumber = true;
      this.error.errorRefExternal = true;
    } else {
      this.errorReferenceNumber = "";
      this.isErrorRefNumber = false;
      this.error.errorRefExternal = false
    }
  }


  getValidateSttManual(modelValue: any) {
    if (router.currentRoute.value.meta.formType === "client") {
      return modelValue.clientName.id;
    } else if (this.getAccount.accountType === "client") {
      return this.getAccount.accountClientId;
    } else {
      return "";
    }
  }

  get getAccount(): any {
    return {
      accountType: AccountController.accountData.account_type,
      cityCode: AccountController.accountData.account_type_detail
        .partnerLocation
        ? AccountController.accountData.account_type_detail.partnerLocation
            .city_code
        : "",
      accountClientId: AccountController.accountData.account_type_detail.id
        ? AccountController.accountData.account_type_detail.id
        : "",
      accountClientCode: AccountController.accountData.account_type_detail.code,
      isCodBooking:
        AccountController.accountData.account_type_detail.partnerIsCodBooking,
      accountTypeDetail: AccountController.accountData.account_type_detail,
      accountIsForeign: AccountController.accountData.accountIsForeign
    };
  }

  get getErrorMandatory() {
    return this.isErrorRefNumber || this.errorMandatory;
  }


  setErroMandatory() {
    this.$emit("setFieldIndex", 2);
  }

 

  get refNumberOpsionalOrAsterik() {
    return !this.isClientDO && !this.isDO;
  }

}
</script>
