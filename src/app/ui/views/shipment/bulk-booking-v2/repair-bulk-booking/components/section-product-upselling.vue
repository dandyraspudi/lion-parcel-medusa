<template>
  <div>
    <DataWrapper
      :label="$t('bookingShipment.column.selectServiceType')"
      class="w-full mr-4 mt-2"
    >
      <BannerProductType class="mt-3 mb-4" v-if="accountIsNonForeign" />
      <slot name="product" />
    </DataWrapper>
  </div>
</template>

<script lang="ts">
import { AccountController } from "@/app/ui/controllers/AccountController";
import BannerProductType from "@/app/ui/views/shipment/booking/component/banner-product-type.vue";
import { Options, prop, Vue } from "vue-class-component";

class Props {
  modelValue = prop<any>({
    required: true,
  });
  error = prop<any>({
    required: true,
  });
  formType = prop<string>({
    default: "",
    type: String,
  });
  listKGs = prop<any[]>({
    type: Array,
    default: [],
  });
  isErrorEmbargo = prop<boolean>({
    default: false,
  });
}

@Options({
  components: {
    BannerProductType,
    // call your component here
  },
})
export default class SectionProductUpselling extends Vue.with(Props) {
  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }
}
</script>
