<template>
  <div class="font-montserrat text-10px md:text-12px xxl:text-14px">
    <div
      class="justify-end items-center flex overflow-hidden fixed inset-0 z-40 outline-none focus:outline-none"
    >
      <loading-detail v-if="isLoading" :onClose="onClose" />
      <div
        v-else
        class="relative w-9/12 md:w-5/12 h-screen flex flex-col justify-between bg-white"
      >
        <div class="border-b border-gray-lp-400 pb-4" :class="`${ isIOSPlatform ? 'pt-12' : 'pt-10'}`">
          <div class="px-8 inline-flex justify-between w-full">
            <div class="font-semibold text-20px mr-4">{{ isAccountCountryOutsideID ? 'Rates Detail' : 'Detail Tarif'}}</div>
            <img
              src="@/app/ui/assets/svg/x.svg"
              class="w-4 cursor-pointer"
              @click="onClose"
              alt="x"
            />
          </div>
        </div>
        <div class="px-4 py-2 overflow-auto h-screen">
          <OtopackWarning
            v-if="isAnyOtopack"
            :isDetail="true"
            :isNotAllProduct="isNotAllProduct"
          />
          <EmbargoWarning
            v-if="isAnyEmbargo"
            :isDetail="true"
            :isFullEmbargo="isFullEmbargo"
          />
          <div class="px-4 pt-2">
            <div class="flex flex-row my-4">
              <div class="w-1/2 flex flex-col">
                <div class="font-semibold text-gray-lp-300">{{$t('shipmentRates.detailRates.product')}}</div>
                <div class="my-2 mr-4 text-red-lp-100 font-normal">
                  {{ detailData?.productType }}
                </div>
              </div>
            </div>
            <div class="flex flex-row my-4">
              <div class="w-1/2 flex flex-col">
                <div class="font-semibold text-gray-lp-300">{{$t('shipmentRates.detailRates.commodity')}}</div>
                <div class="flex">
                  <div
                    class="my-2 mr-4 text-gray-lp-300 px-2 inline-flex capitalize bg-gray-lp-200 rounded"
                  >
                    {{
                      detailData?.commodityName === "Default"
                        ? "All Commodity"
                        : isAccountCountryOutsideID || isInternalOutsideID  ? detailData.commodityNameEn : detailData?.commodityName
                    }}
                  </div>
                </div>
              </div>
              <div class="w-1/2 flex flex-col">
                <div class="font-semibold text-gray-lp-300">Client/Partner</div>
                <div class="flex">
                  <div
                    class="my-1 text-gray-lp-300 px-2 inline-flex capitalize bg-gray-lp-200 rounded"
                  >
                    {{
                      detailData?.accountRefName === ""
                        ? "Retail"
                        : detailData?.accountRefName
                    }}
                  </div>
                </div>
              </div>
            </div>
            <div class="flex flex-row my-4">
              <div class="w-1/2 flex flex-col">
                <div class="font-semibold text-gray-lp-300">Base Rate</div>
                <div class="my-2 mr-4 text-gray-lp-300">
                  {{ formatPrice(detailData?.baseRate) }}
                </div>
              </div>
              <div class="w-1/2 flex flex-col">
                <div class="font-semibold text-gray-lp-300">
                  Heavyweight Surcharge
                </div>
                <div
                  v-if="detailData?.isPromo && detailData?.heavyWeightSurcharge && quantifiers('total_tariff')"
                  class="flex flex-row"
                >
                  <div class="my-2 text-gray-lp-600">
                    <s>{{ formatPrice(detailData?.heavyWeightSurcharge) }}</s>
                  </div>
                  <div class="my-2 text-gray-lp-300 ml-2">
                    {{
                      formatPrice(detailData?.heavyWeightSurchargeAfterDiscount)
                    }}
                  </div>
                </div>
                <div v-else class="my-2 mr-4 text-gray-lp-300">
                  {{ formatPrice(detailData?.heavyWeightSurcharge) }}
                </div>
              </div>
            </div>
            <div class="flex flex-row my-4">
              <div class="w-1/2 flex flex-col">
                <div class="font-semibold text-gray-lp-300">Commodity Rate</div>
                <div
                  v-if="detailData?.isPromo && detailData?.commodityRate && quantifiers('total_tariff')"
                  class="flex flex-row"
                >
                  <div class="my-2 text-gray-lp-600">
                    <s>{{ formatPrice(detailData?.commodityRate) }}</s>
                  </div>
                  <div class="my-2 text-gray-lp-300 ml-2">
                    {{
                      formatPrice(detailData?.commoditySurchargeAfterDiscount)
                    }}
                  </div>
                </div>
                <div v-else class="my-2 mr-4 text-gray-lp-300">
                  {{ formatPrice(detailData?.commodityRate) }}
                </div>
              </div>
              <div class="w-1/2 flex flex-col">
                <div class="font-semibold text-gray-lp-300">
                  Document Surcharge
                </div>
                <div
                  v-if="detailData?.isPromo && detailData?.documentSurcharge && quantifiers('total_tariff')"
                  class="flex flex-row"
                >
                  <div class="my-2 text-gray-lp-600">
                    <s>{{ formatPrice(detailData?.documentSurcharge) }}</s>
                  </div>
                  <div class="my-2 text-gray-lp-300 ml-2">
                    {{
                      formatPrice(detailData?.documentSurchargeAfterDiscount)
                    }}
                  </div>
                </div>
                <div v-else class="my-2 mr-4 text-gray-lp-300">
                  {{ formatPrice(detailData?.documentSurcharge) }}
                </div>
              </div>
            </div>
            <div class="border-b my-8"></div>
            <div class="flex flex-row my-4">
              <div class="w-1/2 flex flex-col">
                <div class="font-semibold text-gray-lp-300">
                  Origin Forward Rate
                </div>
                <div
                  v-if="detailData?.isPromo && detailData?.originDistrictRate && (quantifiers('total_tariff') || quantifiers('origin_forward_rate'))"
                  class="flex flex-row"
                >
                  <div class="my-2 text-gray-lp-600">
                    <s>{{ formatPrice(detailData?.originDistrictRate) }}</s>
                  </div>
                  <div class="my-2 text-gray-lp-300 ml-2">
                    {{
                      formatPrice(detailData?.originDistrictRateAfterDiscount)
                    }}
                  </div>
                </div>
                <div v-else class="my-2 mr-4 text-gray-lp-300">
                  {{ formatPrice(detailData?.originDistrictRate) }}
                </div>
              </div>
              <div class="w-1/2 flex flex-col">
                <div class="font-semibold text-gray-lp-300">Publish Rate</div>
                <div
                  v-if="detailData?.isPromo && detailData?.publishRate && (quantifiers('total_tariff') || quantifiers('publish_rate'))"
                  class="flex flex-row"
                >
                  <div class="my-2 text-gray-lp-600">
                    <s>{{ formatPrice(detailData?.publishRate) }}</s>
                  </div>
                  <div class="my-2 text-gray-lp-300 ml-2">
                    {{ formatPrice(detailData?.publishRateAfterDiscount) }}
                  </div>
                </div>
                <div v-else class="my-2 mr-4 text-gray-lp-300">
                  {{ formatPrice(detailData?.publishRate) }}
                </div>
              </div>
            </div>
            <div class="flex flex-row my-4">
              <div class="w-1/2 flex flex-col">
                <div class="font-semibold text-gray-lp-300">
                  Shipping Surcharge
                </div>
                <div
                  v-if="
                    detailData?.isPromo && detailData?.shippingSurchargeRate && (quantifiers('total_tariff') || quantifiers('shipping_surcharge'))
                  "
                  class="flex flex-row"
                >
                  <div class="my-2 text-gray-lp-600">
                    <s>{{ formatPrice(detailData?.shippingSurchargeRate) }}</s>
                  </div>
                  <div class="my-2 text-gray-lp-300 ml-2">
                    {{
                      formatPrice(
                        detailData?.shippingSurchargeRateAfterDiscount
                      )
                    }}
                  </div>
                </div>
                <div v-else class="my-2 mr-4 text-gray-lp-300">
                  {{ formatPrice(detailData?.shippingSurchargeRate) }}
                </div>
              </div>
              <div class="w-1/2 flex flex-col">
                <div class="font-semibold text-gray-lp-300">
                  Destination Forward Rate
                </div>
                <div
                  v-if="
                    detailData?.isPromo && detailData?.destinationDistrictRate && (quantifiers('total_tariff') || quantifiers('destination_forward_rate'))
                  "
                  class="flex flex-row"
                >
                  <div class="my-2 text-gray-lp-600">
                    <s>{{
                      formatPrice(detailData?.destinationDistrictRate)
                    }}</s>
                  </div>
                  <div class="my-2 text-gray-lp-300 ml-2">
                    {{
                      formatPrice(
                        detailData?.destinationDistrictRateAfterDiscount
                      )
                    }}
                  </div>
                </div>
                <div v-else class="my-2 mr-4 text-gray-lp-300">
                  {{ formatPrice(detailData?.destinationDistrictRate) }}
                </div>
              </div>
            </div>
            <div class="border-b my-8"></div>
            <div class="flex flex-row my-4">
              <div class="w-1/2 flex flex-col">
                <div class="font-semibold text-gray-lp-300">{{$t('shipmentRates.detailRates.shipmentRates')}}</div>
                <div v-if="detailData?.isPromo" class="flex flex-col">
                  <div class="mt-2 mr-4 text-14px text-gray-lp-600 font-medium">
                    <s>{{ formatPrice(detailData?.totalTariff) }}</s>
                  </div>
                  <div class="mr-4 text-20px text-red-lp-100 font-medium">
                    {{ formatPrice(detailData?.totalTariffAfterDiscount) }}
                  </div>
                </div>
                <div
                  v-else
                  class="my-2 mr-4 text-20px text-red-lp-100 font-medium"
                >
                  {{ formatPrice(detailData?.totalTariff) }}
                </div>

                <div v-if="detailData?.isPromo && !isSenderAccount" class="flex flex-row">
                  <div v-for="(promo, index) in detailData?.listDiscount" :key="index" class="flex">
                    <div 
                      class="flex flex-row items-center bg-green-lp-700 text-white text-10px px-1 rounded-md mb-1 cursor-pointer"
                      @mouseenter="onOpenTooltipPromo($event, index)"
                      @mouseleave="onOpenTooltipPromo($event, index)"
                    >
                      <p>{{ promo.pdcPromoDiscount }}% off</p>
                      <Icons name="info" class="w-3 ml-1" />
                    </div>
                    <span v-if="index !== detailData?.listDiscount.length - 1 && detailData?.listDiscount.length > 1" class=" text-red-lp-300 text-16px bold mx-1">+</span>
                    <OverlayPanel
                      :ref="`infoPromo${index}`"
                      appendTo="body"
                      class="text-center"
                      style="width: 200px"
                    >
                      <p class="text-12px">{{ promo.pdcName }} Sampai dengan {{ formatDateWithoutTime(promo.pdcEndDate) }}</p>
                    </OverlayPanel>
                  </div>
                </div> 
                
              </div>
              <div class="w-1/2 flex flex-col">
                <div class="font-semibold text-gray-lp-300">
                  {{$t('shipmentRates.detailRates.shipmentTime')}}
                </div>
                <div
                  class="my-2 mr-4 text-gray-lp-600 text-20px flex flex-row items-center"
                >
                  {{ isAccountCountryOutsideID ? detailData?.sla.replace('Hari', "Days") : detailData?.sla }}
                  <div
                    v-show="detailData?.sla && detailData?.sla !== '-'"
                    class="relative"
                  >
                    <img
                      :src="
                        require(`@/app/ui/assets/svg/${
                          isActiveTooltip ? 'info-red' : 'info'
                        }.svg`)
                      "
                      class="ml-1 h-4 xxl:h-5 cursor-pointer"
                      @mouseenter="toggleTooltip($event)"
                      @mouseleave="toggleTooltip($event)"
                      alt="info"
                    />
                    <OverlayPanel
                      :class="detailData?.sla !== '-' ? 'check-tarif-op' : ''"
                      ref="opTooltip"
                      appendTo="body"
                    >
                      <div
                        class="text-black-lp-300 w-full flex flex-col text-12px"
                      >
                        <div
                        v-sanitize-html="$t('shipmentRates.tooltipSLA')"
                          class="py-2 text-gray-lp-300 font-normal text-center font-montserrat"
                        >
                        </div>
                      </div>
                    </OverlayPanel>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-10">
              <button-fill
                :title="isAccountCountryOutsideID ? '+ Booking Shipment' : titleButton"
                v-if="isBookingAble && isShowButton"
                @click="goToBook(this.detailData)"
                class="bg-red-lp-300"
                :isDisabled="detailData?.isEmbargo"
              >
              </button-fill>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="opacity-50 fixed inset-0 z-30 bg-black" />
  </div>
