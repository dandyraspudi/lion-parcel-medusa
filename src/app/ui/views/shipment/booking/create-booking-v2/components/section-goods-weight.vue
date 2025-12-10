<template>
  <div>
    <Title class="flex pb-6" :label="$t('revamp.booking.itemWeight')" :fontSize="20" />
    <div class="flex w-full flex-row gap-x-6">
        <div class="w-1/12 font-semibold text-12px xxl:text-14px text-center">
          No
        </div>
        <div class="w-40 font-semibold text-12px xxl:text-14px flex flex-row">
          {{ $t("bookingShipment.column.grossWeight") }}
          <span class="font-normal text-gray-lp-500">&nbsp;(kg)</span>
          <span class="text-red-lp-300 font-normal pl-1">*</span>
          <div class="relative">
            <img
              @mouseenter="isOpenTooltipWeight = true"
              @mouseleave="isOpenTooltipWeight = false"
              :src="
                isOpenTooltipWeight
                  ? require('@/app/ui/assets/svg/info-red.svg')
                  : require('@/app/ui/assets/svg/info.svg')
              "
              alt=""
              class="ml-2"
            />
            <Tooltip
              v-show="isOpenTooltipWeight"
              :title="$t('bookingShipment.tooltip.weight')"
              :message="$t('bookingShipment.tooltip.weightMsg')"
              footer=""
              style="width: 280px; margin-left: 2.6em; margin-top: -2.6em"
            />
          </div>
        </div>
        <div class="w-4/12 font-semibold text-12px xxl:text-14px">
          {{ $t("bookingShipment.column.dimensionsPackage") }}
          <span class="font-normal text-gray-lp-500"
            >&nbsp;({{
              $t("bookingShipment.placeholder.dimensionsPackage")
            }})</span
          >
          <span class="text-red-lp-300 font-normal pl-1">*</span>
        </div>
        <div class="w-36 font-semibold text-14p text-center">
          {{ $t("bookingShipment.column.dimensionWeight") }}
        </div>
    </div>
    <div class="w-full">
      <div class="border-t mt-4"></div>
      <div
        v-for="(key, index) in listKGs"
        :key="index"
        class="flex flex-col py-6 border-b"
      >
        <div class="flex flex-row items-center gap-x-6">
          <div
            class="w-1/12 text-12px xxl:text-14px font-montserrat text-center"
          >
            {{ index + 1 }}
          </div>
          <div class="w-40">
            <lp-input
              v-model="key.grossWeight"
              :format="formatFloat"
              @change="$emit('onUpdateEmbargoStatusFail')"
              @update:modelValue="setOnValidationHws(key.grossWeight, index)"
              placeholder="e.g 20"
              :maxLength="isMaxLengthGrossWeight"
              :error="errorEmbargo.weightStatus"
              @focus="$emit('setFieldIndex', 22)"
            />
          </div>
          <div class="w-4/12">
            <InputDimension
              v-model:length="key.dimension.length"
              v-model:width="key.dimension.width"
              v-model:height="key.dimension.height"
              @input="calculationVolumeWeight(index)"
              :error="errorEmbargo.lengthStatus"
              @change="$emit('onUpdateEmbargoStatusFail')"
            />
          </div>
          <div
            class="w-36 text-12px xxl:text-14px font-montserrat text-center"
          >
            {{ key.convertVolumeWeight }}
            kg
          </div>
          <div class="w-20">
            <div
              @click="removeKGs(index)"
              v-show="listKGs.length > 1"
              class="self-center cursor-pointer ml-3 relative"
            >
              <div
                class="img-close-icon"
                @mouseenter="isHoverEnter(index)"
                @mouseleave="isHoverDelete = false"
              >
                <Tooltip
                  v-show="isHoverDelete && index === cacheIndex"
                  message="Hapus Barang"
                  title=""
                  footer=""
                  style="width: 135px; margin-left: 1.5em; margin-top: -1.3em"
                />
              </div>
            </div>
          </div>
        </div>
        <div v-if="key.grossWeight === null || key.grossWeight === ''" class="flex flex-row pl-5 pt-1">
          <div class="w-1/12" />
          <img
            src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
            class="w-4.5 max-w-none"
            alt="exclamation tiangle red"
          />
          <p
            class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2"
          >
            Berat kotor wajib diisi.
          </p>
        </div>
        <div v-if="key.errorHws" class="flex flex-row pl-5 pt-1">
          <div class="w-1/12" />
          <img
            src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
            class="w-4.5 max-w-none"
            alt="exclamation tiangle red"
          />
          <p
            class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2"
          >
            Berat mulai {{ configHeavyWeightMinimum.heavyWeightMinimum }} kg
            hanya 1 koli. Ubah berat atau booking baru.
          </p>
        </div>
        <div v-if="validateTotalGrossWeight" class="flex flex-row pl-5 pt-1">
          <div class="w-1/12" />
          <img
            src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
            class="w-4.5 max-w-none"
            alt="exclamation tiangle red"
          />
          <p
            class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2"
          >
            Total berat barang melebihi batas maksimum 400kg/STT, cek & ubah lagi.
          </p>
        </div>
        <div
          v-if="isGrossWeight && isCampaign"
          :class="
            `flex flex-row justify-between text-12px xxl:text-14px ${
              isGrossWeight && isCampaign
                ? 'text-gray-lp-300 font-semibold'
                : 'text-gray-lp-600 font-normal'
            }`
          "
        ></div>
      </div>
      <!-- section warning -->
      <div v-if="showWarningHws" class="flex flex-row justify-start gap-x-6">
        <div class="w-1/12" />
        <div class="flex flex-row px-4 py-2 rounded-lg mt-4 w-max bg-yellow-lp-400 items-center">
          <img src="@/app/ui/assets/svg/announce-fill.svg" class="mr-2" alt="announce" style="height: 24px; width: 24px;"/>
          <p class="text-yellow-lp-500 text-14px">
            Berat diatas {{ configHeavyWeightMinimum.heavyWeightMinimum }} kg
            akan dikenakan biaya tambahan & Anda tidak dapat menambah koli lagi.
          </p>
        </div>
      </div>
      <!-- end section warning -->
    </div>
    <div
      v-if="isMaxAddKgs && accountIsNonForeign"
      class="flex flex-row justify-between text-12px xxl:text-14px px-6 my-6"
    >
      <div
        @click="
          modelValue.productName === 'INTERPACK' ||
          showWarningHws ||
          isErrorHws
            ? null
            : addKGs()
        "
        :class="
          `flex gap-3 ${
            modelValue.productName === 'INTERPACK' ||
            showWarningHws ||
            isErrorHws
              ? 'text-gray-lp-600 cursor-not-allowed'
              : 'text-red-lp-300 cursor-pointer'
          }`
        "
        v-if="
          !isVendorNinjaDestination &&
            !allowToAddMoreKoli &&
            !allowToAddMoreKoliVolume
        "
      >
        <Icons
          name="plus-circle"
          :class="
            `${
              modelValue.productName === 'INTERPACK' ||
              showWarningHws ||
              isErrorHws
                ? 'text-gray-lp-600'
                : 'text-red-lp-300'
            }`
          "
        />
        {{ $t("bookingShipment.action.addItems") }}
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import { maxLengthWeight } from "@/app/ui/views/shipment/booking/create-booking-v2/components/modules";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { HeavyWeightSurchargeController } from "@/app/ui/controllers/HeavyWeightSurchargeController";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import { ProductController } from "@/app/ui/controllers/ProductController";
import { ProductConfigurationRuleRequestParams } from "@/data/payload/api/ProductApiRequest";
import { ProductConfigurationRuleList } from "@/domain/entities/Product";
import { maxKg, volumeWeightForProduct, totalGrossWeightSikat, totalGrossWeightNonSikat } from "../../booking-utils";
import { isEligibleForMaxVolumeWeightDiscount } from "@/app/infrastructures/misc/common-library/IsEligibleForMaxVolumeWeightDiscount";
import { getRoundedChargeableWeightByRules } from "@/app/infrastructures/misc/common-library/getRoundedChargeableWeightByRules"

