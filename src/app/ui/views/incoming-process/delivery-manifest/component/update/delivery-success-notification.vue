<template>
  <div
    v-if="modelValue"
    class="notification-card bg-white text-12px xxl:text-14px w-auto z-20 border border-gray-lp-400 px-4 py-5 shadow-md rounded-md"
  >
    <div class="flex gap-x-6 justify-between items-start">
      <img
        src="@/app/ui/assets/svg/check-circle-border-green.svg"
        alt="check-circle"
      />
      <div class="font-semibold text-black-lp-300 w-300px" style="width: 20rem">
        Input No. STT berhasil - {{ data.sttNumber }}
        <div class="font-normal mt-2">
          <div class="flex flex-row">
            <div class="w-5/12">
              No. STT
            </div>
            <div class="w-8/12 pl-3">: {{ data.sttNumber }}</div>
          </div>
          <div class="flex flex-row">
            <div class="w-5/12">Kota Tujuan</div>
            <div class="w-7/12">: {{ data.destinationCity }}</div>
          </div>
          <div class="flex flex-row">
            <div class="w-5/12">Produk</div>
            <div class="w-7/12">: {{ data.product }}</div>
          </div>
          <div class="flex flex-row">
            <div class="w-5/12">Komoditas</div>
            <div class="w-7/12">: {{ data.commodity }}</div>
          </div>
          <div class="flex flex-row">
            <div class="w-5/12">Total Koli</div>
            <div class="w-7/12">: {{ data.sttTotalPiece }}</div>
          </div>
          <div class="flex flex-row">
            <div class="w-5/12">Biaya COD</div>
            <div class="w-7/12">
              :
              {{
                data.sttCodAmount ? formatPrice(Number(data.sttCodAmount)) : "-"
              }}
            </div>
          </div>
        </div>
      </div>
      <img
        @click="closeNotification"
        src="@/app/ui/assets/svg/x-gray.svg"
        class="cursor-pointer"
        alt="close-icon"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { formatPrice } from "@/app/infrastructures/misc/Utils";
import { Vue, Options } from "vue-class-component";

@Options({
  props: {
    data: {
      type: Object,
      default: {}
    },
    modelValue: {
      type: Boolean,
      default: false
    }
  }
})
export default class DeliverySuccessNotification extends Vue {
  props: any = this.$props;
  formatPrice = formatPrice;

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
}
</style>
