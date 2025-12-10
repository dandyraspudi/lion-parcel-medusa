<template>
  <div class="relative">
    <Card rounded="xl" class="flex flex-col p-6" :isShadow="false">
      <div class="flex flex-row gap-2 items-center pb-1">
        <Icons name="icon-detail-sender" />
        <Title label="Detail pengirim" :fontSize="20" />
      </div>
      <div class="flex flex-row gap-6 justify-between mt-4">
        <div class="flex flex-col gap-1 w-full">
          <DataWrapper :label="$t('bookingShipment.column.shipperPhoneNumber')">
            <SelectPhoneCountryV2
              column="Pengirim"
              :error="phoneNumberError"
              :phone="modelValue.sttSenderPhone"
              :code="modelValue.sttSenderPhoneCode"
              :flag="manualBooking.sttSenderPhoneFlag"
              :isLoading="isLoadingCustomer"
              :options="senders"
              keyName="customerPhoneNumber"
              countryCodeButtonId="button_country_code_sender_booking"
              phoneNumberFieldId="field_phone_number_booking"
              @setPhone="setPhoneSender"
              @setPhoneCode="setPhoneCodeSender"
              @setPhoneFlag="setPhoneFlagSender"
              @setErrorPhoneCode="setErrorPhoneCodeSender"
              @editItem="editItem"
              @checkFocus="checkFocus"
              @selectItem="onChooseSenders"
              :disabled="isDisableDeliverySender"
            />
          </DataWrapper>

          <div
            v-if="error.senderPhoneLimited || errorMessageCodDfodFraudSuspected"
            class="text-red-lp-100 bg-red-lp-50 rounded-md text-sm px-1.5 flex gap-x-1 items-center w-max mt-4"
            style="padding-top: 2px; padding-bottom: 2px;"
          >
            <img
              src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
              class="w-4.5 max-w-none"
              alt="exclamation-triangle-red"
            />

            <span v-if="error.senderPhoneLimited">
              Nomor telah melebihi
              <span
                class="hover:underline font-semibold cursor-pointer"
                @mouseenter="toggleTooltipHeader($event)"
                @mouseleave="toggleTooltipHeader($event)"
              >
                limit transaksi
              </span>
              COD/DFOD per hari.
              <OverlayPanel ref="opTooltip" appendTo="body">
                <div
                  class="font-normal text-12px text-black-lp-300 font-montserrat py-1 text-center"
                  style="width: 322px"
                >
                  Nomor handphone baru memiliki batas transaksi COD/DFOD per
                  hari sebesar 10 STT (tidak termasuk CNX) atau total tarif STT
                  melebihi Rp300.000
                </div>
              </OverlayPanel>
            </span>
            <span v-if="errorMessageCodDfodFraudSuspected">
              Nomor ini memiliki tingkat retur COD/DFOD yang tinggi.
            </span>
          </div>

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
          :label="$t('bookingShipment.column.shipperName')"
          class="w-full"
        >
          <!-- errorMandatory[3] adalah errorMessageName -->
          <!-- errorMandatory[3] ? $t('bookingShipment.error.senderName') -->
          <SelectCustomerV2
            column="Pengirim"
            :placeholder="$t('bookingShipment.placeholder.shipperName')"
            :error="error.sender || false"
            v-model:customerName="modelValue.sttSenderName"
            :isLoading="isLoadingCustomer"
            :options="senders"
            :errorCaption="
              errorMessageNameLocal !== ''
                ? errorMessageNameLocal
                : errorMessageName
            "
            keyName="customerPhoneNumber"
            @change="
              (value) => {
                validateSenderName(value);
                fetchCustomer(value);
              }
            "
            @focus="
              () => {
                $emit('setFieldIndex', 3);
                validateSenderName(modelValue.sttSenderName);
              }
            "
            @editItem="editItem"
            @selectItem="onChooseSenders"
            :disabled="isDisableDeliverySender"
            :disableBackground="isDisableDeliverySender"
          />
        </DataWrapper>
      </div>
      <div class="flex flex-row gap-6 justify-between mt-4">
        <!-- CAPTION -->
        <!-- errorMandatory[7] adalah errorMessageAddress -->
        <DataWrapper
          :label="$t('bookingShipment.column.shipperAddress')"
          class="w-full"
        >
          <lp-input
            id="field_address_sender_booking"
            type="textarea"
            v-model="modelValue.sttSenderAddress"
            :error="
              isShipperAndConsigneeAddressIdentical || error.addressSender
            "
            :error-caption="
              errorMessageAddressLocal !== ''
                ? errorMessageAddressLocal
                : errorMessageAddress
                ? $t('bookingShipment.error.senderAddress')
                : this.$t('bookingShipment.error.sameOriginDestination')
            "
            :preventEnterTextArea="true"
            :format="replaceNewLine"
            :placeholder="$t('bookingShipment.placeholder.shipperAddress')"
            :maxLength="maxAddressLength"
            :showMaxLength="true"
            textAreaRows="1"
            @focus="$emit('setFieldIndex', 7)"
            @change="
              (res: any) => {
                validateAddressSender(res);
              }
            "
            :disabled="isDisableDeliverySender"
            :disableBackground="isDisableDeliverySender"
          />
        </DataWrapper>
      </div>
      <div class="flex flex-row gap-6 justify-between mt-4">
        <div class="w-1/2 mr-4">
          <div
            class="p-field-checkbox-grey mt-3 text-gray-lp-600 cursor-not-allowed"
          >
            <Checkbox
              id="checkbox_detail_sender_booking"
              v-model="existCustomerSender.existSender"
              :binary="true"
              @focus="onSaveCustomer($event)"
              :disabled="disableSaveSender || isDisableDeliverySender"
            />
            <label class="ml-2.5" for="sender" style="color:#9e9e9e"
              >Simpan detail pengirim</label
            >
          </div>
        </div>
      </div>
      <div class="w-full mt-4">
        <Card
          v-if="
            getAccount.accountType === 'partner' ||
              getAccount.accountType === 'client'
          "
          class="flex flex-row p-3 bg-gray-lp-1000"
          :isShadow="false"
        >
          <Icons name="location-gray" class="text-gray-lp-600 w-5 mr-2" />
          <div class="font-semibold text-gray-lp-600">
            {{ origin.name }} - {{ origin.zipCode }}
          </div>
        </Card>
        <!-- errorMandatory[9] adalah errorMessageDistrict -->
        <SelectSearch
          v-if="getAccount.accountType === 'internal'"
          id="field_district_sender_booking"
          class="mt-2"
          @filter="fetchOriginCity"
          :isLoading="isLoadingOriginCity"
          :options="originCityList"
          keyName="name"
          keyValue="id"
          :placeholder="$t('bookingShipment.placeholder.districtOriginCity')"
          v-model="modelValue.sttOriginAddress"
          @change="
            () => {
              onUpdateEmbargoStatusFail();
            }
          "
          :isShowErrorIndicator="
            errorEmbargo.originCity || errorMessageDistrict
          "
          @focus="onFocusOriginCity"
          :errorCaption="
            errorMessageDistrict ? 'Kecamatan, Kota Asal wajib diisi' : ''
          "
          :isShowErrorMessage="true"
          is-disabled
          disabledBackground
        />
      </div>
    </Card>
    <EditCustomerForm
      v-if="isOpenUpload"
      v-model:isShown="isOpenUpload"
      :customer="selectedCustomer"
      @onEditSuccess="onChooseSenders"
    />
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import removeNewLineWhitespace from "@/app/infrastructures/misc/common-library/RemoveNewLineWhitespace";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import SelectPhoneCountryV2 from "../../create-booking-v2/components/select-phone-country-v2.vue";
import Checkbox from "primevue/checkbox";
import { ValidateInputPhoneNumber } from "@/app/infrastructures/misc/common-library/ValidateInputPhoneNumber";
import EditCustomerForm from "../../create-booking-v2/components/edit-customer/edit-customer-form.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import debounce from "lodash/debounce";
import { codePhoneCountry } from "@/app/ui/views/shipment/booking/booking-utils";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import SelectCustomerV2 from "@/app/ui/views/shipment/booking/create-booking-v2/components/select-customer-v2.vue";
import { CommodityController } from "@/app/ui/controllers/CommodityController";
import { RequestListCommodity } from "@/data/payload/api/CommodityApiRequest";
import { ResponsePhoneChecker } from "@/domain/entities/Booking";

