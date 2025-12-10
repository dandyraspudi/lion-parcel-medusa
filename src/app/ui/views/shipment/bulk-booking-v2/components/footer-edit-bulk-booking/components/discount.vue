<template>
  <div class="md:flex md:flex-row">
    <div
      v-show="showDiscountNominal"
      class="md:text-14px text-14px pr-1 text-gray-lp-600 line-through"
    >
      {{ currency(tariffAfterDiscount) }}
    </div>
    <div v-for="(promo, index) in listDiscount" :key="index" class="flex items-center">
      <div
        class="
          flex flex-row
          bg-green-lp-700
          text-white text-10px
          px-1
          rounded-md
          mb-1 cursor-pointer
        "
        @mouseenter="onOpenTooltipPromo($event, index)"
        @mouseleave="onOpenTooltipPromo($event, index)"
      >
        <p>{{ promo.promoConfigurationDiscountNominal }}% Off</p>
        <Icons name="info" class="w-3 ml-1" />
      </div>
      <span v-if="index !== listDiscount.length - 1 && listDiscount.length > 1" class=" text-red-lp-300 text-16px bold mx-1">+</span>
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
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";
import { PromoConfigurationListData } from "@/domain/entities/PromoConfiguration";
import { DetailDiscount } from "@/domain/entities/Tariff";
import formatDateWithoutTime from "@/app/infrastructures/misc/common-library/FormatDateWithoutTime";

class Props {
  showDiscountNominal = prop<boolean>({
    default: false,
    type: Boolean
  });
  discountData = prop<any[]>({
    default: [],
    type: Array
  });
  tariffAfterDiscount = prop<number>({
    default: 0,
    type: Number
  });
  defaultDiscount = prop<any[]>({
    default: [],
    type: Array
  });
}

@Options({})
export default class Discount extends Vue.with(Props) {
  refs: any = {};
  onOpenTooltipPromo(event: any, index: number) {
    const refs: any = this.$refs;
    refs[`infoPromo${index}`].toggle(event);
  }

  currency(curr: number) {
    if (curr) {
      return formatPrice(curr);
    }
    return formatPrice(0);
  }

  get listDiscount() {
    return this.defaultDiscount.length > 0 
      ? this.defaultDiscount.filter((item: DetailDiscount) => item.pdcCategory === 'tactical' || item.pdcCategory === 'campaign')
        .map((item: DetailDiscount) => {
          return new PromoConfigurationListData({
            promoConfigurationName: `${
              item.pdcName
            } sampai dengan ${formatDateWithoutTime(
              item.pdcEndDate
            )}`,
            promoConfigurationDiscountNominal:
              item.pdcPromoDiscount
          })
        })
      : this.discountData
  }
}
</script>
