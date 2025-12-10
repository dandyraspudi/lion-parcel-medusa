<template>
  <div class="flex flex-col gap-y-2 p-6 rounded-xl border border-gray-lp-1300">
    <div class="flex flex-row gap-x-4" v-if="isSttRetail">
      <DataWrapper
        :label="$t('bookingShipment.column.paymentMethod')"
        class="w-full mr-4"
      >
        <lp-input
          class="my-2"
          :model-value="checkoutPaymentMethod"
          disabled
          disableBackground
        />
      </DataWrapper>
      <div class="w-full" />
    </div>
    <div
      class="flex flex-row mt-4 gap-x-4"
      v-if="formType === 'client' && !isSttForeign"
    >
      <DataWrapper
        :label="$t('bookingShipment.column.clientName')"
        asterisk
        style="margin-right: 12px;"
        class="w-full"
      >
        <SelectSearch
          :isFirstInput="true"
          :options="[]"
          class="my-2"
          placeholder="Pilih Client"
          v-model="modelValue.sttClient.clientName"
          :isDisabled="true"
          disabledBackground
        />
      </DataWrapper>
      <DataWrapper v-if="!isSttForeign" class="w-full mr-0">
        <div class="font-semibold text-black-lp-300 flex flex-row">
          <p>Shipment ID</p>
          <div class="ml-1 relative">
            <img
              @mouseenter="isOpenTooltipShipmentID = true"
              @mouseleave="isOpenTooltipShipmentID = false"
              :src="
                isOpenTooltipShipmentID
                  ? require('@/app/ui/assets/svg/info-red.svg')
                  : require('@/app/ui/assets/svg/info.svg')
              "
              alt=""
            />
            <Tooltip
              v-show="isOpenTooltipShipmentID"
              title="Shipment ID"
              message="Isi Shipment ID dengan kode booking marketplace yang tertera pada paket (XYZ00xxx)."
              footer=""
              style="width: 250px; margin-left: 2.6em; margin-top: -2.6em"
            />
          </div>
        </div>
        <div class="opacity-75">
          <lp-input
            v-model="modelValue.sttShipmentId"
            :disabled="true"
            disableBackground
          />
        </div>
      </DataWrapper>
    </div>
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
          :disabled="true"
          :errorIcon="false"
          v-model="modelValue.sttNo"
          disableBackground
        />
      </DataWrapper>
      <DataWrapper
        :label="$t('bookingShipment.column.externalRefNumber')"
        optional
        class="w-full"
      >
        <lp-input
          v-model="modelValue.sttNoRefExternal"
          placeholder="DOR00989"
          @change="checkFocus"
          :disabled="true"
          :showMaxLength="true"
          :maxLength="100"
          disableBackground
        />
      </DataWrapper>
    </div>
    <div class="flex flex-row mt-4 gap-x-4">
      <div class="w-full" />
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import isDisableSttManual from "@/app/infrastructures/misc/common-library/IsDisableSttManual";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import debounce from "lodash/debounce";
import router from "@/app/ui/router";
import Tooltip from "@/app/ui/components/tooltip/index.vue";

class Props {
  modelValue = prop<any>({
    required: true,
  });
  error = prop<any>({
    required: true,
  });
  formType = prop<string>({
    default: "",
    type: String,
  });
  isFirstInput = prop<boolean>({
    default: false,
    type: Boolean,
  });
  isClientDO = prop<boolean>({
    default: false,
    type: Boolean,
  });
  isDO = prop<boolean>({
    default: false,
    type: Boolean,
  });
  errorMandatory = prop<any>({
    default: false,
    type: Boolean,
  });
  isSttRetail = prop<boolean>({
    default: false,
    type: Boolean,
  });
  checkoutPaymentMethod = prop<string>({
    default: "",
    type: String,
  });
  disabledRefExt = prop<boolean>({
    default: false,
    type: Boolean,
  });
  isSttForeign = prop<boolean>({
    default: false,
    type: Boolean,
  });
}

@Options({
  emits: ["setFieldIndex", "checkFocus"],
  components: {
    Tooltip,
  }
})
export default class SectionSTTManualReference extends Vue.with(Props) {
  errorCaptionSttManual = "";
  errorReferenceNumber = "";
  isErrorRefNumber = false;

  get isDisabledSttManual() {
    return isDisableSttManual(this.formType);
  }

  checkFocus() {
    this.$emit("checkFocus");
  }

  isOpenTooltipShipmentID = false;

  validateSttManual = debounce(async (value: string) => {
    if (value === "") {
      this.errorCaptionSttManual = "";
      this.error.sttManual = false;
      return;
    } else if (value.length < 3) {
      this.errorCaptionSttManual = "Format nomor STT manual minimum 3 angka.";
      this.error.sttManual = true;
    } else {
      const result = await BookingController.validateSttManual({
        clientId: this.getValidateSttManual,
        sttManual: value,
        bookingType:
          router.currentRoute.value.meta.formType === "manual" &&
          this.getAccount.accountType === "partner"
            ? "pos"
            : "client",
        productType: this.modelValue.productName,
      });
      this.error.sttManual = !result.isAllowBooking;
      this.errorCaptionSttManual = result.errorMessage;
    }
  }, 250);

  validateRefNumber(value: string) {
    if (value === "") {
      if (
        (this.formType === "manual" &&
          this.getAccount.accountType === "client") ||
        this.formType === "client"
      ) {
        this.errorReferenceNumber = this.$t("bookingShipment.error.noRef");
      } else {
        this.errorReferenceNumber = "";
        this.isErrorRefNumber = false;
      }
    } else if (value.length < 3) {
      this.errorReferenceNumber = this.$t("bookingShipment.error.minimumRef");
      this.isErrorRefNumber = true;
    } else {
      this.errorReferenceNumber = "";
      this.isErrorRefNumber = false;
    }
  }

  get getValidateSttManual() {
    if (router.currentRoute.value.meta.formType === "client") {
      return this.modelValue.clientName.id;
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
    if (this.formType != "client" && this.formType != "client") {
      return this.isErrorRefNumber;
    } else {
      return this.errorMandatory;
    }
  }

  setErroMandatory() {
    if (this.formType != "client" && this.formType != "client") {
      return;
    } else {
      this.$emit("setFieldIndex", 2);
    }
  }

  get refNumberOpsionalOrAsterik() {
    if (
      this.formType === "manual" &&
      this.getAccount.accountType === "client"
    ) {
      return !this.isDO;
    } else if (this.formType === "client") {
      return !this.isClientDO;
    } else {
      return true;
    }
  }
}
</script>
