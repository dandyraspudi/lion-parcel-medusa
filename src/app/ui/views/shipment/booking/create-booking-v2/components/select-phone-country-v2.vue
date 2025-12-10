<template>
  <div>
    <SelectGroupV2
      :searchCustomerNameMode="false"
      :dataSearch="allCountry"
      :onSearch="onFilterCountry"
      v-model:code="countryCode"
      v-model:customer="selectedCustomer"
      :phone="phone"
      @setValue="setValueCountry"
      @pasteText="pasteText"
      :error="error.error && error.message !== ''"
      :errorCaption="error.error ? error.message : $t('bookingShipment.error.invalidNumber')"
      :maxLength="maxLengthPhoneNumber(phone)"
      :format="formatNumber"
      @change="validatePhone"
      @focus="$emit('focus')"
      :isEditItem="isEditItem"
      @editItem="editItem"
      :isLoading="isLoading"
      :disabled="disabled"
      :options="options"
      :disabledUserDropdown="disabledUserDropdown"
      :countryCodeButtonId="countryCodeButtonId"
      :phoneNumberFieldId="phoneNumberFieldId"
      keyValue="customerPhoneNumber"
      keyName="customerPhoneNumber"
      placeholder="Contoh: 8123456789012"
      class="mt-2"
    />
  </div>
</template>
  
  <script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import SelectGroupV2 from "@/app/ui/components/select-group-v2/index.vue";
import { countries } from "@/app/infrastructures/misc/BulkData";
import maxLengthPhoneNumber from "@/app/infrastructures/misc/common-library/MaxLengthPhoneNumber";
import { nationalPrefixExist } from "@/app/ui/views/shipment/booking/booking-utils";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { CustomerBookingV3 } from "@/domain/entities/CreateBookingV3";

class Props {
  options = prop<any[]>({
    default: [],
    type: Array
  });
  phone = prop<string>({
    default: "",
    type: String
  });
  code = prop<string>({
    default: "",
    type: String
  });
  error = prop<any>({
    default: {},
    type: Object
  });
  disabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  disabledUserDropdown = prop<boolean>({
    default: false,
    type: Boolean
  });
  column = prop<string>({
    default: "",
    type: String
  });
  customErrorMandatory = prop<string>({
    default: "",
    type: String
  });
  isLoading = prop<boolean>({
    default: false,
    type: Boolean
  });
  keyName = prop<string>({
    default: "name",
    type: String
  });
  phoneNumberFieldId = prop<string>({
    default: ""
  });
  countryCodeButtonId = prop<string>({
    default: ""
  });
  isBookingV3 = prop<boolean>({
    default: false
  });
}

@Options({
  emits: [
    "setErrorPhone",
    "setPhone",
    "setErrorPhoneCode",
    "setPhoneCode",
    "checkFocus",
    "setErrorCharMinimal",
    "update:code",
    "changePhoneNumber",
    "editItem",
    "selectItem"
  ],
  components: {
    SelectGroupV2
  },
  watch: {
    "countryCode": function() {
      this.$emit("setPhoneCode", this.countryCode);
      this.$emit("update:code", this.countryCode);
    },
    "selectedCustomer": function() {
      this.$emit("selectItem", this.selectedCustomer);
    },
    phone: function() {
      this.validatePhone(this.phone);
    }
  }
})
export default class SelectPhoneCountry extends Vue.with(Props) {
  countryFiltered = countries;
  selectedCustomer: any = {
    customerAddress: "",
    customerId: 0,
    customerName: "",
    customerPhoneNumber: ""
  };

  get countryCode() {
    return this.code;
  }

  get allCountry() {
    return this.countryFiltered;
  }

  set allCountry(data: Array<any>) {
    this.countryFiltered = data;
  }

  foundDataPhoneCode(value: string) {
    this.allCountry = countries.filter((item: any) => {
      return Object.keys(item).some((key) =>
        item[key].toLowerCase().includes(value.toLowerCase())
      );
    });
  }

  setValueCountry(item: any) {
    if (item) {
      this.$emit("setErrorPhoneCode", false);
      this.$emit("setPhoneCode", item.code);
      this.$emit("checkFocus");
      this.validatePhone(this.phone, item.code);
    }
  }

  onFilterCountry(value: string) {
    this.foundDataPhoneCode(value);
    this.checkErrorPhoneCode(value);
  }

  checkErrorPhoneCode(value: string) {
    const codeExist = countries.find((item: any) => item.code === value);

    if (!codeExist) {
      this.$emit("setErrorPhoneCode", true);
    } else {
      this.$emit("setErrorPhoneCode", false);
    }

    this.$emit("setPhoneCode", this.code);
  }

  maxLengthPhoneNumber(phone: string) {
    return maxLengthPhoneNumber(phone);
  }

  formatNumber(value: string) {
    const prefix = this.code === "+62" ? /^62|^0|[\D]+/g : /[\D]+/g;
    return value.replace(prefix, "");
  }

  selectItem(item: any) {
    this.$emit("selectItem", item);
  }

  validatePhone(value: string, code = "") {
    const codePrefix = code !== "" ? code : this.code;
    this.$emit("checkFocus");
    const nationalPrefix = nationalPrefixExist(codePrefix);
    let newValue = this.indonesianPhone(value, codePrefix);
    if (newValue.startsWith(nationalPrefix)) {
      newValue = newValue.slice(nationalPrefix.length);
    }
    const phoneArray = newValue.split("");
    if (this.detectPhoneNumber(phoneArray) && phoneArray.length > 14) {
      const newPhone = newValue.slice(0, -1);
      this.$emit("setPhone", newPhone, codePrefix);
    } else {
      this.$emit("setPhone", newValue, codePrefix);
    }

    this.$emit("setErrorPhone", newValue);
    this.setErrorMinimalChar(newValue);
  }

  editItem(item: any) {
    if (this.isBookingV3) return this.onEditOption(item);
    this.$emit('editItem', item);
  }

  detectPhoneNumber(phoneArray: Array<string>) {
    return phoneArray.find(
      () => phoneArray[0] === "0" && phoneArray[1] === "8"
    );
  }

  pasteText() {
    let newValue;
    const nationalPrefix = nationalPrefixExist(this.code);
    newValue = this.indonesianPhone(this.phone, this.code);
    if (newValue.startsWith(nationalPrefix)) {
      newValue = newValue.slice(nationalPrefix.length);
    }

    this.$emit("setPhone", newValue);
    this.setErrorMinimalChar(newValue);
  }

  setErrorMinimalChar(newValue: string) {
    if (newValue.length < 5) {
      this.$emit("setErrorCharMinimal", true);
    } else {
      this.$emit("setErrorCharMinimal", false);
    }
  }

  indonesianPhone(phone: string, code: string) {
    let newPhone = phone;
    if (phone.slice(0, 2) === "62" && code === "+62") {
      newPhone = phone.slice(2);
    }
    return newPhone;
  }

  get isNonForeignAccount() {
    return !AccountController.accountData.accountIsForeign;
  }
  get isEditItem() {
    if (this.isBookingV3)
      return !AccountController.accountData.isInternalAccount;
    return true;
  }
  onEditOption(item: CustomerBookingV3) {
    window.open(`/management-customer/edit?id=${item.customerId}`, "_blank");
  }
}
</script>