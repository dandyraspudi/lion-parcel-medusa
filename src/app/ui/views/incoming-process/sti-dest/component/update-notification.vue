<template>
  <div
    v-if="modelValue"
    class="notification-card bg-white text-12px xxl:text-14px z-30 border border-gray-lp-400 px-4 py-5 shadow-md rounded-md"
  >
    <div class="flex justify-between items-start">
      <div class="font-semibold text-black-lp-300">
        Update
      </div>
      <img
        @click="closeNotification"
        src="@/app/ui/assets/svg/x-gray.svg"
        class="cursor-pointer"
        alt="x"
      />
    </div>
    <div class="flex gap-x-6 justify-between items-start mt-2">
      <div v-if="successSttPieces > 0" class="flex gap-x-2 items-center">
        <div class="text-green-lp-100 font-bold text-4xl">
          {{ successSttPieces }}
        </div>
        <div class="text-gray-lp-600 leading-tight">
          No. STT Pieces<br />berhasil
        </div>
      </div>
      <div v-if="errorSttPieces > 0">
        <div class="flex gap-x-2 items-center">
          <div class="text-red-lp-400 font-bold text-4xl">
            {{ errorSttPieces }}
          </div>
          <div class="text-gray-lp-600 leading-tight">
            No. STT Pieces<br />Gagal
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
@Options({
  emits: ["update:modelValue"],
  props: {
    successSttPieces: {
      type: Number,
      default: 0
    },
    errorSttPieces: {
      type: Number,
      default: 0
    },
    modelValue: {
      type: Boolean,
      default: false
    }
  }
})
export default class UpdateNotification extends Vue {
  closeNotification() {
    this.$emit("update:modelValue", false);
  }
}
</script>

<style scoped>
.notification-card {
  position: fixed;
  right: 2rem;
  top: 2rem;
  max-width: 23rem;
  width: auto;
}
</style>