class Props {
  modelValue = prop<any>({
    required: true,
  });
  accountIsNonForeign = prop<boolean>({
    required: true,
  });

  disableSaveSender = prop<boolean>({
    default: false,
    required: true,
  });

  payload = prop<any>({
    required: true,
  });

  error = prop<any>({
    required: true,
  });

  formType = prop<string>({
    required: true,
  });

  errorMessageName = prop<string>({
    required: true,
  });

  errorMessageAddress = prop<string>({
    required: true,
  });

  errorMessageDistrict = prop<string>({
    required: true,
  });
  isDisableDeliverySender = prop<boolean>({
    default: false,
  });
  existCustomerSender = prop<any>({
    default: { existSender: false },
  });
  isDisabledCommodity = prop<boolean>({
    default: false
  });
}

@Options({
  emits: ["setFieldIndex", "loadUpsellingOrigin", "onSet", "checkFocus"],
  components: {
    SelectPhoneCountryV2,
    Checkbox,
    EditCustomerForm,
    SelectCustomerV2
  },
})
export default class SectionSenderDetail extends Vue.with(Props) {
  isOpenUpload = false;
  originCityList: Array<any> = [];

  phoneNumberError = {
    success: false,
    error: false,
    message: "",
  };

  selectedCustomer: any = {
    customerAddress: "",
    customerId: 0,
    customerName: "",
    customerPhoneNumber: "",
  };

