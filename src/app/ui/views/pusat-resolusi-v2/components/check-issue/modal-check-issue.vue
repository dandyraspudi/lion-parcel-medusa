<template>
  <Dialog
    id="modal_cek_kendala"
    buttonId="btn_close_modal_cek_kendala"
    class="dialog-check-issue"
    v-model="openDialog"
    title="Cek kendala"
    persistent
    titleSize="16"
    closeIcon="x-gray-24"
    :onReset="cancelPopup"
    textColor="text-gray-lp-300"
  >
    <div class="space-y-4 overflow-auto">
      <DataWrapper 
        label="No. kendala/STT/shipment id" 
        class="w-full"
        fontSize="14"
      >
        <LpInput
          id="text_input_cek_kendala"
          class="w-full"
          @change="onChangeSttNumber"
          v-model="sttNumber"
          iconLeft="ics_o_search"
          placeholder="Masukkan nomor kendala/STT/shipment id"
          :maxLength="50"
          :format="formatRefNumber"
        />
      </DataWrapper>
      <div class="flex flex-row justify-end mt-12">
        <LpButton
          id="btn_form_modal_cek_kendala"
          @click="onCheckIssue"
          customClass="px-8 py-2"
          title="Cek sekarang"
          textColor="white"
          :disabled="isCheckDisable"
        />
      </div>
    </div>
  </Dialog>
</template>

<script lang="ts">
import LpInput from '@/app/ui/components/lp-input/index.vue';
import { Options, Vue, prop } from 'vue-class-component';


class Props {
  modelValue = prop<boolean>({
    type: Boolean,
    default: false
  });
}

@Options({
  emits: ["update:modelValue", "onCheckIssue"],
  components: { }
})

export default class ModalCheckIssue extends Vue.with(Props) {

  sttNumber = ""

  get isCheckDisable() {
    return !this.sttNumber
  }

  set openDialog(value: boolean) {
    this.$emit("update:modelValue", value)
  }

  get openDialog() {
    return this.modelValue
  }

  cancelPopup() {
    this.sttNumber = ""
    this.$emit("update:modelValue");
  }

  onCheckIssue() {
    this.$emit("onCheckIssue", this.sttNumber);
  }

  onChangeSttNumber(value: string) {
    this.sttNumber = value
  }

  formatRefNumber(value: string) {
    return value.toUpperCase().replace(/\s+/g, '');
  }
}
</script>

<style>
#modal_cek_kendala > div > div.px-8.py-3.dialog {
  width: 500px;
}
::v-deep(.customSuffix) {
  color: #A7A8AA !important;
}
#modal_cek_kendala > div > div.px-8.py-3.dialog > div > div.text-gray-lp-300.text-14px.xxl\:text-142px.w-full > div > div.inline-block.relative.w-full.flex.flex-row > input:focus {
 box-shadow: none;
}
</style>