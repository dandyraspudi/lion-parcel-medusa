<template>
  <card
    v-for="(product, index) in dataProducts"
    :key="index"
    :isShadow="false"
    :class="`relative pt-3 px-2 ${!firstRender ? 'cursor-pointer' : ''}`"
    :customClass="`${product.statusSelect && (!isEmbargo && !product.isEmbargo)? ' bg-pink-lp-500 border border-red-lp-1500' : 'border border-gray-lp-400'} `"
    style="height: 180px"
    @click="!firstRender && !isDisabled && product.statusActive && (!isEmbargo && !product.isEmbargo) ? setActive(index, product.name) : () => {}"
    :isDisabled="isDisabled || !product.statusActive || isEmbargo || product.isEmbargo"
  >
    <main-loading v-if="loading"/>
    <div v-else>
        <div class="flex flex-col items-center justify-center">
          <!-- temporary condition -->
        <img
            class="text-gray-lp-600"
            :src="
            require(`@/app/ui/assets/svg/product-logo/${product.icon}-${product.statusCard && product.statusActive && (!isEmbargo && !product.isEmbargo) ? 'active' : 'inactive'}.svg`)
            "
            alt="products-cards"
            width="100"
            height="18"
        />
        <div
            :class="`text-10px font-semibold mt-2 text-center`"
            v-sanitize-html="product.motto"
            :style="`color: ${isEmbargo || product.isEmbargo ? '' : product.color}`"
        ></div>
        <div class="text-center">
            <p class="text-10px text-gray-lp-300 mt-2">
              {{ 
                product.statusCard && (!isEmbargo && !product.isEmbargo) 
                  ? hideKgs ? product.price?.toString()?.replace(/\/(?:10kg awal|30kg awal|kg)/g, '') : product.price 
                  : version === 'v1' 
                    ? $t('bookingShipment.product.zeroCurrency') 
                    : isEmbargo || product.isEmbargo 
                      ? 'Embargo Pengiriman' 
                      : $t('bookingV3.productType.card.labelAvailable')
                      
              }}

            </p>
            <p class="text-10px text-gray-lp-800">{{ product.statusCard && (!isEmbargo && !product.isEmbargo) ? product.sla : version === 'v1' ? "-" : "" }}</p>
        </div>
        </div>
        <div
        class="absolute bottom-0 left-0 top-12 w-full rounded-b-md text-center py-1 font-medium"
        :style="`
            background-color: ${isEmbargo || product.isEmbargo ? '#a7a8aa' : product.color}; 
            background: linear-gradient(180deg, ${isEmbargo ? '#ffffff' : product.footer.firstColor} -109.09%, ${isEmbargo || product.isEmbargo ? '#d4d5d8' : product.footer.secondColor} 100%);
            color: ${isEmbargo || product.isEmbargo ? '#a7a8aa' : product.color};
            margin-top: 80px;
            `"
        >
        <p class="text-12px">
            {{ $t('bookingShipment.product.descAgent') }} <strong>{{ product.statusCard && (!isEmbargo && !product.isEmbargo) ? product.discountAgentPrecentage : "-" }}</strong>
        </p>
        <strong class="text-12px">{{ product.statusCard && (!isEmbargo && !product.isEmbargo) ? hideKgs ? product.discountAgentNominal?.replace(/\/(?:10kg awal|30kg awal|kg)/g, '') : product.discountAgentNominal : version === 'v1' ? $t('bookingShipment.product.zeroCurrency') : '-' }}</strong>
        </div>
    </div>
  </card>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import { PosterProduct, ParameterActive } from "@/domain/entities/Booking";
import MainLoading from "../loading/main-loading.vue";

class Props {
  products = prop<Array<PosterProduct>>({
    default: [],
    type: Array,
  });
  loading = prop<boolean>({
    default: false,
    type: Boolean,
  });
  firstRender = prop<boolean>({
    default: false,
    type: Boolean,
  });
  isDisabled = prop<boolean>({
    default: false,
    type: Boolean,
  });
  isExpandProduct = prop<boolean>({
    default: false,
    type: Boolean,
  });
  isOnePack = prop<boolean>({
    default: false,
    type: Boolean,
  });
  version = prop<string>({
    default: "v1",
    type: String
  })
  isEmbargo = prop<boolean>({
    default: false,
    type:Boolean
  });
  hideKgs = prop<boolean>({
    default: false,
    type:Boolean
  });
}

@Options({
  emits: ["setActive"],
  components: {
    MainLoading
  },
})
export default class MainProducts extends Vue.with(Props) {
  setActive(index: number, product: string) {
    const parameter: ParameterActive =  {
      index: index,
      product: product
    }
    this.$emit('setActive', parameter);
  }

  get dataProducts() {
    const threshold = this.isOnePack ? 4 : 3;
    const data: PosterProduct[] = []
    this.products.forEach((item: PosterProduct, index: number) => {
      if (this.isExpandProduct) {
        data.push(item)
      } else {
        if (index < threshold) {
          data.push(item)
        }
      }
    })

    return data;
  }
}
</script>