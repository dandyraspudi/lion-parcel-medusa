<template>
  <div
    :id="id"
    class="flex flex-col py-1 px-2 rounded-lg bg-gray-lp-1000 border border-gray-lp-1400"
    v-click-outside="() => onCloseAnywhere(false)"
  >
    <div class="flex flex-row items-center gap-x-2 mb-1">
      <div class="text-12px text-gray-lp-300 font-semibold">
        {{ $t("bookingShipment.estimation.totalCost") }}
      </div>
      <div v-if="listDiscount.length && !isPosForClient && !adjustmentTariffRuleNonShow && !isClientForClient" class="flex flex-row items-center">
        <div
          v-for="(promo, index) in listDiscount"
          :key="index"
          class="flex items-center"
          :class="{ 'ml-2': index === 0 }"
        >
          <div
            class="flex flex-row bg-green-lp-700 text-white text-10px px-1 rounded-md mb-1 cursor-pointer"
            @mouseenter="onOpenTooltipPromo($event, index)"
            @mouseleave="onOpenTooltipPromo($event, index)"
          >
            <p>{{ promo.promoConfigurationDiscountNominal }}% Off</p>
            <Icons name="info" class="w-3 ml-1" />
          </div>
          <span
            v-if="index !== listDiscount.length - 1 && listDiscount.length > 1"
            class=" text-gray-lp-600 text-16px bold mx-1"
            >+</span
          >
          <OverlayPanel
            :ref="`infoPromo${index}`"
            appendTo="body"
            class="text-center"
            style="width: 200px"
          >
            <p class="text-12px">{{ promo.promoConfigurationName }}</p>
          </OverlayPanel>
        </div>
      </div>
    </div>
    <div v-if="showLoading">
      <skeleton height="1.25rem" width="4.5rem" />
    </div>
    <div v-else class="flex">
      <div
        v-if="formType === 'manual' && dataProfile.account_type === 'partner'"
        class="flex items-center relative mr-2"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          fill="none"
          viewBox="0 0 20 20"
          @click="updateEstimationPrice"
          class="cursor-pointer"
        >
          <path
            :fill="showError ? '#B82025' : '#4D4D4D'"
            fill-rule="evenodd"
            d="M6.217 3.522c1.434-.837 3.105-1.175 4.751-.96 1.647.214 3.175.968 4.347 2.145 1.171 1.176 1.92 2.708 2.127 4.356.057.456-.266.873-.723.93-.457.058-.873-.266-.93-.722-.162-1.282-.744-2.473-1.655-3.388s-2.1-1.502-3.38-1.669c-1.281-.167-2.581.096-3.696.747-.737.43-1.366 1.014-1.847 1.706H7.5c.46 0 .833.373.833.833 0 .46-.373.833-.833.833H3.333c-.46 0-.833-.373-.833-.833V3.333c0-.46.373-.833.833-.833.46 0 .834.373.834.833v1.95c.567-.701 1.26-1.3 2.05-1.761zM3.28 10.007c.457-.058.874.265.932.722.162 1.28.744 2.471 1.655 3.386.912.914 2.1 1.501 3.38 1.668 1.28.166 2.58-.096 3.695-.747.737-.43 1.365-1.012 1.847-1.703H12.5c-.46 0-.833-.373-.833-.833 0-.46.373-.833.833-.833h4.167c.46 0 .833.373.833.833v4.167c0 .46-.373.833-.833.833-.46 0-.834-.373-.834-.833v-1.952c-.567.702-1.26 1.3-2.05 1.76-1.434.837-3.105 1.175-4.75.96-1.646-.214-3.175-.968-4.346-2.144-1.172-1.175-1.92-2.706-2.129-4.353-.058-.457.266-.874.722-.931z"
            clip-rule="evenodd"
          />
        </svg>
      </div>

      <div v-if="showError" class="text-16px text-gray-lp-300">
        {{ $t("bookingV3.shipment.checkTariff.detail.error") }}
      </div>
      <div class="flex" v-else>
        <div
          @click="showDetail"
          class="text-16px flex items-center cursor-pointer text-gray-lp-300 font-semibold"
        >
          {{
            adjustmentTariffRuleNonShow
              ? "-"
              : isPosForClient
              ? prefixCurrency
              : form.isCOD
              ? formType === "client"
                ? "Rp••••••"
                : currency(dataDetail.codAmount)
              : isDiscountActive && !isCODOnly
              ? formType === "client"
                ? `Rp••••••`
                : currency(dataDetail.totalTariffAfterDiscount)
              : formType === "client"
              ? "Rp••••••"
              : currency(bigLabelTotalTariff)
          }}
        </div>

        <button
          class="flex items-center ml-2"
          v-if="formType === 'manual' && dataProfile.account_type === 'partner' && !adjustmentTariffRuleNonShow"
          @mousedown="isMouseDown = true"
          @mouseup="isMouseDown = false"
          @click="showDetail"
          @focus="onFocusTrigger"
          @blur="isShow = false"
          @keydown="onKeydownTrigger"
        >
          <img
            alt="up"
            :class="`cursor-pointer w-4 ${isShow ? '' : 'hidden'}`"
            src="@/app/ui/assets/svg/chevron-up-new.svg"
          />
          <img
            alt="down"
            :class="`cursor-pointer w-4 ${isShow ? 'hidden' : ''}`"
            src="@/app/ui/assets/svg/chevron-down-new.svg"
          />
        </button>
        <div
          v-show="
            !adjustmentTariffRuleNonShow &&
              formType !== 'client' &&
              bigLabelTotalTariff !== dataDetail.totalTariffAfterDiscount
          "
          class="text-12px ml-1 text-gray-lp-600 line-through content-center"
        >
          {{ currency(bigLabelTotalTariff) }}
        </div>
      </div>
    </div>
  </div>
  <detail-estimation
    class="rounded-lg top-parent z-10"
    :isShow="isShow"
    :dataDetail="dataDetail"
    :isDiscountActive="isDiscountActive"
    :isCodRetail="isCodRetail"
    :isForeignCurrency="!accountIsNonForeign"
    :goodsValue="goodsValue"
    :isCOD="form.isCOD"
    :isDFOD="form.isDFOD"
  />
  <ModalErrorBalance v-model="balanceUnderLimit" />
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import DetailEstimation from "./detail-estimation.vue";
import Book from "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import ModalErrorBalance from "@/app/ui/views/shipment/booking/component/modal-error-balance.vue";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { PromoConfigurationListData } from "@/domain/entities/PromoConfiguration";
import { EstimationPrice } from "@/domain/entities/Booking";
import { DetailDiscount } from "@/domain/entities/Tariff";
import formatPriceRM from "@/app/infrastructures/misc/common-library/FormatPriceRM";
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import { SttAdjustmentRule } from "@/domain/entities/ShipmentBooking";
import { ConfigValidationForm } from "@/domain/entities/CreateBookingV3";

