<template>
  <div class="flex flex-row justify-end items-center gap-x-2 w-full">
    <LpButton
      v-if="!isLastMile && !isOutgoing"
      title="Not Received"
      textColor="red-lp-100"
      color="red-lp-100"
      outline
      customClass="w-full"
      :disabled="isDisableButton"
      @click="updateStatus('Not Received')"
    />
    <LpButton
      v-if="isUpdateMissingEnabled"
      title="Missing"
      textColor="red-lp-100"
      color="red-lp-100"
      outline
      customClass="w-full"
      :disabled="isDisableButton"
      @click="updateStatus('Missing')"
    />
    <LpButton
      v-if="isUpdateDamageEnabled"
      title="Damage"
      textColor="red-lp-100"
      color="red-lp-100"
      outline
      customClass="w-full"
      :disabled="isDisableButton"
      @click="updateStatus('Damage')"
    />
    <LpButton
      title="Download"
      textColor="white"
      color="red-lp-100"
      customClass="w-full"
      iconLeft="download-new"
      iconV2
      @click="onDownload"
      iconGroupHoverColor="text-white"
    />
  </div>
</template>

<script lang="ts">
import { Vue, prop, Options } from "vue-class-component";
import { HangingIncoming } from "@/domain/entities/HangingIncoming";
import { HangingLastMile } from "@/domain/entities/HangingLastMile";
import { FcsPermissionSttHanging } from "@/feature-flags/flags-permission-stt-hanging";

class Props {
  data = prop<(HangingIncoming | HangingLastMile)[]>({
    default: () => [],
    required: false
  });
  isLastMile = prop<boolean>({
    default: false,
    required: false,
    type: Boolean
  });
  isOutgoing = prop<boolean>({
    default: false
  });
}

@Options({
  emits: ["update", "download"]
})
export default class CariSTT extends Vue.with(Props) {
  get isDisableButton() {
    if (this.isLastMile) {
      return (this.data as HangingLastMile[])
        .flatMap((item) => item.groups)
        .flatMap((group) => group.stts)
        .flatMap((stt) => !stt.isChecked)
        .every(Boolean);
    }

    return (this.data as HangingIncoming[])
      .flatMap((item) => item.groups)
      .flatMap((group) => group.awbs)
      .flatMap((awb) => awb.stts)
      .flatMap((stt) => !stt.isChecked)
      .every(Boolean);
  }

  updateStatus(status: string) {
    this.$emit("update", status);
  }

  onDownload() {
    this.$emit("download");
  }

  get isUpdateMissingEnabled() {
    return FcsPermissionSttHanging.permission_button_update_missing_enable.isEnabled();
  }

  get isUpdateDamageEnabled() {
    return FcsPermissionSttHanging.permission_button_update_damage_enable.isEnabled();
  }
}
</script>

<style scoped></style>
