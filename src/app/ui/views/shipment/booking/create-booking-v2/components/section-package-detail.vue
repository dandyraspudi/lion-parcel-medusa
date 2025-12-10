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
    <!-- INFO FRAUD COD -->
    <div
      v-if="isPhoneNumberBlacklist || isPhoneNumberFraudLimited"
      class="py-2 px-4 rounded-md bg-yellow-lp-400 flex flex-row items-center gap-x-4 mt-2"
    >
      <img
        src="@/app/ui/assets/svg/announce-fill.svg"
        class="w-4.5 max-w-none"
        alt="announce-fill"
      />
      <p
        v-if="isPhoneNumberBlacklist"
        class="text-14px font-medium font-montserrat text-yellow-lp-500"
      >
        Pengirim tidak bisa menggunakan layanan COD/DFOD untuk saat ini, hubungi
        admin LP.
      </p>
      <p
        v-else-if="isPhoneNumberFraudLimited"
        class="text-14px font-medium font-montserrat text-yellow-lp-500"
      >
        Pengirim telah melebihi limit transaksi COD/DFOD.
      </p>
    </div>
    <!-- INFO FRAUD COD -->
    <div
      v-if="
        !codStatusDisabled &&
        !dfodStatusDisabled &&
        deliveryFeeType === 'non-cod'
          ? false
          : !isPOSNonCodBookingRetail ||
            codStatusDisabled ||
            dfodStatusDisabled ||
            deliveryFeeType === 'cod' ||
            deliveryFeeType === 'dfod'
      "
      class="w-full py-3 px-4 rounded-md bg-yellow-lp-400 flex flex-row items-center gap-x-4 mt-2"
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
      <p
        v-if="
          deliveryFeeType === 'non-cod' &&
            (codStatusDisabled || dfodStatusDisabled)
        "
        class="text-14px font-medium font-montserrat text-yellow-lp-500"
      >
        {{
          !accountIsNonForeign || isPOSNonCodBookingRetail
            ? `${
                formType === "client"
                  ? $t("revamp.booking.client")
                  : $t("revamp.booking.pos")
              } ${$t("revamp.booking.serviceAvailable")} ${
                codStatusDisabled && dfodStatusDisabled
                  ? $t("revamp.booking.codOrDfod")
                  : codStatusDisabled
                  ? "COD"
                  : "DFOD"
              }${$t("revamp.booking.contactLP")}`
            : "Kota tujuan belum tersedia layanan COD atau DFOD."
        }}
      </p>
      <p
        v-else-if="deliveryFeeType === 'cod' || deliveryFeeType === 'dfod'"
        class="text-14px font-medium font-montserrat text-yellow-lp-500"
      >
        {{
          deliveryFeeType === "cod"
            ? infoMessageDetailGoods[0]
            : infoMessageDetailGoods[1]
        }}
      </p>
    </div>

    <!-- section cod, non cod, dfod -->
    <div class="grid grid-cols-2 gap-x-6 mt-6 relative">
      <DataWrapper
        :label="$t('bookingShipment.column.itemPrice')"
        :fontSize="14"
      >
        <!-- errorMandatory[14] || errorEstimationPrice -->
        <lp-input
          v-model="modelValue.estimationPrice"
          :prefix="prefixCurrency"
          :format="formatEstimationPrice"
          @keydown.space.prevent
          :placeholder="placeholderItemPrice"
          @change="inputEstimationPrice"
          :errorIcon="false"
          :error="errorEstimationPrice"
          :errorCaption="
            errorEstimationPrice
              ? `${errMsgPrice}`
              : $t('bookingShipment.error.itemPrice')
          "
          @focus="onSetFieldIndexEstPrice"
        />
      </DataWrapper>
      <DataWrapper
        :fontSize="14"
        :label="$t('bookingShipment.column.protection')"
        :tooltipTitle="$t('bookingShipment.tooltip.insurance')"
        :tooltipDescription="$t('bookingShipment.tooltip.insuranceMsg')"
        isDarkMode
      >
        <div :class="`mt-4 text-left`">
          <Checkbox
            id="checkbox_proteksi_create_booking"
            v-model="isInsuranceBasic"
            :key="isInsuranceBasic"
            @change="onChangeInsurance"
            :binary="true"
            :disabled="disabledInsuranceBasic"
          />
          <label v-if="shippingIsProtected" class="ml-2 text-px xxl:text-14px text-gray-lp-300 font-normal">
            {{ $t("revamp.booking.shippingIsProtected") }}
          </label>
          <div v-else class="inline">
            <label
              :class="`ml-2 text-px xxl:text-14px text-black-lp-100 font-normal`"
            >
              {{ $t("revamp.booking.shippingProtection") }}
            </label>
            <label v-show="isFormBookManual && accountIsNonForeign && getAccount.accountType === 'partner'" class="font-bold m-1 text-px xxl:text-14px text-black-lp-100 ">
              {{ `(diskon Agen ${insuranceCommissionPos})` }}
            </label>
          </div>
        </div>
      </DataWrapper>
    </div>
    <!-- section cod amount -->
    <div
      v-if="deliveryFeeType === 'cod' && isCodAmount"
      class="grid grid-cols-2 gap-x-6 mt-6 relative"
    >
      <DataWrapper
        :label="$t('bookingShipment.column.codFeeOptional')"
        :optional="true"
        :fontSize="14"
      >
        <lp-input
          v-model="modelValue.codAmount"
          :prefix="prefixCurrency"
          :format="formatEstimationPrice"
          @keydown.space.prevent
          :placeholder="placeholderCodAmount"
          @focus="onSetFieldIndexEstPrice"
        />
        <p class="text-14px font-regular font-montserrat text-gray-lp-400">
          Jika tidak diisi, tagihan COD akan mengikuti harga barang.
        </p>
      </DataWrapper>
    </div>
    <div
      class="mt-6"
      v-if="
        accountIsNonForeign &&
          formType === 'manual' &&
          getAccount.accountType === 'partner' &&
          bannerInsurance
      "
    >
      <img :src="bannerInsurance" alt="Banner Image" class="w-full"/>
    </div>
    <div class="grid grid-cols-2 gap-x-6 mt-6">
      <DataWrapper
        :label="$t('bookingShipment.column.commodity')"
        :fontSize="14"
      >
        <!--  ||
              errorMandatory[11] -->
        <!-- errorMandatory -->
        <SelectSearch
          id="select-search_komoditas_buat-shipment-booking"
          class="mt-1.5"
          :options="commodities"
          :isLoading="isLoadingCommodity"
          @filter="fetchCommodityList"
          keyName="name"
          keyValue="code"
          :placeholder="$t('bookingShipment.placeholder.commodity')"
          v-model="modelValue.commodityCode"
          :isShowErrorMessage="false"
          :isShowErrorIndicator="
            isCommodityNotFound ||
              (modelValue.commodityCode?.status === 'inactive' &&
                modelValue.commodityCode) ||
              errorEmbargo.comodity ||
              errorCommodity
          "
          :errorCaption="
            isCommodityNotFound
              ? commodityNotFoundErrorCaption
              : modelValue.commodityCode?.status === 'inactive' &&
                modelValue.commodityCode
              ? this.$t('bookingShipment.error.inactiveCommodity')
              : errorCommodity
              ? $t('bookingShipment.error.mandatoryCommodity')
              : ''
          "
          @change="changeCommodities"
          @focus="onFocusCommodityList"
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
        <!-- INFO COMMODITY -->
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
          <p
            v-if="accountIsNonForeign"
            class="text-14px font-medium font-montserrat text-yellow-lp-500"
          >
            Harap isi komoditas dengan benar sesuai
            <a
              href="https://lionparcel.com/sk"
              target="blank"
              class=" underline"
              >syarat & ketentuan</a
            >
            yang berlaku.
          </p>
          <p
            v-else
            class="text-14px font-medium font-montserrat text-yellow-lp-500"
          >
            Please correctly fill in the commodity details according to the
            applicable
            <a
              href="https://lionparcel.com/sk"
              target="blank"
              class=" underline"
              >terms and conditions.</a
            >
          </p>
        </div>
        <!-- INFO COMMODITY -->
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
  replaceComma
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
import { Commodity } from "@/domain/entities/Commodity";
import { isCustomerApps } from "@/app/ui/views/track-delivery/delivery-tab/modules";
import { InsuranceController } from "@/app/ui/controllers/InsuranceController";
import { Insurance } from "@/domain/entities/Insurance";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { FlagsPermissionBooking } from "@/feature-flags/flag-booking";

