<template>
  <div
    v-if="isShow"
    class="
      absolute
      overflow-y-auto
      border-l border-r
      flex flex-col
      bg-white
      rounded-bl rounded-br
      shadow
    "
    :style="`margin-top: ${isDiscountActive ? '100px' : '76px'}; max-height: 85vh; width: 400px;`"
  >
    <div class="border-b border-gray-lp-400 py-4">
      <div class="inline">
        <div class="font-semibold text-16px pr-2 pl-4 float-left">{{ $t('bookingV3.shipment.checkTariff.label') }}</div>
        <div
          v-if="showProductType"
          class="text-black-lp-200 pr-3 float-right"
        >
          <div class="rounded px-2 py-0 bg-gray-lp-400 text-14px">
            <span class="capitalize">{{ dataDetail.productType }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="border-b border-gray-lp-400 py-4">
      <div class="inline">
        <div class="text-gray-lp-600 text-14px float-left pl-4">
          <div class="pt-2">{{ $t('bookingV3.shipment.checkTariff.detail.ratesAndsurcharge') }}</div>
          <div class="pt-2">{{ $t('bookingV3.shipment.checkTariff.detail.originRates') }}</div>
          <div class="pt-2">{{ $t('bookingV3.shipment.checkTariff.detail.destinationRates') }}</div>
          <div class="pt-2 text-black-lp-300">{{ $t('bookingV3.shipment.checkTariff.detail.shippingCost') }}</div>
        </div>
        <div class="text-gray-lp-600 text-14px pr-4 float-right">
          <div class="pt-2 text-right">
            {{ currency(dataDetail.cityRates) }}
          </div>
          <div class="pt-2 text-right">
            {{ currency(dataDetail.originDistrictRate) }}
          </div>
          <div class="pt-2 text-right">
            {{ currency(dataDetail.destinationDistrictRate) }}
          </div>
          <div class="pt-2 text-right text-black-lp-300">
            {{ currency(dataDetail.shippingCost) }}
          </div>
        </div>
      </div>
    </div>

    <div class="border-b border-gray-lp-400 py-4">
      <div class="inline">
        <div class="text-gray-lp-600 text-14px float-left pl-4">
          <div class="pt-2">{{ $t('bookingV3.shipment.checkTariff.detail.surcharge.commodity') }}</div>
          <div class="pt-2">{{ $t('bookingV3.shipment.checkTariff.detail.surcharge.weight') }}</div>
          <div class="pt-2">{{ $t('bookingV3.shipment.checkTariff.detail.surcharge.document') }}</div>
          <div class="pt-2">{{ $t('bookingV3.shipment.checkTariff.detail.surcharge.woodpacking') }}</div>
          <div class="pt-2 text-black-lp-300">{{ $t('bookingV3.shipment.checkTariff.detail.surcharge.total') }}</div>
        </div>
        <div class="text-gray-lp-600 text-14px pr-4 float-right">
          <div class="pt-2 text-right">
            {{ currency(dataDetail.commoditySurcharge) }}
          </div>
          <div class="pt-2 text-right">
            {{ currency(dataDetail.heavyWeightSurcharge) }}
          </div>
          <div class="pt-2 text-right">
            {{ currency(dataDetail.documentSurcharge) }}
          </div>
          <div class="pt-2 text-right">
            {{ currency(dataDetail.woodpackingRates) }}
          </div>
          <div class="pt-2 text-right text-black-lp-300">
            {{ currency(dataDetail.additionalCost) }}
          </div>
        </div>
      </div>
    </div>

    <div class="border-b border-gray-lp-400 py-4 flex-col flex">
      <div class="inline">
        <div class="text-black-lp-300 text-14px float-left pl-4">
          <div class="pt-2 flex">
            <p>{{ $t('bookingV3.shipment.checkTariff.detail.insurance.protection') }}</p>
            <span
              v-if="dataDetail.insuranceName"
              class="text-black-lp-200 ml-1"
            >
              <span
                class="rounded px-2 py-0 bg-gray-lp-400 text-14px"
              >
                <span class="capitalize">{{
                  dataDetail.insuranceName?.replace("Insurance", "")
                }}</span>
              </span>
            </span>
          </div>
        </div>
        <div class="text-black-lp-300 text-14px pr-4 float-right">
          <div class="pt-2 text-right">
            {{ currency(dataDetail.insuranceRates - dataDetail.insuranceAdminFee) }}
          </div>
        </div>
      </div>
      <div class="inline" v-if="!accountIsForeign">
        <div class="text-black-lp-300 text-14px float-left pl-4">
          <div class="pt-2 flex">
            <p>{{ $t('bookingV3.shipment.checkTariff.detail.insurance.adminFee') }}</p>
          </div>
        </div>
        <div class="text-black-lp-300 text-14px pr-4 float-right">
          <div class="pt-2 text-right">
            {{ currency(dataDetail.insuranceAdminFee) }}
          </div>
        </div>
      </div>
    </div>

    <div
      class="border-b border-gray-lp-400 py-4"
      v-if="!isForeignCurrency && (isCOD || isDFOD)"
    >
      <div class="inline">
        <div class="text-black-lp-300 text-14px float-left pl-4">
          <div class="pt-2">{{ $t('bookingV3.shipment.checkTariff.detail.cod.itemPrice') }}</div>
          <div class="pt-2">{{ $t('bookingV3.shipment.checkTariff.detail.cod.cost') }}</div>
        </div>
        <div class="text-black-lp-300 text-14px pr-4 float-right">
          <div class="pt-2 text-right">
            {{ isDFOD ? currency(0) : currency(goodsValue) }}
          </div>
          <div class="pt-2 text-right">
            {{ currency(dataDetail.codFee) }}
          </div>
        </div>
      </div>
    </div>

    <div v-if="isDiscountActive && dataDetail.discountBoards" class="border-b border-gray-lp-400 py-4">
      <div class="inline" v-for="(promo, index) in dataDetail.discountBoards" :key="index">
        <div class="flex flex-row justify-between">
          <div class="flex text-gray-lp-300 text-14px float-left pl-4">
            <div class=" w-32">{{ startCase(promo.pdcCategory) }} promo</div>
            <div class="items-center ml-2 mt-0.5">
              <div
                class="
                  flex flex-row
                  bg-green-lp-700
                  text-white text-10px
                  px-1
                  rounded-md
                  cursor-pointer
                "
                @mouseenter="onOpenTooltipPromo($event, index)"
                @mouseleave="onOpenTooltipPromo($event, index)"
              >
                <p>{{ promo.pdcPromoDiscount }}% Off</p>
                <Icons name="info" class="w-3 ml-1" />
              </div>
              <OverlayPanel
                :ref="`infoPromo${index}`"
                appendTo="body"
                class="text-center"
                style="width: 200px"
              >
                <p class="text-12px">{{ promo.pdcName }} sampai dengan {{ formatDateWithoutTime(promo.pdcEndDate) }}</p>
              </OverlayPanel>
            </div>
          </div>
          <div class="text-gray-lp-300 text-14px pr-4 float-right">
            {{ currency(promo.pdcDiscountAmount) }}
          </div>
        </div>
      </div>
    </div>

    <div class="border-b border-gray-lp-400 py-4 rounded">
      <div class="inline items-center content-cente font-semiboldr">
        <div class="text-14px float-left pl-4 items-center">
          <div
            :class="
              `${
                isDiscountActive && !isCODOnly ? 'pt-5' : 'pt-2'
              } text-black-lp-300 items-center`
            "
          >
            {{
              isCOD || isDFOD
                ? $t('bookingV3.shipment.checkTariff.detail.chargesPayable')
                : $t('bookingV3.shipment.checkTariff.label')
            }}
          </div>
        </div>
        <div class="pr-4 float-right">
          <div
            :class="
              `pt-2 text-right text-16px ${
                isDiscountActive && !isCODOnly
                  ? 'text-gray-lp-600 line-through'
                  : 'text-red-lp-100 font-semibold'
              }`
            "
          >
            {{
              isCODOnly || (!isDiscountActive && isDFOD)
                ? currency(dataDetail.codAmount)
                : currency(dataDetail.totalTariff)
            }}
          </div>
          <div
            v-if="isDiscountActive && !isCODOnly"
            class="text-right text-16px text-red-lp-100"
          >
            {{
              isDFOD
                ? currency(dataDetail.codAmount)
                : currency(dataDetail.totalTariffAfterDiscount)
            }}
          </div>
        </div>
      </div>
    </div>

    <div class="border-b border-gray-lp-400 py-4">
      <div class="inline">
        <div class="text-14px float-left pl-4">
          <div class="text-yellow-lp-100 ">
            {{ $t('bookingV3.shipment.checkTariff.detail.estimationTax') }}
          </div>
          <div v-if="isCodRetail" class="pt-2" style="color: #3D368F;">{{ $t('bookingV3.shipment.checkTariff.detail.returnCost') }}</div>
        </div>
        <div class="text-14px pr-4 float-right">
          <div class="pt-2 text-right text-yellow-lp-100">
            {{ currency(dataDetail.taxRates) }}
          </div>
          <div v-if="isCodRetail" class="pt-2 text-right" style="color: #3D368F;">
            {{ currency(codReturnFee) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import formatPriceRP from "@/app/infrastructures/misc/common-library/FormatPriceRP";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import startCase from "lodash/startCase";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";
import formatPriceRM from "@/app/infrastructures/misc/common-library/FormatPriceRM";
import { AccountController } from "@/app/ui/controllers/AccountController";

class Props {
  isShow = prop<boolean>({
    default: false,
    type: Boolean
  });
  showProductType = prop<boolean>({
    default: false,
    type: Boolean
  });
  dataDetail = prop<any>({
    default: {},
    type: Object
  });
  isDiscountActive = prop<boolean>({
    default: false,
    type: Boolean
  });
  isCodRetail = prop<boolean>({
    default: false,
    type: Boolean
  });
  isCOD = prop<boolean>({
    default: false,
    type: Boolean
  });
  isDFOD = prop<boolean>({
    default: false,
    type: Boolean
  });
  isForeignCurrency = prop<boolean>({
    default: false,
    type: Boolean
  });
  goodsValue = prop<any>({
    default: "0"
  });
}

@Options({})
export default class DetailEstimation extends Vue.with(Props) {
  get isEnableCodBooking() {
    return FlagsMedusa.config_new_cod_booking_enable.isEnabled();
  }

  currency(curr: number) {
    return this.isForeignCurrency ? this.currencyRinggit(curr) : this.currencyRupiah(curr);
  }

  currencyRupiah(curr: number) {
    if (curr) {
      return formatPriceRP(curr);
    }
    return formatPriceRP(0);
  }

  currencyRinggit(curr: number) {
    if (curr) {
      return formatPriceRM(curr);
    }
    return formatPriceRM(0);
  }

  get codReturnFee() {
    return this.dataDetail.totalTariff > 0
      ? (this.dataDetail.totalTariff - this.dataDetail.codFee) * 0.5
      : 0;
  }

  get isCODOnly() {
    return this.isCOD === true && this.isDFOD === false;
  }

  startCase(value: string) {
    return startCase(value);
  }

  formatDateWithoutTime(value: string) {
    return formatDateWithoutTime(value);
  }

  refs: any = {};
  onOpenTooltipPromo(event: any, index: number) {
    const refs: any = this.$refs;
    refs[`infoPromo${index}`].toggle(event);
  }

  get accountIsForeign() {
    return AccountController.accountData.accountIsForeign;
  }
}
</script>
