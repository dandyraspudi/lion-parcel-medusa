<template>
  <div class="relative">
    <Card rounded="xl" class="flex flex-col p-6" :isShadow="false">
      <div class="flex flex-row gap-2 items-center pb-1">
        <Icons name="icon-detail-sender" />
        <Title :label="$t('revamp.booking.detailRecipient')" :fontSize="20" />
      </div>
      <div class="flex flex-row gap-6 justify-between mt-4">
        <div class="flex flex-col gap-1 w-full">
          <DataWrapper
            :label="$t('bookingShipment.column.recipientPhoneNumber')"
            id="repair-recipient-phone"
          >
            <SelectPhoneCountryV2
              column="Penerima"
              :error="phoneNumberError"
              :phone="modelValue.phoneReceiver"
              :code="modelValue.phoneCodeReceiver"
              :isLoading="isLoadingCustomer"
              :options="receivers"
              keyName="customerPhoneNumber"
              @setPhone="setPhoneReceiver"
              @setPhoneCode="setPhoneCodeReceiver"
              @setErrorPhoneCode="setErrorPhoneCodeReceiver"
              @editItem="editItem"
              @selectItem="onChooseReceivers"
            />
          </DataWrapper>
          <div
            v-show="
              phoneNumberError.success &&
                phoneNumberError.message &&
                accountIsNonForeign
            "
            class="flex gap-x-2 pl-1 py-2 text-14px text-green-lp-400"
          >
            <img
              src="@/app/ui/assets/svg/check-circle.svg"
              class="w-4.5 max-w-none"
              alt="exclamation-triangle-red"
            />
            {{ phoneNumberError.message }}
          </div>
        </div>
        <DataWrapper
          :label="$t('bookingShipment.column.recipientName')"
          class="w-full"
          id="repair-recipient-name"
        >
          <!-- errorMandatory[4] adalah errorMessageName -->
          <!-- errorMandatory[4] ? $t('bookingShipment.error.recipientName') -->
          <SelectCustomerV2
            column="Pengirim"
            :placeholder="$t('bookingShipment.placeholder.recipientName')"
            :error="error.receiver || false || errorMessageNameLocal !== '' && errorRepair.receiverName"
            v-model:customerName="modelValue.receiver"
            :isLoading="isLoadingCustomer"
            :options="receivers"
            :errorCaption="
              errorMessageNameLocal !== ''
                ? errorMessageNameLocal
                : errorMessageName
            "
            keyName="customerPhoneNumber"
            @change="
              value => {
                validateReceiverName(value);
                fetchCustomer(value);
              }
            "
            @focus="
              () => {
                $emit('setFieldIndex', 4);
                validateReceiverName(modelValue.receiver);
              }
            "
            @editItem="editItem"
            @selectItem="onChooseReceivers"
          />
        </DataWrapper>
      </div>
      <div class="flex flex-row gap-6 justify-between mt-4">
        <!-- CAPTION -->
        <!-- errorMandatory[8] adalah errorMessageAddress -->
        <DataWrapper
          :label="$t('bookingShipment.column.recipientAddress')"
          class="w-full"
          id="repair-recipient-address"
        >
          <lp-input
            type="textarea"
            v-model="modelValue.addressReceiver"
            :error="
              isShipperAndConsigneeAddressIdentical || error.addressReceiver || errorMessageAddressLocal !== '' && errorRepair.receiverAddress
            "
            :error-caption="
              errorMessageAddressLocal !== ''
                ? errorMessageAddressLocal
                : errorMessageAddress
                ? $t('bookingShipment.error.recipientAddress')
                : this.$t('bookingShipment.error.sameOriginDestination')
            "
            :preventEnterTextArea="true"
            :format="replaceNewLine"
            :placeholder="$t('bookingShipment.placeholder.recipientAddress')"
            :maxLength="maxAddressLength"
            :showMaxLength="true"
            textAreaRows="1"
            @focus="$emit('setFieldIndex', 8)"
            @change="validateAddressRecipient"
          />
        </DataWrapper>
      </div>
      <div class="flex flex-row gap-6 justify-between mt-4">
        <DataWrapper
          :label="$t('bookingShipment.column.districtDestinationCity')"
          class="w-full"
          id="repair-recipient-district"
        >
          <SelectSearch
            class="mt-1.5"
            @filter="search => $emit('fetchDestinationCity', search)"
            :isLoading="isLoadingDestinationCity"
            :options="destinationCityList"
            keyName="name"
            keyValue="id"
            :placeholder="
              $t('bookingShipment.placeholder.districtDestinationCity')
            "
            v-model="modelValue.destinationCity"
            :isShowErrorIndicator="showErrorDistrict || errorRepair.destinationDistrictName"
            @focus="onFocusDestinationCity"
            :isShowErrorMessage="isShowErrorAddress"
            :errorCaption="errorMessageDestinationCity || errorMessageDestinationDistrict"
            @change="onChangeDistrict"
          />
          <div
            v-if="modelValue.destinationCity?.status === 'INACTIVE'"
            class="text-red-lp-100 text-12px xxl:text-14px mt-1"
          >
            {{ this.$t("bookingShipment.error.inactiveCity") }}
          </div>
          <div
            v-if="checkVendorDestinationDistrict()"
            class="
              flex flex-row
              items-start
              rounded
              bg-gray-lp-200
              text-gray-lp-800 text-12px
              xxl:text-14px
              p-4
              space-x-2
              mt-2
            "
          >
            <img src="@/app/ui/assets/svg/info-red.svg" alt="info red" />
            <div>Untuk tujuan yang dipilih maksimal 1 koli</div>
          </div>
        </DataWrapper>
        <DataWrapper
          :label="$t('bookingShipment.column.postalCode')"
          class="w-full"
          id="repair-recipient-postal"
        >
          <SelectSearch
            :serverSide="false"
            @focus="$emit('setFieldIndex', 10.5)"
            @filter="setPostalCodeDestination"
            :placeholder="$t('bookingShipment.placeholder.postalCode')"
            class="mt-2"
            keyName="name"
            keyValue="name"
            :options="postalCodeDestinationOptions"
            v-model="modelValue.postalCodeDestination"
            :isShowErrorIndicator="
              currentFieldIndex > 10.5 && !modelValue.postalCodeDestination || errorRepair.destinationPostalCode
            "
            :errorCaption="
              currentFieldIndex > 10.5 && !modelValue.postalCodeDestination
                ? $t('bookingShipment.error.postalCode')
                : errorRepair.destinationPostalCode
                ? errorRepair.destinationPostalCodeCaption
                : ''
            "
            @change="onChangeZipCode"
            @update:modelValue="updatePostalCode"
          />
        </DataWrapper>
      </div>
      <div class="flex flex-row gap-6 justify-between mt-4">
        <div class="w-1/2 flex flex-col">
          <div id="repair-recipient-address-type'" class="flex flex-row">
            <label
              v-for="(item, index) in listAddressType"
              :key="index"
              :class="
                (currentFieldIndex > 10.8 && !addressTypeValue) ||
                isErrorSelectAddressType
                  ? 'radioCustomError'
                  : 'radioCustom'
              "
              class="relative block overflow-hidden"
            >
              <input
                type="radio"
                :value="addressTypeValue"
                :checked="modelValue.addressReceiverType === item.value"
                :id="item"
                @change="onSelectAddressType(item.name, item.value)"
                name="radio-input"
                class="w-full whitespace-no-wrap my-2 z-10 absolute"
              />
              <div class="flex flex-row">
                <Icons
                  :name="item.name === 'Rumah' ? 'home-type' : 'office'"
                  class="cursor-pointer ml-2 h-6"
                />
                <span class="mx-2">
                  {{ item.name }}
                </span>
              </div>
            </label>
          </div>
          <div
            v-show="
              (currentFieldIndex > 10.8 && !addressTypeValue) ||
                isErrorSelectAddressType
            "
            class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2"
          >
            <img
              src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
              class="w-4.5 max-w-none"
              alt="exclamation-triangle-red"
            />
            {{ $t("bookingShipment.error.addressType") }}
          </div>
        </div>
      </div>
      <div class="flex flex-row gap-6 justify-between mt-4">
        <div class="w-1/2 mr-4">
          <div class="p-field-checkbox mt-3">
            <Checkbox
              id="recipient"
              v-model="modelValue.isSaveRecipient"
              :binary="true"
              @focus="onSaveCustomer($event, modelValue)"
              :disabled="disableSaveReceiver"
            />
            <label
              class="ml-2.5"
              for="recipient"
              :style="`${disableSaveReceiver ? `color:#9e9e9e` : ''}`"
              >Simpan detail penerima</label
            >
          </div>
        </div>
      </div>
    </Card>
    <EditCustomerForm
      v-if="isOpenUpload"
      v-model:isShown="isOpenUpload"
      :customer="selectedCustomer"
      @onEditSuccess="onChooseReceivers"
      type="receiver"
    />
  </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, prop, Vue } from "vue-class-component";