  errorMessageAddressLocal = "";
  errorMessageNameLocal = "";

  errorEmbargo = {
    originCity: false,
    destinationCity: false,
    productType: false,
    comodity: false,
    weightStatus: false,
    lengthStatus: false,
  };

  checkFocus() {
    this.$emit("checkFocus");
  }

  mounted(): void {
    this.modelValue.sttSenderPhoneCode = this.accountIsNonForeign
      ? "+62"
      : "+60";
    this.modelValue.phoneFlagSender = this.accountIsNonForeign
      ? "indonesia"
      : "malaysia";
  }

  get maxAddressLength() {
    return FlagsMedusa.config_max_address.getValue();
  }

  get modelValueProps() {
    return this.modelValue;
  }

  // FUNCTIONS

  showForm() {
    this.isOpenUpload = true;
  }

  onSaveCustomer = debounce((event: any) => {
    if (!event.target.checked) {
      return;
    }
    if (
      this.modelValueProps.sender &&
      this.modelValueProps.sttSenderPhone &&
      this.modelValueProps.sttSenderPhoneCode
    ) {
      BookingController.addCustomer({
        name:
          typeof this.modelValueProps.sender === "object"
            ? this.modelValueProps.sender.customerName
            : this.modelValueProps.sender,
        phone: `${this.modelValueProps.sttSenderPhoneCode.substring(1)}${
          this.modelValueProps.sttSenderPhone
        }`,
        address: this.modelValueProps.addressSender,
      });
    }
  }, 1000);

  validateSenderName(value: string) {
    const min3Chars = value.length < 3;
    const empty = value === "";
    this.errorMessageNameLocal = "";
    if (min3Chars) {
      this.errorMessageNameLocal = "Nama pengirim minimum 3 karakter.";
    }
    if (empty) {
      this.errorMessageNameLocal = "Nama pengirim wajib diisi.";
    }
    const senderError = min3Chars || empty;
    this.error.sender = senderError;
    this.$emit("update:error", { ...this.error, sender: senderError });
    if (!senderError){
      this.checkFocus();
    }
  }

  validateAddressSender(value: string) {
    const min3Chars = value.length < 3;
    const empty = value === "";
    this.errorMessageAddressLocal = "";
    if (min3Chars) {
      this.errorMessageAddressLocal = "Alamat pengirim minimum 3 karakter.";
    }
    if (empty) {
      this.errorMessageAddressLocal = "Alamat pengirim wajib diisi.";
    }
    const senderError = min3Chars || empty;
    this.error.addressSender = senderError;
    this.$emit("update:error", { ...this.error, addressSender: senderError });
    if (!senderError) {
      this.checkFocus();
    }
  }

  replaceNewLine(value: string) {
    const removedNewLineAddress = removeNewLineWhitespace(value, " ");
    this.modelValue.addressSender = removedNewLineAddress;
    this.$emit("update:modelValue", { ...this.modelValue });
    return removedNewLineAddress;
  }

