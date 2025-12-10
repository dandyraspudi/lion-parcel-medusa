<template>
  <Dialog
    :model-value="isShow"
    @update:model-value="$emit('update:isShow', $event)"
    title="Verifikasi Top Up"
    persistent
  >
    <div style="width: 30rem; max-height: 30rem;">
      <div class="text-gray-lp-500 text-12px">
        Masukan jumlah top up yang akan diverifikasi. Pastikan bukti transfer
        sudah benar dan sesuai dengan jumlah permintaan.
      </div>
      <div class="grid grid-cols-2 gap-6 my-6 pr-6">
        <DataWrapper label="Jumlah Permintaan">
          <div class="my-3">
            {{ formatPrice(detail.amount) }}
          </div>
        </DataWrapper>
        <DataWrapper label="Jumlah Terverifikasi">
          <lp-input
            prefix="IDR"
            :format="formatNumber"
            v-model="amountToBeVerified"
            :error="errorAmountToBeVerified"
            error-caption="Jumlah Verifikasi lebih besar dari jumlah permintaan"
          />
        </DataWrapper>
      </div>
      <div class="flex justify-end gap-x-6 pt-4">
        <lp-button
          class="w-3/12"
          customClass="w-full py-1.5 text-red-lp-100"
          outline
          @click="$emit('cancel')"
          title="Batal"
        />
        <lp-button
          class="w-3/12"
          customClass="w-full py-1.5"
          text-color="white"
          @click="onTopUpVerificationConfirmation"
          title="Verifikasi"
          :disabled="isDisableButtonWithdraw"
        />
      </div>
    </div>
  </Dialog>

  <Modal
    v-if="confirmationFinish"
    :onSubmit="closeModalSuccess"
    :title="titleFinish"
    :message="messageFinish"
    :image="imageFinish"
    :textSuccess="successFinish"
    class="px-8"
  />

  <Modal
    v-if="saveConfirmation"
    :onSubmit="saveVerifyTopUp"
    :onClose="closeSaveConfirmation"
    title="Konfirmasi Verifikasi"
    :message="
      `Sebelum memverifikasi permintaan ini, pastikan bukti transfer sudah benar dan sesuai dengan jumlah permintaan.`
    "
    image="are-you-sure"
    textSuccess="Verifikasi"
    textCancel="Kembali"
    class="px-8"
  />

  <ErrorMessage
    modal
    v-if="isError"
    :error-type="errorCause"
    :on-try-again="saveVerifyTopUp"
    :on-cancel="closeModalError"
  />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import { TopUpVerificationController } from "@/app/ui/controllers/TopUpVerificationController";
import {
  formatInputMoney,
  formatPrice,
  parseInputFloatToFloat
} from "@/app/infrastructures/misc/Utils";

@Options({
  emits: ["cancel", "update:isShow", "success"],
  components: {
    Skeleton
  },
  props: {
    id: {
      default: ""
    },
    isShow: {
      default: false,
      type: Boolean
    }
  }
})
export default class TopUpVerifyPopUp extends Vue {
  props: any = this.$props;
  get detail() {
    return TopUpVerificationController.topUpVerificationDetail;
  }

  amountToBeVerified = "0";
  formatNumber(value: string) {
    return formatInputMoney(value.replace(/[\D]+/g, ""));
  }
  formatPrice(value: any) {
    return formatPrice(value);
  }

  onTopUpVerificationConfirmation() {
    if (this.isDisableButtonWithdraw) {
      return;
    }
    this.$emit("update:isShow", false);
    this.saveConfirmation = true;
  }

  isError = false;
  errorCause = "";
  closeModalError() {
    this.isError = false;
    this.errorCause = "";
  }

  // confirmation finish
  confirmationFinish = false;
  titleFinish = "";
  messageFinish = "";
  successFinish = "";
  imageFinish = "";
  closeModalSuccess() {
    this.confirmationFinish = false;
    this.$emit("success");
  }

  saveConfirmation = false;
  closeSaveConfirmation() {
    this.$emit("update:isShow", true);
    this.saveConfirmation = false;
  }
  async saveVerifyTopUp() {
    this.saveConfirmation = false;
    this.confirmationFinish = false;
    const resp = await TopUpVerificationController.verifyTopUpVerification({
      id: this.props.id,
      amount: Number(this.amountToBeVerified.replace(/\./g, ""))
    });
    if (resp.success) {
      this.confirmationFinish = true;
      this.titleFinish = "Verifikasi Berhasil !";
      this.messageFinish = "Permintaan top up berhasil diverifikasi.";
      this.successFinish = "OK";
      this.imageFinish = "image-modal-success";
    } else {
      if (resp.message === "server") {
        this.confirmationFinish = true;
        this.titleFinish = "Verifikasi Gagal !";
        this.messageFinish =
          "Terjadi kesalahan pada system. Silahkan coba lagi nanti.";
        this.successFinish = "OK";
        this.imageFinish = "image-modal-failed";
      } else {
        this.isError = true;
        this.errorCause = resp.message;
      }
    }
    this.amountToBeVerified = "0";
  }

  // validate amount to be verified
  get errorAmountToBeVerified() {
    return (
      parseInputFloatToFloat(this.amountToBeVerified) >
      Number(this.detail.amount)
    );
  }
  get isDisableButtonWithdraw() {
    return (
      this.errorAmountToBeVerified ||
      this.amountToBeVerified === "" ||
      parseInputFloatToFloat(this.amountToBeVerified) <= 0
    );
  }
}
</script>
