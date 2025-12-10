<template>
  <DialogPaymentLayoutHeader :textHeader="titleMessage">
    <template #sub-header>
      <p v-sanitize-html="captionMessage" />
    </template>
  </DialogPaymentLayoutHeader>
  <div class="inline-flex justify-center mt-6">
    <img
      class="h-6"
      alt="payment-logo"
      :src="
        require(`@/app/ui/assets/svg/payment/${paymentMethod?.logo}-active.svg`)
      "
    />
  </div>
  <div class="relative py-3 inline-flex justify-center">
    <img
      height="250"
      width="250"
      src="@/app/ui/assets/svg/payment/example-qr.svg"
      alt="qr-code"
    />
    <div
      @click="reGenerateQr"
      class="cursor-pointer absolute bg-red-lp-100 p-1 px-8 text-center text-12px text-white justify-center items-center flex flex-col"
      style="width: 135px; height: 135px; border-radius: 50%; top: 50%; left:50%; transform: translate(-50%, -50%)"
    >
      <reload class="h-8 mb-3" />
      Klik untuk muat ulang
    </div>
  </div>
  <DialogPaymentLayoutButton>
    <div class="inline-flex">
      <button-outline
        @click="cancelQrPayment"
        title="Kembali"
        custom="w-44"
        style="height: 40px"
      />
    </div>
  </DialogPaymentLayoutButton>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Reload from "@/app/ui/components/icons/modules/reload.vue";
import { PaymentController } from "@/app/ui/controllers/PaymentController";
import DialogPaymentLayoutHeader from "@/app/ui/components/dialog-payment/layout/DialogPaymentLayoutHeader.vue";
import DialogPaymentLayoutButton from "@/app/ui/components/dialog-payment/layout/DialogPaymentLayoutButton.vue";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import { PaymentMethod } from "@/domain/entities/Payment";
import { PaymentProps } from "@/app/ui/components/dialog-payment/payment-props";
import { BookingController } from "@/app/ui/controllers/BookingController";
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";

@Options({
  components: { DialogPaymentLayoutButton, DialogPaymentLayoutHeader, Reload },
  emits: ["onSubmit"]
})
export default class QRReload extends Vue.with(PaymentProps) {
  get paymentMethod() {
    return PaymentController.paymentMethod;
  }
  cancelQrPayment() {
    dataLayer(
      `${
        this.billType
      }_${this.paymentMethod.name.toLowerCase()}_batalkan_clicked`,
      {},
      ["timestamp", "userType", "userId"]
    );
    PaymentController.changeState("");
    PaymentController.changePaymentMethod(new PaymentMethod());
    if (this.billType === "booking") {
      PaymentController.toggleDialogPayment(false);
      BookingController.setForceRouter(true);
      this.$router.push("/booking");
    }
  }
  reGenerateQr() {
    dataLayer(
      `${
        this.billType
      }_${this.paymentMethod.name.toLowerCase()}_muat_ulang_clicked`,
      {},
      ["timestamp", "userType", "userId"]
    );
    PaymentController.generateQr({
      sttNo: PaymentController.sttNumber,
      paymentMethod: this.paymentMethod.name,
      billType: this.billType
    });
  }
  get paymentErrorCause() {
    return PaymentController.paymentErrorCause;
  }
  get captionMessage() {
    if (this.billType === "booking") {
      if (this.paymentErrorCause === "errorAmount") {
        return `Pembuatan booking berhasil dengan nomor STT ${
          PaymentController.sttNumber
        }.<br>Tidak dapat melakukan pembayaran menggunakan metode yang dipilih karena jumlah melebihi ${formatPrice(
          this.paymentMethod.maxAmount
        )}. Silakan lakukan pembayaran secara tunai.`;
      }
      return `Pembuatan booking berhasil dengan nomor STT ${PaymentController.sttNumber}.<br>Tidak dapat melakukan pembayaran menggunakan metode yang dipilih karena terjadi gangguan dalam sistem. Silakan lakukan pembayaran secara tunai.`;
    }
    return (
      "Silahkan klik “muat ulang” untuk memuat ulang halaman ini atau<br />" +
      "“Kembali” untuk kembali ke halaman list booking"
    );
  }
  get titleMessage() {
    if (this.billType === "booking") {
      return "Pembuatan booking berhasil";
    }
    return "Terjadi Gangguan Sistem";
  }
}
</script>
