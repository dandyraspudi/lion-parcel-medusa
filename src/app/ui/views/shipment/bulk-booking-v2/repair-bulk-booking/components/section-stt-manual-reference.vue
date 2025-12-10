<template>
  <div class="flex flex-col gap-y-4 p-6 rounded-xl border border-gray-lp-1300">
    <div class="flex flex-row gap-x-4">
      <DataWrapper class="w-full mr-4">
        <div class="font-semibold text-black-lp-300 flex flex-row">
            {{ $t("bookingShipment.column.manualSttNumber") }}
          <p>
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
        id="repair-external-number"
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
    <DataWrapper
      v-if="isClientAccount || isClientBooking"
      id="repair-shipment-id"
      :label="$t('bookingShipment.column.shipmentId')"
      :optional="true"
      class="w-1/2 pr-4"
    >
      <lp-input
        v-model="modelValue.sttShipmentId"
        placeholder=""
        :errorIcon="false"
        :errorCaption="errorShipmentId"
        :error="error.sttShipmentId"
        @change="validateShipmentId"
      />
    </DataWrapper>
  </div>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import isDisableSttManual from "@/app/infrastructures/misc/common-library/IsDisableSttManual";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import router from "@/app/ui/router";
import { debounce } from "lodash";
import { BulkBookingController } from "@/app/ui/controllers/BulkBookingController";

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
  errorRepair = prop<any>({
    required: true,
  });
}

@Options({
  emits:["setFieldIndex"],
})
export default class SectionSTTManualReference extends Vue.with(Props) {

  errorCaptionSttManual = ""
  errorReferenceNumber = ""
  errorShipmentId = "";
  isErrorRefNumber = false

  mounted() {
    this.validateRefNumber(this.modelValue.referenceExternal);
    this.validateSttManual(this.modelValue.sttManual, this.modelValue);
    this.validateShipmentId(this.modelValue.sttShipmentId)

    this.errorReferenceNumber = this.errorRepair.externalNumberCaption;
    this.isErrorRefNumber = this.errorRepair.externalNumber;
  }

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

  get isClientAccount() {
    return AccountController.accountData.isAllClient;
  }

  get isClientBooking() {
    return BulkBookingController.detailRepairBulkBookingData.bookedType === "client";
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
        BulkBookingController.detailRepairBulkBookingData.bookedType === "pos" &&
        this.getAccount.accountType === "partner"
          ? "pos"
          : "client",
      productType: modelValue.productName
    });
    this.error.sttManual = !result.isAllowBooking;
    this.errorCaptionSttManual = result.errorMessage;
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

  validateShipmentId = debounce(async(value: string) => {
    try {
      await BulkBookingController.checkCPShipment(value);
      this.errorShipmentId = "";
      this.error.sttShipmentId = false;
    } catch (err) {
      this.errorShipmentId = err;
      this.error.sttShipmentId = true;
    }
  }, 250)
 


  getValidateSttManual(modelValue: any) {
    if (
      BulkBookingController.detailRepairBulkBookingData.bookedType === "client"
    ) {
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
      isCodBooking:
        AccountController.accountData.account_type_detail.partnerIsCodBooking,
      accountTypeDetail: AccountController.accountData.account_type_detail,
    };
  }

  get getErrorMandatory() {
    return this.isErrorRefNumber || this.errorMandatory;
  }


  setErroMandatory() {
    this.$emit("setFieldIndex", 2);
  }

 

  get refNumberOpsionalOrAsterik() {
    return !this.isDO;
  }

}
</script>