interface DiscountInterface {
  status: boolean;
  data: PromoConfigurationListData;
}

class Props {
  id = prop<string>({
    default: "",
    type: String,
  });
  estimationPrice = prop<EstimationPrice>({
    required: true,
    type: EstimationPrice,
  });
  isDisabled = prop<boolean>({
    default: false,
    type: Boolean,
  });
  form = prop<any>({
    default: {},
    type: Object,
  });
  formType = prop<any>({
    default: "",
    type: String,
  });
  discountData = prop<DiscountInterface>({
    default: {
      status: false,
      data: Object,
    },
    type: Object,
  });
  isCodRetail = prop<boolean>({
    default: false,
    type: Boolean,
  });
  goodsValue = prop<any>({
    default: "0",
  });
  isLoading = prop<boolean>({
    default: false,
    type: Boolean,
  });
  isError = prop<boolean>({
    default: false,
    type: Boolean,
  });
  adjustmentRuleTariff = prop<SttAdjustmentRule>({
    default: new SttAdjustmentRule(),
    type: Object
  });
  isEditSttMY = prop<boolean>({
    default: false
  });
  isCustomerApps = prop<boolean>({
    default: false
  });
}

@Options({
  emits: ["updateStatusErrorEmbargo", "refresh"],
  components: {
    Book,
    ModalErrorBalance,
    DetailEstimation,
    Skeleton,
  },
})
export default class CheckTariffV2 extends Vue.with(Props) {
  isShow = false;
  refs: any = {};

