<template>
  <Card rounded="xl" class="flex flex-col px-3 pt-3 pb-1.5" :isShadow="false">
    <DataWrapper
      v-if="!isSttAdjustClient && formType === 'client'"
      :label="$t('bookingShipment.column.shipmentId')"
      class="col-span-2 w-full"
      optional
      :tooltipDescription="$t('bookingShipment.tooltip.shipmentId')"
      isDarkMode
    >
      <LpInput
        v-model="modelValue.shipmentId"
        :placeholder="$t('bookingShipment.placeholder.shipmentId')"
        :disabled="!modelValue.clientName.id"
        :disableBackground="!modelValue.clientName.id"
        :errorCaption="$t(`${errorShipmentIdMessage}`)"
        :error="!!errorShipmentIdMessage"
        :errorIcon="false"
        @update:modelValue="
          validateShipmentId(modelValue.shipmentId, modelValue)
        "
        @keydown="onKeyDownShipmentId"
      />
    </DataWrapper>
    <div class="grid grid-cols-2 gap-2">
      <DataWrapper
        v-if="isSttAdjustRetail"
        :label="$t('bookingShipment.column.paymentMethod')"
        class="col-span-2 w-full"
      >
        <LpInput
          v-model="modelValue.checkoutPaymentMethod"
          disabled
          disableBackground
        />
      </DataWrapper>
      <DataWrapper
        v-if="isSttAdjustClient"
        :label="$t('bookingShipment.column.shipmentId')"
        class="col-span-2 w-full"
      >
        <LpInput v-model="modelValue.shipmentId" disabled disableBackground />
      </DataWrapper>
      <DataWrapper id="input_booking_stt_manual" class="w-full mr-4">
        <div class="font-semibold text-black-lp-300 flex flex-row">
          <p>
            {{ $t("bookingV3.sttManualReference.labelStt") }}
            <span class="text-gray-lp-500 font-normal">{{
              $t("bookingV3.sttManualReference.labelOptional")
            }}</span>
          </p>
        </div>
        <lp-input
          class="my-2"
          :placeholder="$t('bookingV3.sttManualReference.placeholderStt')"
          @change="
            (value: string) => {
              validateSttManual(value, modelValue);
          }"
          v-model="modelValue.sttManual"
          :errorCaption="$t(`${errorSttMessage}`)"
          :error="errorStt"
          :errorIcon="false"
          :disabled="disabledSttManual"
          :disableBackground="disabledSttManual"
          @focus="setDirty"
        />
      </DataWrapper>
      <DataWrapper id="input_booking_no_ref_external" class="w-full">
        <div class="font-semibold text-black-lp-300 flex flex-row">
          <p>
            {{ $t("bookingV3.sttManualReference.labelReference") }}
            <span v-show="!isClientAndDo || requiredRefExternal" class="text-gray-lp-500 font-normal">{{
              $t("bookingV3.sttManualReference.labelOptional")
            }}</span>
          </p>
        </div>
        <lp-input
          :placeholder="$t('bookingV3.sttManualReference.placeholderReference')"
          v-model="modelValue.referenceExternal"
          :errorCaption="$t(`${errorReferenceNumber}`)"
          @update:modelValue="
            validateRefNumber(
              modelValue.referenceExternal,
              isClientAndDo,
              requiredRefExternal
            )
          "
          @focus="
            validateRefNumber(
              modelValue.referenceExternal,
              isClientAndDo,
              requiredRefExternal
            )
          "
          :maxLength="100"
          :errorIcon="false"
          :error="!loadingSttRefExtCheck && errorReference"
          :disabled="disabledRefExternal"
          :disableBackground="disabledRefExternal"
        />
        <div
          v-if="loadingSttRefExtCheck || errorSystem"
          class="flex flex-row justify-start items-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            fill="none"
            viewBox="0 0 20 20"
          >
            <path
              :fill="errorSystem ? '#B82025' : '#4D4D4D'"
              fill-rule="evenodd"
              d="M6.217 3.522c1.434-.837 3.105-1.175 4.751-.96 1.647.214 3.175.968 4.347 2.145 1.171 1.176 1.92 2.708 2.127 4.356.057.456-.266.873-.723.93-.457.058-.873-.266-.93-.722-.162-1.282-.744-2.473-1.655-3.388s-2.1-1.502-3.38-1.669c-1.281-.167-2.581.096-3.696.747-.737.43-1.366 1.014-1.847 1.706H7.5c.46 0 .833.373.833.833 0 .46-.373.833-.833.833H3.333c-.46 0-.833-.373-.833-.833V3.333c0-.46.373-.833.833-.833.46 0 .834.373.834.833v1.95c.567-.701 1.26-1.3 2.05-1.761zM3.28 10.007c.457-.058.874.265.932.722.162 1.28.744 2.471 1.655 3.386.912.914 2.1 1.501 3.38 1.668 1.28.166 2.58-.096 3.695-.747.737-.43 1.365-1.012 1.847-1.703H12.5c-.46 0-.833-.373-.833-.833 0-.46.373-.833.833-.833h4.167c.46 0 .833.373.833.833v4.167c0 .46-.373.833-.833.833-.46 0-.834-.373-.834-.833v-1.952c-.567.702-1.26 1.3-2.05 1.76-1.434.837-3.105 1.175-4.75.96-1.646-.214-3.175-.968-4.346-2.144-1.172-1.175-1.92-2.706-2.129-4.353-.058-.457.266-.874.722-.931z"
              clip-rule="evenodd"
            />
          </svg>
          <span
            :class="
              `${
                errorSystem ? 'text-red-lp-1200' : 'text-gray-lp-300'
              } text-14px`
            "
          >
            {{
              errorSystem
                ? $t("bookingV3.sttManualReference.error.refExtFailedSystem")
                : $t("bookingV3.sttManualReference.checkStt")
            }}
          </span>
        </div>
        <div
          v-if="isSuccessCheckStt"
          class="flex flex-row justify-start items-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="none"
            viewBox="0 0 16 16"
          >
            <path
              fill="#36B37E"
              fill-rule="evenodd"
              d="M8 14.4c1.697 0 3.325-.674 4.525-1.874 1.2-1.2 1.875-2.829 1.875-4.526 0-1.697-.674-3.325-1.875-4.525C11.325 2.275 9.697 1.6 8 1.6c-1.697 0-3.325.674-4.526 1.875C2.274 4.675 1.6 6.303 1.6 8c0 1.697.674 3.325 1.874 4.526C4.674 13.726 6.303 14.4 8 14.4zm2.966-7.434c.145-.151.226-.353.224-.563-.002-.21-.086-.41-.234-.559-.149-.148-.35-.232-.559-.234-.21-.002-.412.079-.563.224L7.2 8.47 6.166 7.435c-.151-.146-.353-.227-.563-.225-.21.002-.41.086-.559.234-.148.149-.232.35-.234.559-.002.21.079.412.224.563l1.6 1.6c.15.15.354.234.566.234.212 0 .416-.084.566-.234l3.2-3.2z"
              clip-rule="evenodd"
            />
          </svg>
          <span class="text-green-lp-400 text-14px">
            {{ $t("bookingV3.sttManualReference.success.sttApproved") }}
          </span>
        </div>
      </DataWrapper>
    </div>
  </Card>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { parseZodError, validationCurrentIndex } from "../../utils";
