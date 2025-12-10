<template>
  <div>
    <!-- section cod, non cod, dfod -->
    <div class="grid grid-cols-3 gap-x-4">
      <div
        v-for="option in deliveryFeeTypes"
        :key="option.value"
        :class="
          `
          h-full
          rounded-xl
          py-1
          px-4
          font-montserrat
          cursor-pointer
          ${
            isTabActive(option.value)
              ? 'border border-red-lp-300 bg-red-lp-50'
              : option.disabled
              ? 'bg-gray-lp-200 border border-gray-lp-1400 cursor-not-allowed'
              : 'bg-white border border-gray-lp-1400'
          }
          flex
          justify-center
        `
        "
        @click="option.disabled ? null : onChangeDeliveryFeeType(option.value)"
      >
        <div
          class="flex flex-row items-center text-center justify-center gap-x-2"
        >
          <img
            v-if="option.logo"
            :src="
              require(`@/app/ui/assets/svg/${option.logo}${
                option.disabled ? '-inactive' : ''
              }.svg`)
            "
            class="max-w-none w-12 mr-2"
            alt="delivery-types"
          />
          <p
            :class="
              `
          text-14px
          text-center
    ${option.disabled ? 'text-gray-lp-600' : 'text-black'}
          xxl:text-16px font-medium`
            "
          >
            {{ option.name }}
          </p>
        </div>
      </div>
    </div>
    <!-- section cod, non cod, dfod -->

    <div
      v-if="error.senderPhoneIsBlacklist || shippingTypeFraudLimited"
      class="py-3 px-4 rounded-md bg-yellow-lp-400 flex flex-row items-center gap-x-3 mt-2"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M9.23234 6.04104C9.12267 5.93075 8.98683 5.8505 8.8377 5.8079C8.68857 5.76531 8.5311 5.76178 8.38024 5.79766C8.22938 5.83354 8.09012 5.90763 7.97569 6.0129C7.86126 6.11817 7.77544 6.25113 7.72639 6.39917L5.22011 13.966L2.79938 16.403C2.28755 16.9183 2 17.6171 2 18.3459C2 19.0746 2.28755 19.7734 2.79939 20.2887C3.31122 20.804 4.00542 21.0935 4.72927 21.0935C5.45312 21.0935 6.14732 20.804 6.65916 20.2887L6.83928 20.1074L11.3983 22.4032C11.5691 22.4892 11.7625 22.519 11.9511 22.4882C12.1396 22.4574 12.3138 22.3676 12.4488 22.2316L13.0921 21.584C13.2627 21.4122 13.3586 21.1792 13.3586 20.9363C13.3586 20.6934 13.2627 20.4605 13.0921 20.2887L10.2732 17.4508L16.5961 15.3286C16.7432 15.2792 16.8753 15.1928 16.9798 15.0776C17.0844 14.9624 17.158 14.8222 17.1936 14.6703C17.2293 14.5185 17.2258 14.3599 17.1835 14.2098C17.1412 14.0597 17.0614 13.9229 16.9519 13.8125L9.23234 6.04104Z"
          fill="#F5A324"
        />
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M16.1691 7.37023C15.8138 7.01257 15.8138 6.43269 16.1691 6.07503L18.0989 4.13223C18.4542 3.77457 19.0302 3.77457 19.3854 4.13223C19.7407 4.48989 19.7407 5.06977 19.3854 5.42743L17.4556 7.37023C17.1003 7.72789 16.5243 7.72789 16.1691 7.37023Z"
          fill="#F5A324"
        />
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M12.3622 5.95463C11.8769 5.82371 11.5889 5.32152 11.7189 4.83295L12.4253 2.17903C12.5553 1.69046 13.0542 1.40052 13.5395 1.53143C14.0248 1.66235 14.3128 2.16454 14.1827 2.65311L13.4764 5.30703C13.3463 5.7956 12.8475 6.08554 12.3622 5.95463Z"
          fill="#F5A324"
        />
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M17.5751 11.2026C17.4451 10.7141 17.7331 10.2119 18.2184 10.0809L20.8546 9.36983C21.3399 9.23892 21.8387 9.52886 21.9688 10.0174C22.0988 10.506 21.8108 11.0082 21.3255 11.1391L18.6893 11.8502C18.204 11.9811 17.7052 11.6912 17.5751 11.2026Z"
          fill="#F5A324"
        />
      </svg>
      <p class="text-14px font-medium font-montserrat text-yellow-lp-500">
        {{ error.senderPhoneIsBlacklist || error.senderPhoneLimited }}
      </p>
    </div>

    <div class="grid grid-cols-2 gap-x-6 mt-6 relative">
      <DataWrapper
        :label="$t('bookingShipment.column.itemPrice')"
        :fontSize="14"
      >
        <lp-input
          v-model="modelValue.sttGoodsEstimatePrice"
          :prefix="prefixCurrency"
          :format="formatEstimationPrice"
          @keydown.space.prevent
          :placeholder="placeholderItemPrice"
          @change="(res: any)=>{
            fullFilledCOD(res)
            checkFocus()
          }"
          :errorIcon="false"
          :error="errorEstimationPrice"
          :errorCaption="
            errorEstimationPrice
              ? `${errMsgPrice}`
              : $t('bookingShipment.error.itemPrice')
          "
          @focus="onSetFieldIndexEstPrice"
          disabled
          disableBackground
        />
      </DataWrapper>
      <DataWrapper
        :fontSize="14"
        :label="$t('bookingShipment.column.protection')"
        :tooltipTitle="$t('bookingShipment.tooltip.insurance')"
        :tooltipDescription="$t('bookingShipment.tooltip.insuranceMsg')"
        isDarkMode
      >
        <div :class="`p-field-checkbox-grey mt-4 text-left`">
          <Checkbox
            id="insurance"
            v-model="isInsuranceBasic"
            :key="isInsuranceBasic"
            @change="onChangeInsurance"
            :binary="true"
            :disabled="true"
          />
          <label
            :class="`ml-2 text-px xxl:text-14px text-black-lp-100 font-normal`"
          >
            {{ $t("bookingShipment.column.shippingProtection") }}
          </label>
        </div>
      </DataWrapper>
    </div>
    <div
      v-if="deliveryFeeType === 'cod' && isCodAmount && accountIsNonForeign"
      class="grid grid-cols-2 gap-x-6 mt-6 relative"
    >
      <DataWrapper
        :label="$t('bookingShipment.column.codFeeOptional')"
        :optional="true"
        :fontSize="14"
      >
        <lp-input
          v-model="modelValue.sttCodAmount"
          :prefix="prefixCurrency"
          :format="formatEstimationPrice"
          @keydown.space.prevent
          :placeholder="$t('bookingShipment.placeholder.codFee')"
          @focus="onSetFieldIndexEstPrice"
          :disabled="true"
          :disableBackground="true"
        />
      </DataWrapper>
    </div>
    <div
      class="mt-6"
      v-if="accountIsNonForeign && accountData.isPosAccount && (bookingRetail || isCA)"
    >
      <InfoInsurance
        v-if="isShowBanner"
        v-model="formData"
        :bannerType="insuranceCondition"
        :commission="insuranceDetail?.commissionPos"
        :profit="insuranceProfit"
        :maxProtection="insuranceDetail?.maxProtection"
        :cost="insuranceDetail?.cost"
        :estimationPrice="modelValue.sttGoodsEstimatePrice"
      />
    </div>
    <div v-if="showGoodsCategory" class="gap-x-6 mt-6">
      <SectionGoodsCategory  :goodsNames="goodsNames"/>
    </div>
    <div class="grid grid-cols-2 gap-x-6 mt-6">
      <DataWrapper
        :label="$t('bookingShipment.column.commodity')"
        :fontSize="14"
      >
        <SelectSearch
          class="mt-1.5"
          :options="commodities"
          :isLoading="isLoadingCommodity"
          @filter="fetchCommodityList"
          keyName="name"
          keyValue="code"
          :placeholder="$t('bookingShipment.placeholder.commodity')"
          v-model="modelValue.sttCommodityName"
          :isShowErrorMessage="false"
          :isShowErrorIndicator="
            (modelValue.sttCommodityName?.status === 'inactive' &&
              modelValue.sttCommodityName) ||
              errorEmbargo.comodity ||
              errorCommodity
          "
          :errorCaption="
            modelValue.sttCommodityName?.status === 'inactive' &&
            modelValue.sttCommodityName
              ? this.$t('bookingShipment.error.inactiveCommodity')
              : errorCommodity
              ? $t('bookingShipment.error.mandatoryCommodity')
              : ''
          "
          @change="changeCommodities"
          @focus="onFocusCommodityList"
          :is-disabled="isDisabledCommodity"
          :disabledBackground="isDisabledCommodity"
          maxHeight="270px"
          useInfiniteScroll
          @scrolled="fetchCommodityListInfiniteScroll"
          idInput="commodity-booking"
          autoUpDown
        >
        <template v-slot:custom-option="{item}">
            <div class="w-full flex flex-row justify-between items-center">
              <div>
              {{ item.name }}
              </div>
              <div class="flex flex-row ml-1">
                <span v-if="item.isQuarantine" class="bg-yellow-lp-200 rounded text-center text-yellow-lp-100 font-medium text-xs px-1">
                  K
                </span>
                <span v-if="item.isDangerousGoods" class="ml-1 bg-red-lp-600 rounded text-center text-red-lp-1600 font-medium text-xs px-1">
                  DG
                </span>
              </div>
            </div>
          </template>
          <template v-slot:selected-info="{selected}">
            <div class="flex flex-row ml-1">
              <span v-if="selected && selected.isQuarantine" class="bg-yellow-lp-200 rounded text-center text-yellow-lp-100 font-medium text-xs px-1">
                K
              </span>
              <span v-if="selected && selected.isDangerousGoods" class="ml-1 bg-red-lp-600 rounded text-center text-red-lp-1600 font-medium text-xs px-1">
                DG
              </span>
            </div>
          </template>
        </SelectSearch>
        <div
          class="py-2 px-4 rounded-md bg-yellow-lp-400 flex flex-row items-center gap-x-4 mt-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M9.23234 6.04104C9.12267 5.93075 8.98683 5.8505 8.8377 5.8079C8.68857 5.76531 8.5311 5.76178 8.38024 5.79766C8.22938 5.83354 8.09012 5.90763 7.97569 6.0129C7.86126 6.11817 7.77544 6.25113 7.72639 6.39917L5.22011 13.966L2.79938 16.403C2.28755 16.9183 2 17.6171 2 18.3459C2 19.0746 2.28755 19.7734 2.79939 20.2887C3.31122 20.804 4.00542 21.0935 4.72927 21.0935C5.45312 21.0935 6.14732 20.804 6.65916 20.2887L6.83928 20.1074L11.3983 22.4032C11.5691 22.4892 11.7625 22.519 11.9511 22.4882C12.1396 22.4574 12.3138 22.3676 12.4488 22.2316L13.0921 21.584C13.2627 21.4122 13.3586 21.1792 13.3586 20.9363C13.3586 20.6934 13.2627 20.4605 13.0921 20.2887L10.2732 17.4508L16.5961 15.3286C16.7432 15.2792 16.8753 15.1928 16.9798 15.0776C17.0844 14.9624 17.158 14.8222 17.1936 14.6703C17.2293 14.5185 17.2258 14.3599 17.1835 14.2098C17.1412 14.0597 17.0614 13.9229 16.9519 13.8125L9.23234 6.04104Z"
              fill="#F5A324"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M16.1691 7.37023C15.8138 7.01257 15.8138 6.43269 16.1691 6.07503L18.0989 4.13223C18.4542 3.77457 19.0302 3.77457 19.3854 4.13223C19.7407 4.48989 19.7407 5.06977 19.3854 5.42743L17.4556 7.37023C17.1003 7.72789 16.5243 7.72789 16.1691 7.37023Z"
              fill="#F5A324"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M12.3622 5.95463C11.8769 5.82371 11.5889 5.32152 11.7189 4.83295L12.4253 2.17903C12.5553 1.69046 13.0542 1.40052 13.5395 1.53143C14.0248 1.66235 14.3128 2.16454 14.1827 2.65311L13.4764 5.30703C13.3463 5.7956 12.8475 6.08554 12.3622 5.95463Z"
              fill="#F5A324"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M17.5751 11.2026C17.4451 10.7141 17.7331 10.2119 18.2184 10.0809L20.8546 9.36983C21.3399 9.23892 21.8387 9.52886 21.9688 10.0174C22.0988 10.506 21.8108 11.0082 21.3255 11.1391L18.6893 11.8502C18.204 11.9811 17.7052 11.6912 17.5751 11.2026Z"
              fill="#F5A324"
            />
          </svg>
          <p class="text-14px font-medium font-montserrat text-yellow-lp-500">
            Harap isi komoditas dengan benar sesuai <a href="https://lionparcel.com/sk" target="blank" class=" underline">syarat & ketentuan</a> yang
            berlaku.
          </p>
        </div>
      </DataWrapper>
      <slot name="woodpacking" />
    </div>
  </div>
