<template>
  <template
    v-if="accountData.account_type_detail && !isLoadingBalance && visibleSaldo"
  >
    <div class="px-3">
      <div
        class="text-white rounded-lg p-1.5 flex items-start gap-x-1 w-full relative cursor-pointer bg-green-lp-100"
        :class="[{ 'justify-center': collapse }]"
        v-tooltip="collapse ? 'Hasil COD' : undefined"
        @click="gotoBalance"
      >
        <Icons name="wallet-cod" class="w-5" />

        <div v-if="!collapse" class="flex flex-col gap-y-1">
          <div class="flex items-center gap-x-1">
            <span class="font-medium" style="font-size: 9px;">
              Hasil COD
            </span>

          </div>

          <span class="font-bold text-base">{{ priceView }}</span>
        </div>

        <div
          v-if="!collapse"
          class="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 h-full opacity-20"
        >
          <img
            src="@/app/ui/layout/sidebar/lllustrations/saldo_cod.svg"
            class="w-full h-full"
            alt="Sisa saldo cod"
          />
        </div>
      </div>
    </div>
  </template>
</template>
<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import OverlayPanel from "primevue/overlaypanel";
import { AccountController } from "../../controllers/AccountController";
import FormatPriceRM from "@/app/infrastructures/misc/common-library/FormatPriceRM";
import { BalanceController } from "../../controllers/BalanceController";
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";
import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Constants";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";
import { FlagsPermissionCodBalance } from "@/feature-flags/flags-permission-cod-balance";

class Props {
  collapse = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  components: {
    OverlayPanel
  }
})
export default class CardSisaSaldoCOD extends Vue.with(Props) {
  get visibleSaldo() {
    return FlagsPermissionCodBalance.permission_cod_balance_enable.isEnabled();
  }
  // methods
  openTooltip(event: Event) {
    (this.$refs as any)?.opSisaSaldo?.toggle(event);
  }

  hideTooltip() {
    (this.$refs as any)?.opSisaSaldo?.hide();
  }

  get accountData() {
    return AccountController.accountData;
  }

  get accountIsForeign() {
    return AccountController.accountData.accountIsForeign;
  }

  get priceView() {
    return this.accountIsForeign
      ? FormatPriceRM(BalanceController.balanceData.walletBalanceCod)
      : formatPrice(BalanceController.balanceData.walletBalanceCod);
  }

  get isLoadingBalance() {
    return BalanceController.isLoadingBalance;
  }

  get balanceData() {
    return BalanceController.balanceData;
  }

  isSenderAccount = IS_SENDER_ACCOUNT;

  isHideBalanceDetail = false;
  gotoBalance() {
    this.$emit("click");
    this.$router.push("/cod-income");
    if (IS_SENDER_ACCOUNT) GTMCommonEvent("cod_income");
  }
}
</script>
