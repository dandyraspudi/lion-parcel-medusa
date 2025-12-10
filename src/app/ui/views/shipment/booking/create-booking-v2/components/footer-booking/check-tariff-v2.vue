<template>
  <div class="flex flex-col" v-click-outside="() => onCloseAnywhere(false)">
    <div class="text-12px xxl:text-14px text-gray-lp-300 font-semibold">{{ $t('bookingShipment.estimation.totalCost') }}</div>
    <div class="flex">
      <div 
        v-if="formType === 'manual' && dataProfile.account_type === 'partner'"
        class="flex items-center relative"
      >
        <Tooltip
          v-show="isOpenTooltip"
          title=""
          :message="$t('bookingShipment.tooltip.updateCost')"
          footer=""
          :isArrowBottom="false"
          isArrowRight
          style="width: 150px; margin-top: -0.5em; margin-left: -11em"
        />
        <img
          class="cursor-pointer"
          alt=""
          src="@/app/ui/assets/svg/refresh.svg"
          @mouseenter="onOpenTooltip(true)"
          @mouseleave="onOpenTooltip(false)"
          @click="updateEstimationPrice"
        />
      </div>

      <div
        @click="showDetail"
        class="text-20px flex items-center cursor-pointer ml-2 text-red-lp-100 font-semibold"
      >
        {{
          formType === "client" || dataProfile.account_type === "client"
            ? prefixCurrency
            : (payload.isCOD ? currency(dataDetail.codAmount) : (isDiscountActive && !isCODOnly ? currency(dataDetail.totalTariffAfterDiscount) : currency(bigLabelTotalTariff)))
        }}
      </div>

      <div 
        class="flex items-center ml-2"
        v-if="formType === 'manual' && dataProfile.account_type === 'partner'"
        @click="showDetail"
      >
        <img
          alt="up"
          :class="`cursor-pointer ${isShow ? '' : 'hidden'}`"
          src="@/app/ui/assets/svg/chevron-up-light.svg"
        />
        <img
          alt="down"
          :class="`cursor-pointer ${isShow ? 'hidden' : ''}`"
          src="@/app/ui/assets/svg/chevron-down-light.svg"
        />
      </div>
    </div>

    <div class="flex cursor-pointer" @click="showDetail">
      <discount
        v-if="
          formType === 'manual' &&
            dataProfile.account_type === 'partner' &&
            isDiscountActive
        "
        :showDiscountNominal="isCODOnly ? false : showDiscountNominal"
        :discountData="discountData.data"
        :tariffAfterDiscount="bigLabelTotalTariff"
        :defaultDiscount="dataDetail.listDiscount"
      />
    </div>
  </div>
  <detail-estimation
    class="rounded-lg top-parent"
    :isShow="isShow"
    :dataDetail="dataDetail"
    :isDiscountActive="isDiscountActive"
    :isCodRetail="isCodRetail"
    :isForeignCurrency="!accountIsNonForeign"
    :goodsValue="goodsValue"
    :isCOD="payload.isCOD"
    :isDFOD="payload.isDFOD"
  />
  <ModalErrorBalance v-model="balanceUnderLimit" />
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, prop, Vue } from "vue-class-component";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import Discount from "./components/discount.vue";
import DetailEstimation from "./components/detail-estimation.vue";
import Book from "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue";
import { PropType } from "vue";
import { BookingController } from "@/app/ui/controllers/BookingController";
import formatPriceIDR from "@/app/infrastructures/misc/common-library/FormatPriceIDR";
import { AccountController } from "@/app/ui/controllers/AccountController";
import ModalErrorBalance from "@/app/ui/views/shipment/booking/component/modal-error-balance.vue";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { PromoConfigurationListData } from "@/domain/entities/PromoConfiguration";
import { EstimationPrice } from "@/domain/entities/Booking";
import { GetEstimationPrice } from "@/data/payload/api/BookingRequest";
import { DetailDiscount } from "@/domain/entities/Tariff";
import formatPriceRM from "@/app/infrastructures/misc/common-library/FormatPriceRM";
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";
import { debounce } from "lodash";

interface DiscountInterface {
  status: boolean;
  data: PromoConfigurationListData;
}

class Props {
  isBooking = prop<boolean>({
    default: false
  });
  onNextPackage = prop<any>({
    default: Function as PropType<() => void>,
    type: Function
  });
  isDisabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  bookingType = prop<string>({
    default: "",
    type: String
  });
  payload = prop<any>({
    default: {},
    type: Object
  });
  accountRefAndCommodity = prop<any>({
    default: {},
    type: Object
  });
  formType = prop<any>({
    default: "",
    type: String
  });
  discountData = prop<DiscountInterface>({
    default: {
      status: false,
      data: Object
    },
    type: Object
  });
  isCodRetail = prop<boolean>({
    default: false,
    type: Boolean
  });
  goodsValue = prop<any>({
    default: "0"
  });
}