class Props {
  formType = prop<string>({
    default: "",
    type: String
  });
  errorEmbargo = prop<any>({
    default: {
      originCity: false,
      destinationCity: false,
      productType: false,
      comodity: false,
      weightStatus: false,
      lengthStatus: false
    }
  });
  modelValue = prop<any>({
    required: true
  });
  errorEstimationPrice = prop<any>({
    required: true
  });
  errMessagePriceOutside = prop<string>({
    default: ""
  });
  isCodAmount = prop<boolean>({
    default: false,
    type: Boolean
  });
}
@Options({
  emits: [
    "update:modelValue",
    "setFieldIndexEstPrice",
    "onChangeDeliveryFeeType"
  ],
  components: {
    InfoInsurance,
    Checkbox
  },
  watch: {
    "modelValue.destinationCity"() {
      this.codStatusDisabled =
        !this.accountIsNonForeign ||
        (typeof this.modelValue.destinationCity === "object" &&
          this.modelValue.destinationCity?.isCod !== "yes") ||
        (!this.clientManagement.clientIsCod && this.formtype === "client");
      this.dfodStatusDisabled =
        !this.accountIsNonForeign ||
        (typeof this.modelValue.destinationCity === "object" &&
          this.modelValue.destinationCity?.isCod !== "yes") ||
        (!this.clientManagement.clientIsDfod && this.formtype === "client");
    }
  }
})
export default class SectionPackageDetail extends Vue.with(Props) {
  codStatusDisabled = false;
  dfodStatusDisabled = false;
  isCommodityNotFound = false;
  // deliveryFeeType = "non-cod";
  get deliveryFeeType() {
    if (this.manualBooking.isCOD && this.manualBooking.isDFOD) return "dfod";
    if (this.manualBooking.isCOD) return "cod";
    return "non-cod";
  }
  isInsuranceBasic = true;

