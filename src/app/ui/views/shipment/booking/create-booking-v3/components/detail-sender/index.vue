<template>
  <Card rounded="xl">
    <div class="flex flex-col p-3 gap-y-3">
      <div class="flex flex-row gap-2 items-center pb-1">
        <Icons name="icon-detail-sender" />

        <Title :label="$t('revamp.booking.detailSender')" :fontSize="14" />

        <Chips
          padding="px-2.5 py-1"
          text-color="text-gray-lp-800"
          color="bg-gray-lp-1000"
          class="rounded-full"
        >
          <div class="flex gap-x-1 items-center">
            <Icons name="location-check" class="w-4" />
            <span class="font-medium">
              {{ districtDetail.name }}, {{ districtDetail.cityName }} -
              {{ districtDetail.originListZipCode[0] }}
            </span>
          </div>
        </Chips>
      </div>

      <div class="grid grid-cols-2 gap-x-2 gap-y-3 items-start">
        <DataWrapper
          :label="$t('bookingShipment.column.shipperNameBookingNew')"
          class="w-full"
        >
          <SelectCustomer
            column="Pengirim"
            placeholder="bookingShipment.placeholder.shipperName"
            v-model:customerName="modelValue.sender"
            @update:customerName="onChangeName"
            :loading="loadingCustomerList"
            :options="customerList"
            keyName="customerPhoneNumber"
            :error="!!errorMessageName"
            :errorCaption="errorMessageName"  
            @focus="onFocusCustomer(senderNameIndex, modelValue.sender)"
            @select="onSelectCustomer"
            :disabled="disabledName"
            :isReverseJourney="isReverseJourneyDetail"
            class="mt-2"
            :isBookingV3="true"
            useInfiniteScroll
            @scrolled="onScroll(modelValue.sender)"
          />
        </DataWrapper>

        <DataWrapper :label="$t('bookingV3.shipperPhoneNumber')">
          <div class="flex flex-col gap-1 w-full mt-2">
            <SelectPhoneCountry
              column="Pengirim"
              countryCodeButtonId="button_country_code_sender_booking"
              phoneNumberFieldId="field_phone_number_booking"
              keyName="customerName"
              v-model:code="modelValue.phoneCodeSender"
              @update:code="onChangePhone"
              v-model:phone="modelValue.phoneSender"
              @update:phone="onChangePhone"
              :options="customerList"
              @select="onSelectCustomer"
              :error="errorMessagePhone"
              :isLoading="loadingCustomerList"
              @focus="onFocusCustomer(senderPhoneIndex, fullPhoneNumber)"
              :disabled="disabledPhone"
              :isReverseJourney="isReverseJourneyDetail"
              :isBookingV3="true"
              useInfiniteScroll
              @scrolled="() => onScroll(fullPhoneNumber)"
            />

            <div
              v-if="isErrorFraudLimited || isErrorFraudSuspected"
              :class="
                'text-red-lp-100 text-12px xxl:text-14px pl-1 py-1 flex gap-x-2 bg-red-lp-1100 rounded-lg my-2'
              "
            >
              <img
                src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
                class="w-4.5 max-w-none"
                alt="exclamation-triangle-red"
              />

              <div v-if="isErrorFraudLimited">
                <div class="flex space-x-1 items-center">
                  <span>{{ $t("bookingV3.senderPhone.fraud.limited1") }}</span>
                  <b
                    class="underline cursor-pointer"
                    @mouseenter="toggleTooltipLimited($event)"
                    @mouseleave="toggleTooltipLimited($event)"
                  >
                    {{ $t("bookingV3.senderPhone.fraud.limited2") }}
                  </b>
                  <span>{{ $t("bookingV3.senderPhone.fraud.limited3") }}</span>
                </div>

                <OverlayPanel
                  ref="limited"
                  appendTo="body"
                  class="w-1/4"
                  :style="{
                    backgroundColor: '#ffffff',
                    color: '#4D4D4D'
                  }"
                >
                  <div class="w-full flex flex-col text-12px">
                    {{ $t("bookingV3.senderPhone.fraud.limitedTooltip") }}
                  </div>
                </OverlayPanel>
              </div>

              <p v-if="isErrorFraudSuspected">
                {{ $t("bookingV3.senderPhone.fraud.suspected") }}
              </p>
            </div>
          </div>
        </DataWrapper>

        <DataWrapper
          :label="$t('bookingV3.shipperAddress')"
          class="col-span-2 w-full"
        >
          <LpInput
            id="field_address_sender_booking"
            type="textarea"
            preventEnterTextArea
            showMaxLength
            textAreaRows="1"
            v-model="modelValue.addressSender"
            :error="!!errorMessageAddress"
            :error-caption="errorMessageAddress"
            :format="replaceNewLine"
            placeholder="bookingShipment.placeholder.shipperAddress"
            :maxLength="maxAddressLength"
            @focus="onSelectCurrentIndex(senderAddressIndex)"
            @change="onValidateAddress"
            :disabled="disabledAddress"
            :disableBackground="disabledAddress"
            pbTextAreaWithLength="pb-7"
          />
        </DataWrapper>

        <div
          v-if="isShowSaveSender"
          :class="
            `${
              disabledSaveAddress
                ? 'p-field-checkbox-grey cursor-not-allowed'
                : 'p-field-checkbox'
            } flex items-center gap-x-2.5 relative`
          "
        >
          <Checkbox
            id="checkbox_detail_sender_booking"
            v-model="modelValue.isSaveSender"
            @update:modelValue="onSelectCurrentIndex(saveSenderIndex)"
            binary
            :disabled="disabledSaveAddress"
          />

          <label
            for="sender"
            :class="{ 'text-gray-lp-500': false }"
            class="text-sm text-black-lp-300"
          >
            {{ $t("bookingShipment.column.saveSender") }}
          </label>
        </div>
      </div>
    </div>
  </Card>
