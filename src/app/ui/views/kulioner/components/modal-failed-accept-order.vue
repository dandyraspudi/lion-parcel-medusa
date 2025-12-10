<template>
  <Modal
    v-if="modelValue"
    title="Pesanan gagal diterima"
    message="Pesanan telah dibatalkan customer Anda."
    image="ill_badge_failed"
    textCancel="Kembali"
    class="px-8"
    customWidth="417px"
    customWrapperButton="w-80"
    :isButtonFull="true"
    :onClose="onCloseModal"
    :onSubmit="onRetryModal"
    idButtonCancel="button_back_modal_success_accept_order"
    idButtonSuccess="button_retry_modal_success_accept_order"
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
  emits: ["close", "retry"],
})
export default class ModalFailedAcceptOrder extends Vue.with(Props) {
  onCloseModal() {
    this.$emit("close");
    this.$emit("update:modelValue", false);
  }

  onRetryModal() {
    this.$emit("update:modelValue", false);
    this.$emit("retry");
  }
}
</script>