</template>

<script lang="ts">
import { defineAsyncComponent, PropType } from "vue";
import { Vue, Options } from "vue-class-component";
import LoadingDetail from "./loading-detail.vue";
import OverlayPanel from "primevue/overlaypanel";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import formatPriceIDR from "@/app/infrastructures/misc/common-library/FormatPriceIDR";
import { SHIPMENT_CEK_TARIF } from "@/app/infrastructures/misc/RolePermission";
import { TariffController } from "@/app/ui/controllers/TariffController";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";
import { AccountController } from "@/app/ui/controllers/AccountController";
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";
import { LocationController } from "@/app/ui/controllers/LocationController";

const EmbargoWarning = defineAsyncComponent({
  loader: () =>
    import("@/app/ui/views/shipment/rates-check/component/embargo-warning.vue")
});
const OtopackWarning = defineAsyncComponent({
  loader: () =>
    import("@/app/ui/views/shipment/rates-check/component/otopack-warning.vue")
});

@Options({
  name: "DetailBulk",
  props: {
    onClose: {
      default: Function as PropType<() => void>,
      type: Function
    },
    isAnyEmbargo: {
      default: false,
      type: Boolean
    },
    isFullEmbargo: {
      default: false,
      type: Boolean
    },
    isAnyOtopack: {
      default: false,
      type: Boolean
    },
    isNotAllProduct: {
      default: false,
      type: Boolean
    },
    isShowButton: {
      default: false,
      type: Boolean
    },
    goToBook: {
      default: Function as PropType<() => void>,
      type: Function
    },
    isSenderAccount: {
      default: false,
      type: Boolean
    }
  },
  components: {
    LoadingDetail,
    OverlayPanel,
    EmbargoWarning,
    OtopackWarning
  },
  computed: {
    isBookingAble() {
      return checkRolePermission(SHIPMENT_CEK_TARIF.BOOKING);
    }
  }
})
export default class extends Vue {
  titleButton = "+ Booking Pengiriman";