  setPhoneSender(val: string, code = "") {
    this.clearError();
    let selectedPhoneCode = "";
    if (
      this.modelValue.sttSenderPhoneCode !== null &&
      this.modelValue.sttSenderPhoneCode !== ""
    ) {
      selectedPhoneCode = this.modelValue.sttSenderPhoneCode.substring(1);
    }

    this.validateChangePhoneSender(selectedPhoneCode);

    this.setErrorPhoneCodeSender(this.phoneNumberError.error);
    this.modelValue.sttSenderPhone = val;
    this.$emit("update:modelValue", { ...this.modelValue });
    this.fetchCustomer(val, code);
  }
  validateChangePhoneSender(phoneCode: string) {
    const phoneNumber = `${this.manualBooking.sttSenderPhoneCode}${this.manualBooking.sttSenderPhone}`;
    this.phoneNumberError = ValidateInputPhoneNumber(phoneNumber);
    if (this.phoneNumberError.success) {
      this.checkFraudNumber(
        `${phoneCode}${this.modelValueProps.sttSenderPhone}`
      );
    }
  }
  setPhoneCodeSender(val: string) {
    this.clearError();
    this.modelValue.sttSenderPhoneCode = val;
    ShipmentBookingController.setSenderPhoneCodeToEdit(val);
    this.$emit("update:modelValue", { ...this.modelValue });
  }

  setErrorPhoneCodeSender(status: boolean) {
    this.error.sttSenderPhoneCode = status;
    this.$emit("update:error", {
      ...this.error,
      sttSenderPhoneCode: status,
      senderPhoneLimited: "",
      senderPhoneIsBlacklist: ""
    });
  }

  setPhoneFlagSender(val: string) {
    ShipmentBookingController.setSenderPhoneFlagToEdit(val);
  }

  get origin() {
    const detail = LocationController.districtDetail;
    return {
      id: detail.id,
      name: `${detail.name}, ${detail.cityName}`,
      code: `${detail.code}`,
      cityCode: `${detail.cityCode}`,
      zipCode: `${detail.originZipCode}`,
    };
  }

  get isShipperAndConsigneeAddressIdentical() {
    if (
      this.modelValue.sttSenderAddress === "" ||
      this.modelValue.sttRecipientAddress === ""
    ) {
      return false;
    }
    return (
      String(this.modelValue.sttSenderAddress).toLowerCase() ===
      String(this.modelValue.sttRecipientAddress).toLowerCase()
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
      accountTypeDetail: AccountController.accountData.account_type_detail,
    };
  }

  get isErrorEmbargo() {
    return BookingController.isErrorEmbargo;
  }

  fetchOriginCity = debounce(async (search: string) => {
    const typeAccuracyAllowed = true;
    const response = await LocationController.getDistrictList({
      search: search,
      status: "",
      page: 1,
      limit: typeAccuracyAllowed ? 50 : 10,
      cache: true,
    });
    this.originCityList = this.filterDistrict(response);
  }, 250);

  get isLoadingOriginCity() {
    return LocationController.isLoadingDistrict;
  }

  filterDistrict(response: any) {
    return response
      .filter((key: any) => key.status.toLowerCase() === "active")
      .map((e: any) => ({
        id: e.id,
        name: `${e.name}, ${e.cityName}`,
        code: `${e.code}`,
        cityCode: `${e.cityCode}`,
        status: e.status,
        type: e.type,
        "vendor_code": e.vendorCode,
        isCod: e.isCod,
        isFtz: e.isFtz,
      }));
  }

  onFocusOriginCity() {
    if (!this.originCityList.length || !this.modelValue.sttOriginAddress) {
      LocationController.setLoadingDistrict(true);
      this.fetchOriginCity("");
    }
    this.$emit("setFieldIndex", 9);
  }

  onUpdateEmbargoStatusFail() {
    if (this.isErrorEmbargo) {
      this.updateStatusErrorEmbargo(false);
    }
  }

  updateStatusErrorEmbargo(status: boolean) {
    this.errorEmbargo.originCity = status;
    this.errorEmbargo.destinationCity = status;
    this.errorEmbargo.productType = status;
    this.errorEmbargo.comodity = status;
    this.errorEmbargo.weightStatus = status;
    this.errorEmbargo.lengthStatus = status;
  }

  pickProductUpselling(val: any) {
    if (val) {
      this.loadUpsellingProductByCondition();
    } else {
      this.resetProductUpselling();
    }
  }

