<template>
  <div
    v-if="codReconcileConsoleSubconsoleEnable"
    class="flex flex-col overflow-hidden w-full bg-white"
  >
    <div
      class="flex flex-row justify-between items-center border-b border-gray-lp-400 mb-4 py-6 font-semibold text-xl mr-4 text-black-lp-200"
    >
      Rekonsiliasi
    </div>
    <router-view />
  </div>

  <div v-else class="flex flex-col overflow-hidden w-full bg-white">
    <Tabs
      :modelValue="activeMenu"
      @change="onChangeTabs"
      :data="tabs"
      :rounded="false"
      :titleSize="16"
      :gap="10"
    >
      <router-view />
    </Tabs>
  </div>
</template>

<script lang="ts">
import { AccountController } from "@/app/ui/controllers/AccountController";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { ListCourierPartnerCodDashboard } from "@/domain/entities/Dashboard";
import { FlagsPermissionCodReconcile } from "@/feature-flags/cod-reconcile";
import { Vue } from "vue-class-component";
export default class CodReconcile extends Vue {
  created() {
    this.activeMenu = this.$route.name?.toString() ?? "";
    if (
      !FlagsPermissionCodReconcile.permission_cod_reconcile_pic_enable.isEnabled()
    ) {
      this.tabs.pop();
    }
  }

  get codReconcileConsoleSubconsoleEnable() {
    return this.isConsole || this.isSubconsole;
  }

  get isConsole() {
    return AccountController.accountData.isConsoleAccount;
  }
  get isSubconsole() {
    return AccountController.accountData.isSubConsoleAccount;
  }

  activeMenu = "";
  get tabs() {
    return [
      { value: "cod-courier", title: this.isConsole ? "Partner" : "Kurir" },
      { value: "cod-pic-shuttle", title: "PIC Shuttle" },
    ];
  }

  onChangeTabs(value: string) {
    if (value !== this.activeMenu) this.resetData();
    this.activeMenu = value;
    this.$router.push({
      name: value,
    });
  }

  resetData() {
    DashboardController.setSearchListCourierPartnerCodDashboard("");
    DashboardController.setFilterDateCodDashboard(new Date());
    DashboardController.setListCourierPartnerCodDashboard(
      new ListCourierPartnerCodDashboard()
    );
  }
}
</script>
