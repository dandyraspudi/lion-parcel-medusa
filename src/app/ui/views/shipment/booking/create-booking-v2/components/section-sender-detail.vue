<template>
  <div class="relative">
    <Card rounded="xl" class="flex flex-col p-6" :isShadow="false">
      <div class="flex flex-row gap-2 items-center pb-1">
        <Icons name="icon-detail-sender" />
        <Title :label="$t('revamp.booking.detailSender')" :fontSize="20" />
      </div>
      <div class="flex flex-row gap-6 justify-between mt-4">
        <div class="flex flex-col gap-1 w-full">
          <DataWrapper :label="$t('bookingShipment.column.shipperPhoneNumber')">
            <SelectPhoneCountryV2
              column="Pengirim"
              :error="phoneNumberError"
              :phone="modelValue.phoneSender"
              :code="modelValue.phoneCodeSender"
              :isLoading="isLoadingCustomer"
              :options="senders"
              countryCodeButtonId="button_country_code_sender_booking"
              phoneNumberFieldId="field_phone_number_booking"
              keyName="customerName"
              @setPhone="setPhoneSender"
              @setPhoneCode="setPhoneCodeSender"
              @setErrorPhoneCode="setErrorPhoneCodeSender"
              @editItem="editItem"
              @selectItem="onChooseSenders"
            />
          </DataWrapper>
          <div
            v-show="
              phoneNumberError.success &&
                phoneNumberError.message &&
                accountIsNonForeign &&
                !(isErrorFraudLimited || isErrorFraudSuspected)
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
          <div
            v-show="isErrorFraudLimited || isErrorFraudSuspected"
            :class="
              'text-red-lp-100 text-12px xxl:text-14px pl-1 py-1 flex gap-x-2 bg-red-lp-1100 rounded-lg my-2'
            "
          >
            <img
              src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
              class="w-4.5 max-w-none"
              alt="exclamation-triangle-red"
            />
            <p v-if="isErrorFraudLimited">
              Nomor telah melebihi
              <b
                class="underline cursor-pointer"
                @mouseenter="toggleTooltip($event)"
                @mouseleave="toggleTooltip($event)"
                >limit transaksi</b
              >
              COD/DFOD per hari.
            </p>
            <OverlayPanel
              ref="opTooltip"
              appendTo="body"
              class="w-1/4"
              :style="{
                backgroundColor: '#ffffff',
                color: '#4D4D4D'
              }"
            >
              <div class="w-full flex flex-col text-12px">
                Nomor handphone baru memiliki batas transaksi COD/DFOD per hari
                sebesar 10 STT (tidak termasuk CNX) atau total tarif STT
                melebihi Rp300.000
              </div>
            </OverlayPanel>
            <p v-if="isErrorFraudSuspected">
              Nomor memiliki tingkat retur COD/DFOD yang tinggi.
            </p>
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
            :error="error.sender || false"
            v-model:customerName="modelValue.sender"
            :isLoading="isLoadingCustomer"
            :options="senders"
            :placeholder="$t('bookingShipment.placeholder.shipperName')"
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
                validateSenderName(modelValue.sender);
              }
            "
            @editItem="editItem"
            @selectItem="onChooseSenders"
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
            v-model="modelValue.addressSender"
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
            @change="validateAddressSender"
          />
        </DataWrapper>
      </div>
      <div class="flex flex-row gap-6 justify-between mt-4">
        <div class="w-1/2 mr-4">
          <div class="p-field-checkbox mt-3">
            <Checkbox
              id="checkbox_detail_sender_booking"
              v-model="modelValue.isSaveSender"
              :binary="true"
              @focus="onSaveCustomer($event, modelValue)"
              :disabled="disableSaveSender"
            />
            <label
              class="ml-2.5"
              for="sender"
              :style="`${disableSaveSender ? `color:#9e9e9e` : ''}`"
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
        <div v-if="isClientAccount">
          <SelectSearch
            v-if="detailClientManagement.clientDistrict.name === ''"
            id="field_district_sender_booking"
            class="mt-2"
            @filter="fetchOriginCity"
            :isLoading="isLoadingOriginCity"
            :options="originCityList"
            keyName="name"
            keyValue="id"
            :placeholder="$t('bookingShipment.placeholder.districtOriginCity')"
            v-model="modelValue.originCity"
            @change="
              () => {
                onChangeDistrict();
              }
            "
            :isShowErrorIndicator="
              errorEmbargo.originCity || errorMessageDistrict
            "
            @focus="onFocusOriginCity"
            :errorCaption="
              errorMessageDistrict ? 'Kecamatan, Kota Asal wajib diisi' : ''
            "
            :isShowErrorMessage="false"
          />
          <Card
            v-else
            class="flex flex-row p-3 bg-gray-lp-1000"
            :isShadow="false"
          >
            <Icons name="location-gray" class="text-gray-lp-600 w-5 mr-2" />
            <div class="font-semibold text-gray-lp-600">
              {{ detailClientManagement.clientDistrict.name }}
            </div>
          </Card>
        </div>
        <div
          v-if="modelValue.originCity?.status === 'INACTIVE'"
          class="text-red-lp-100 text-12px xxl:text-14px mt-1"
        >
          {{ this.$t("bookingShipment.error.inactiveCity") }}
        </div>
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
import SelectPhoneCountryV2 from "./select-phone-country-v2.vue";
import SelectCustomerV2 from "@/app/ui/views/shipment/booking/create-booking-v2/components/select-customer-v2.vue";
import Checkbox from "primevue/checkbox";
import { ValidateInputPhoneNumber } from "@/app/infrastructures/misc/common-library/ValidateInputPhoneNumber";
import EditCustomerForm from "./edit-customer/edit-customer-form.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import debounce from "lodash/debounce";
import { codePhoneCountry } from "@/app/ui/views/shipment/booking/booking-utils";
import { DetailClientManagement } from "@/domain/entities/ClientManagement";
import { CustomerManagementController } from "@/app/ui/controllers/CustomerManagementController";
import { RequestCustomerList } from "@/domain/entities/Customer";
import { Commodity, CommodityList } from "@/domain/entities/Commodity";
import { CommodityController } from "@/app/ui/controllers/CommodityController";
import { Pagination } from "@/domain/entities/Pagination";
import { RequestListCommodity } from "@/data/payload/api/CommodityApiRequest";
import { FlagsPermissionBooking } from "@/feature-flags/flag-booking";
import { ResponsePhoneChecker } from "@/domain/entities/Booking";
import OverlayPanel from "primevue/overlaypanel";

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

  detailClientManagement = prop<DetailClientManagement>({
    default: new DetailClientManagement(),
    required: false,
  })
}