import removeNewLineWhitespace from "@/app/infrastructures/misc/common-library/RemoveNewLineWhitespace";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import SelectPhoneCountryV2 from "./select-phone-country-v2.vue";
import Checkbox from "primevue/checkbox";
import { ErrorPhoneNumber, ValidateInputPhoneNumber } from "@/app/infrastructures/misc/common-library/ValidateInputPhoneNumber";
import EditCustomerForm from "./edit-customer/edit-customer-form.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import debounce from "lodash/debounce";
import { codePhoneCountry } from "@/app/ui/views/shipment/booking/booking-utils";
import SelectCustomerV2 from "@/app/ui/views/shipment/booking/create-booking-v2/components/select-customer-v2.vue";
import { OptionsClass } from "@/domain/entities/MainApp";
import { DetailClientManagement } from "@/domain/entities/ClientManagement";

class Props {
  modelValue = prop<any>({
    required: true
  });
  accountIsNonForeign = prop<boolean>({
    default: false,
    type: Boolean
  });

  disableSaveReceiver = prop<boolean>({
    default: false,
    type: Boolean
  });

  error = prop<any>({
    required: true
  });

  errorRepair = prop<any>({
    required: true,
  });

  errorMessageName = prop<string>({
    required: true
  });

  errorMessageAddress = prop<string>({
    required: true
  });

