<template>
  <card class="pt-5" :isShadow="false" style="width: 200px; height: 180px">
    <more-loading v-if="loading" />
    <div v-else>
      <div
        v-for="(product, index) in productExpandIcons"
        :key="index"
        :isShadow="false"
        class="flex flex-col items-center justify-center"
      >
        <img
          class="text-gray-lp-600 pt-2"
          :src="
            require(`@/app/ui/assets/svg/product-logo/${product}-${
              firstRender ? 'inactive' : 'active'
            }.svg`)
          "
          alt="more-products-card"
          width="100"
          height="18"
        />
      </div>
      <div :class="`top-12 w-full rounded-b-md ${isJumboPack && isPartnerPcu ? 'mt-4': 'mt-8'} py-1`">
        <div
          class="flex flex-row items-center justify-center"
          @click="expandProduct"
        >
          <p class="text-red-lp-100 text-14px font-semibold cursor-pointer mr-2">
            Pengiriman Lainnya
          </p>
          <Icons
            name="chevron-right"
            class="text-red-lp-100 cursor-pointer mr-2"
          />
        </div>
      </div>
    </div>
  </card>
</template>

<script lang="ts">
import { BookingController } from "@/app/ui/controllers/BookingController";
import { Options, Vue, prop } from "vue-class-component";
import MoreLoading from "../loading/more-loading.vue";
class Props {
  loading = prop<boolean>({
    default: false,
    type: Boolean,
  });
  firstRender = prop<boolean>({
    default: false,
    type: Boolean,
  });
  isJumboPack = prop<boolean>({
    default: false,
    type: Boolean
  })
}

@Options({
  emits: ["expand"],
  components: {
    MoreLoading,
  },
})
export default class MoreProducts extends Vue.with(Props) {
  updated() {
    if(this.isJumboPack && this.isPartnerPcu && !this.productExpandIcons.includes("bigpack"))
      this.productExpandIcons.unshift("bigpack");
  }
  productExpandIcons = ["otopack-150", "otopack-250", "interpack"];
  expandProduct() {
    this.$emit("expand");
  }

  get isPartnerPcu() {
    return BookingController.dataProfile.isPartnerPcu || BookingController.dataProfile.isInternalAccount;
  }
}
</script>
