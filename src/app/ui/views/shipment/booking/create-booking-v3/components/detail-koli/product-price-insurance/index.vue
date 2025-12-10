<template>
  <div
    class="px-3 grid gap-x-3 relative"
    :class="`${isShowCODAmountField ? 'grid-cols-3' : 'grid-cols-2'}`"
  >
    <DataWrapper
      :label="$t('bookingV3.shipment.itemPrice.label')"
      :fontSize="12"
    >
      <!-- errorMandatory[14] || errorEstimationPrice -->
      <lp-input
        v-model="formData.estimationPrice"
        :prefix="prefixCurrency"
        :format="formatEstimationPrice"
        @keydown.space.prevent
        :placeholder="$t('bookingV3.shipment.itemPrice.placeholder')"
        @change="inputEstimationPrice"
        :errorIcon="false"
        :error="errorMandatory || isErrorIndex"
        :errorCaption="errMsgPrice"
        prefixBackground="bg-white"
        prefixPadding="px-4"
        @focus="errorIndex = goodsPriceIndex"
        :disabled="getRulePriceDisabled"
        :disableBackground="getRulePriceDisabled"
        :marginVertical="errorMandatory || isErrorIndex ? 'my-1' : 'mt-1'"
        sizeProportional="py-1.5"
      />
    </DataWrapper>
    <DataWrapper
      v-if="isShowCODAmountField"
      :label="$t('bookingV3.shipment.codAmount.label')"
      :optional="true"
      :fontSize="12"
    >
      <lp-input
        v-model="formData.codAmount"
        :prefix="prefixCurrency"
        :format="formatEstimationPrice"
        @keydown.space.prevent
        :placeholder="$t('bookingV3.shipment.codAmount.placeholder')"
        prefixBackground="bg-white"
        prefixPadding="px-4"
        :disabled="getRuleCodDisabled"
        :disableBackground="getRuleCodDisabled"
        marginVertical="mt-1"
        sizeProportional="py-1.5"
      />
      <p class="text-12px font-regular font-montserrat text-gray-lp-600">
        {{ $t('bookingV3.shipment.codAmount.info') }}
      </p>
    </DataWrapper>
    <DataWrapper
      :fontSize="12"
      :label="$t('bookingV3.shipment.insurance.label')"
      :tooltipTitle="$t('bookingV3.shipment.insurance.tooltip.title')"
      :tooltipDescription="$t('bookingV3.shipment.insurance.tooltip.message')"
      isDarkMode
    >
      <div :class="`mt-2.5 text-left`">
        <Checkbox
          id="checkbox_proteksi_create_booking"
          v-model="isInsuranceBasic"
          :key="isInsuranceBasic"
          :binary="true"
          :disabled="disabledInsuranceBasic || getRuleInsuranceDisabled"
          :disabledBackground="disabledInsuranceBasic || getRuleInsuranceDisabled"
        />
        <label v-if="shippingIsProtected" class="ml-2 text-px text-14px text-gray-lp-300 font-normal">
          {{ $t('bookingV3.shipment.insurance.protected') }}
        </label>
        <div v-else class="inline">
          <label
            :class="`ml-2 text-px text-14px text-black-lp-100 font-normal`"
          >
            {{ $t('bookingV3.shipment.insurance.protection') }}
          </label>
          <label
            v-show="
              isFormBookManual &&
                getAccount.accountType === 'partner' &&
                accountIsNonForeign
            "
            class="font-bold m-1 text-px text-14px text-black-lp-100 "
          >
            {{
              `(${$t(
                "bookingV3.shipment.insurance.discount"
              )} ${insuranceCommissionPos})`
            }}
          </label>
        </div>
      </div>
    </DataWrapper>
  </div>
</template>

<script lang="ts">
import { formatInputMoney, formatInputMoneyWithDecimal, formatPriceRM, formatPriceRP, replaceComma } from "@/app/infrastructures/misc/Utils";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { InsuranceController } from "@/app/ui/controllers/InsuranceController";
import { Vue, Options, prop } from "vue-class-component";
import Checkbox from "primevue/checkbox";
import debounce from "lodash/debounce";
import { ApiRequestList } from "@/domain/entities/MainApp";
import { isCustomerApps } from "@/app/ui/views/track-delivery/delivery-tab/modules";
import { parseMultiFieldZodError, parseZodError, validationCurrentIndex } from "../../../utils";
import { SttAdjustmentRule } from "@/domain/entities/ShipmentBooking";
import { ConfigValidationForm } from "@/domain/entities/CreateBookingV3"
import { estimationPriceSchema, minEstimationPrice } from "./validation";
import { Insurance } from '@/domain/entities/Insurance';
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { CodConfigurationController } from "@/app/ui/controllers/CodConfigurationController";