</template>

<script lang="ts">
import {
  formatInputMoney,
  formatInputMoneyWithDecimal,
  parsingErrorResponse,
replaceComma,
} from "@/app/infrastructures/misc/Utils";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { CommodityController } from "@/app/ui/controllers/CommodityController";
import { RequestListCommodity } from "@/data/payload/api/CommodityApiRequest";
import { InsuranceTypeDeliveryData } from "@/domain/entities/Booking";
import debounce from "lodash/debounce";
import { Options, prop, Vue } from "vue-class-component";
import InfoInsurance from "@/app/ui/views/shipment/booking/component/mini-banner/info-insurance-v2.vue";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { ApiRequestList } from "@/domain/entities/MainApp";
import { CodConfigurationController } from "@/app/ui/controllers/CodConfigurationController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import formatPriceRP from "@/app/infrastructures/misc/common-library/FormatPriceRP";
import Checkbox from "primevue/checkbox";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import SectionGoodsCategory from "../../create-booking-v2/components/section-goods-category.vue";
import { Commodity } from "@/domain/entities/Commodity";
import { isCustomerApps } from "@/app/ui/views/track-delivery/delivery-tab/modules";
import { InsuranceController } from "@/app/ui/controllers/InsuranceController";
import { FlagsPermissionBooking } from "@/feature-flags/flag-booking";

