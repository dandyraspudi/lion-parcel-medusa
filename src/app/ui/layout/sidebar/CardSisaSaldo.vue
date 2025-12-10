<template>
  <template
    v-if="accountData.account_type_detail && !isLoadingBalance && visibleSaldo"
  >
    <div class="px-3">
      <div
        class="text-white rounded-lg p-1.5 flex items-start gap-x-1 w-full relative cursor-pointer"
        :class="[balanceColor, { 'justify-center': collapse }]"
        v-tooltip="collapse ? 'Sisa saldo' : undefined"
        @click="gotoBalance"
      >
        <Icons name="wallet" class="w-5" />

        <div v-if="!collapse" class="flex flex-col gap-y-1">
          <div class="flex items-center gap-x-1">
            <span class="font-medium" style="font-size: 9px;">
              Sisa Saldo
            </span>

            <div v-if="shouldShowSaldoWarning" class="relative">
              <div
                class="cursor-pointer outline-none -mt-1"
                @mouseenter="openTooltip"
                @mouseleave="hideTooltip"
              >
                <Icons name="info" class="w-4" />
              </div>

              <OverlayPanel
                ref="opSisaSaldo"
                style="width: 300px; margin-left: 100px; margin-top: -22px"
              >
                <div class="flex flex-col gap-y-2 text-xs">
                  <span class="font-bold">
                    {{ saldoWarning }}
                  </span>

                  <span class="text-black-lp-300 font-normal">
                    {{
                      $t(
                        "Lakukan pengisian saldo sekarang juga. Pastikan saldo Anda tersedia sebelum melakukan aktivitas pengiriman."
                      )
                    }}
                  </span>
                </div>
              </OverlayPanel>
            </div>
          </div>

          <span class="font-bold text-base">{{ priceView }}</span>
        </div>

        <div
          v-if="!collapse"
          class="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 h-full opacity-20"
        >
          <img
            src="@/app/ui/layout/sidebar/lllustrations/sisa_saldo.svg"
            class="w-full h-full"
            alt="Sisa saldo"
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
import { FlagsPermissionSaldo } from "@/feature-flags/flags-permission-saldo";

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
export default class CardSisaSaldo extends Vue.with(Props) {
  get visibleSaldo() {
    return FlagsPermissionSaldo.permission_saldo_enable.isEnabled();
  }
  // methods
  openTooltip(event: Event) {
    (this.$refs as any)?.opSisaSaldo?.toggle(event);
  }

  hideTooltip() {
    (this.$refs as any)?.opSisaSaldo?.hide();
  }

  get balanceColor(): string {
    const wallet = Number(this.balanceData.walletBalance);
    const min = Number(this.accountData.limit_rule_min_balance);
    const border = Number(this.accountData.limit_rule_limit_border);

    if (wallet < min) {
      return "bg-red-lp-750"; // saldo di bawah minimum
    }

    if (wallet >= min && wallet <= min + border) {
      return "bg-yellow-lp-1300"; // saldo dekat batas aman
    }

    if (wallet > min + border) {
      return "bg-blue-lp-100"; // saldo aman
    }

    return "";
  }

  get shouldShowSaldoWarning(): boolean {
    if (
      this.accountData.account_type_detail === null || 
      this.isSenderAccount
    ) {
      return false;
    }

    const wallet = Number(this.balanceData.walletBalance);
    const min = Number(this.accountData.limit_rule_min_balance);
    const border = Number(this.accountData.limit_rule_limit_border);

    return wallet <= min + border;
  }

  get accountData() {
    return AccountController.accountData;
  }

  get accountIsForeign() {
    return AccountController.accountData.accountIsForeign;
  }

  get priceView() {
    return this.accountIsForeign
      ? FormatPriceRM(BalanceController.balanceData.walletBalance)
      : formatPrice(BalanceController.balanceData.walletBalance);
  }

  get isLoadingBalance() {
    return BalanceController.isLoadingBalance;
  }

  get balanceData() {
    return BalanceController.balanceData;
  }

  isSenderAccount = IS_SENDER_ACCOUNT;

  get saldoWarning() {
    const balance = this.balanceData.walletBalance;
    const min = this.accountData.limit_rule_min_balance;
    const border = this.accountData.limit_rule_limit_border;

    if (balance <= min + border && balance >= min) {
      return this.$t("Saldo Anda mendekati limit");
    }
    if (balance < min) {
      return this.$t("Saldo Anda dibawah limit");
    }
    return this.$t("Saldo Anda mencapai limit");
  }

  isHideBalanceDetail = false;
  gotoBalance() {
    this.$emit("click");
    this.$router.push("/balance");
    if (IS_SENDER_ACCOUNT) GTMCommonEvent("sender_saldo");
  }
}
</script>
