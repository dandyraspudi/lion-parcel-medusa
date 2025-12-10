<template>
  <div>
    <div v-if="formType === 'verify'">
      <top-up-verify-pop-up
        :is-show="modelValue"
        @update:is-show="$emit('update:modelValue', $event)"
        :id="id"
        @success="$emit('refresh')"
        @cancel="$emit('cancel')"
      />
    </div>
    <div v-if="formType === 'reject'">
      <top-up-reject-pop-up
        :id="id"
        :is-show="modelValue"
        @cancel="$emit('cancel')"
        @success="$emit('refresh')"
        @update:is-show="$emit('update:modelValue', $event)"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import TopUpRejectPopUp from "@/app/ui/views/finance/topup-verification/topup-verification-verify/topup-reject-pop-up.vue";
import TopUpVerifyPopUp from "@/app/ui/views/finance/topup-verification/topup-verification-verify/topup-verify-pop-up.vue";

@Options({
  emits: ["cancel", "update:modelValue"],
  components: {
    TopUpRejectPopUp,
    TopUpVerifyPopUp
  },
  props: {
    formType: {
      default: "verify",
      type: String
    },
    modelValue: {
      required: true
    },
    id: {
      default: ""
    }
  }
})
export default class TopUpVerificationVerify extends Vue {}
</script>