class Props {
  formType = prop<any>({
    required: true
  });
  modelValue = prop<any>({
    required: true
  });
  listKGsProp = prop<any>({
    required: true
  });
  errorEmbargo = prop<any>({
    required: true
  });
  showWarningHwsProp = prop<boolean>({
    required: true
  });
  isErrorHws = prop<boolean>({
    required: true
  });
  isCampaign = prop<boolean>({
    required: true
  });
  productConfigurationRuleListProp = prop<any>({
    required: true
  });
}

@Options({
  emits:["update:listKGsProp", "onUpdateEmbargoStatusFail", "onSetErrorHws",
         "setFieldIndex", "update:showWarningHwsProp",
         "updateTotalChargeableWeight", "updateTotalGrossWeight", "updateTotalVolumeWeight",
         "updateTotalCampaignChargeableWeight"
        ],
  components: {
    Tooltip,
    maxLengthWeight
  },
  watch: {
    totalChargeableWeight(newValue: any) {
      this.$emit("updateTotalChargeableWeight", newValue);
    },
    totalGrossWeight(newValue: any) {
      this.$emit("updateTotalGrossWeight", newValue);
      this.$emit("updateTotalChargeableWeight", this.totalChargeableWeight);
    },
    totalVolumeWeight(newValue: any) {
      this.$emit("updateTotalVolumeWeight", newValue);
      this.$emit("updateTotalChargeableWeight", this.totalChargeableWeight);
    },
    totalCampaignChargeableWeight(newValue: any) {
      this.$emit("updateTotalCampaignChargeableWeight", newValue);
    },
  }
})
export default class SectionGoodsWeight extends Vue.with(Props) {
  isOpenTooltipWeight = false;
  isHoverDelete = false;
  tempIndexToRemove = -1;
  cacheIndex = 0;
  indexVolume = 0;
  isMaxLengthGrossWeight: any = null;
  division = 6000;

