<template>
  <Dialog
    :modelValue="showModalDetailCashback"
    :persistent="false"
    :header="false"
    customHeight="480px"
    @update:modelValue="
      () => {
        setShowModalDetailCashback(false);
      }
    "
    showOverflow
    customBody="bg-gray-lp-1000 px-4 py-3 rounded-lg"
  >
    <p class="text-34px font-semibold">Detail Cashback</p>
    <div class="text-20px">
      Semakin besar top up saldo, semakin besar cashback yang Anda dapatkan!
    </div>
    <div class="text-12px text-gray-lp-600">
      *Periode cashback berlaku dari tanggal {{ startDate }} - {{ endDate }}
    </div>

    <div class="grid grid-cols-3 gap-2 p-4 rounded">
      <div
        class="col-span-1 font-semibold text-12px xxl:text-14px bg-red-lp-100 text-white p-4 text-center rounded"
      >
        Minimum Top Up
      </div>
      <div
        class="col-span-1 font-semibold text-12px xxl:text-14px bg-red-lp-100 text-white p-4 text-center rounded"
      >
        Maksimal Top Up
      </div>
      <div
        class="col-span-1 font-semibold text-12px xxl:text-14px bg-red-lp-100 text-white p-4 text-center rounded"
      >
        Cashback
      </div>
    </div>

    <div
      v-for="(tier, index) of data"
      :key="index"
      class="grid grid-cols-3 gap-2 pb-4 border-dashed"
    >
      <div class="col-span-1 flex flex-row ml-4">
        <div class="w-full bg-white py-2 px-6 rounded text-center font-semibold">
          {{ formatPriceMin(tier.min_balance) }}
        </div>
      </div>
      <div class="col-span-1 flex flex-row mx-2">
        <div class="w-full bg-white py-2 px-6 rounded text-center font-semibold">
          {{ formatPriceMax(index) }}
        </div>
      </div>
      <div class="col-span-1 flex flex-row mr-4">
        <div class="w-full bg-white py-2 px-6 rounded text-center font-semibold">
          {{ tier.percentage }}%
        </div>
      </div>
    </div>
  </Dialog>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { formatPrice } from "@/app/infrastructures/misc/Utils";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { prop, Vue } from "vue-class-component";

class Props {
  data = prop<any>({
    default: [],
  });
  startDate = prop<string>({
    default: "",
  });
  endDate = prop<string>({
    default: "",
  });
}
export default class ModalDetailCashback extends Vue.with(Props) {
  get showModalDetailCashback() {
    return BalanceController.showModalDetailCashback;
  }
  setShowModalDetailCashback(val: boolean) {
    BalanceController.setShowModalDetailCashback(val);
  }

  formatPriceMin(val: number) {
    return formatPrice(val);
  }

  formatPriceMax(val: number) {
    const resultMaxBalance = Math.abs(this.data[val].max_balance).toLocaleString("id");
    const resultMinBalance = Math.abs(this.data[val].min_balance).toLocaleString("id");
    const isLastIndex = this.data.length -1 === val
    if (isLastIndex) {
      return this.data[val].max_balance > 0 ? `Rp<${resultMaxBalance}` : `Rp>${resultMinBalance}`;
    }
    return `Rp<${resultMaxBalance}`;
  }
}
</script>