  get errorEstimationPriceModel() {
    return this.errorEstimationPrice;
  }
  set errorEstimationPriceModel(val: any) {
    this.$emit("update:errorEstimationPrice", val);
  }

  mounted() {
    this.codStatusDisabled =
      !this.accountIsNonForeign || this.isPOSNonCodBookingRetail;
    this.dfodStatusDisabled =
      !this.accountIsNonForeign || this.isPOSNonCodBookingRetail;
    InsuranceController.setInsurance(new Insurance());
    this.setInsurance();
  }

  get isPOSNonCodBookingRetail() {
    return (
      !this.getAccount.isCodBooking &&
      this.getAccount.isPOS &&
      this.formType === "manual"
    );
  }

  get clientManagement() {
    return ClientManagementController.detailClientManagement;
  }

  setStatus(isCod = false, isDfod = false, nonCod = "") {
    this.codStatusDisabled = !isCod;
    this.dfodStatusDisabled = !isDfod;
    // this.deliveryFeeType = nonCod;
  }

  async setInsurance() {
    await this.getInsurancesTypeDelivery();
    this.isInsuranceBasic = !this.disabledBasic;
    //this.modelValue.insurance = !this.disabledBasic ? "basic" : "free";
    this.onChangeInsurance();
  }

  get deliveryFeeTypes() {
    return [
      { name: "Non COD", value: "non-cod", disabled: false, logo: "" },
      {
        name: "Cash On Delivery",
        value: "cod",
        disabled: this.codStatusDisabled || this.isDisableFraudNumber,
        logo: "cod-badge"
      },
      {
        name: "Delivery Fee on Delivery",
        value: "dfod",
        disabled: this.dfodStatusDisabled || this.isDisableFraudNumber,
        logo: "dfod-badge"
      }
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
      ((this.listCodActive.ccoIsInsurance && this.deliveryFeeType === "cod") ||
        (this.listDfodActive.ccoIsInsurance &&
          this.deliveryFeeType === "dfod")) &&
      this.formType === "manual" &&
      this.dataProfile.account_type !== "client"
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
          status: this.requestData.statusData.value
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
        this.shippingIsProtected = this.disabledBasic; 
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
    this.modelValue.insurance = this.isInsuranceBasic ? "basic" : "free";
    this.$emit("update:modelValue", {
      ...this.modelValue,
      insurance: this.isInsuranceBasic ? "basic" : "free"
    });

    this.getInsurance(this.modelValue.estimationPrice);
  }

  get infoMessageDetailGoods() {
    return [
      `Informasi Penting COD! ${
        this.formType === "client" ? "Client" : "POS"
      } tidak perlu menagih biaya pengiriman ke pengirim.`,
      `Informasi Penting DFOD! ${
        this.formType === "client" ? "Client" : "POS"
      } tidak perlu menagih biaya pengiriman ke pengirim.`
    ];
  }

  setDeliveryType(value: string) {
    switch (value) {
      case "dfod": {
        BookingController.setCOD(true);
        BookingController.setDfod(true);
        break;
      }
      case "cod": {
        BookingController.setCOD(true);
        BookingController.setDfod(false);
        break;
      }
      default: {
        BookingController.setCOD(false);
        BookingController.setDfod(false);
        break;
      }
    }
  }

  async onChangeDeliveryFeeType(value: string) {
    BookingController.setCODAmount(0);
    this.setDeliveryType(value);
    // this.deliveryFeeType = value;
    await this.handleDeliveryFeeType();
    this.errorEstimationPriceModel = false;
    this.fullFilledCOD(this.modelValue.estimationPrice, false);
    this.$emit("onChangeDeliveryFeeType");
    if (this.bookingRetail && this.accountData.isPosAccount) this.getInsurance(this.modelValue.estimationPrice, true);
  }

  errorCommodity = false;

  changeCommodities() {
    this.errorCommodity = !this.modelValue.commodityCode;
    this.isCommodityNotFound = false;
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

    if (this.bookingClientForm) {
      placeholder = "e.g 1";
    }

    return placeholder;
  }

  get placeholderCodAmount() {
    let placeholder = this.$t("bookingShipment.placeholder.codFee");

    if (this.bookingClientForm) {
      placeholder = "e.g 1";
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
        AccountController.accountData.account_type_detail.partnerIsCodBooking,
      accountTypeDetail: AccountController.accountData.account_type_detail,
      isPOS: AccountController.accountData.isPosAccount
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

  automaticSetCheckbox(price: any) {
    if (this.modelValue.productName.includes("OTOPACK")) {
      this.isInsuranceBasic = true;
      this.disabledInsuranceBasic = true;
      this.shippingIsProtected = true;
      this.modelValue.insurance = "basic";
    } else {
      if (price >= 5000000 && !this.disabledBasic) {
        this.isInsuranceBasic = true;
        this.disabledInsuranceBasic = true;
        this.shippingIsProtected = false;
        this.modelValue.insurance = "basic";
      } else {
        // this.isInsuranceBasic = !this.disabledBasic;
        this.disabledInsuranceBasic = this.disabledBasic;
        this.shippingIsProtected = this.disabledBasic;
        // this.modelValue.insurance = !this.disabledBasic ? "basic" : "free";
      }
    }
  }

  validationCOD(price: any, isFromInput: boolean) {
    // insurance tidak aktif dan yang boleh akun selain client
    if (
      !this.listCodActive.ccoIsInsurance &&
      this.dataProfile.account_type !== "client"
    ) {
      const minMaxPrice =
        price < this.listCodActive.ccoMinPrice ||
        price > this.listCodActive.ccoMaxPrice;
      if (isFromInput) {
        this.errorEstimationPriceModel = price && minMaxPrice;
        this.errMsgPrice =
          price > this.listCodActive.ccoMaxPrice
            ? `Harga barang COD maksimum ${formatPriceRP(
                this.listCodActive.ccoMaxPrice
              )}, cek & ubah lagi.`
            : `Harga barang COD minimum ${formatPriceRP(
                this.listCodActive.ccoMinPrice
              )}, cek & ubah lagi.`;
      }
    } else {
      //this.isInsuranceBasic = true;
      // this.modelValue.insurance = "basic";
      this.disabledInsuranceBasic = true;
      this.shippingIsProtected = true;
      // auto centang
    }
    if (isFromInput && this.dataProfile.account_type !== "client") {
      this.errorEstimationPriceModel =
        price === 0 ||
        price < this.minEstimationPrice ||
        (this.manualBooking.productName.includes("OTOPACK") &&
          price > 0 &&
          price < 5000000);
      if (price === 0 || price < this.minEstimationPrice) {
        this.errMsgPrice = this.errorMessagePrice;
      }
      if (
        this.manualBooking.productName.includes("OTOPACK") &&
        price > 0 &&
        price < 5000000
      ) {
        this.errMsgPrice =
          "Harga barang harus di atas atau sama dengan  5 juta";
      }
    }
    // insurance aktif auto centang hanya untuk retail
    this.automaticSetCheckbox(price);
  }

  get errorMessagePrice() {
    if (!this.accountIsNonForeign) {
      return this.$t("bookingShipment.validate.itemPrice");
    }

    return this.isFormBookClient
      ? "Harga barang minimum Rp1."
      : "Harga barang minimum Rp10.000.";
  }

  validationDFOD(price: any, isFromInput: boolean) {
    // insurance tidak aktif dan yang boleh akun selain client
    if (
      !this.listDfodActive.ccoIsInsurance &&
      this.dataProfile.account_type !== "client"
    ) {
      const minMaxPrice =
        price < this.listDfodActive.ccoMinPrice ||
        price > this.listDfodActive.ccoMaxPrice;
      if (isFromInput) {
        this.errorEstimationPriceModel = price === 0 || minMaxPrice;
        this.errMsgPrice =
          price > this.listDfodActive.ccoMaxPrice
            ? `Harga barang DFOD maksimum ${formatPriceRP(
                this.listDfodActive.ccoMaxPrice
              )}, cek & ubah lagi.`
            : `Harga barang DFOD minimum ${formatPriceRP(
                this.listDfodActive.ccoMinPrice
              )}, cek & ubah lagi.`;
      }
    } else {
      // this.isInsuranceBasic = true;
      // this.modelValue.insurance = "basic";
      this.disabledInsuranceBasic = true;
      this.shippingIsProtected = true;
      // auto centang
    }
    if (isFromInput && this.dataProfile.account_type !== "client") {
      this.errorEstimationPriceModel =
        price === 0 ||
        price < this.minEstimationPrice ||
        (this.manualBooking.productName.includes("OTOPACK") &&
          price > 0 &&
          price < 5000000);
      if (price === 0 || price < this.minEstimationPrice) {
        this.errMsgPrice = this.errorMessagePrice;
      }
      if (
        this.manualBooking.productName.includes("OTOPACK") &&
        price > 0 &&
        price < 5000000
      ) {
        this.errMsgPrice =
          "Harga barang harus di atas atau sama dengan  5 juta";
      }
    }
    // insurance aktif auto centang hanya untuk retail
    this.automaticSetCheckbox(price);
  }

  get minEstimationPrice() {
    if (!this.accountIsNonForeign) {
      return 3.2;
    }

    return this.isFormBookClient ? 1 : 10000;
  }

  isEstimationTyped = false;
  errMsgPrice = "";
  fullFilledCOD(price: any, isFromInput: boolean) {
    if (this.isCodAmount && this.deliveryFeeType == "cod") {
      BookingController.manualBooking.codAmount = price;
    }
    if (this.accountIsNonForeign) {
      price = +price.replace(/\./g, "");
    } else {
      price = +price.replace(/\./g, "").replace(/,/g, ".");
    }
    this.errorEstimationPriceModel =
      !isFromInput &&
      price &&
      price < this.minEstimationPrice &&
      this.dataProfile.account_type !== "client";
    if (this.deliveryFeeType === "cod") {
      this.validationCOD(price, isFromInput);
      BookingController.setCOD(true);
      BookingController.setDfod(false);
      return;
    } else if (this.deliveryFeeType === "dfod") {
      this.validationDFOD(price, isFromInput);
      BookingController.setCOD(true);
      BookingController.setDfod(true);
      return;
    }
    BookingController.setCOD(false);
    BookingController.setDfod(false);
    this.errorEstimationPriceModel =
      ((price === 0 || price < this.minEstimationPrice) &&
        isFromInput &&
        this.dataProfile.account_type !== "client") ||
      (this.manualBooking.productName.includes("OTOPACK") &&
        price > 0 &&
        price < 5000000);
    if (
      (price === 0 || price < this.minEstimationPrice) &&
      isFromInput &&
      this.dataProfile.account_type !== "client"
    ) {
      this.errMsgPrice = this.errorMessagePrice;
    }
    if (
      this.manualBooking.productName.includes("OTOPACK") &&
      price > 0 &&
      price < 5000000
    ) {
      this.errMsgPrice = "Harga barang harus di atas atau sama dengan  5 juta";
    }
    // this.isInsuranceBasic = false;
    // this.disabledInsuranceBasic = false;
    // this.modelValue.insurance = "free";
    this.automaticSetCheckbox(price);
  }

  dataListCommodities: Commodity[] = [];
  get commodities() {
    return this.dataListCommodities.map((item) => {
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
    });
  }

  get dataProfile() {
    return AccountController.accountData;
  }

  disabledInsuranceBasic = false;
  shippingIsProtected = false;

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
    CommodityController.commodities.pagination.page++;
    const commodities = await CommodityController.getCommodityList(
      new RequestListCommodity({
        search,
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
    if (!this.modelValue.commodityCode) {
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
        this.modelValue.estimationPrice.replace(/[.]/g, "").replaceAll(",", ".")
      );
    const premiRound = this.accountIsNonForeign
      ? premi
      : (Math.ceil(premi * 10) / 10).toLocaleString(undefined, {
          maximumFractionDigits: 1
        });

    const profit =
      (Number(this.insuranceDetail?.commissionPos) / 100) * Number(premiRound);
    return profit;
  }

  // insurance types
  listInsurance: any = [
    {
      name: "",
      value: ""
    }
  ];

  async getInsurancesTypeDelivery() {
    await BookingController.getInsuranceTypesDelivery({
      insuranceConfig: 2
    });

    this.listInsurance = BookingController.insuranceTypeDelivery.data.map(
      (e: InsuranceTypeDeliveryData) => {
        return {
          name: e.name,
          value: e.value,
          status: e.status,
          cost: e.cost,
          commissionPos: e.commissionPos,
          maxProtection: e.maxProtection
        };
      }
    );
  }

  get formData(): any {
    return { ...this.modelValue, isInsurance: this.isInsuranceBasic, listCodActive: this.listCodActive, listDfodActive: this.listDfodActive };
  }

  inputEstimationPrice(value: string) {
    this.fullFilledCOD(value, true);
    this.getInsurance(value);
  }

  get bookingRetail() {
    return this.accountData.account_type && this.formType === "manual";
  }
  get accountData() {
    return AccountController.accountData;
  }
  get isCA(): boolean {
    return isCustomerApps(this.modelValue?.sttShipmentId);
  }
  validationGetInsurance(value: number): boolean {
    return (!!value && (this.bookingRetail || this.isCA) && this.accountData.isPosAccount);
  }
  getInsurance = debounce(async (value = "", isChangeDeliveryType = false) => {
    value = +replaceComma(value);
    if (this.validationGetInsurance(value) || isChangeDeliveryType) {
      try {
        const params = new ApiRequestList({
          page: undefined,
          limit: undefined,
          typeInsurance: this.isInsuranceBasic ? "basic" : "free",
          goodsPrice: value,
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
        // console.log(error);
      }
    }
  }, 250);

  get insuranceData() {
    return InsuranceController.insuranceData;
  }

  get bannerInsurance() {
    return FlagsMedusa.config_banner_url_insurance_booking_retail.getValue();
  }

  get insuranceCommissionPos() {
    return formatPriceRP(this.insuranceData.commisionPos || 0)
  }
  
  get commodityNotFoundErrorCaption() {
    if (this.isCommodityNotFound) {
      return this.$t("bookingShipment.error.commodityNotFound");
    }
    
    return ""
  }

  get isPhoneNumberBlacklist() {
    return BookingController.phoneCheckerData.isBlacklist;
  }

  get isPhoneNumberFraudLimited() {
    return (
      BookingController.phoneCheckerData.status === "limited" &&
      FlagsPermissionBooking.disable_cod_dfod_for_limited_number.isEnabled()
    );
  }

  get isDisableFraudNumber() {
    return this.isPhoneNumberBlacklist || this.isPhoneNumberFraudLimited;
  }
}
</script>