  async mounted() {
    await this.fetchProductConfigurableRule();
    BookingController.setDefaultManualBooking();
    BookingController.setForceRouter(false);
    BookingController.removeWeightDimensions();
    BookingController.setWeightDimensions({
      grossWeight: !this.$route.query.weight ? '0' : this.$route.query.weight,
      dimension: !this.$route.query.length
        ? {
            length: 10,
            width: 10,
            height: 10
          }
        : {
            length: Number(this.$route.query.length),
            width: Number(this.$route.query.width),
            height: Number(this.$route.query.height)
          },
      volumeWeight: 0.16,
      convertVolumeWeight: "0,16",
      errorHws: false
    });
    this.listKGs = BookingController.weightDimensions.data;
    this.calculationVolumeWeight(0);
  }

  get showWarningHws() {
    return this.showWarningHwsProp;
  }

  set showWarningHws(value) {
    this.$emit("update:showWarningHwsProp", value);
  }

  get listKGs() {
    return this.listKGsProp;
  }

  set listKGs(value) {
    this.$emit("update:listKGsProp", value);
  }

  formatFloat(value: string) {
    const regex = value
      .replace(/[^0-9.,]/, "")
      .replace(/\./g, ",")
      .replace(/,,/g, ",")
      .replace(/,\./g, ",")
      .replace(/,(\d+),/g, ",$1");

    this.isMaxLengthGrossWeight = maxLengthWeight(regex);
    return regex;
  }

  get isMaxAddKgs() {
    return this.listKGs.length < 15;
  }

  addKGs() {
    const weight = (10 * 10 * 10) / this.division;
    const splitVolumeWeight = weight
      .toString()
      .replace(".", ",")
      .split(",");
    const front = splitVolumeWeight[0];
    const behind = splitVolumeWeight[1]
      ? "," + splitVolumeWeight[1].slice(0, 2)
      : "";
    this.listKGs.push({
      grossWeight: '0',
      dimension: {
        length: 10,
        width: 10,
        height: 10
      },
      volumeWeight: weight,
      convertVolumeWeight: front + behind,
      errorHws: false
    });
  }