import {
  sttReferenceSchema,
  sttReferenceOptionalSchema,
  noSttSchema,
} from "./validationSttManualReference";
import { ModelStt, ErrorBookingV3, ConfigValidationForm, BookingV3 } from "@/domain/entities/CreateBookingV3";
import { debounce } from "lodash";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { BulkBookingController } from "@/app/ui/controllers/BulkBookingController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ShipmentBooking, SttAdjustmentRule } from "@/domain/entities/ShipmentBooking";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { RequestValidateShipmentId } from "@/data/payload/api/ShipmentBookingRequest";

class Props {
  modelValue = prop<any>({
    required: true,
  });
  id = prop<string>({
    default: "",
    type: String,
  });
  isDO = prop<boolean>({
    default: false,
    type: Boolean,
  });
  sttNoRefExternalIndex = prop<number>({
    default: 0,
    type: Number,
  });
  currentIndex = prop<number>({
    default: 0,
    type: Number
  });
  isSttAdjustRetail = prop<boolean>({
    default: false,
    type: Boolean
  });
  isSttAdjustClient = prop<boolean>({
    default: false,
    type: Boolean
  });
  error = prop<ErrorBookingV3>({
    required: true
  });
  configManualStt = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object,
  });
  configRefExternal = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object,
  });
  errorSttReference = prop<any>({
    required: true,
    default: false
  });
  errorSttManual = prop<any>({
    required: true,
    default: false
  });
  errorShipmentId = prop<any>({
    required: false,
    default: false
  });
  formType = prop<any>({
    default: "",
    type: String
  });
  loadingValidateShipmentId = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  emits: ["update:modelValue", "update:currentIndex", "retry"],
  components: {},
  watch: {
    isClientAndDo() {
      // Reset validation state when isClientAndDo changes
      this.errorReferenceNumber = "";
      this.errorReference = false;
      this.isErrorSttReference = false;

      // Only validate if there's a value
      if (this.modelValue.referenceExternal) {
        this.validateRefNumber(
          this.modelValue.referenceExternal,
          this.requiredRefExternal
        );
      }
    },
    errorReferenceNumber(message: string) {
      this.errorReferenceNumberModel = message;
    },
    errorSttMessage(message: string) {
      this.errorSttManualModel = message;
    },

    currentIndex(index: number) {
        const isRequiredField = this.isClientAndDo && !this.requiredRefExternal;
        const schemaToUse = isRequiredField
          ? sttReferenceSchema
          : sttReferenceOptionalSchema;

        const value = this.modelValue.referenceExternal;
        const error = parseZodError(schemaToUse, value);

        if (error && validationCurrentIndex(this.sttNoRefExternalIndex, index)) {
          this.errorReferenceNumber = error;
          this.errorReference = true;
          this.isErrorSttReference = true;
        }
      },
    "modelValue.clientName.clientCode": {
      handler() {
        this.validateShipmentId(this.modelValue.shipmentId, this.modelValue);
      },
      immediate: true,
      deep: true
    }
  }
})
export default class SttManualReference extends Vue.with(Props) {
  errorReferenceNumber = "";
  errorReference = false;
  loadingSttRefExtCheck = false;
  isSuccessCheckStt = false;
  errorSystem = false;
  validateRefNumber = debounce(
    async (
      value: string,
      isClientAndDo: boolean,
      requiredRefExternal: boolean
    ) => {
    this.updateCurrentIndex();
    this.isSuccessCheckStt = false;
    this.errorSystem = false;

    const isRequiredField = isClientAndDo && !requiredRefExternal;

    const schemaToUse = isRequiredField
      ? sttReferenceSchema
      : sttReferenceOptionalSchema;

    const error = parseZodError(schemaToUse, value);

    if (error) {
      this.errorReferenceNumber = error;
      this.errorReference = true;
      this.isErrorSttReference = true;
      return;
    }

    if (!value) {
      this.errorReference = false;
      this.errorReferenceNumber = "";
      this.isErrorSttReference = false;
      return;
    }

    this.loadingSttRefExtCheck = true;
    await BookingController.validateSttReferenceExt({
      validateType: "no_ref_external",
      noRefExternal: value
    })
      .then((res) => {
        this.errorReference = !res.isAllowBooking;
        this.errorReferenceNumber = res.errorMessage;
        this.isSuccessCheckStt = !res.errorMessage && res.isAllowBooking;
        this.isErrorSttReference = this.errorReference;
      })
      .catch(() => {
        this.errorSystem = true;
      });
    this.loadingSttRefExtCheck = false;
  }, 250);