  errorMessageDestinationCity = prop<string>({
    required: true
  });

  isClientDO = prop<boolean>({
    default: false,
    type: Boolean
  });

  isDO = prop<boolean>({
    default: false,
    type: Boolean
  });

  listKGs = prop<any>({
    default: [],
    type: Array
  });

  showErrorDistrict = prop<boolean>({
    default: false,
    type: Boolean
  });

  currentFieldIndex = prop<number>({
    required: true
  });

  postalCodeDestinationOptions = prop<any>({
    required: true
  });

  allowShowZipCode = prop<boolean>({
    default: false,
    type: Boolean
  });

  formType = prop<string>({
    required: true
  });

  detailClientManagement = prop<DetailClientManagement>({
    default: new DetailClientManagement(),
    required: false
  });
  destinationCityList = prop<any[]>({
    default: () => [],
    required: true
  })
}

@Options({
  emits: ["setFieldIndex", "onChangeDistrict", "onSearchZipCode"],
  components: {
    SelectPhoneCountryV2,
    Checkbox,
    EditCustomerForm,
    SelectCustomerV2
  }
})
export default class SectionRecipientDetail extends Vue.with(Props) {
  isOpenUpload = false;
  isShowErrorAddress = false;
  originCityList: Array<any> = [];

  phoneNumberError = {
    success: false,
    error: false,
    message: ""
  };

  selectedCustomer: any = {
    customerAddress: "",
    customerId: 0,
    customerName: "",
    customerPhoneNumber: "",
    customerDistrictId: 0,
    customerDistrictName: "",
    customerZipCode: "",
    customerAddressType: ""
  };

  errorMessageAddressLocal = "";
  errorMessageNameLocal = "";
  errorMessageDestinationDistrict = "";

  errorEmbargo = {
    originCity: false,
    destinationCity: false,
    productType: false,
    comodity: false,
    weightStatus: false,
    lengthStatus: false
  };