class Props {
  formType = prop<string>({
    default: "",
    type: String,
  });
  errorEmbargo = prop<any>({
    default: {
      originCity: false,
      destinationCity: false,
      productType: false,
      comodity: false,
      weightStatus: false,
      lengthStatus: false,
    },
  });
  modelValue = prop<any>({
    required: true,
  });
  errorEstimationPrice = prop<any>({
    required: true,
  });
  errMessagePriceOutside = prop<string>({
    default: "",
  });
  estimationPrice = prop<any>({
    default: "0"
  })
  isCodAmount = prop<boolean>({
    default: false,
    type: Boolean,
  });
  deliveryFeeType = prop<string>({
    default: "",
    type: String,
  });
  isDisabledCommodity = prop<boolean>({
    default: false,
    type: Boolean
  });
  showGoodsCategory = prop<boolean> ({
    default: false,
    type: Boolean
  })
  goodsNames = prop<any[]>({
   default : []
  });
  isShowBanner = prop<boolean>({
    type: Boolean,
    default: true
  });
  error = prop<any>({
    required: true,
  });
}
@Options({
  emits: ["update:modelValue", "setFieldIndexEstPrice", "checkFocus"],
  components: {
    InfoInsurance,
    Checkbox,
    SectionGoodsCategory
  },
  watch: {},
})
export default class SectionPackageDetail extends Vue.with(Props) {
  codStatusDisabled = false;
  dfodStatusDisabled = false;
  nonCodDisabled = false;
  isInsuranceBasic = false;
  oldCommodity = {
    id: 0,
    name: "",
    code: "",
    status: "",
    isDangerousGoods: false,
    isQuarantine: false,
  };

