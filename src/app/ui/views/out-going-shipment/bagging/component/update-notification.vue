<template>
  <div
    class="notification-card bg-white text-12px xxl:text-14px z-30 border border-gray-lp-400 px-4 py-5 shadow-md rounded-md"
  >
    <div class="flex flex-row items-start">
      <img
        src="@/app/ui/assets/svg/check-circle-border-green.svg"
        class="mr-4 w-6"
        alt="ok"
      />
      <div class="space-y-3 flex flex-col">
        <div class="font-semibold text-black-lp-300">Buat Bagging Berhasil</div>
        <div class="grid gap-x-4 gap-y-1 grid-cols-4">
          <div class="text-black-lp-300 col-span-3">
            Buat Bagging Sukses
          </div>
          <div class="text-black-lp-300 col-span-1">
            : {{ data.totalPieceSuccess }}
          </div>
          <div class="text-black-lp-300 col-span-3">
            Buat <span class="text-red-lp-100">Bagging Gagal</span>
          </div>
          <div class="text-red-lp-100 font-semibold col-span-1">
            : {{ data.totalPieceFailed }}
          </div>
        </div>
      </div>
      <img
        @click="closeNotification"
        src="@/app/ui/assets/svg/x-gray.svg"
        class="ml-6 w-5 cursor-pointer"
        alt="x"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { BaggingController } from "@/app/ui/controllers/BaggingController";
import { Vue, Options } from "vue-class-component";
@Options({
  props: {
    data: {
      default: null,
      type: Object
    }
  }
})
export default class UpdateNotification extends Vue {
  closeNotification() {
    BaggingController.setNotification(false);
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