@Options({
  emits: ["setFieldIndex", "getWoodPacking", "loadUpsellingOrigin", "getDocumentInternational"],
  components: {
    SelectPhoneCountryV2,
    Checkbox,
    EditCustomerForm,
    SelectCustomerV2,
    OverlayPanel
  }
})
export default class SectionSenderDetail extends Vue.with(Props) {
  isOpenUpload = false;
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
    customerPhoneNumber: ""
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

  mounted(): void {
    this.modelValue.phoneCodeSender = this.accountIsNonForeign ? "+62" : "+60";
    this.modelValue.phoneFlagSender = this.accountIsNonForeign
      ? "indonesia"
      : "malaysia";
  }

  onChangeDistrict() {
    this.onUpdateEmbargoStatusFail();
    this.setProductUpsellingcityOrigin();
    this.getWoodPacking();
    this.loadUpsellingProduct();
    this.loadDocumentInternational();
  }

  get maxAddressLength() {
    return FlagsMedusa.config_max_address.getValue();
  }

  get isClientAccount() {
    return this.getAccount.accountType === 'internal'
  }

  // FUNCTIONS

  showForm() {
    this.isOpenUpload = true;
  }

  onSaveCustomer = debounce((event: any, data) => {
    if (!event.target.checked) {
      return;
    }
    if (data.sender && data.phoneSender && data.phoneCodeSender) {
      BookingController.addCustomer({
        name:
          typeof data.sender === "object"
            ? data.sender.customerName
            : data.sender,
        phone: `${data.phoneCodeSender.substring(1)}${data.phoneSender}`,
        address: data.addressSender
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
  }

  replaceNewLine(value: string) {
    const removedNewLineAddress = removeNewLineWhitespace(value, " ");
    this.modelValue.addressSender = removedNewLineAddress;
    this.$emit("update:modelValue", { ...this.modelValue });
    return removedNewLineAddress;
  }

  setPhoneSender(val: string, code = "") {
    let selectedPhoneCode = "";
    if (
      this.modelValue.phoneCodeSender !== null &&
      this.modelValue.phoneCodeSender !== ""
    ) {
      selectedPhoneCode = this.modelValue.phoneCodeSender.substring(1);
    }
    const phoneNumberWithCode = `${selectedPhoneCode}${val}`;
    this.phoneNumberError = ValidateInputPhoneNumber(phoneNumberWithCode);
    this.setErrorPhoneCodeSender(this.phoneNumberError.error);
    this.modelValue.phoneSender = val;
    this.$emit("update:modelValue", { ...this.modelValue });
    this.fetchCustomer(val, code);
    this.checkFraudNumber(phoneNumberWithCode);
  }

  setPhoneCodeSender(val: string) {
    this.modelValue.phoneCodeSender = val;
    this.$emit("update:modelValue", { ...this.modelValue });
  }

  setErrorPhoneCodeSender(status: boolean) {
    this.error.phoneCodeSender = status;
    this.$emit("update:error", { ...this.error, phoneCodeSender: status });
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

  get isErrorEmbargo() {
    return BookingController.isErrorEmbargo;
  }

  fetchOriginCity = debounce(async (search: string) => {
    const typeAccuracyAllowed = true;
    const response = await LocationController.getDistrictList({
      search: search,
      status: "active",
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
        cityId: e.cityId,
        "vendor_code": e.vendorCode,
        isCod: e.isCod,
        isFtz: e.isFtz
      }));
  }

  onFocusOriginCity() {
    if (!this.originCityList.length || !this.modelValue.originCity) {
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

  setProductUpsellingcityOrigin() {
    this.pickProductUpselling(this.modelValue.originCity);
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
    return this.modelValue.originCity || this.origin.id;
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

  getWoodPacking() {
    this.modelValue.isWoodpack = false;
    this.$emit("update:modelValue", { ...this.modelValue, isWoodpack: false });
    this.$emit("getWoodPacking");
  }

  onChooseSenders(item: any, isChoosen = true) {
    if (!item) {
      return false;
    }

    if (item.customerCommodityCode) {
      CommodityController.getDetailCommodityByCode(
        item.customerCommodityCode
      ).then(commodity => {
        CommodityController.getCommodityList(
          new RequestListCommodity({ commodityStatus: "active" })
        ).then(() => {
          if (commodity.commodity_code) {
            BookingController.setDataCommoditySender({
              id: commodity.commodity_id,
              name: this.accountIsNonForeign
                ? commodity.commodity_name
                : commodity.commodity_name_en || " ",
              code: commodity.commodity_code,
              isDangerousGoods: commodity.isDangerousGoods,
              isQuarantine: commodity.isQuarantine,
              status: commodity.commodity_status
            });

            this.$emit("autofillCommodity");
            return;
          }
        });
      });

      this.$emit("autofillCommodityNotFound");
    }

    item = {
      ...item,
      customerPhoneCode: codePhoneCountry(item.customerPhoneNumber).code,
      customerPhoneNumber: codePhoneCountry(item.customerPhoneNumber).number
    };

    BookingController.setDataSender(item);
    this.error.phoneCharMinimalSender =
      item.customerPhoneNumber.length < 5 && isChoosen;

    this.validatePhoneSender(item.customerPhoneNumber);
    this.validateSenderName(this.modelValue.sender);
    this.setErrorPhoneCodeSender(this.phoneNumberError.error);
    this.validateAddressSender(item.customerAddress);
  }

  validatePhoneSender(value: string) {
    if (!value) {
      return;
    }
    const phoneArray = value.split("");
    if (this.detectPhoneNumber(phoneArray) && phoneArray.length > 14) {
      const newPhone = value.slice(0, -1);
      BookingController.setPhoneSender(newPhone);
    } else {
      BookingController.setPhoneSender(value);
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
        if (this.detailClientManagement.clientPhone !== '') this.fetchBySearch(search, code, this.detailClientManagement.id, "client");
      } else {
        this.fetchBySearch(search, code);
      }
    }
  };

  fetchBySearch = debounce((search: string, code = "", refId?: number, refType?: string) => {
    BookingController.getCustomerList({
      search: code.substring(1) + search,
      cache: true,
      refId: refId,
      refType: refType,
      isSender: true
    });
  }, 1000)

  get isLoadingCustomer() {
    return BookingController.isLoadingCustomer;
  }

  get senders() {
    return this.getPhoneNumbers;
  }

  get getPhoneNumbers() {
    const list = BookingController.senderCustomerList.data;
    if (this.isFormBookClient && this.detailClientManagement.clientPhone == "") return []
    if (list.length !== 0) {
      return BookingController.senderCustomerList.data.map((item) => {
        return {
          ...item,
          customerPhoneNumber: `${item.customerPhoneNumber}`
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

  loadDocumentInternational() {
    this.$emit("getDocumentInternational")
  }

  get manualBooking() {
    return BookingController.manualBooking;
  }

  get isErrorFraudLimited() {
    return BookingController.phoneCheckerData.status === "limited";
  }

  get isErrorFraudSuspected() {
    return BookingController.phoneCheckerData.status === "suspected";
  }

  checkFraudNumber = debounce(async (val: any) => {
    if (ValidateInputPhoneNumber(val).error) {
      return;
    }

    if (this.isFormBookClient) {
      return;
    }

    // reset state before hit API
    BookingController.setPhoneCheckerData(new ResponsePhoneChecker());

    // Hit API fraud number
    await BookingController.phoneChecker(val);

    const isBlacklist = BookingController.phoneCheckerData.isBlacklist;
    const errorFraudLimited =
      BookingController.phoneCheckerData.status === "limited" &&
      FlagsPermissionBooking.disable_cod_dfod_for_limited_number.isEnabled();

    if (isBlacklist || errorFraudLimited) {
      this.manualBooking.isCOD = false;
      this.manualBooking.isDFOD = false;
    }
  }, 1000);

  toggleTooltip(event: any) {
    const refs: any = this.$refs;
    refs["opTooltip"].toggle(event);
  }
}
</script>