  onOpenTooltipPromo(event: any, index: number) {
    const refs: any = this.$refs;
    refs[`infoPromo${index}`].toggle(event);
  }

  unmounted() {
    BookingController.setDefaultEstimationPrice();
  }

  get isCODOnly() {
    return this.form.isCOD === true && this.form.isDFOD === false;
  }

  isMouseDown = false;
  onFocusTrigger() {
    if (this.isMouseDown) return;
    
    this.isShow = true;
  }

  get canShowDetail() {
    return (
      this.formType === "manual" && this.dataProfile.account_type === "partner"
    );
  }
  onKeydownTrigger(e: any) {
    if (!this.canShowDetail) return;

    if (e.key === "Escape" || e.key === "ArrowDown") {
      this.isShow = false;
      e.preventDefault();
      return;
    }

    if (e.key === "ArrowUp") {
      this.isShow = true;
      e.preventDefault();
      return;
    }
  }

  async showDetail() {
    if (
      this.formType === "manual" &&
      this.dataProfile.account_type === "partner"
    ) {
      this.isShow = !this.isShow;
    }
  }

  async updateEstimationPrice() {
    this.$emit("refresh");
  }

  get dataDetail() {
    if (!this.isDisabled) {
      return {
        ...this.estimationPrice,
        discountBoards:
          this.estimationPrice.listDiscount.filter(
            (item: DetailDiscount) =>
              item.pdcCategory === "tactical" || item.pdcCategory === "campaign"
          ) || [],
      };
    }

    return new EstimationPrice();
  }

  get bigLabelTotalTariff() {
    return this.dataDetail.totalTariff;
  }

  isOpenTooltip = false;
  onOpenTooltip(value: boolean) {
    this.isOpenTooltip = value;
  }

  onCloseAnywhere(value: boolean) {
    this.isShow = value;
  }

  currency(curr: number) {
    return !this.accountIsNonForeign || this.isEditSttMY
      ? this.currencyRinggit(curr)
      : this.currencyRupiah(curr);
  }

  currencyRupiah(curr: number) {
    if (curr) {
      return formatPrice(curr);
    }
    return formatPrice(0);
  }

  currencyRinggit(curr: number) {
    if (curr) {
      return formatPriceRM(curr);
    }
    return formatPriceRM(0);
  }

  get dataProfile() {
    return AccountController.accountData;
  }

  get balanceData() {
    return BalanceController.balanceData;
  }

  get isErrorEmbargo() {
    return BookingController.isErrorEmbargo;
  }

  showDiscountNominal = false;
  get isDiscountActive() {
    return this.discountData.status || this.dataDetail.isPromo;
  }

  get prefixCurrency() {
    return this.accountIsNonForeign ? "Rp••••••" : "RM••••••";
  }

  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }

  get listDiscount() {
    return this.dataDetail.listDiscount.length > 0
      ? this.dataDetail.listDiscount
          .filter(
            (item: DetailDiscount) =>
              item.pdcCategory === "tactical" || item.pdcCategory === "campaign"
          )
          .map((item: DetailDiscount) => {
            return new PromoConfigurationListData({
              promoConfigurationName: `${
                item.pdcName
              } sampai dengan ${formatDateWithoutTime(item.pdcEndDate)}`,
              promoConfigurationDiscountNominal: item.pdcPromoDiscount,
            });
          })
      : this.discountData;
  }

  get showLoading() {
    return this.isLoading;
  }

  get showError() {
    return this.isError;
  }

  get adjustmentTariffRuleNonShow() {
    return this.adjustmentRuleTariff.rule.includes(this.configValidationForm.NON_SHOW);
  }

  get configValidationForm() {
    return ConfigValidationForm;
  }

  get isPosForClient() {
    return this.formType === "client" && this.dataProfile.account_type !== "client"
  }
  
  get isClientForClient() {
    return this.formType === "client" && this.dataProfile.account_type === "client"
  }
}
</script>
<style scoped>
.line-through {
  text-decoration: line-through;
}
div.top-parent {
  position: absolute;
  bottom: 65%;
}
</style>