class Props {
  form = prop<any>({
    required: true
  });
  formType = prop<string>({
    default: "",
    type: String
  });
  listCodActive = prop<any>({
    required: true
  });
  listDfodActive  = prop<any>({
    required: true
  });
  currentIndex = prop<number>({
    required: true
  });
  goodsPriceIndex = prop<number>({
    required: true
  });
  insuranceData = prop<Insurance>({
    required: true
  });
  configGoodsPrice = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configInsurance = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configCodAmount = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  isRebookingFlow = prop<boolean>({
    default: false
  });
  isEditSttMY = prop<boolean>({
    default: false
  });
  isBookingShipment = prop<boolean>({
    default: false
  });
  bookingType = prop<string>({
    default: "",
    type: String
  });
};

@Options({
  emits: ["update:form", "update,currentIndex"],
  components: {
    Checkbox
  },
  watch: {
    "formData.isCOD":{
      handler: function() {
        this.onChangeDeliveryFeeType();
        this.onValidateEstimationPrice(this.formData.estimationPrice);
      },
      deep: true,
      immediate: true
    },
    "formData.isDFOD": {
      handler: function() {
        this.onChangeDeliveryFeeType();
        this.onValidateEstimationPrice(this.formData.estimationPrice);
      },
      immediate: true,
      deep: true
    },
    "formData.productName": function() {
      this.onChangeDeliveryFeeType(true);
    }
  },
})

export default class ProductPriceInsurance extends Vue.with(Props) {
  errMsgPrice = "";
  disabledInsuranceBasic = false;
  shippingIsProtected = false;
  errorMandatory = false;

  get getRulePriceDisabled() {
    return this.configGoodsPrice.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }
  
  get getRuleInsuranceDisabled() {
    return this.configInsurance.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }
  
  get getRuleCodDisabled() {
    return this.configCodAmount.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }

  get prefixCurrency() {
    return !this.accountIsNonForeign || this.isEditSttMY ? "RM" : "Rp";
  }

  get bookingClientForm() {
    return (
      this.bookingPosForClient ||
      this.bookingClientForClient ||
      this.bookingInternalForClient
    );
  }

  get isFormBookClient() {
    return this.formType === "client";
  }

