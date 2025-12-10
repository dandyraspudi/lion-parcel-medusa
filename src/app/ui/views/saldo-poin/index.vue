<template>
  <div
    class="balance-list pt-8 bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full font-montserrat"
  >
    <Breadcrumb />
    <div class="w-full px-1 pt-8 flex flex-col gap-y-8 mb-8 border-gray-lp-200">
      <div
        class="flex flex-row w-full px-2 py-3 shadow-balance border border-gray-lp-900 rounded-lg"
      >
        <div class="flex flex-col p-5 pb-1 border-r w-4/12 ">
          <div class="flex flex-row">
            <img
              src="@/app/ui/assets/svg/cash.svg"
              class="w-6"
              :class="'mr-2'"
              alt="coin"
            />
            <p class="text-16px font-normal text-gray-lp-300">Saldo</p>
          </div>
          <div class="flex flex-row">
            <p class="text-20px font-semibold pt-2">{{ balance }}</p>
            <LpButton
              @click="toggleInfoSaldoDialog(true)"
              outline
              title="Detail Saldo"
              textColor="red-lp-100"
              :textSize="10"
              iconV2
              iconLeft="eye"
              iconColor="red-lp-100"
              class="ml-2 pt-2.5"
              customClass="whitespace-nowrap"
              tight
            />
          </div>
        </div>
        <div class="flex flex-col p-5 pb-1 border-r w-4/12 mx-4">
          <div class="flex flex-row">
            <img
              src="@/app/ui/assets/svg/coin-yellow.svg"
              class="w-6"
              :class="'mr-2'"
              alt="coin"
            />
            <p class="text-16px font-normal text-gray-lp-300">Poin</p>
          </div>
          <div class="flex flex-row">
            <p class="text-20px font-semibold pt-2">{{ point }}</p>
            <p
              class="bg-gray-lp-1400 py-0 rounded mx-2 px-2 my-4 text-gray-lp-300 text-10px whitespace-nowrap"
            >
              1 Poin senilai 1 Rupiah
            </p>
          </div>
        </div>
        <div class="flex flex-col p-5 pb-1 border-r w-1/5">
          <div class="flex flex-row">
            <p class="text-16px font-normal text-gray-lp-300">Membership</p>
          </div>
          <div class="flex flex-row">
            <p class="text-20px font-semibold pt-2 text-yellow-lp-1300">
              {{ customerLevel }}
            </p>
          </div>
        </div>
        <div class="flex flex-col p-5 pb-1 justify-start">
          <div class="flex flex-row">
            <LpButton
              title="Tarik Saldo"
              textColor="white"
              :textSize="10"
              class="ml-6 mt-2"
              customClass="whitespace-nowrap"
              @click="toggleTarikSaldoDialog(true)"
            />
          </div>
        </div>
      </div>
    </div>
    <div class="flex flex-col overflow-hidden pt-4 w-full bg-white">
      <div class="flex gap-x-6 text-20px border-b border-gray-lp-400">
        <button
          v-for="tab in tabs"
          :key="tab.name"
          @click="changeTabs(tab.name)"
          :class="
            `pb-4 font-semibold hover:text-red-lp-100 focus:outline-none ${
              isTabActive(tab.name)
                ? 'text-red-lp-100 border-b-2 border-red-lp-100'
                : 'text-gray-lp-600'
            }`
          "
        >
          {{ tab.title }}
        </button>
      </div>
      <router-view />
    </div>
  </div>
  <ModalInfoSaldo v-if="infoSaldoModelValue" v-model="infoSaldoModelValue" />
  <ModalTarikSaldo v-if="tarikSaldoModelValue" v-model="tarikSaldoModelValue" />
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import ModalInfoSaldo from "@/app/ui/views/saldo-poin/modal-info-saldo.vue";
import ModalTarikSaldo from "@/app/ui/views/saldo-poin/modal-tarik-saldo.vue";
import { BalanceController } from "../../controllers/BalanceController";
import {
  formatPrice,
  formatPriceWithoutCurrency
} from "@/app/infrastructures/misc/Utils";
import { AccountController } from "../../controllers/AccountController";
import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Constants";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";
@Options({
  components: {
    ModalInfoSaldo,
    ModalTarikSaldo
  }
})
export default class SaldoPoinList extends Vue {
  get balance() {
    return formatPrice(BalanceController.balanceData.walletBalance);
  }

  get customerLevel() {
    return AccountController.accountData.customerLevel;
  }

  get point() {
    return formatPriceWithoutCurrency(
      BalanceController.balanceData.walletPoint
    );
  }

  infoSaldoModelValue = false;
  toggleInfoSaldoDialog(bool: boolean) {
    this.infoSaldoModelValue = bool;
  }
  tarikSaldoModelValue = false;
  toggleTarikSaldoDialog(bool: boolean) {
    this.tarikSaldoModelValue = bool;
  }
  // Tabs
  tabs = [
    { name: "riwayat-poin", title: "Riwayat Poin" },
    { name: "riwayat-saldo", title: "Riwayat Saldo" }
  ];

  changeTabs(value: string) {
    this.$router.push({
      name: value
    });

    if (IS_SENDER_ACCOUNT) {
      const tab: any = {
        "riwayat-poin": "riwayat_point",
        "riwayat-saldo": "riwayat_saldo",
      }
      const eventName = tab[value];
      GTMCommonEvent(`sender_${eventName}`);
    }
  }

  isTabActive(name: string) {
    return name === this.$route.name;
  }
}
</script>