@Options({
  emits: ["updateStatusErrorEmbargo"],
  components: {
    Tooltip,
    Book,
    ModalErrorBalance,
    Discount,
    DetailEstimation
  },
  watch: {
    "payload.productName": function() {
      this.resetEstimasiDiscount();
    },
    "payload.destinationCity": function() {
      this.resetEstimasiDiscount();
    },
    "payload.sttGrossWeight": function() {
      this.resetEstimasiDiscount();
    },
    "payload.sttVolumeWeight": function() {
      this.resetEstimasiDiscount();
    },
    payloadGetEstimation: {
      handler() {
        this.onGetEstimation();
      },
      immediate: true,
      deep: true
    }
  }
})
export default class CheckTariffV2 extends Vue.with(Props) {
  isShow = false;

  unmounted() {
    BookingController.setDefaultEstimationPrice();
  }

  get isCODOnly() {
    return this.payload.isCOD === true && this.payload.isDFOD === false;
  }

  async showDetail() {
    if (
      this.formType === "manual" &&
      this.dataProfile.account_type === "partner"
    ) {
      this.isShow = !this.isShow;
      if (this.isShow) {
        const resultData = await this.getEstimationPrice();
        if (resultData) {
          this.setLabelTotalTarif = this.dataDetail.totalTariff;
        } else {
          this.setLabelTotalTarif = 0;
        }
      }
    }
  }

  async updateEstimationPrice() {
    if (this.isBalanceUnderLimitForPos) {
      this.balanceUnderLimit = true;
      return;
    }
    const resultData = await this.getEstimationPrice();
    if (resultData) {
      this.setLabelTotalTarif = this.dataDetail.totalTariff;
    } else {
      this.setLabelTotalTarif = 0;
    }

    this.balanceUnderLimit = this.isBalanceLessThenEstimationForPos;
    return resultData;
  }

  async getEstimationPrice() {
    if (!this.isDisabled) {
      this.showDiscountNominal = true;
      const piecesDelivery: any = [];
      this.payload.sttPieces.map((item: any) => {
        piecesDelivery.push({
          // eslint-disable-next-line @typescript-eslint/camelcase
          piece_length: item.stt_piece_length,
          // eslint-disable-next-line @typescript-eslint/camelcase
          piece_width: item.stt_piece_width,
          // eslint-disable-next-line @typescript-eslint/camelcase
          piece_height: item.stt_piece_height,
          // eslint-disable-next-line @typescript-eslint/camelcase
          piece_gross_weight: item.stt_piece_gross_weight
        });
      });

      const payload = new GetEstimationPrice({
        originId: this.payload.originDistrict,
        destinationId: this.payload.destinationDistrict,
        commodityId: this.accountRefAndCommodity.commodityId,
        productType: this.payload.productName,
        accountType: this.accountTypePayload,
        accountRefId:
          this.formType === "manual"
            ? AccountController.accountData.account_type_detail.id
            : this.payload.clientName.id,
        goodsPrice: this.payload.estimationPrice,
        insuranceType: this.payload.insurance,
        isWoodpacking: this.payload.isWoodpack,
        isHaveTaxId: !!this.payload.taxNumber,
        pieces: piecesDelivery,
        isCod: this.payload.isCOD,
        isDfod: this.payload.isDFOD,
        codHandling: "",
        isPad: this.payload.isPAD,
        codAmount: this.payload.estimationPrice,
        isDisablePromo:
          this.formType === "manual" &&
          AccountController.accountData.isPosAccount
            ? false
            : true,
        promoAppliedTo: "retail"
      })
      return BookingController.getEstimationPrice(payload);
    }
  }