  get isFormBookManual() {
    return this.formType === "manual";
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
      isPOS: AccountController.accountData.isPosAccount
    };
  }

  get bookingRetail() {
    return this.accountData.account_type && this.formType === "manual";
  }

  get accountData() {
    return AccountController.accountData;
  }

  get isClientAccount() {
    return this.accountData.account_type === "client"
  }

  get isCOD() {
    return this.deliveryFeeType === "cod"
  }

  get isDFOD() {
    return this.deliveryFeeType === "dfod"
  }
  
  get isCA(): boolean {
    return isCustomerApps(this.formData?.sttShipmentId);
  }

  get bookingPosForClient() {
    return this.isFormBookClient && this.getAccount.accountType === "partner";
  }

  get bookingClientForClient() {
    return this.isFormBookManual && this.getAccount.accountType === "client";
  }

  get bookingInternalForClient() {
    return this.isFormBookClient && this.getAccount.accountType === "internal";
  }

  formatEstimationPrice(value: any) {
    return this.accountIsNonForeign
      ? this.formatRupiah(value)
      : this.formatRinggit(value);
  }

  formatRupiah(value: any) {
    return formatInputMoney(value.replace(/[\D]+/g, ""));
  }

  formatRinggit(value: any) {
    return formatInputMoneyWithDecimal(value);
  }

  get placeholderItemPrice() {
    let placeholder = this.$t("bookingShipment.placeholder.itemPrice");

    if (this.bookingClientForm) {
      placeholder = "e.g 1";
    }

    return placeholder;
  }

  inputEstimationPrice(value: string) {
    this.fullFilledCOD(value, true, false);
    this.onValidateEstimationPrice(value);
    this.$emit("updateEstimationPrice", value)
  }

  onValidateEstimationPrice(value: string) {
    if (this.accountIsNonForeign) {
      value = value.replace(/\./g, "");
    } else {
      value = value.replace(/\./g, "").replace(/,/g, ".");
    }
    const message = parseZodError(estimationPriceSchema, {
        estimationPrice: value,
        minEstimationPrice: minEstimationPrice(this.isFormBookClient, this.form.bookedForCountry),
        productName: this.formData.productName,
        listCodActive: this.listCodActive,
        listDfodActive: this.listDfodActive,
        deliveryFeeType: this.deliveryFeeType,
        isFormBookClient: this.isFormBookClient
      }
    );
    if (this.isBookingShipment && message === "minEstimationPrice" ) {
      this.errorMandatory = false;
      this.errMsgPrice = "";
      return;
    }
    this.errorMandatory = this.errorIndex >= this.goodsPriceIndex && !!message;
    switch (message) {
      case "minEstimationPrice":
        this.errMsgPrice = this.errorMessagePrice;
        break;
      case "errorCod":
        this.errMsgPrice = this.errMsgCOD(value);
        break;
      case "errorDfod":
        this.errMsgPrice = this.errMsgDFOD(value);
        break;
      default:
        this.errMsgPrice = this.$t(message);
        break;
    }
  }

  get formData() {
    return this.form;
  }

  set formData(value: any) {
    this.$emit("update:form", value);
  }

  get isInsuranceBasic() {
    return this.formData.insurance === "basic";
  }

  set isInsuranceBasic(value: boolean) {
    const insurance = value ? "basic" : "free";
    this.formData.insurance = insurance;
  }

  get insuranceCommissionPos() {
    return this.accountIsNonForeign
      ? formatPriceRP(this.insuranceData.commisionPos || 0)
      : formatPriceRM(this.insuranceData.commisionPos || 0);
  }

  validationGetInsurance(value: number): boolean {
    return (!!value && (this.bookingRetail || this.isCA) && this.accountData.isPosAccount);
  }

  get isShipmentCOD() {
    return (
      this.formData.shipmentId && this.formData.isCOD && !this.formData.isDFOD
    );
  }

  get isShipmentFavorite() {
    return (
      this.formData.shipmentId && this.formData.shipmentId.match(/^AP|^AS/gi)
    );
  }

  get isCodAmount() {
    return this.isClientAccount
      ? AccountController.accountData.account_type_detail.codConfigAmount ===
          "goods_price"
      : this.isFormBookClient &&
          (this.formData.clientName?.clientCodConfigAmountData &&
            this.formData.clientName?.clientCodConfigAmountData ===
              "goods_price") ||
            this.formData.clientName?.clientCodConfigAmount === "goods_price";
  }

  get isShowCODAmountField() {
    return (
      this.isShipmentCOD || (this.isCodAmount && this.deliveryFeeType === "cod")
    );
  }

  get deliveryFeeType() {
    if (this.formData.isCOD && this.formData.isDFOD) return "dfod";
    if (this.formData.isCOD) return "cod";
    return "non-cod";
  }

  get minEstimationPrice() {
    if (!this.accountIsNonForeign || this.isEditSttMY) {
      return 3.2;
    }

    return this.isFormBookClient ? 1 : 10000;
  }

  get errorMessagePrice() {
    return `${this.$t("bookingV3.shipment.itemPrice.error.minimum")} ${this.prefixCurrency}${this.accountIsNonForeign || this.isEditSttMY ? this.formatRupiah(String(this.minEstimationPrice)) : this.minEstimationPrice}`;
  }

  get disabledBasic() {
    return (
      ((this.listCodActive.ccoIsInsurance && this.deliveryFeeType === "cod") ||
        (this.listDfodActive.ccoIsInsurance &&
          this.deliveryFeeType === "dfod")) &&
      this.formType === "manual" &&
      this.accountData.account_type !== "client"
    );
  }

  get isSetCodAmount() {
    return this.isCodAmount && this.isCOD;
  }

  fullFilledCOD(price: any, isFromInput: boolean, isProductNameChange = false) {
    if (
      !isProductNameChange && this.isShipmentFavorite
        ? true
        : !this.isBookingShipment
    ) {
      this.formData.codAmount = price;
    }
    if (this.accountIsNonForeign) {
      price = +price.replace(/\./g, "");
    } else {
      price = +price.replace(/\./g, "").replace(/,/g, ".");
    }
    if (this.deliveryFeeType === "cod") {
      this.validationCOD(price, isFromInput);
      this.formData.isCOD = true;
      this.formData.isDFOD = false;
      return;
    } else if (this.deliveryFeeType === "dfod") {
      this.validationDFOD(price, isFromInput);
      this.formData.isCOD = true;
      this.formData.isDFOD = true;
      return;
    }
    this.formData.isCOD = false;
    this.formData.isDFOD = false;
    this.automaticSetCheckbox(price);
  }

  automaticSetCheckbox(price: any) {
    if (this.formData.productName.includes("OTOPACK")) {
      this.isInsuranceBasic = true;
      this.disabledInsuranceBasic = true;
      this.shippingIsProtected = true;
      this.formData.insurance = "basic";
    } else {
      const validationGreather5Million =
        price >= 5000000 &&
        (this.bookingType !== "shipment" || this.isShipmentFavorite);

      if (validationGreather5Million && !this.disabledBasic) {
        this.isInsuranceBasic = true;
        this.disabledInsuranceBasic = true;
        this.shippingIsProtected = false;
        this.formData.insurance = "basic";
      } else {
        this.disabledInsuranceBasic = this.disabledBasic;
        this.shippingIsProtected = this.disabledBasic;
      }
    }
  }

  errMsgCOD(price: any) {
    return price > this.listCodActive.ccoMaxPrice
      ? `Harga barang COD maksimum ${formatPriceRP(
          this.listCodActive.ccoMaxPrice
        )}, cek & ubah lagi.`
      : `Harga barang COD minimum ${formatPriceRP(
          this.listCodActive.ccoMinPrice
        )}, cek & ubah lagi.`;
  }

  errMsgDFOD(price: any) {
    return price > this.listDfodActive.ccoMaxPrice
      ? `Harga barang DFOD maksimum ${formatPriceRP(
          this.listDfodActive.ccoMaxPrice
        )}, cek & ubah lagi.`
      : `Harga barang DFOD minimum ${formatPriceRP(
          this.listDfodActive.ccoMinPrice
        )}, cek & ubah lagi.`;
  }

  isNoActiveInsuranceAndNonClient(ccoIsInsurance: any) {
    return !ccoIsInsurance &&
      !this.isClientAccount;
  }

  validationCOD(price: any, isFromInput: boolean) {
    // insurance tidak aktif dan yang boleh akun selain client
    if (!this.isNoActiveInsuranceAndNonClient(this.listCodActive.ccoIsInsurance)) {
      this.disabledInsuranceBasic = true;
      this.shippingIsProtected = true;
      // auto centang
    }
    // insurance aktif auto centang hanya untuk retail
    this.automaticSetCheckbox(price);
  }

  validationDFOD(price: any, isFromInput: boolean) {
    // insurance tidak aktif dan yang boleh akun selain client
    if (!this.isNoActiveInsuranceAndNonClient(this.listDfodActive.ccoIsInsurance)) {
      this.disabledInsuranceBasic = true;
      this.shippingIsProtected = true;
    }
    // insurance aktif auto centang hanya untuk retail
    this.automaticSetCheckbox(price);
  }

  get checkIsValidateEstimationPrice() {
    return !this.isRebookingFlow && (this.formData.productName.includes("OTOPACK") || this.errMsgPrice);
  }

  onChangeDeliveryFeeType(isProductNameChange = false) {
    this.handleDeliveryFeeType();
    this.fullFilledCOD(this.formData.estimationPrice, false, isProductNameChange);
    if (this.checkIsValidateEstimationPrice) this.onValidateEstimationPrice(this.formData.estimationPrice);
  }

  get errorIndex() {
    return this.currentIndex;
  }

  set errorIndex(value) {
    this.$emit("update:currentIndex", value);
  }
  
  get isErrorIndex() {
    if (validationCurrentIndex(this.goodsPriceIndex, this.errorIndex)) {
      this.onValidateEstimationPrice(this.formData.estimationPrice);
      return this.errorMandatory;
    }
    return false;
  }

  handleDeliveryFeeType() {
    if (this.deliveryFeeType === "cod" || this.deliveryFeeType === "dfod") {
      this.fetchListConfigurationCOD();
    }
  }

  fetchListConfigurationCOD() {
    if (this.disabledBasic) {
      this.isInsuranceBasic = !this.disabledBasic;
      this.disabledInsuranceBasic = this.disabledBasic;
      this.shippingIsProtected = this.disabledBasic; 
      this.form.insurance = "free";
    }
  }
}
</script>

<style scoped></style>
