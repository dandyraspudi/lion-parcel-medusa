<template>
  <ModalV3
    v-model="modelValue"
    :image="image"
    :title="title"
    :message="messageHtml"
    :textCancel="textCancel"
    :textSuccess="textSuccess"
    :onSubmit="onConfirm"
    :onClose="onCloseModal"
  />
</template>
<script lang="ts">
import ModalV3 from "@/app/ui/components/modal/modal-v3.vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { SttHangingController } from "@/app/ui/controllers/SttHangingController";
import { SubmitHangingConfirmationFollowUp, SubmitHangingConfirmationUpdateStatus } from "@/data/payload/api/HangingApiRequest";
import { Options, prop, Vue } from "vue-class-component";

class Props {
  modelValue = prop<boolean>({
    default: false,
    type: Boolean
  });
  title = prop<string>({
    default: "Konfirmasi Selesai?",
    type: String
  });
  messageHtml = prop<string>({
    default: "Pastikan kamu sudah yakin sebelum mengkonfirmasi.",
    type: String
  });
  image = prop<string>({
    default: "ill_hanging_confirmation",
    type: String
  });
  textCancel = prop<string>({
    default: "Batalkan",
    type: String
  });
  textSuccess = prop<string>({
    default: "Ya, selesai",
    type: String
  });
  followUpData = prop<SubmitHangingConfirmationFollowUp>({
    required: false,
    default: new SubmitHangingConfirmationFollowUp()
  })
  statusUpdateData = prop<SubmitHangingConfirmationUpdateStatus>({
    required: false,
  })
  status = prop<string>({
    default: "Damage",
    type: String
  })
}

@Options({
  emits: ["update:modelValue", "close", "confirm"],
  components: {
    ModalV3
  }
})

export default class ConfirmAction extends Vue.with(Props) {

  async onConfirm() {
    this.$emit("confirm");
  }

  onCloseModal() {
    this.$emit("update:modelValue", false);
  }
}
</script>
