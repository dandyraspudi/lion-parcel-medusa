<template>
  <div class="mt-2" v-if="isAnyCashbackConfigActive">
    <img
      :src="require(`@/app/ui/assets/images/banner-cashback.png`)"
      alt="info"
      class="cursor-pointer"
      @click="() => setShowModalDetailCashback(true)"
    />
    <div
      class="border text-12px text-red-lp-100 p-4 rounded-b-md border-red-lp-100"
    >
      *Periode Program {{ startDateCashback }} s/d
      {{ endDateCashback }}
    </div>
  </div>
  <div
    v-if="isAnyTopupFeeConfigActive"
    class="bg-blue-lp-100 border p-4 rounded flex flex-row my-4"
  >
    <img
      src="@/app/ui/assets/svg/topup-white-admin.svg"
      class="w-6 max-w-none"
      alt="coin-red"
    />
    <div class="text-12px text-white mt-1 ml-2 font-normal">
      Biaya Top Up sebesar <b>{{ formatTopupFee }}</b> otomatis dipotong melalui
      saldo Anda
    </div>
  </div>
</template>

<script lang="ts">
import {
  formatDateWithoutTime,
  formatPrice,
} from "@/app/infrastructures/misc/Utils";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { Vue } from "vue-class-component";

export default class ProgramCashbackBanner extends Vue {
  get activeCashback() {
    return AccountController.activeCashback;
  }
  get activeTopup() {
    return AccountController.activeTopupFee;
  }
  get formatTopupFee() {
    return formatPrice(this.activeTopup.data.topupFee);
  }
  get startDateCashback() {
    return formatDateWithoutTime(
      new Date(this.activeCashback.data.ccbStartDate)
    );
  }
  get dataTiers() {
    return this.activeCashback.data.ccbTiers;
  }
  get endDateCashback() {
    return formatDateWithoutTime(new Date(this.activeCashback.data.ccbEndDate));
  }

  setShowModalDetailCashback(val: boolean) {
    BalanceController.setShowModalDetailCashback(val);
  }

  get isAnyCashbackConfigActive() {
    return (
      AccountController.accountData.isPosAccount &&
      this.activeCashback.data.ccbId
    );
  }

  get isAnyTopupFeeConfigActive() {
    return (
      AccountController.accountData.isPosAccount &&
      this.activeTopup.data.topupFeeId
    );
  }
}
</script>