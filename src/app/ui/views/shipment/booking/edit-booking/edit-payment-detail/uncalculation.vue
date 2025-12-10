<template>
  <div :class="`flex flex-row justify-end'} w-full`">
    <div class="flex flex-row mb-6 z-20">
      <div class="float-left pl-18 pr-4 w-32"></div>
      <div class="items-center w-36">
        <div class="text-12px xxl:text-14px text-gray-lp-300">Total Tarif</div>
        <div class="text-20px text-red-lp-100 font-bold">
          IDR -
        </div>
      </div>
      <div class="float-right pt-6 pl-4"></div>
      <select-receipt-language class="pr-4" v-if="isProductInterpack" />
      <Book
        :bookingType="bookingType"
        :payload="payload"
        :isDisabled="isDisabled"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import Book from "./book.vue";
import SelectReceiptLanguage from "@/app/ui/views/shipment/booking/create-booking/payment-detail/select-receipt-language.vue";

class Props {
  bookingType = prop<string>({
    default: "",
    type: String
  });
  payload = prop<any>({
    default: {},
    type: Object
  });
  isDisabled = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  components: {
    SelectReceiptLanguage,
    Book
  }
})
export default class Uncalculation extends Vue.with(Props) {
  get isProductInterpack() {
    return this.payload.sttProductType === "INTERPACK";
  }
}
</script>