  errorSttMessage = "";
  errorStt = false;
  validateSttManual = debounce(async (value: string, modelValue: any) => {
    if (value === "") {
      this.errorSttMessage = "";
      this.errorStt = false;
      this.isErrorSttManual = false;
      return;
    } else {
      const result = await BookingController.validateSttManual({
        clientId: this.getValidateSttManual(modelValue),
        sttManual: value,
        bookingType:
          this.formType === "manual" && this.getAccount.accountType === "partner" ? "pos" : "client",
        productType: modelValue.productName,
      });
      this.errorStt = !result.isAllowBooking;
      this.errorSttMessage = result.errorMessage;
      this.isErrorSttManual = this.errorStt;
    }
  }, 250);

  errorShipmentIdMessage = "";
  validateShipmentId = debounce(
    async (value: string, modelValue: BookingV3) => {
      try {
        this.errorShipmentIdMessage = "";
        this.$emit("update:errorShipmentId", false);
        this.$emit("update:loadingValidateShipmentId", false);
        if (!value) return;
        this.$emit("update:loadingValidateShipmentId", true);
        await ShipmentBookingController.validateShipmentId(
          new RequestValidateShipmentId({
            clientCode: modelValue.clientName.clientCode,
            shipmentId: value
          })
        );
      } catch (error) {
        this.$emit("update:errorShipmentId", true);
        const { id, en } = error.response.data.message;
        this.errorShipmentIdMessage = this.getAccount.accountIsForeign
          ? en
          : id;
      } finally {
        this.$emit("update:loadingValidateShipmentId", false);
      }
    },
    250
  );

