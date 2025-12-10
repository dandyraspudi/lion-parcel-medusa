<template>
  <highlight-loading v-if="loading" />
  <card
    v-else
    :isShadow="false"
    :customClass="`border ${
      firstRender || !product.statusActive || isEmbargo || product.isEmbargo ? 'border-gray-lp-400 cursor-pointer' : `${product.statusSelect ? 'bg-pink-lp-500 border border-red-lp-1500 cursor-pointer' : 'cursor-pointer border border-purple-lp-800'}`
    }`"
    class="relative px-5"
    style="height: 210px; width: 100%;"
    @click="!firstRender && !isDisabled && product.statusActive && (!isEmbargo && !product.isEmbargo) ? setActive() : () => {}"
    :isDisabled="isDisabled || !product.statusActive || isEmbargo || product.isEmbargo"
  >
    <div class="flex flex-col items-center justify-center">
      <img
        class="text-gray-lp-600 pt-3"
        :src="require(`@/app/ui/assets/svg/product-logo/${product.icon}-${product.statusCard && product.statusActive && (!isEmbargo && !product.isEmbargo) ? 'active' : 'inactive'}.svg`)"
        alt="bosspack-card"
        width="100"
        height="18"
      />
      <div
        :class="`text-10px font-semibold mt-2 text-center`"
        v-sanitize-html="product.motto"
        :style="`color: ${isEmbargo || product.isEmbargo ? '' : product.color}`"
      ></div>
      <div class="text-center">
        <p class="text-12px text-gray-lp-300 mt-5">{{ product.statusCard && (!isEmbargo && !product.isEmbargo) ? hideKgs ? product.price?.toString()?.replace(/\/(?:10kg awal|30kg awal|kg)/g, '') : product.price : version === 'v1' ? 'Rp-' : isEmbargo || product.isEmbargo ? 'Embargo Pengiriman' : 'Belum tersedia'}}</p>
        <p class="text-10px text-gray-lp-800">{{ product.statusCard && (!isEmbargo && !product.isEmbargo) ? product.sla : version === 'v1' ? '-': ''}}</p>
      </div>
    </div>
    <div
      class="absolute bottom-0 left-0 top-12 w-full rounded-b-md text-center py-1"
      :style="`
          background-color: ${isEmbargo || product.isEmbargo ? '#a7a8aa' : product.color}; 
          background: linear-gradient(180deg, ${isEmbargo || product.isEmbargo ? '#ffffff' : product.footer.firstColor} -109.09%, ${isEmbargo || product.isEmbargo ? '#a7a8aa' : product.footer.secondColor} 100%);
          color: ${isEmbargo || product.isEmbargo ? '#fff' : product.icon === 'sameday' ? '#F09035' : 'white'};
          margin-top: 100px;
        `"
    >
      <p class="text-12px">
        Diskon Agen <strong>{{ product.statusCard && (!isEmbargo && !product.isEmbargo)  ? product.discountAgentPrecentage : "-" }}</strong>
      </p>
      <strong>{{ product.statusCard && (!isEmbargo && !product.isEmbargo) ? hideKgs ? product.discountAgentNominal?.replace(/\/(?:10kg awal|30kg awal|kg)/g, '') : product.discountAgentNominal : version === 'v1'? "Rp-": "-" }}</strong>
    </div>
  </card>
</template>

<script lang="ts">
import { Vue, prop, Options } from "vue-class-component";
import { PosterProduct } from "@/domain/entities/Booking";
import HighlightLoading from "../loading/highlight-loading.vue";

class Props {
  product = prop<PosterProduct>({
    default: new PosterProduct(),
    type: PosterProduct,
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
    type: Boolean
  })
}

@Options({
  emits: ["setActive"],
  components: {
    HighlightLoading,
  },
})
export default class HighLightProducts extends Vue.with(Props) {
  setActive() {
    this.$emit('setActive');
  }
}
</script>