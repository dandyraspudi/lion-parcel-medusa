<template>
  <div class="h-screen flex flex-col">
    <Tabs
      :modelValue="activeMenu"
      @change="onChangeConsoleTabs"
      :data="tabs"
      :rounded="false"
      :marginBottom="activeMenu === 'all-stt' ? 4 : 0"
      :titleSize="16"
      :gap="10"
    >
      <div
        class="overflow-auto flex-grow"
        style="height: calc(calc(100vh / var(--viewport-scale)) - 170px)"
      >
        <AllStt v-if="activeMenu === 'all-stt'" />

        <CurrentStt v-if="activeMenu === 'current-stt'" />

        <CodDashboard v-if="activeMenu === 'cod-dashboard'" />

        <TabHangingBkd v-if="activeMenu === 'hanging-bkd'" />

        <TabHangingOutgoing v-if="activeMenu === 'hanging-outgoing'" />

        <HangingIncoming v-if="activeMenu === 'hanging-incoming'" />

        <HangingLastMile v-if="activeMenu === 'hanging-last-mile'" />
      </div>
    </Tabs>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import AllStt from "./all-stt/index.vue";
import CurrentStt from "./current-stt/index.vue";
import HangingIncoming from "./hanging/tab-hanging-incoming/index.vue";
import HangingLastMile from "./hanging/tab-hanging-last-mile/index.vue";
import TabHangingOutgoing from "./hanging/tab-hanging-outgoing/index.vue";
import TabHangingBkd from "./hanging/tab-hanging-bkd/index.vue";
import CodDashboard from "@/app/ui/views/dashboard/cod-dashboard/index.vue";
import { FlagsDashboardCod } from "@/feature-flags/dashboard/cod";
import { FcsPermissionSttHanging } from "@/feature-flags/flags-permission-stt-hanging";

@Options({
  components: {
    AllStt,
    CurrentStt,
    CodDashboard,
    HangingIncoming,
    HangingLastMile,
    TabHangingOutgoing,
    TabHangingBkd
  }
})
export default class DashboardTabs extends Vue {
  get activeMenu() {
    return DashboardController.activeMenuTabs.main;
  }
  onChangeConsoleTabs(value: string) {
    DashboardController.setActiveMenuTabs({ main: value });
    this.$router.push({ path: "/dashboard", query: { activeMenu: value } });
  }
  created() {
    DashboardController.setActiveMenuTabs({
      main: "current-stt",
      child: "outgoing"
    });
  }

  mounted() {
    DashboardController.setActiveMenuTabs({
      main: this.$route.query.activeMenu?.toString() || "current-stt"
    });
  }

  get tabs() {
    const tempTabs = [
      {
        value: "all-stt",
        title: "Seluruh STT"
      },
      {
        value: "current-stt",
        title: "STT Saat Ini"
      }
    ];

    if (FlagsDashboardCod.permission_show_tab_cod_dashboard.isEnabled()) {
      tempTabs.push({
        value: "cod-dashboard",
        title: "COD"
      });
    }


    if (
      FcsPermissionSttHanging.permission_hanging_bkd_console_enable.isEnabled()
    ) {
      tempTabs.push({
        value: "hanging-bkd",
        title: "Hanging BKD"
      });
    }

    if (
      FcsPermissionSttHanging.permission_hanging_outgoing_enable.isEnabled()
    ) {
      tempTabs.push({
        value: "hanging-outgoing",
        title: "Hanging Outgoing"
      });
    }

    if (
      FcsPermissionSttHanging.permission_hanging_incoming_enable.isEnabled()
    ) {
      tempTabs.push({
        value: "hanging-incoming",
        title: "Hanging Incoming"
      });
    }

    if (
      FcsPermissionSttHanging.permission_hanging_last_mile_enable.isEnabled()
    ) {
      tempTabs.push({
        value: "hanging-last-mile",
        title: "Hanging Last Mile"
      });
    }

    return tempTabs;
  }
}
</script>