  mounted() {
    window.addEventListener("success-booking", this.resetForm);
  }

  unmounted() {
    window.removeEventListener("success-booking", this.resetForm);
  }

  get disabledSttManual() {
    return this.configManualStt.rule.includes(ConfigValidationForm.NON_EDITABLE)
  }
  
  get requiredSttManual() {
    return this.configManualStt.isRequired;
  }
  
  get disabledRefExternal() {
    return this.configRefExternal.rule.includes(ConfigValidationForm.NON_EDITABLE)
  }
  
  get requiredRefExternal() {
    return this.configRefExternal.isRequired;
  }

  get errorReferenceNumberModel() {
    return this.error.referenceNumber
  }

  set errorReferenceNumberModel(message: string) {
    this.$emit("update:error.referenceNumber", message);
  }

  get errorSttManualModel() {
    return this.error.sttManual;
  }

  set errorSttManualModel(message: string) {
    this.$emit("update:error.manualStt", message);
  }

  get isErrorSttReference() {
    return this.errorSttReference;
  }

  set isErrorSttReference(value: any) {
    this.$emit("update:errorSttReference", value);
  }

  get isErrorSttManual() {
    return this.errorSttReference;
  }

  set isErrorSttManual(value: any) {
    this.$emit("update:errorSttManual", value);
  }

  getValidateSttManual(modelValue: any) {
    if (this.getAccount.accountType === "client") {
      return this.getAccount.accountClientId;
    } else if (this.formType === "client") {
      return modelValue.clientName.id;
    } else {
      return "";
    }
  }

  get getAccount(): any {
    return {
      accountType: AccountController.accountData.account_type,
      accountClientId: AccountController.accountData.account_type_detail.id
        ? AccountController.accountData.account_type_detail.id
        : "",
      accountIsForeign: AccountController.accountData.accountIsForeign
    };
  }

  getErrorMandatory(value: string) {
    return !!parseZodError(sttReferenceSchema, value);
  }

  getErrorMessage(value: string) {
    return parseZodError(sttReferenceSchema, value);
  }

  getErrorStt(value: string) {
    return !!parseZodError(noSttSchema, value);
  }

  getErrorMessageStt(value: string) {
    return parseZodError(noSttSchema, value);
  }

  updateCurrentIndex() {
    if (!validationCurrentIndex(this.sttNoRefExternalIndex, this.currentIndex)) {
      this.$emit("update:currentIndex", this.sttNoRefExternalIndex);
    }
  }

  get isClientAndDo() {
    return this.isDO;
  }
  
  resetForm() {
    this.isSuccessCheckStt = false;
  }

  onKeyDownShipmentId(event: any) {
    if (event.key === "Tab") return;
    this.$emit('update:loadingValidateShipmentId', true)
  }
}
</script>

<style scoped></style>
