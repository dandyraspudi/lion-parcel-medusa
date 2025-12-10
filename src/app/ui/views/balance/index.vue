<template>
  <div class="flex flex-col overflow-hidden p-4 w-full bg-white">
    <Breadcrumb class="my-4" />
    <div class="flex gap-x-6 text-20px border-b border-gray-lp-400">
      <button
        v-for="tab in availableTabs"
        :key="tab.name"
        @click="changeTabs(tab.name)"
        :class="`pb-1 font-semibold hover:text-red-lp-100 focus:outline-none ${
          isTabActive(tab.name)
            ? 'text-red-lp-100 border-b-2 border-red-lp-100'
            : 'text-gray-lp-600'
        }`"
      >
        {{ tab.title }}
      </button>
    </div>
    <router-view />
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { FlagsPermissionSaldo } from "@/feature-flags/flags-permission-saldo";
import { AccountController } from "../../controllers/AccountController";
@Options({
  components: {},
})
export default class Balance extends Vue {
  get currentRoute() {
    return this.$route.name;
  }
  redirectToNearestTab() {
    if (this.currentRoute === "balance-layout") {
      this.changeTabs(this.availableTabs[0]?.name);
    }
  }
  mounted() {
    this.redirectToNearestTab();
  }
  updated() {
    this.redirectToNearestTab();
  }
  // Tabs
  get tabs() {
    const tab = [
      {
        name: "balance-mutation",
        title: "Saldo",
        permission: FlagsPermissionSaldo.permission_saldo_balance_mutation,
      },
      {
        name: "balance-mutation-nett",
        title: "Saldo Nett",
        permission: FlagsPermissionSaldo.permission_saldo_balance_mutation_nett,
      },
      {
        name: "hold-balance-history",
        title: "Saldo Tertahan",
        permission: FlagsPermissionSaldo.permission_saldo_hold_balance_history,
      },
    ];
    const foreignTab = [
      {
        name: "balance-mutation-nett",
        title: "Net Balance",
        permission: FlagsPermissionSaldo.permission_saldo_balance_mutation_nett,
      },
    ];
    return this.accountIsForeign ? foreignTab : tab;
  }
  get availableTabs() {
    return this.tabs.filter((tab) => tab.permission.isEnabled());
  }

  get accountIsForeign() {
    return AccountController.accountData.accountIsForeign;
  }

  changeTabs(value: string) {
    this.$router.push({
      name: value,
    });
  }

  isTabActive(name: string) {
    return name === this.$route.name;
  }
}
</script>
