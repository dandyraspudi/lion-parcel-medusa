<template>
  <div class="flex flex-col overflow-hidden pt-6 w-full">
    <div class="flex gap-x-6 text-20px border-b border-gray-lp-400">
      <button
        v-for="tab in filteredTabs"
        :key="tab.name"
        @click="changeTabs(tab.name)"
        :class="`pb-4 font-semibold hover:text-red-lp-100 focus:outline-none ${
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
import { FlagsPermissionTopUpAndCashback } from "@/feature-flags/flags-permission-topup-and-cashback";
import { Vue } from "vue-class-component";

export default class TopUpAndCashback extends Vue {
  // Tabs
  tabs = [
    { name: "top-up-fee", title: "Biaya Top Up", permission: FlagsPermissionTopUpAndCashback.permission_finance_top_up_fee_enable.isEnabled() },
    { name: "cashback", title: "Cashback", permission: FlagsPermissionTopUpAndCashback.permission_finance_cashback_enable.isEnabled() },
  ];

  get filteredTabs() {
    return this.tabs.filter((tab: any) => {
      return tab.permission;
    });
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
