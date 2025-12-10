<template>
  <Modal
    v-if="modelValue"
    :title="`Tiket no. kendala ${noIssue} berhasil diselesaikan!`"
    message="Kendala sudah ditandai dengan status selesai."
    image="ill_badge_success"
    textSuccess="Oke, mengerti"
    class="px-8"
    customWidth="400px"
    :onSubmit="onSubmitModal"
    customButton="w-full"
    customParentButton="w-full"
    customWrapperButton="w-full px-6"
    :imageWidth="36"
    :imageHeight="36"
  />
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";

class Props {
  modelValue = prop<boolean>({
    default: false,
    type: Boolean
  });
  noIssue = prop<string>({
    default: "",
    type: String
  });
}

@Options({
  emits: ["close", "submit"],
  components: {}
})
export default class ModalSuccesFinish extends Vue.with(Props) {
  onSubmitModal() {
    this.$emit("update:modelValue", false);
    this.$emit("submit");
    this.$router.push("/pusat-resolusi-v2");
    this.$toast.add({
      severity: "success",
      detail: `<div>Tiket <b>no. kendala ${this.noIssue}</b> berhasil diselesaikan.</div>`,
      life: 10000,
      closable: false,
      icon: "success-status"
    });
  }
}
</script>
