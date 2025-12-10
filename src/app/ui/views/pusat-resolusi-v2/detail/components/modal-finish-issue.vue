<template>
  <Modal
    v-if="modelValue"
    title="Beri komentar terlebih dahulu sebelum menyelesaikan kendala."
    message=""
    image="ill_spot_info_tnc"
    textSuccess="Kirim & selesaikan"
    textCancel="Batalkan"
    class="px-8"
    customWidth="800px"
    :onClose="onCloseModal"
    :onSubmit="onSubmitModal"
    customButton="w-full"
    customParentButton="w-full"
    customWrapperButton="w-full px-6"
    :imageWidth="36"
    :imageHeight="36"
  >
    <template #custom>
      <ChatBoxMessage v-model="message" :isSendButton="false" />
    </template>
  </Modal>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import ChatBoxMessage from "./chat-box-message.vue";
import { PusatResolusiV2Controller } from "@/app/ui/controllers/PusatResolusiV2Controller";

class Props {
  modelValue = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  emits: ["close", "submit"],
  components: {
    ChatBoxMessage
  }
})
export default class ModalFinishIssue extends Vue.with(Props) {
  mounted() {
    // reset value
    this.resetValue();
  }

  resetValue() {
    PusatResolusiV2Controller.setChatMessageFinish("");
    PusatResolusiV2Controller.setMentionSelectedFinish([]);
    PusatResolusiV2Controller.setUploadedFilesFinish([]);
  }

  get message(): string {
    return PusatResolusiV2Controller.chatMessageFinish;
  }

  set message(val: string) {
    PusatResolusiV2Controller.setChatMessageFinish(val);
  }

  onCloseModal() {
    this.$emit("close");
    this.$emit("update:modelValue", false);
    this.resetValue();
  }

  onSubmitModal() {
    this.$emit("update:modelValue", false);
    this.$emit("submit");
  }
}
</script>
