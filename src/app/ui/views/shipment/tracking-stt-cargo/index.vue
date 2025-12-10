<template>
  <div class="flex flex-col overflow-hidden pt-4 w-full bg-white">
    <div class="flex gap-x-6 text-20px border-b border-gray-lp-400">
      <button
        v-for="tab in filteredTabs"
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
    <router-view :key="$route.name" />
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { FlagsPermissionSTTTracking } from "@/feature-flags/flags-stt-tracking";
import { FlagsPermissionCargoTracking } from "@/feature-flags/flags-cargo-tracking";

@Options({
  components: {}
})
export default class BulkBooking extends Vue {
  get isTrackingTokopedia() {
    return [
      "tracking-stt-tokopedia",
      "tracking-cargo-tokopedia",
      "tracking-tokopedia"
    ].includes(this.$route.name as string)
  }
  // Tabs
  get filteredTabs() {
    const tabs = [
      {
        name: this.isTrackingTokopedia ? "tracking-stt-tokopedia" : "tracking-stt",
        title: this.$t("trackingCargo.trackingSTTTabTitle"),
        permission: FlagsPermissionSTTTracking.permission_stt_tracking_enable.isEnabled()
      },
      {
        name: this.isTrackingTokopedia ? "tracking-cargo-tokopedia" : "tracking-cargo",
        title: this.$t("trackingCargo.trackingCargoTabTitle"),
        permission: this.isTrackingTokopedia ? false : FlagsPermissionCargoTracking.permission_cargo_tracking_enable.isEnabled()
      }
    ];
    return tabs.filter((tab: any) => tab.permission);
  }

  changeTabs(value: string) {
    this.$router.push({
      name: value
    });
  }

  isTabActive(name: string) {
    return name === this.$route.name;
  }
}
</script>