  get payloadGetEstimation() {
    const piecesDelivery: any = [];
    this.payload.sttPieces.map((item: any) => {
      piecesDelivery.push({
        // eslint-disable-next-line @typescript-eslint/camelcase
        piece_length: item.stt_piece_length,
        // eslint-disable-next-line @typescript-eslint/camelcase
        piece_width: item.stt_piece_width,
        // eslint-disable-next-line @typescript-eslint/camelcase
        piece_height: item.stt_piece_height,
        // eslint-disable-next-line @typescript-eslint/camelcase
        piece_gross_weight: item.stt_piece_gross_weight
      });
    });

    return new GetEstimationPrice({
      originId: this.payload.originDistrict,
      destinationId: this.payload.destinationDistrict,
      commodityId: this.accountRefAndCommodity.commodityId,
      productType: this.payload.productName,
      accountType: this.accountTypePayload,
      accountRefId:
        this.formType === "manual"
          ? AccountController.accountData.account_type_detail.id
          : this.payload.clientName.id,
      goodsPrice: this.payload.estimationPrice,
      insuranceType: this.payload.insurance,
      isWoodpacking: this.payload.isWoodpack,
      isHaveTaxId: !!this.payload.taxNumber,
      pieces: piecesDelivery,
      isCod: this.payload.isCOD,
      isDfod: this.payload.isDFOD,
      codHandling: "",
      isPad: this.payload.isPAD,
      codAmount: this.payload.estimationPrice,
      isDisablePromo:
        this.formType === "manual" && AccountController.accountData.isPosAccount
          ? false
          : true,
      promoAppliedTo: "retail"
    });
  }

  onGetEstimation = debounce(function(this: CheckTariffV2) {
    if (!this.isValidPayloadGetEstimation) return;

    BookingController.getEstimationPrice(this.payloadGetEstimation);
  }, 500);

  get isValidPayloadGetEstimation() {
    const {
      originDistrict,
      destinationDistrict,
      productName,
      estimationPrice,
      clientName,
      insurance,
      sttPieces
    } = this.payload;

    const accountRefId =
      this.formType === "manual"
        ? AccountController.accountData.account_type_detail?.id
        : clientName?.id;

    const sttPiecesValid = sttPieces.every(
      ({
        stt_piece_length,
        stt_piece_width,
        stt_piece_height,
        stt_piece_gross_weight
      }: any) =>
        [
          stt_piece_length,
          stt_piece_width,
          stt_piece_height,
          stt_piece_gross_weight
        ].every(Boolean)
    );

    return [
      originDistrict,
      destinationDistrict,
      this.accountRefAndCommodity?.commodityId,
      productName,
      this.accountTypePayload,
      accountRefId,
      estimationPrice,
      insurance,
      sttPiecesValid
    ].every(Boolean);
  }

  get accountTypePayload() {
    let accountType = this.formType;
    if (this.formType === "manual") {
      accountType =
        AccountController.accountData.account_type === "partner"
          ? "pos"
          : AccountController.accountData.account_type;
    }

    return accountType;
  }

  get dataDetail() {
    if (!this.isDisabled) {
      return {
        ...BookingController.estimationPrice,
        discountBoards: BookingController.estimationPrice.listDiscount
          .filter((item: DetailDiscount) => item.pdcCategory === 'tactical' || item.pdcCategory === 'campaign') || []
      };
    }

    return {
      totalTariff: 0,
      discount: 0,
      isPromo: false
    };
  }

  bigLabelTotalTariff = 0;
  get getLabelTotalTarif() {
    return this.bigLabelTotalTariff;
  }

  set setLabelTotalTarif(value: number) {
    this.bigLabelTotalTariff = value;
  }
  get setLabelTotalTarif() {
    return this.bigLabelTotalTariff;
  }

  isOpenTooltip = false;
  onOpenTooltip(value: boolean) {
    this.isOpenTooltip = value;
  }

  onCloseAnywhere(value: boolean) {
    this.isShow = value;
  }

  currency(curr: number) {
    return this.accountIsNonForeign ? this.currencyRupiah(curr) : this.currencyRinggit(curr);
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

  balanceUnderLimit = false;
  get isBalanceUnderLimitForPos() {
    if (this.formType === "manual") {
      return (
        BalanceController.balanceData.walletBalance <
          this.dataProfile.limit_rule_min_balance &&
        this.dataProfile.account_type === "partner"
      );
    }
    return false;
  }
  get isBalanceLessThenEstimationForPos() {
    return (
      BalanceController.balanceData.walletBalance < this.setLabelTotalTarif &&
      this.dataProfile.account_type === "partner"
    );
  }

  get isErrorEmbargo() {
    return BookingController.isErrorEmbargo;
  }

  showDiscountNominal = false;
  get isDiscountActive() {
    return this.discountData.status || this.dataDetail.isPromo;
  }

  resetEstimasiDiscount() {
    this.setLabelTotalTarif = 0;
    BookingController.setEstimationPrice(
      new EstimationPrice({
        totalTariffAfterDiscount: 0,
        totalTariff: 0,
        isPromo: false
      })
    );
  }

  get prefixCurrency() {
    return this.accountIsNonForeign ? "IDR -" : "RM -";
  }

  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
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