  get errorEstimationPriceModel() {
    return this.errorEstimationPrice;
  }
  set errorEstimationPriceModel(val: any) {
    this.$emit("update:errorEstimationPrice", val);
  }

  checkFocus() {
    this.$emit("checkFocus");
  }

  async mounted() {
    this.getOldCommodityDetail()
    this.codStatusDisabled = this.deliveryFeeType !== "cod" || !this.accountIsNonForeign;
    this.dfodStatusDisabled = this.deliveryFeeType !== "dfod" || !this.accountIsNonForeign;
    this.nonCodDisabled = this.deliveryFeeType !== "non-cod";
    this.getInsurancesTypeDelivery();
    this.onChangeInsurance();
    this.onSetInsuranceCondition();
    this.getCommodityList();
    await this.getInsurance();
    await this.fetchListConfigurationCOD();
  }

  get clientManagement() {
    return ClientManagementController.detailClientManagement;
  }

  setStatus(isCod = false, isDfod = false, nonCod = "") {
    this.codStatusDisabled = !isCod;
    this.dfodStatusDisabled = !isDfod;
    this.deliveryFeeType = nonCod;
  }

  get deliveryFeeTypes() {
    return [
      {
        name: "Non COD",
        value: "non-cod",
        disabled: this.nonCodDisabled,
        logo: "",
      },
      {
        name: "Cash On Delivery",
        value: "cod",
        disabled: this.codStatusDisabled || this.shippingTypeFraudLimited,
        logo: "cod-badge",
      },
      {
        name: "Delivery Fee on Delivery",
        value: "dfod",
        disabled: this.dfodStatusDisabled || this.shippingTypeFraudLimited,
        logo: "dfod-badge",
      },
    ];
  }