</template>

<script lang="ts">
import {
  BookingV3,
  CustomerBookingV3,
  ErrorBookingV3,
  CommodityBookingV3,
  BookingFormType,
  FraudStatus,
  ConfigValidationForm
} from "@/domain/entities/CreateBookingV3";
import { Options, prop, Vue } from "vue-class-component";
import Checkbox from "primevue/checkbox";
import { BookingController } from "@/app/ui/controllers/BookingController";
import debounce from "lodash/debounce";
import {
  senderSchema,
  senderPhoneSchema,
  senderReceiverSchema
} from "./validation";
import {
  parseMultiFieldZodError,
  parseZodError,
  validationCurrentIndex
} from "../../utils";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { CommodityController } from "@/app/ui/controllers/CommodityController";
import { RequestListCommodity } from "@/data/payload/api/CommodityApiRequest";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { removeNewLineWhitespace } from "@/app/infrastructures/misc/Utils";
import { CustomerListEntities, ResponsePhoneChecker } from "@/domain/entities/Booking";
import { FlagsPermissionBooking } from "@/feature-flags/flag-booking";
import {
  SttAdjustmentRule,
  SttAdjustment
} from "@/domain/entities/ShipmentBooking";
import { OptionsClass } from "@/domain/entities/MainApp";

type CustomerParams = {
  search: string;
  isSender?: boolean;
};

class Props {
  modelValue = prop<BookingV3>({
    default: new BookingV3(),
    type: Object
  });
  errors = prop<ErrorBookingV3>({
    default: new ErrorBookingV3(),
    type: Object
  });
  formType = prop<string>({
    default: BookingFormType.MANUAL,
    type: String
  });
  currentIndex = prop<number>({
    default: -1,
    type: Number
  });
  senderNameIndex = prop<number>({
    default: 1,
    type: Number
  });
  senderPhoneIndex = prop<number>({
    default: 2,
    type: Number
  });
  senderAddressIndex = prop<number>({
    default: 3,
    type: Number
  });
  saveSenderIndex = prop<number>({
    default: 3,
    type: Number
  });
  configName = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configPhone = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configSaveAddress = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configAddress = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  configRule = prop<SttAdjustment>({
    default: new SttAdjustment(),
    type: Object
  });
  isShowSaveSender = prop<boolean>({
    default: true,
    type: Boolean
  });
  isReverseJourneyDetail = prop<boolean>({
    default: false
  });
  checkFraud = prop<boolean>({
    default: true,
    type: Boolean
  });
  isPhoneCodeSet = prop<boolean>({
    default: false
  });
}