  get isIOSPlatform() {
    const userAgent = navigator.userAgent || navigator.vendor;

    return /iPad|iPhone|iPod/.test(userAgent) && !window.MSStream;
  }

  get detailData() {
    return TariffController.detailTariff;
  }

  get isAccountCountryOutsideID() {
    return AccountController.accountData.account_type_detail.countryCode.toLowerCase() !== 'id';
  }

  get detailDistrict() {
    return LocationController.districtDetailTariff;
  }
  get isInternal() {
    return AccountController.accountData.isInternalAccount;
  }
  get isInternalOutsideID() {
    return this.isInternal && this.detailDistrict.countryCode.toLowerCase() === 'my';
  }

  formatPrice(number: number) {
    return `${formatPrice(number, "", this.isAccountCountryOutsideID || this.isInternalOutsideID ? "MYR": "IDR")}`
  }

  get isLoading() {
    return TariffController.isLoadingDetail;
  }

  isActiveTooltip = false;
  toggleTooltip(event: any) {
    this.isActiveTooltip = !this.isActiveTooltip;
    const refs: any = this.$refs;
    refs["opTooltip"].toggle(event);
  }

  refs: any = {};
  onOpenTooltipPromo(event: any, index: number) {
    const refs: any = this.$refs;
    refs[`infoPromo${index}`].toggle(event);
  }

  formatDateWithoutTime(value: string) {
    return formatDateWithoutTime(value);
  }

  quantifiers(quanti: string) {
    let newQuantifiers = ""
    for (const el of this.detailData?.listDiscount) {
      newQuantifiers +=  `${el.pdcQuantifier},`
    }
    const quantiExist = newQuantifiers.split(",").filter((item: string) => item === quanti);
    return quantiExist.length;
  }
}
</script>
<style>
@media only screen and (max-width: 1710px) {
  .check-tarif-op {
    margin-left: 120px;
  }
}
</style>