  requestData: ApiRequestList = new ApiRequestList();
  listDataConfigurationCOD: ResponsePayloadV2 = new ResponsePayloadV2();
  isEligibleCOD = false;
  isEligibleDFOD = false;
  isInsurance = false;
  listCodActive = [] as any;
  listDfodActive = [] as any;

  async handleDeliveryFeeType() {
    if (this.deliveryFeeType === "cod" || this.deliveryFeeType === "dfod") {
      await this.fetchListConfigurationCOD();
    } else {
      this.listCodActive = [];
      this.listDfodActive = [];
    }
  }

  get disabledBasic() {
    return (
      (this.listCodActive.ccoIsInsurance && this.deliveryFeeType === "cod") ||
      (this.listDfodActive.ccoIsInsurance && this.deliveryFeeType === "dfod")
    );
  }

  async fetchListConfigurationCOD() {
    //call this if formtype manual dan getAccount.accountType partner
    MainAppController.showLoading();
    MainAppController.closeErrorMessage();
    try {
      this.listDataConfigurationCOD = await CodConfigurationController.getList(
        new ApiRequestList({
          page: this.listDataConfigurationCOD.pagination.page,
          limit: this.listDataConfigurationCOD.pagination.limit,
          status: this.requestData.statusData.value,
        })
      );
      // cod
      this.listCodActive = this.listDataConfigurationCOD.data.filter(
        (item: any) => item.ccoName === "COD Retail"
      )[0];

      // dfod
      this.listDfodActive = this.listDataConfigurationCOD.data.filter(
        (item: any) => item.ccoName === "DFOD Retail"
      )[0];

      if (this.disabledBasic) {
        this.isInsuranceBasic = !this.disabledBasic;
        this.disabledInsuranceBasic = this.disabledBasic;
        this.modelValue.insurance = "free";
      }
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, "Gagal Mendapat Konfigurasi COD !", () =>
          this.fetchListConfigurationCOD()
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  onSetFieldIndexEstPrice() {
    // setFieldIndex(14);
    this.$emit("setFieldIndexEstPrice");
  }

  onChangeInsurance() {
    this.isInsuranceBasic = this.modelValue.sttInsuranceName?.toLowerCase()?.includes('basic');
    this.disabledInsuranceBasic = this.isInsuranceBasic;
    this.modelValue.insurance = this.isInsuranceBasic ? "basic" : "free";
    this.$emit("update:modelValue", {
      ...this.modelValue,
      insurance: this.isInsuranceBasic ? "basic" : "free",
    });
  }

  get infoMessageDetailGoods() {
    return [
      `Informasi Penting COD! ${
        this.formType === "client" ? "Client" : "POS"
      } tidak perlu menagih biaya pengiriman ke pengirim.`,
      `Informasi Penting DFOD! ${
        this.formType === "client" ? "Client" : "POS"
      } tidak perlu menagih biaya pengiriman ke pengirim.`,
    ];
  }

  async onChangeDeliveryFeeType(value: string) {
    BookingController.setCODAmount(0);
    this.deliveryFeeType = value;
    await this.handleDeliveryFeeType();
    this.fullFilledCOD(this.modelValue.sttGoodsEstimatePrice);
  }

  errorCommodity = false;

  changeCommodities(data: Commodity) {
    if (!data) {
      this.modelValue.sttCommodityName = this.oldCommodity
    }
    const activeElement = document.activeElement as any
    if (activeElement?.blur) {
      activeElement.blur()
    }
    this.errorCommodity = !this.modelValue.sttCommodityName;
    this.$emit("onChangeCommodities");
  }

  get manualBooking() {
    return BookingController.manualBooking;
  }

  isTabActive(value: string) {
    return value === this.deliveryFeeType;
  }

  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }

  get prefixCurrency() {
    return this.accountIsNonForeign ? "IDR" : "RM";
  }

  formatEstimationPrice(value: string) {
    return this.accountIsNonForeign
      ? this.formatRupiah(value)
      : this.formatRinggit(value);
  }

  formatRupiah(value: string) {
    return formatInputMoney(value.replace(/[\D]+/g, ""));
  }

  formatRinggit(value: any) {
    return formatInputMoneyWithDecimal(value);
  }

  get placeholderItemPrice() {
    let placeholder = this.$t("bookingShipment.placeholder.itemPrice");

    if (this.bookingClientForm && this.modelValue.insurance === "free") {
      placeholder = "e.g 10.000";
    }

    return placeholder;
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
        this.formType === "client"
          ? false
          : AccountController.accountData.account_type_detail
              .partnerIsCodBooking,
      accountTypeDetail: AccountController.accountData.account_type_detail,
    };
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

  insuranceCondition = "";

  onSetInsuranceCondition() {
    if (this.deliveryFeeType === "cod" && this.estimationPrice) {
      this.insuranceCondition = "cod";
    } else if (this.deliveryFeeType === "dfod" && this.estimationPrice) {
      this.insuranceCondition = "dfod";
    } else if (this.deliveryFeeType === "non-cod" && this.estimationPrice) {
      this.insuranceCondition = "non-cod";
    }
  }

  automaticSetCheckbox(
    price: any,
    isResetToBasic = false,
    disabledIfInsuranceYes = false
  ) {
    if (this.modelValue.productName.includes("OTOPACK")) {
      this.isInsuranceBasic = true;
      this.disabledInsuranceBasic = true;
      this.modelValue.insurance = "basic";
    } else {
      if (price >= 5000000 && !this.disabledBasic) {
        this.isInsuranceBasic = true;
        this.disabledInsuranceBasic = true;
        this.modelValue.insurance = "basic";
      } else {
        this.isInsuranceBasic = isResetToBasic;
        this.disabledInsuranceBasic = disabledIfInsuranceYes;
        this.modelValue.insurance = isResetToBasic ? "basic" : "free";
      }
    }
  }

  validationCOD(price: any) {
    if (!this.listCodActive.ccoIsInsurance) {
      const minMaxPrice =
        price < this.listCodActive.ccoMinPrice ||
        price > this.listCodActive.ccoMaxPrice;
      this.errorEstimationPriceModel = price && minMaxPrice;
      this.errMsgPrice =
        price > this.listCodActive.ccoMaxPrice
          ? `Harga barang COD maksimum ${formatPriceRP(
              this.listCodActive.ccoMaxPrice
            )}, cek & ubah lagi.`
          : `Harga barang COD minimum ${formatPriceRP(
              this.listCodActive.ccoMinPrice
            )}, cek & ubah lagi.`;
    } else {
      this.isInsuranceBasic = true;
      this.modelValue.insurance = "basic";
      this.disabledInsuranceBasic = true;
      // auto centang
    }
    this.errorEstimationPriceModel =
      price === 0 ||
      price < 10000 ||
      (this.manualBooking.productName.includes("OTOPACK") &&
        price > 0 &&
        price < 5000000);
    if (price === 0 || price < 10000) {
      this.errMsgPrice = "Harga barang minimum Rp10.000.";
    }
    if (
      this.manualBooking.productName.includes("OTOPACK") &&
      price > 0 &&
      price < 5000000
    ) {
      this.errMsgPrice = "Harga barang harus di atas atau sama dengan  5 juta";
    }
    this.automaticSetCheckbox(price, !this.disabledBasic, this.disabledBasic);
  }

  validationDFOD(price: any) {
    if (!this.listDfodActive.ccoIsInsurance) {
      const minMaxPrice =
        price < this.listDfodActive.ccoMinPrice ||
        price > this.listDfodActive.ccoMaxPrice;
      this.errorEstimationPriceModel = price === 0 || minMaxPrice;
      this.errMsgPrice =
        price > this.listDfodActive.ccoMaxPrice
          ? `Harga barang DFOD maksimum ${formatPriceRP(
              this.listDfodActive.ccoMaxPrice
            )}, cek & ubah lagi.`
          : `Harga barang DFOD minimum ${formatPriceRP(
              this.listDfodActive.ccoMinPrice
            )}, cek & ubah lagi.`;
    } else {
      this.isInsuranceBasic = true;
      this.modelValue.insurance = "basic";
      this.disabledInsuranceBasic = true;
      // auto centang
    }
    this.errorEstimationPriceModel =
      price === 0 ||
      price < 10000 ||
      (this.manualBooking.productName.includes("OTOPACK") &&
        price > 0 &&
        price < 5000000);
    if (price === 0 || price < 10000) {
      this.errMsgPrice = "Harga barang minimum Rp10.000.";
    }
    if (
      this.manualBooking.productName.includes("OTOPACK") &&
      price > 0 &&
      price < 5000000
    ) {
      this.errMsgPrice = "Harga barang harus di atas atau sama dengan  5 juta";
    }
    this.automaticSetCheckbox(price, !this.disabledBasic, this.disabledBasic);
  }

  isEstimationTyped = false;
  errMsgPrice = "";
  fullFilledCOD(price: any) {
    if (this.isCodAmount && this.deliveryFeeType == "cod") {
      BookingController.manualBooking.codAmount = price;
    }
    price = +price.replace(/\./g, "");
    if (this.deliveryFeeType === "cod") {
      this.validationCOD(price);
      BookingController.setCOD(true);
      BookingController.setDfod(false);
      return;
    } else if (this.deliveryFeeType === "dfod") {
      this.validationDFOD(price);
      BookingController.setCOD(true);
      BookingController.setDfod(true);
      return;
    }
    BookingController.setCOD(false);
    BookingController.setDfod(false);
    this.errorEstimationPriceModel =
      price === 0 ||
      price < 10000 ||
      (this.manualBooking.productName.includes("OTOPACK") &&
        price > 0 &&
        price < 5000000);
    if (price === 0 || price < 10000) {
      this.errMsgPrice = "Harga barang minimum Rp10.000.";
    }
    if (
      this.manualBooking.productName.includes("OTOPACK") &&
      price > 0 &&
      price < 5000000
    ) {
      this.errMsgPrice = "Harga barang harus di atas atau sama dengan  5 juta";
    }
    this.isInsuranceBasic = false;
    this.disabledInsuranceBasic = false;
    this.modelValue.insurance = "free";
    this.automaticSetCheckbox(price, !this.disabledBasic, this.disabledBasic);
  }

  dataListCommodities: Commodity[] = [];

  mapCommodity = (item: Commodity) => {
    return {
        id: item.commodity_id,
        name: this.accountIsNonForeign
          ? item.commodity_name
          : item.commodity_name_en,
        code: item.commodity_code,
        status: item.commodity_status,
        isDangerousGoods: item.isDangerousGoods,
        isQuarantine: item.isQuarantine
      };
  }

  get commodities() {
    return this.dataListCommodities.map(item => {
      return this.mapCommodity(item)
    });
  }

  disabledInsuranceBasic = false;

  getOldCommodityDetail = async () => {
    try {
      const detail = (await CommodityController.getCommodityDetail({id: this.modelValue.sttCommodityId})) as Commodity
      const mappedCommodity = this.mapCommodity(detail)
      this.modelValue.sttCommodityName = mappedCommodity
      this.oldCommodity = mappedCommodity
    } catch(e) {
      this.oldCommodity = this.modelValue.sttCommodityName
    }
  }

  fetchCommodityList = debounce(async (search: string) => {
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        search: search,
        page: 1,
        limit: 20,
        commodityStatus: "active"
      })
    );
    this.dataListCommodities = commodities.data;
  }, 250);

  async fetchCommodityListInfiniteScroll(search = "") {
    const newSearch = search === (this.modelValue.sttCommodityName.name || this.modelValue.sttCommodityName) ? "" : search
    CommodityController.commodities.pagination.page++;
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        search: newSearch,
        page: CommodityController.commodities.pagination.page,
        limit: 20,
        commodityStatus: "active"
      })
    );
    this.dataListCommodities.push(...commodities.data);
  }

  get isLoadingCommodity() {
    return CommodityController.isLoading;
  }

  onFocusCommodityList() {
    // this.setFieldIndex(11);
    if (!this.modelValue.sttCommodityName) {
      this.getCommodityList();
    }
  }

  async getCommodityList() {
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        page: 1,
        limit: 20,
        commodityStatus: "active"
      })
    );
    this.dataListCommodities = commodities.data;
  }

  get insuranceDetail() {
    return BookingController.insuranceTypeDelivery.data.find(
      (item: InsuranceTypeDeliveryData) => item.value === "basic"
    );
  }

  get insuranceProfit() {
    const premi =
      (Number(this.insuranceDetail?.cost) / 100) *
      Number(
        this.modelValue.sttGoodsEstimatePrice
          .replace(/[.]/g, "")
          .replaceAll(",", ".")
      );
    const premiRound = this.accountIsNonForeign
      ? premi
      : (Math.ceil(premi * 10) / 10).toLocaleString(undefined, {
          maximumFractionDigits: 1,
        });

    const profit =
      (Number(this.insuranceDetail?.commissionPos) / 100) * Number(premiRound);
    return profit;
  }

  // insurance types
  listInsurance: any = [
    {
      name: "",
      value: "",
    },
  ];

  async getInsurancesTypeDelivery() {
    await BookingController.getInsuranceTypesDelivery({
      insuranceConfig: 2,
    });

    this.listInsurance = BookingController.insuranceTypeDelivery.data.map(
      (e: InsuranceTypeDeliveryData) => {
        return {
          name: e.name,
          value: e.value,
          status: e.status,
          cost: e.cost,
          commissionPos: e.commissionPos,
          maxProtection: e.maxProtection,
        };
      }
    );
  }

  get formData(): any {
    return { ...this.modelValue, estimationPrice: this.modelValue.sttGoodsEstimatePrice, isInsurance: this.isInsuranceBasic, listCodActive: this.listCodActive, listDfodActive: this.listDfodActive };
  }

  get accountData() {
    return AccountController.accountData;
  }
  get bookingRetail() {
    return this.accountData.account_type && this.formType === "manual";
  }
  get isCA(): boolean {
    return isCustomerApps(this.modelValue?.sttShipmentId);
  }
  validationGetInsurance(value: number): boolean {
    return (!!value && (this.bookingRetail || this.isCA) && this.accountData.isPosAccount);
  }
  async getInsurance() {
    const goodsPrice = +replaceComma(this.formData.estimationPrice);
    if (this.validationGetInsurance(goodsPrice)) {
      try {
        const params = new ApiRequestList({
          page: undefined,
          limit: undefined,
          typeInsurance: this.isInsuranceBasic ? "basic" : "free",
          goodsPrice,
          country: this.accountData.countryCode
        });

        if (this.bookingRetail) {
          params.accountType = "pos";
          params.accountRefId = this.accountData.account_type_detail?.id;
        }

        if (this.isCA) {
          params.accountType = "client";
          params.accountRefId = 2311;
        }

        const res = await InsuranceController.getInsurance(params);
        InsuranceController.setInsurance(res);
      } catch (error) {
        console.log(error);
      }
    }
  }

  get shippingTypeFraudLimited(): boolean {
    return (
      this.error.senderPhoneLimited &&
      FlagsPermissionBooking.disable_cod_dfod_for_limited_number.isEnabled()
    );
  }
}
</script>
