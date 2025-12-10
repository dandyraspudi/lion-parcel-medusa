<template>
  <div class="text-center">
    <div class="flex items-center justify-center gap-x-2">
      <div v-if="textSubHeader" class="text-20px line-through text-gray-lp-600">
        {{ textSubHeader }}
      </div>
      <div class="font-semibold text-24px text-gray-lp-300">
        {{ textHeader }}
      </div>
    </div>
    <div class="mt-4 font-normal text-gray-lp-300 text-14px">
      <slot name="sub-header">
        <div v-if="billType === 'booking'">
          untuk STT
          <span class="font-semibold">{{ sttNumber }}</span>
        </div>
      </slot>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";
import { PaymentProps } from "@/app/ui/components/dialog-payment/payment-props";
import { PaymentController } from "@/app/ui/controllers/PaymentController";

export default class DialogPaymentLayoutHeader extends Vue.with(PaymentProps) {
  get sttNumber() {
    return PaymentController.sttNumber;
  }
}
</script>