@Options({
  components: {
    Checkbox
  },
  emits: ["update:currentIndex", "currentIndevalue"],
  watch: {
    "modelValue.phoneCodeSender": {
      handler() {
        if (this.modelValue.phoneSender) {
          this.onValidatePhone();
        }
      }
    },
    "modelValue.phoneSender": {
      handler() {
        this.onValidatePhone();
      }
    },
    "modelValue.sender": {
      handler() {
        this.onValidateName();
      }
    },
    "modelValue.addressSender": {
      handler() {
        this.onValidateAddress();
      }
    }
  }
})
export default class DetailSender extends Vue.with(Props) {
  mounted(): void {
    if (!this.isPhoneCodeSet) {
      this.modelValue.phoneCodeSender = !this.accountIsForeign ? "+62" : "+60";
      this.modelValue.phoneFlagSender = !this.accountIsForeign
        ? "indonesia"
        : "malaysia";
    }

    if (this.isBookingManual) {
      this.getCustomerList();
    }
  }

  get disabledCommodity() {
    return this.configRule.commodity.rule.includes(
      ConfigValidationForm.NON_EDITABLE
    );
  }

  get disabledName() {
    return this.configName.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get disabledPhone() {
    return this.configPhone.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get disabledSaveAddress() {
    return this.configSaveAddress.rule.includes(
      ConfigValidationForm.NON_EDITABLE
    );
  }

  get disabledAddress() {
    return this.configAddress.rule.includes(ConfigValidationForm.NON_EDITABLE);
  }

  get accountIsForeign(): boolean {
    return AccountController.accountData.accountIsForeign;
  }

  get isBookingClient() {
    return this.formType === BookingFormType.CLIENT;
  }

  get isBookingManual() {
    return this.formType === BookingFormType.MANUAL;
  }

  get districtDetail() {
    return LocationController.districtDetail;
  }

  // sender name
  get loadingCustomerList(): boolean {
    return BookingController.isLoadingCustomer;
  }
  get customerList() {
    if (this.isBookingClient && !this.modelValue.clientName.id || this.isReverseJourneyDetail) return [];
    return BookingController.senderCustomerList.data;
  }
  fetchCustomer = debounce((search: string) => {
    this.getCustomerList({
      search,
      isSender: true
    });
  }, 1000);
  get customerRef() {
    return {
      refType:
        !AccountController.accountData.isPosAccount &&
        this.isBookingClient &&
        this.modelValue.clientName.id
          ? "client"
          : "",
      refId: AccountController.accountData.isPosAccount
        ? 0
        : this.modelValue.clientName.id ?? 0
    };
  }
  getCustomerList(params?: CustomerParams) {
    if (this.isBookingClient && !this.modelValue.clientName.id || this.isReverseJourneyDetail ) return;
    BookingController.getCustomerList({
      ...params,
      cache: true,
      search: params?.search || "",
      refType: this.customerRef.refType,
      refId: this.customerRef.refId
    });
  }
  onChangeName(value: string) {
    this.modelValue.sender = value;
    this.onValidateName();

      if (!value || !this.errorMessageName) {
      this.fetchCustomer(value);
    }

  }
  onFocusCustomer(index: number, search: string) {
    this.onSelectCurrentIndex(index);

     this.getCustomerList({
      search,
      isSender: true
    });
  }
  onSelectCustomer(item: CustomerBookingV3) {
    if (!item || this.isReverseJourneyDetail) return false;

    if (item.customerCommodityCode) {
      void this.updateCommodity(item); // ✅ non-blocking, no lint warning
    } else if (!this.disabledCommodity) {
      this.modelValue.commodity = new OptionsClass();
    }

    this.modelValue.sender = item.customerName;
    this.modelValue.phoneCodeSender = item.customerPhoneCode;
    this.modelValue.phoneSender = item.customerPhoneNumber;
    this.modelValue.addressSender = item.customerAddress;
    this.modelValue.phoneFlagSender = item.customerPhoneflag;

    this.onValidateName();
    this.onValidatePhone();
    this.onValidateAddress();
  }
  async updateCommodity(item: CustomerBookingV3) {
    try {
      const commodity = await CommodityController.getDetailCommodityByCode(
        item.customerCommodityCode
      );
      await CommodityController.getCommodityList(new RequestListCommodity());

      if (!this.disabledCommodity) {
        this.modelValue.commodity = new OptionsClass({
          id: commodity.commodity_id,
          name: !this.accountIsForeign
            ? commodity.commodity_name
            : commodity.commodity_name_en || " ",
          code: commodity.commodity_code,
          isDangerousGoods: commodity.isDangerousGoods,
          isQuarantine: commodity.isQuarantine,
          status: commodity.commodity_status
        });
      }

      this.$emit("autofillCommodity");
    } catch (error) {
      this.modelValue.commodityCode = new CommodityBookingV3({
        isNotFound: true
      });
    }
  }
  get errorMessageName(): string {
    if (validationCurrentIndex(this.senderNameIndex, this.currentIndex)) {
      return this.onValidateName();
    }

    return this.errors.sender;
  }
  onValidateName() {
    const message = parseZodError(senderSchema, this.modelValue.sender);
    this.errors.sender = message;

    return message;
  }

  // sender phone number
  isTooltipLimited = false;
  toggleTooltipLimited(event: any) {
    this.isTooltipLimited = !this.isTooltipLimited;

    const refs: any = this.$refs;
    refs?.["limited"]?.toggle(event);
  }

  get errorMessagePhone(): string {
    if (validationCurrentIndex(this.senderPhoneIndex, this.currentIndex)) {
      return this.onValidatePhone();
    }

    return this.errors.phoneSender;
  }
  onValidatePhone() {
    const message = parseZodError(senderPhoneSchema, this.fullPhoneNumber);
    this.errors.phoneSender = message;

    return message;
  }
  get fullPhoneNumber() {
    const { phoneCodeSender, phoneSender } = this.modelValue;
    return phoneSender
      ? `${phoneCodeSender}${phoneSender}`.replace("+", "")
      : phoneSender;
  }
  onChangePhone() {
    const { phoneCodeSender, phoneSender } = this.modelValue;

    this.modelValue.phoneCodeSender = phoneCodeSender;
    this.modelValue.phoneSender = phoneSender;
    this.onValidatePhone()

    if (!this.errorMessagePhone) {
      this.fetchCustomer(this.fullPhoneNumber);
      this.onCheckFraudNumber(this.fullPhoneNumber);
    }
  }

  onCheckFraudNumber = debounce(async (phone: string) => {
    BookingController.setPhoneCheckerData(new ResponsePhoneChecker());

    const invalidPhone = this.errors.phoneSender || this.isBookingClient;

    if (invalidPhone || !this.checkFraud) return;

    // Hit API fraud number
    await BookingController.phoneChecker(phone);

    const isBlacklist = BookingController.phoneCheckerData.isBlacklist;
    const errorFraudLimited =
      BookingController.phoneCheckerData.status === FraudStatus.LIMITED &&
      FlagsPermissionBooking.disable_cod_dfod_for_limited_number.isEnabled();

    if (isBlacklist || errorFraudLimited) {
      this.modelValue.isCOD = false;
      this.modelValue.isDFOD = false;
    }
  }, 1000);
  get isErrorFraudLimited() {
    return BookingController.phoneCheckerData.status === FraudStatus.LIMITED;
  }
  get isErrorFraudSuspected() {
    return BookingController.phoneCheckerData.status === FraudStatus.SUSPECTED;
  }

  // sender address
  get errorMessageAddress(): string {
    if (validationCurrentIndex(this.senderAddressIndex, this.currentIndex)) {
      return this.onValidateAddress();
    }

    return this.errors.addressSender;
  }
  onValidateAddress() {
    const message = parseMultiFieldZodError(
      senderReceiverSchema,
      {
        addressReceiver: this.modelValue.addressReceiver,
        addressSender: this.modelValue.addressSender
      },
      "addressSender"
    );
    this.errors.addressSender = message;

    return message;
  }
  get maxAddressLength() {
    return FlagsMedusa.config_max_address.getValue();
  }
  replaceNewLine(value: string) {
    const removedNewLineAddress = removeNewLineWhitespace(value, " ");

    this.modelValue.addressSender = removedNewLineAddress;

    return removedNewLineAddress;
  }

  onSelectCurrentIndex(index: number) {
    setTimeout(() => {
      if (!validationCurrentIndex(index, this.currentIndex)) {
        this.$emit("update:currentIndex", index);
      }
    }, 0);
  }
  async onScroll(search: string) {
    const nextPage = BookingController.senderCustomerList.pagination.page + 1;
    const data = await BookingController.getCustomerInfiniteScrollList({
      cache: true,
      search: search || "",
      refType: this.customerRef.refType,
      refId: this.customerRef.refId,
      isSender: false,
      page: nextPage
    });
    

    BookingController.setSenderCustomerList(new CustomerListEntities(
      data.pagination,
      [...this.customerList, ...data.data]
    ));
  }
}
</script>