  loadUpsellingProductByCondition() {
    this.loadUpsellingProductForManualBook();
    this.loadUpsellingProductForClientBook();
  }

  loadUpsellingProductForManualBook() {
    if (
      this.isFormBookManual &&
      this.OriginAndDestinationFullfilledForManualBook
    ) {
      this.loadUpsellingProduct();
    }
  }

  loadUpsellingProductForClientBook() {
    if (this.isFormBookClient && this.fullFilledUpsellingProductForClient) {
      this.loadUpsellingProduct();
    }
  }

  get isFormBookManual() {
    return this.formType === "manual";
  }

  get isFormBookClient() {
    return this.formType === "client";
  }

  get OriginAndDestinationFullfilledForManualBook() {
    return this.origin.id && this.modelValue.destinationCity;
  }

  get fullFilledUpsellingProductForClient() {
    return (
      this.originFullfilledForManualBook &&
      this.clientNameAndDestinationFullfilledForManualBook
    );
  }

  get originFullfilledForManualBook() {
    return this.modelValue.sttOriginAddress || this.origin.id;
  }

  get clientNameAndDestinationFullfilledForManualBook() {
    return this.modelValue.clientName && this.modelValue.destinationCity;
  }

  loadUpsellingProduct() {
    this.$emit("loadUpsellingOrigin");
  }

  get clientlientIdForProductUpselling() {
    let accountRefId = 0;
    let accountType = "";

    if (this.isFormBookManual && this.getAccount.accountType === "partner") {
      accountRefId = 0;
      accountType = "pos";
    } else if (
      this.isFormBookClient &&
      this.getAccount.accountType === "partner"
    ) {
      accountRefId = this.modelValue.clientName.id;
      accountType = "client";
    } else if (
      this.isFormBookManual &&
      this.getAccount.accountType === "client"
    ) {
      accountRefId = this.getAccount.accountClientId;
      accountType = "client";
    } else {
      accountRefId = this.modelValue.clientName.id;
      accountType = "client";
    }

    return {
      accountRefId,
      accountType,
    };
  }

  resetProductUpselling() {
    const renderPoster: any = this.$refs.renderPoster;
    renderPoster?.resetAllProduct();
  }

  get manualBooking(): any {
    return ShipmentBookingController.shipmentBookingDetail;
  }

  get isEligibleAutofillCommodity() {
    const isLastStatusBKD =
      ShipmentBookingController.shipmentBookingDetail.sttLastStatus === "BKD" || ShipmentBookingController.shipmentBookingDetail.sttLastStatus === "STT ADJUSTED";
    return isLastStatusBKD && !this.isDisabledCommodity;
  }

  onChooseSenders(item: any, isChoosen = true) {
    if (!item) {
      return false;
    }

    if (item.customerCommodityCode && this.isEligibleAutofillCommodity) {
      CommodityController.getDetailCommodityByCode(
        item.customerCommodityCode
      ).then(commodity => {
        CommodityController.getCommodityList(
          new RequestListCommodity({ commodityStatus: "active" })
        ).then(() => {
          if (commodity.commodity_code) {
            this.manualBooking.sttCommodityName = {
              id: commodity.commodity_id,
              name: this.accountIsNonForeign
                ? commodity.commodity_name
                : commodity.commodity_name_en || " ",
              code: commodity.commodity_code,
              isDangerousGoods: commodity.isDangerousGoods,
              isQuarantine: commodity.isQuarantine,
              status: commodity.commodity_status
            };

            this.$emit("autofillCommodity");
          }
        });
      });
    }

    item = {
      ...item,
      customerPhoneCode: codePhoneCountry(item.customerPhoneNumber).code,
      customerPhoneFlag: codePhoneCountry(item.customerPhoneNumber).flag,
      customerPhoneNumber: codePhoneCountry(item.customerPhoneNumber).number,
    };

    this.manualBooking.sttSenderName = item.customerName;
    this.manualBooking.sttSenderAddress = item.customerAddress;
    this.manualBooking.sttSenderPhoneCode = item.customerPhoneCode;
    this.manualBooking.sttSenderPhoneFlag = item.customerPhoneFlag;
    this.manualBooking.sttSenderPhone = item.customerPhoneNumber;

    this.error.phoneCharMinimalSender =
      item.customerPhoneNumber.length < 5 && isChoosen;

    // if (!isChoosen) {
      this.clearError();
    // }

    this.onValidationSenderPhone(item);
    this.validateSenderName(this.modelValue.sttSenderName);
    this.setErrorPhoneCodeSender(this.phoneNumberError.error);
    this.validateAddressSender(this.manualBooking.sttSenderAddress);
  }
  async onValidationSenderPhone(item: any) {
    this.validatePhoneSender(item.customerPhoneNumber);

    if (!this.error.phoneSender) {
      await this.checkFraudNumber(
        `${item.customerPhoneCode.substring(1)}${item.customerPhoneNumber}`
      );
    }
  }

