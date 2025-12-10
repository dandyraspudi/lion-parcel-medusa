<template>
  <Modal
    v-if="modelValue"
    title="Pesanan berhasil diterima!"
    message="Download, cek, dan segera proses pesanan customer Anda."
    image="ill_badge_success"
    textSuccess="Download Pesanan"
    textCancel="Kembali"
    class="px-8"
    customWidth="417px"
    customWrapperButton="flex justify-center"
    customParentButton="w-1/2"
    customButton="w-full"
    :onClose="onCloseModal"
    :onSubmit="onSubmitModal"
    idButtonSubmit="button_download_order_modal_success_accept_order"
    idButtonCancel="button_back_modal_success_accept_order"
  />
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";

class Props {
  modelValue = prop<boolean>({
    default: false,
    type: Boolean,
  });
}

@Options({
  emits: ["close"],
})
export default class ModalSuccessAcceptOrder extends Vue.with(Props) {
  onCloseModal() {
    this.$emit("close");
    this.$emit("update:modelValue", false);
  }

  async onSubmitModal() {
    this.$emit("print");
  }
}
</script>
