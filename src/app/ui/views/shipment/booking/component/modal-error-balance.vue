<template>
  <Modal
    v-if="modelValue"
    :onSubmit="onCloseModalErrorBalance"
    title="Saldo Anda Dibawah Limit !"
    message="Lakukan pengisian saldo sekarang juga. Pastikan saldo Anda tersedia sebelum melakukan aktivitas pengiriman."
    image="image-modal-warning"
    textSuccess="OK"
    class="px-8"
  />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";

@Options({
  emits: ["update:modelValue"],
  props: {
    modelValue: {
      type: Boolean,
      default: false
    }
  },
  components: {}
})
export default class ModalErrorBalance extends Vue {
  onCloseModalErrorBalance() {
    this.$emit("update:modelValue", false);
  }
}
</script>