  clearError() {
    this.phoneNumberError = {
      success: false,
      error: false,
      message: "",
    };
    this.errorMessageCodDfodFraudSuspected = false;
    BookingController.setPhoneCheckerData(new ResponsePhoneChecker());
    this.$emit("update:error", {
      ...this.error,
      senderPhoneLimited: "",
      senderPhoneIsBlacklist: ""
    });
  }

  validatePhoneSender(value: string) {
    const phoneArray = value.split("");
    if (this.detectPhoneNumber(phoneArray) && phoneArray.length > 14) {
      const newPhone = value.slice(0, -1);
      ShipmentBookingController.setSenderPhoneToEdit(newPhone);
    } else {
      ShipmentBookingController.setSenderPhoneToEdit(value);
    }
    this.error.phoneSender = !/^\d+$/.test(value);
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

  fetchCustomer = debounce((search: string, code = "") => {
    if (search.length > 2) {
      BookingController.getCustomerList({
        search: code.substring(1) + search,
        cache: true,
        isSender: true
      });
    }
  }, 1000);

  get isLoadingCustomer() {
    return BookingController.isLoadingCustomer;
  }

  get senders() {
    return this.getPhoneNumbers;
  }

  get getPhoneNumbers() {
    const list = BookingController.senderCustomerList.data;
    if (list.length !== 0) {
      return BookingController.senderCustomerList.data.map((item) => {
        return {
          ...item,
          customerPhoneNumber: `${item.customerPhoneNumber}`,
        };
      });
    } else {
      return list;
    }
  }

  editItem(item: any) {
    this.selectedCustomer = item;
    this.showForm();
  }

  checkFraudNumber = debounce(async (phone: string) => {
    if (this.phoneNumberError.error) {
      return;
    }

    // jika stt bukan retail/shipment CA, maka tidak di cek
    if (!this.isRetailOrShipmentCA) {
      return;
    }
    await BookingController.phoneChecker(phone);

    this.onValidationCodDfodFraud();
  }, 1000);

  get isRetailOrShipmentCA(): boolean {
    return Boolean(
      this.modelValue.sttNo.startsWith("10LP") || // Using OR operators
        this.modelValue.sttNo.startsWith("11LP") ||
        this.modelValue.sttShipmentId.startsWith("ARA") ||
        this.modelValue.sttShipmentId.startsWith("ARB") ||
        this.modelValue.sttShipmentId.startsWith("AP") ||
        this.modelValue.sttShipmentId.startsWith("AS")
    );
  }

  errorMessageCodDfodFraudSuspected = false;
  onValidationCodDfodFraud() {
    const { status, isBlacklist } = BookingController.phoneCheckerData;

    const errorFraud =
      isBlacklist || status === "suspected" || status === "limited";

    if (errorFraud) {
      this.$emit("update:error", {
        ...this.error,
        senderPhoneIsBlacklist: isBlacklist
          ? "Pengirim tidak bisa menggunakan layanan COD/DFOD untuk saat ini, hubungi admin LP."
          : "",
        senderPhoneLimited:
          status === "limited"
            ? "Pengirim telah melebihi limit transaksi COD/DFOD."
            : ""
      });

      if (status === "limited") {
        this.phoneNumberError.success = false;
        this.phoneNumberError.error = true;
        this.phoneNumberError.message = "";
      }

      if (status === "suspected") {
        this.phoneNumberError.success = false;
        this.phoneNumberError.error = true;
        this.phoneNumberError.message = "";
        this.errorMessageCodDfodFraudSuspected = true;
      }
    }
  }

  isTooltip = false;
  toggleTooltipHeader(event: any) {
    this.isTooltip = !this.isTooltip;
    const refs: any = this.$refs;
    refs?.["opTooltip"]?.toggle(event);
  }
}
</script>