  mounted(): void {
    this.phoneNumberError.error = this.errorRepair.receiverPhone;
    this.phoneNumberError.message = this.errorRepair.receiverPhoneCaption;
    this.errorMessageNameLocal = this.errorRepair.receiverNameCaption;
    this.errorMessageAddressLocal = this.errorRepair.receiverAddressCaption;
    this.isShowErrorAddress = this.errorRepair.destinationDistrictName;
    this.errorMessageDestinationDistrict = this.errorRepair.destinationDistrictNameCaption;

    this.validateAddressRecipient(this.modelValue.addressReceiver);
    this.validateReceiverName(this.modelValue.receiver);
    this.validatePhoneRecipient(this.modelValue.phoneReceiver);
  }

  get isFormBookClient() {
    return this.formType === "client";
  }

  get maxAddressLength() {
    return FlagsMedusa.config_max_address.getValue();
  }

  // FUNCTIONS

  showForm() {
    this.isOpenUpload = true;
  }

  onSaveCustomer = debounce((event: any, data) => {
    if (!event.target.checked) {
      return;
    }
    if (data.receiver && data.phoneReceiver && data.phoneCodeReceiver) {
      BookingController.addCustomer({
        name:
          typeof data.receiver === "object"
            ? data.receiver.customerName
            : data.receiver,
        phone: `${data.phoneCodeReceiver.substring(1)}${data.phoneReceiver}`,
        address: data.addressReceiver
      });
    }
  }, 1000);

  validateReceiverName(value: string) {
    const min3Chars = value.length < 3;
    const empty = value === "";
    this.errorMessageNameLocal = "";
    if (min3Chars) {
      this.errorMessageNameLocal = "Nama penerima minimum 3 karakter.";
    }
    if (empty) {
      this.errorMessageNameLocal = "Nama penerima wajib diisi.";
    }
    const recieverError = min3Chars || empty;
    this.error.receiver = recieverError;
    this.$emit("update:error", { ...this.error, receiver: recieverError });
  }

  validateAddressRecipient(value: string) {
    const min3Chars = value.length < 3;
    const empty = value === "";
    this.errorMessageAddressLocal = "";
    if (min3Chars) {
      this.errorMessageAddressLocal = "Alamat penerima minimum 3 karakter.";
    }
    if (empty) {
      this.errorMessageAddressLocal = "Alamat penerima wajib diisi.";
    }
    const recieverError = min3Chars || empty;
    this.error.addressReceiver = recieverError;
    this.$emit("update:error", {
      ...this.error,
      addressReceiver: recieverError
    });
  }

  replaceNewLine(value: string) {
    const removedNewLineAddress = removeNewLineWhitespace(value, " ");
    this.modelValue.addressReceiver = removedNewLineAddress;
    this.$emit("update:modelValue", { ...this.modelValue });
    return removedNewLineAddress;
  }

  setPhoneReceiver(val: string, code = "") {
    let selectedPhoneCode = "";
    if (
      this.modelValue.phoneCodeReceiver !== null &&
      this.modelValue.phoneCodeReceiver !== ""
    ) {
      selectedPhoneCode = this.modelValue.phoneCodeReceiver.substring(1);
      const phoneNumberWithCode = `${selectedPhoneCode}${val}`;
      this.phoneNumberError = ValidateInputPhoneNumber(phoneNumberWithCode);
    } else {
      this.phoneNumberError = new ErrorPhoneNumber({
        error: true,
        message: "Nomor telepon tidak valid, mohon ulangi kembali"
      });
    }
    this.setErrorPhoneCodeReceiver(this.phoneNumberError.error);
    this.modelValue.phoneReceiver = val;
    this.$emit("update:modelValue", { ...this.modelValue });
    this.fetchCustomer(val, code);
  }

  setPhoneCodeReceiver(val: string) {
    this.modelValue.phoneCodeReceiver = val;
    const selectedPhoneCode = val.substring(1);
    const phoneNumberWithCode = `${selectedPhoneCode}${this.modelValue.phoneReceiver}`;
    this.phoneNumberError = ValidateInputPhoneNumber(phoneNumberWithCode);
    this.$emit("update:modelValue", { ...this.modelValue });
  }

  setErrorPhoneCodeReceiver(status: boolean) {
    this.error.phoneCodeReceiver = status;
    this.$emit("update:error", { ...this.error, phoneCodeReceiver: status });
  }

