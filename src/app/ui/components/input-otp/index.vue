<template>
  <div class="flex flex-row justify-center font-montserrat">
    <input
      type="text"
      :class="errorOTP ? 'input-otp error' : 'input-otp'"
      v-for="(key, index) in digitValue"
      v-model="digitValue[index]"
      @input="removeErrorInput"
      maxlength="1"
      @keyup="clickEvent(digitValue[index], `input_otp_${index + 1}`)"
      :id="'input_otp_' + index"
      :key="index"
    />
  </div>
  <div class="mt-3" v-if="errorOTP">
    <p class="text-14px font-normal text-red-lp-100">{{ captionError }}</p>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";

class Props {
  lengthOTP = prop<number>({
    default: 4,
    type: Number
  });
  errorOTP = prop<boolean>({
    default: false,
    type: Boolean
  });
  modelValue = prop<string>({
    required: true
  });
  captionError = prop<string>({
    type: String,
    default: "Kode yang dimasukkan salah, silahkan cek kembali"
  });
}
@Options({
  name: "FormOTP",
  emits: ["update:modelValue"]
})
export default class extends Vue.with(Props) {
  digitValue = Array(this.lengthOTP).fill("");

  clickEvent(first: any, last: any) {
    if (first.length) {
      document.getElementById(last)?.focus();
    }
    this.$emit("update:modelValue", this.digitValue.join(""));
  }
}
</script>

<style>
.input-otp {
  @apply border outline-none focus:border-red-lp-100 shadow-md border-gray-lp-400 w-16 h-16 flex-grow-0 rounded-lg py-3 px-6 text-24px font-normal font-montserrat mx-2;
}

.input-otp.error {
  @apply border border-red-lp-100;
}
</style>
