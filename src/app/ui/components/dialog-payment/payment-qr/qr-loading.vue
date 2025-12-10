<template>
  <DialogPaymentLayoutHeader
    :billType="billType"
    :textHeader="billAmountAfterDiscount"
    :textSubHeader="billAmount"
  />
  <div class="inline-flex justify-center py-3">
    <img
      class="h-48 w-48"
      alt="loading"
      src="@/app/ui/assets/gif/genesis-loading.gif"
    />
  </div>
  <div class="text-center">
    <div class="text-gray-lp-300 font-semibold text-14px">
      Permintaan QR Code Sedang Diproses
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { PaymentProps } from "@/app/ui/components/dialog-payment/payment-props";
import DialogPaymentLayoutHeader from "@/app/ui/components/dialog-payment/layout/DialogPaymentLayoutHeader.vue";
import { PaymentController } from "@/app/ui/controllers/PaymentController";

@Options({
  components: { DialogPaymentLayoutHeader }
})
export default class QRLoading extends Vue.with(PaymentProps) {
  get paymentMethod() {
    return PaymentController.paymentMethod;
  }
  get billAmount() {
    if (
      PaymentController.formattedBillAmount ===
      PaymentController.formattedBillAmountAfterDiscount
    )
      return "";
    return PaymentController.formattedBillAmount;
  }
  get billAmountAfterDiscount() {
    return PaymentController.formattedBillAmountAfterDiscount;
  }
}
</script>