  onSetErrorHws() {
    this.showWarningHws =
      this.configHeavyWeightMinimum.minimumExist &&
      this.listKGs.length < 2 &&
      this.listKGs[0]?.grossWeight?.replace(",", ".") >=
        this.configHeavyWeightMinimum.heavyWeightMinimum;
    this.listKGs.forEach((key: any, index: number) => {
      this.listKGs[index].errorHws =
        this.configHeavyWeightMinimum.minimumExist &&
        +key.grossWeight?.replace(",", ".") >=
          this.configHeavyWeightMinimum.heavyWeightMinimum &&
        this.listKGs.length > 1;
    });
  }

  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }

  get isVendorNinjaDestination() {
    return BookingController.isVendorNinjaDestination;
  }

  get validateTotalGrossWeight(): boolean {
    const total = Number(this.totalGrossWeight.replace(",", "."));
    return total > maxKg;
  }

  get validateTotalVolumeWeight(): boolean {
    let total = 0;
    this.listKGs.map((e: any) => (total += Number(e.volumeWeight)));
    return total > maxKg;
  }

  get allowToAddMoreKoliVolume(): boolean {
    return this.validateTotalVolumeWeight;
  }

  get allowToAddMoreKoli(): boolean {
    return this.validateTotalGrossWeight;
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

  // configurable rule product

  get productConfigurationRuleList(): ProductConfigurationRuleList {
    return this.productConfigurationRuleListProp;
  };

  set productConfigurationRuleList(value) {
    this.$emit('update:productConfigurationRuleListProp', value);
  }

  async fetchProductConfigurableRule() {
    try {
      this.productConfigurationRuleList = await ProductController.fetchProductConfigurationRule(
        new ProductConfigurationRuleRequestParams()
      );
    } catch (err) {
      this.productConfigurationRuleList = new ProductConfigurationRuleList();
    }
  }

  get totalGrossWeight() {
    let indicator = 0;
    this.arrGrossWeight.map((key: any) => {
      indicator += key;
      return indicator;
    });
    const split = indicator
      .toString()
      .replace(".", ",")
      .split(",");
    const front = split[0];
    const behind = split[1] ? "," + split[1].slice(0, 2) : "";
    return front + behind;
  }

  get totalChargeableWeight() {
    let total: any = 0;
    const x = Number(this.totalGrossWeight.replace(",", "."));
    const y = Number(this.totalVolumeWeight.replace(",", "."));
    if (
      this.totalGrossWeight.includes(",") ||
      this.totalVolumeWeight.includes(",")
    ) {
      total = this.compareTotalGrossAndVolume(x, y);
    } else {
      total = `${x > y ? x : y}`;
    }

    if (this.modelValue.productName === "INTERPACKMAXI") {
      return getRoundedChargeableWeightByRules({
        productType: this.modelValue.productName,
        rule: this.productConfigRuleActive.parameter,
        chargeableWeight: this.compareTotalGrossAndVolume(x, 0)
      });
    }

    const isEligible = isEligibleForMaxVolumeWeightDiscount({
      productType: this.modelValue.productName,
      volumeWeight: this.totalVolumeWeight
    });
    if (isEligible && this.notBookingClient) {
      return getRoundedChargeableWeightByRules({
        productType: this.modelValue.productName,
        rule: this.productConfigRuleActive.parameter,
        chargeableWeight: x
      });
    }
    return getRoundedChargeableWeightByRules({
      productType: this.modelValue.productName,
      rule: this.productConfigRuleActive.parameter,
      chargeableWeight: total
    });
  }
  get notBookingClient() {
    const {
      isPosAccount,
      isAllClient,
      isInternalAccount
    } = AccountController.accountData;

    const posForClient = this.isBookingClient && isPosAccount;
    const clientForClient = this.isFormBookManual && isAllClient;
    const internalForClient = this.isBookingClient && isInternalAccount;

    return !posForClient && !clientForClient && !internalForClient;
  }

  get arrVolumeWeight() {
    return this.listKGs.map((key: any) => {
      key.volumeWeight = Number(key.volumeWeight.toString().replace(/,/g, "."));
      return key.volumeWeight;
    });
  }

  get totalVolumeWeight() {
    let indicator = 0;
    this.arrVolumeWeight.map((key: any) => {
      indicator += key;
      return indicator;
    });
    const split = indicator
      .toString()
      .replace(".", ",")
      .split(",");
    const front = split[0];
    const behind = split[1] ? "," + split[1].slice(0, 2) : "";
    return front + behind;
  }

  compareTotalGrossAndVolume(x: number, y: number) {
    let total = 0;
    if (x > y) {
      total = x;
    } else {
      total = y;
    }
    return total;
  }

  get productConfigRuleActive() {
    const isRetailAllowed =
      this.isFormBookManual && this.getAccount.accountType === "partner";

    return this.productConfigurationRuleList.findProductConfigRule(
      this.modelValue.productName,
      this.modelValue.clientName?.id || this.detailClientID.id,
      isRetailAllowed
    );
  }

  get isFormBookManual() {
    return this.formType === "manual";
  }
  get isBookingClient() {
    return this.formType === "client";
  }

  get detailClientID() {
    return ClientManagementController.detailClientManagement;
  }

  get configHeavyWeightMinimum() {
    return HeavyWeightSurchargeController.heavyWeightMinimum;
  }

  get arrGrossWeight() {
    return this.listKGs.map((key: any) => {
      return Number(key.grossWeight.toString().replace(/,/g, "."));
    });
  }

  removeKGs(index: number) {
    this.isHoverDelete = false;
    this.tempIndexToRemove = index;
    if (this.tempIndexToRemove > -1) {
      this.listKGs.splice(this.tempIndexToRemove, 1);
      this.tempIndexToRemove = -1;
    }

    this.$emit('onSetErrorHws');
  }

  isHoverEnter(indexParam: number) {
    this.isHoverDelete = true;
    this.cacheIndex = indexParam;
  }

  setOnValidationHws(value = "", index = 0) {
    this.showWarningHws =
      this.configHeavyWeightMinimum.minimumExist &&
      this.listKGs.length < 2 &&
      +value?.replace(",", ".") >=
        this.configHeavyWeightMinimum.heavyWeightMinimum;
    this.listKGs[index].errorHws =
      this.configHeavyWeightMinimum.minimumExist &&
      this.listKGs.length > 1 &&
      +value?.replace(",", ".") >=
        this.configHeavyWeightMinimum.heavyWeightMinimum;
  }

  calculationVolumeWeight(index: number) {
    this.indexVolume = index;
    if (!this.listKGs[index]) return
    const length = this.listKGs[index]?.dimension?.length ?? 10;
    const width = this.listKGs[index]?.dimension?.width ?? 10;
    const height = this.listKGs[index]?.dimension?.height ?? 10;
    const dimension = length * width * height;

    const volume = volumeWeightForProduct(this.modelValue.productName);
    this.listKGs[index].volumeWeight = dimension / volume;
    this.division = volume;

    const split = this.listKGs[index].volumeWeight
      .toString()
      .replace(".", ",")
      .split(",");
    const front = split[0];
    const behind = split[1] ? "," + split[1].slice(0, 2) : "";
    this.listKGs[index].convertVolumeWeight = front + behind;
  }

  get isGrossWeight() {
    const x = Number(this.totalGrossWeight.replace(",", "."));
    const y = Number(this.totalVolumeWeight.replace(",", "."));
    return x > y;
  }

  get totalCampaignChargeableWeight() {
    let total: any = 0;
    const x = Number(this.totalGrossWeight.replace(",", "."));
    const y = Number(this.totalVolumeWeight.replace(",", "."));
    if (this.totalGrossWeight || this.totalVolumeWeight) {
      total = totalGrossWeightSikat(
        this.isCampaign,
        x,
        y,
        this.totalGrossWeight,
        this.totalVolumeWeight
      );
    } else {
      total = totalGrossWeightNonSikat(this.isCampaign, x, y);
    }
    return total;
  }
}
</script>
