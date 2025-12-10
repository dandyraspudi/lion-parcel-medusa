<template>
  <ModalV3
    v-model="modelValue"
    image="badge-confirmation-general"
    imageWidth="24"
    imageHeight="24"
    title="Konfirmasi proses pesanan?"
    customWidth="740px"
  >
    <template #custom>
      <div class="flex flex-col">
        <span class="text-gray-lp-800 mb-2 text-12px"
          >Pastikan pesanan telah sesuai, karena pesanan tidak dapat diubah
          setelah diproses</span
        >
        <div class="grid grid-cols-3 pt-2 gap-2">
          <SummaryCard
            variant="progress"
            label="Total merchant"
            icon="kulioner-merchant"
            :completed="totalMerchantCompleted"
            :total="totalMerchant"
          />
          <SummaryCard
            variant="progress"
            label="Total produk"
            icon="kulioner-product"
            :completed="totalProductCompleted"
            :total="totalProduct"
          />
          <SummaryCard
            variant="progress"
            label="Total item"
            icon="kulioner-item"
            :completed="totalActualPieces"
            :total="totalPieces"
          />
        </div>

        <div class="flex flex-row items-center mt-4">
          <div class="p-field-checkbox mt-3">
            <Checkbox id="sender" v-model="isCheck" :binary="true" />
          </div>
          <div class="ml-2.5 text-12px text-left mt-2.5">
            Saya setuju bahwa yang diproses sudah benar dan saya bertanggung
            jawab atas segala kesalahan
          </div>
        </div>
      </div>
    </template>

    <template #custom-button>
      <lp-button
        title="Cek Kembali"
        textColor="red-lp-100"
        color="red-lp-100"
        outline
        @click="close"
        isWidthFull
      />
      <lp-button
        title="Ya, proses pesanan"
        textColor="white"
        color="red-lp-100"
        @click="confirm"
        :disabled="!isCheck"
        isWidthFull
      />
    </template>
  </ModalV3>
</template>

<script lang="ts">
import ModalV3 from "@/app/ui/components/modal/modal-v3.vue";
import { Options, Vue, prop } from "vue-class-component";
import Checkbox from "primevue/checkbox";
import { KulionerMerchant } from "@/domain/entities/Kulioner";
import formatPriceRP from "@/app/infrastructures/misc/common-library/FormatPriceRP";
import { computeKulionerTotals } from "@/app/ui/views/kulioner/utils/totals";
import SummaryCard from "@/app/ui/views/kulioner/components/summary-card.vue";

class Props {
  modelValue = prop<boolean>({
    default: false,
    type: Boolean
  });
  merchants = prop<KulionerMerchant[]>({
    default: () => [],
    type: Array
  });
}

@Options({
  components: {
    ModalV3,
    Checkbox,
    SummaryCard
  },
  emits: ["close", "confirm"]
})
export default class ModalProcessOrder extends Vue.with(Props) {
  isDisabled = false;
  isCheck = false;
  // Compute all totals once to avoid repeated traversals
  get computedTotals() {
    return computeKulionerTotals(this.merchants);
  }

  get totalMerchantCompleted() {
    return this.computedTotals.totalMerchantCompleted;
  }

  get totalMerchant() {
    return this.computedTotals.totalMerchant;
  }

  get totalProduct() {
    return this.computedTotals.totalProduct;
  }

  get totalProductCompleted() {
    return this.computedTotals.totalProductCompleted;
  }

  get totalPieces() {
    return this.getTotalPieces();
  }

  get totalActualPieces() {
    return this.getTotalPieces(true);
  }

  // price multiple by quantity
  get totalTransaction() {
    return this.getTotalTransaction();
  }

  // price multiply by actual quantity
  get totalTransactionCompleted() {
    return this.getTotalTransaction(true);
  }

  getTotalTransaction(isCompleted = false) {
    const total = isCompleted
      ? this.computedTotals.totalTransactionCompleted
      : this.computedTotals.totalTransaction;
    return formatPriceRP(total);
  }

  getTotalPieces(isCompleted = false) {
    return isCompleted
      ? this.computedTotals.totalActualPieces
      : this.computedTotals.totalPieces;
  }

  close() {
    this.$emit("close");
  }
  confirm() {
    this.$emit("confirm");
  }
}
</script>

<style scoped>
.p-checkbox .p-checkbox-box.p-highlight {
  background-color: #b82025 !important;
  border-color: #b82025 !important;
}
.p-focus {
  border-color: #b82025 !important;
  box-shadow: 0 0 0 0.2rem #f9bdc8 !important;
}
.p-checkbox:hover {
  border-color: #f9bdc8 !important;
}

.linear-green {
  background: linear-gradient(90deg, #d2ffef 0%, #ffffff 100%);
  border: 1px solid rgba(192, 235, 207, 1);
}

.linear-red {
  background: linear-gradient(90deg, #ffc3c5 0%, #ffffff 100%);
  border: 1px solid rgba(255, 209, 209, 1);
}
</style>