  get isShipperAndConsigneeAddressIdentical() {
    if (
      this.modelValue.addressSender === "" ||
      this.modelValue.addressReceiver === ""
    ) {
      return false;
    }
    return (
      String(this.modelValue.addressSender).toLowerCase() ===
      String(this.modelValue.addressReceiver).toLowerCase()
    );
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
      accountTypeDetail: AccountController.accountData.account_type_detail
    };
  }

  filterDistrict(response: any) {
    return response
      .filter((key: any) => key.status.toLowerCase() === "active")
      .map((e: any) => ({
        id: e.id,
        name: `${e.name}, ${e.cityName}`,
        code: `${e.code}`,
        cityId: e.cityId,
        cityCode: `${e.cityCode}`,
        status: e.status,
        type: e.type,
        vendor_code: e.vendorCode,
        isCod: e.isCod,
        isFtz: e.isFtz,
        originZipCode: e.originZipCode
      }));
  }

  onChooseReceivers(item: any, isChoosen = true) {
    if (!item) {
      return false;
    }
    this.fetchDistrictId(item.customerDistrictId).then((res: any) => {
      item = {
        ...item,
        customerPhoneCode: codePhoneCountry(item.customerPhoneNumber).code,
        customerPhoneNumber: codePhoneCountry(item.customerPhoneNumber).number,
        customerDistrictId: item.customerDistrictId > 0 ? res : "",
        customerAddressType: this.mapAddressType(item.customerAddressType)
      };

      BookingController.setDataReceiver(item);
      const destinationValue = {
        cityCode: res.cityCode,
        code: res.code,
        id: res.id,
        isCod: res.isCod,
        name: res.name,
        originZipCode: item.customerZipCode,
        status: res.status,
        vendor_code: res.vendorCode
      };
      this.modelValue.destinationCity = destinationValue;
      this.modelValue.postalCodeDestination = new OptionsClass({
        name: item.customerZipCode,
        value: item.customerZipCode
      });
      this.onChangeDistrict("district");
      this.modelValue.addressReceiverType = item.customerAddressType;
      this.$emit("update:modelValue", { ...this.modelValue });
      this.isShowErrorAddress = true;
    });
    this.error.phoneCharMinimalReceiver =
      item.customerPhoneNumber.length < 5 && isChoosen;

    this.validatePhoneRecipient(item.customerPhoneNumber);
    this.validateReceiverName(item.customerName);
    this.setErrorPhoneCodeReceiver(this.phoneNumberError.error);
    this.validateAddressRecipient(item.customerAddress);
  }

  validatePhoneRecipient(value: string) {
    if (!value) {
      return;
    }
    const phoneArray = value.split("");
    if (this.detectPhoneNumber(phoneArray) && phoneArray.length > 14) {
      const newPhone = value.slice(0, -1);
      BookingController.setPhoneReceiver(newPhone);
    } else {
      BookingController.setPhoneReceiver(value);
    }
  }

  detectPhoneNumber(phoneArray: Array<string>) {
    return phoneArray.find(
      () => phoneArray[0] === "0" && phoneArray[1] === "8"
    );
  }

  setNameCustomer(search: string, type: string) {
    if (type === "senders") {
      BookingController.setNameSender(search); // set payload even if not choosing
    }
    if (type === "receivers") {
      BookingController.setNameReceiver(search); // set payload even if not choosing
    }
    if (search.length === 0) {
      return;
    }
    this.fetchCustomer(search);
  }

  fetchCustomer(search: string, code = "") {
    if (search.length > 2) {
      if (this.isFormBookClient) {
        if (this.detailClientManagement.clientPhone !== "")
          this.fetchBySearch(
            search,
            code,
            this.detailClientManagement.id,
            "client"
          );
      } else {
        this.fetchBySearch(search, code);
      }
    }
  }

  fetchBySearch = debounce(
    (search: string, code = "", refId?: number, refType?: string) => {
      BookingController.getCustomerList({
        search: code.substring(1) + search,
        cache: true,
        refId: refId,
        refType: refType,
        isSender: false
      });
    },
    1000
  );

  get isLoadingCustomer() {
    return BookingController.isLoadingCustomer;
  }

  get receivers() {
    return this.getPhoneNumbers;
  }

  get getPhoneNumbers() {
    const list = BookingController.recipientCustomerList.data;
    if (this.isFormBookClient && this.detailClientManagement.clientPhone == "")
      return [];
    if (list.length !== 0) {
      return BookingController.recipientCustomerList.data.map(item => {
        return {
          ...item,
          customerPhoneNumber: `${item.customerPhoneNumber}`
        };
      });
    } else {
      return list;
    }
  }

  onFocusDestinationCity(search = "") {
    if (!this.destinationCityList.length || !this.modelValue.destinationCity) {
      LocationController.setLoadingDistrict(true);
      this.$emit("fetchDestinationCity", search)
    }
    this.$emit("setFieldIndex", 10);
  }

  get districtType() {
    let destinationType = "";
    if (this.getAccount.accountType === "client") {
      if (this.isDO || this.isClientDO) {
        destinationType = "within-city,forward-area";
      }
    }

    return destinationType;
  }

  get isLoadingDestinationCity() {
    return LocationController.isLoadingDistrict;
  }

  get errorDestinationCity() {
    return BookingController.errorDestination;
  }

  async onChangeDistrict(type: string) {
    if (type !== "zipcode") {
      BookingController.setPostalCodeDestination("");
    }
    this.errorRepair.destinationDistrictName = false;
    this.errorRepair.destinationPostalCode = false;
    this.$emit("onChangeDistrict", type);
  }

  get isVendorNinjaDestination() {
    return BookingController.isVendorNinjaDestination;
  }

  setIsVendorNinjaDestination(val: boolean) {
    BookingController.setIsVendorNinjaDestination(val);
  }

  checkVendorDestinationDistrict() {
    const clientType = this.vendorTypeForDestinationDistrict;
    const vendorCode = this.vendorCodeForDestinationDistrict;

    if (clientType && vendorCode) {
      if (this.listKGs.length >= 1) {
        this.setIsVendorNinjaDestination(true);
      }
    } else {
      this.setIsVendorNinjaDestination(false);
    }

    return this.isVendorNinjaDestination;
  }

  get vendorTypeForDestinationDistrict() {
    return (
      this.modelValue.destinationCity?.type?.toLowerCase() === "vendor" ||
      this.modelValue.destinationCity?.type?.toLowerCase() === "vendor_lanjutan"
    );
  }

  get vendorCodeForDestinationDistrict() {
    return (
      this.modelValue.destinationCity?.vendor_code?.toLowerCase() === "ninja" ||
      this.modelValue.destinationCity?.vendor_code?.toLowerCase() === "nx" ||
      this.modelValue.destinationCity?.vendor_code?.toLowerCase() === "pi"
    );
  }

  // address type types
  get listAddressType() {
    const defaultChoices: any = [
      {
        name: this.$t("bookingShipment.column.office"),
        value: "office"
      },
      {
        name: this.$t("bookingShipment.column.home"),
        value: "home"
      }
    ];

    return defaultChoices;
  }

  get addressTypeValue() {
    return this.modelValue.addressReceiverType;
  }

  isErrorSelectAddressType = false;
  onSelectAddressType(name: string, value: string) {
    this.modelValue.addressReceiverType = value;
    if (!value) {
      this.isErrorSelectAddressType = true;
    } else {
      this.isErrorSelectAddressType = false;
    }
  }

  setPostalCodeDestination = debounce(async (search: string, self = this) => {
    if (search) {
      BookingController.setPostalCodeDestination({
        id: search,
        name: search
      });
    }
    if (!this.modelValue.destinationCity?.originZipCode) {
      const response = await LocationController.getZipCodeList({
        search: search,
        page: 1,
        limit: 10
      });
      const zipCode = response.zipCodeData.map((item: any) => {
        return {
          id: item.id,
          name: item.originZipCode + " - " + item.name + ", " + item.cityName,
          districtName: item.name,
          cityName: item.cityName,
          status: item.status,
          code: item.code,
          cityCode: item.cityCode,
          vendorCode: item.vendorCode,
          type: item.type,
          isCod: item.isCod,
          postalCode: item.originZipCode,
          originZipCode: item.originZipCode
        };
      });

      self.$emit("onSearchZipCode", zipCode);
    }
  }, 250);

  get _eligibleAutofillDistrict() {
    return (
      !this.modelValue.destinationCity?.originZipCode &&
      this.modelValue.postalCodeDestination
    );
  }

  onChangeZipCode(value: any) {
    this.errorRepair.destinationPostalCode = false;
    if (this._eligibleAutofillDistrict || value.name?.includes("-")) {
      const disctrictName =
        this.modelValue.postalCodeDestination.districtName +
        ", " +
        this.modelValue.postalCodeDestination.cityName;
      const destinationCity = {
        id: this.modelValue.postalCodeDestination.id,
        name: disctrictName,
        status: this.modelValue.postalCodeDestination.status,
        code: this.modelValue.postalCodeDestination.code,
        cityCode: this.modelValue.postalCodeDestination.cityCode,
        vendorCode: this.modelValue.postalCodeDestination.vendorCode,
        type: this.modelValue.postalCodeDestination.type,
        isCod: this.modelValue.postalCodeDestination.isCod,
        postalCode: value.postalCode,
        originZipCode: value.originZipCode
      };
      this.modelValue.destinationCity = destinationCity;

      this.$emit("update:modelValue", { ...this.modelValue });
      BookingController.setDestinationCity(destinationCity);
      this.onChangeDistrict("zipcode");
      this.isShowErrorAddress = true;
    }
  }

  updatePostalCode(value: any) {
    if (value === "") {
      BookingController.setDestinationCity("");
    }
  }

  async fetchDistrictId(search: number) {
    if (search) {
      const responseDistrictData = await LocationController.getDetailDistrict({
        id: search,
        notSaveDetail: true
      });
      const disctrictName =
        responseDistrictData.name + ", " + responseDistrictData.cityName;
      const postalCode = BookingController.manualBooking.postalCodeDestination?.postalCode || responseDistrictData.originZipCode;
      const res = {
        cityId: responseDistrictData.cityId,
        id: search,
        name: disctrictName,
        status: responseDistrictData.status,
        code: responseDistrictData.code,
        cityCode: responseDistrictData.cityCode,
        vendorCode: responseDistrictData.vendorCode,
        type: responseDistrictData.type,
        isCod: responseDistrictData.isCod,
        countryCode: responseDistrictData.countryCode,
        countryName: responseDistrictData.countryName,
        postalCode: postalCode,
        vendor_code: responseDistrictData.vendor_code || responseDistrictData.vendorCode
      } as any;

      this.modelValue.destinationCity = res;

      return res;
    }
  }

  private mapAddressType(addressType: string): string {
    if (addressType === "rumah") {
      return "home";
    } else if (addressType === "kantor") {
      return "office";
    } else {
      return "home";
    }
  }

  editItem(item: any) {
    this.selectedCustomer = item;
    this.showForm();
  }
}
</script>
<style>
.radioCustom input[type="radio"] ~ div {
  position: relative;
  height: 33px;
  width: 88px;
  border-radius: 4px;
  margin: 5px;
  float: left;
  color: #78787a;
  border: 1px solid #d4d5d8;
  box-sizing: border-box;
  cursor: pointer;
}

.radioCustomError input[type="radio"] ~ div {
  position: relative;
  height: 33px;
  width: 88px;
  border-radius: 4px;
  margin: 5px;
  float: left;
  color: #78787a;
  border: 1px solid #b82025;
  box-sizing: border-box;
  cursor: pointer;
}

.radioCustom div {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  line-height: 25px;
  transition: 0.5s ease;
}

.radioCustom input {
  position: absolute;
  top: -100px;
  left: 0;
  width: 140px;
  height: 100px;
  opacity: 0;
  cursor: pointer;
}

.radioCustomError div {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  line-height: 25px;
  transition: 0.5s ease;
}

.radioCustomError input {
  position: absolute;
  top: -100px;
  left: 0;
  width: 140px;
  height: 100px;
  opacity: 0;
  cursor: pointer;
}

.radioCustom input[type="radio"]:checked ~ div {
  background-color: #f8e9e9;
  border: 1px solid #b82025;
  border-radius: 4px;
  color: #b82025;
}
</style>
