<template>
  <div class="flex flex-col overflow-hidden pt-4 w-full bg-white">
    <Breadcrumb class="mb-4" />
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
    <router-view />
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { ALLOWED } from "@/app/infrastructures/misc/RolePermission";
import { checkRolePermission } from "@/app/infrastructures/misc/Utils";
@Options({
  components: {}
})
export default class BulkBooking extends Vue {
  // Tabs
  tabs = [
    {
      name: "elexys-failed-booking",
      title: "Elexys's Failed Booking",
      permission: ALLOWED
    },
    {
      name: "log-stt",
      title: "Log STT",
      permission: ALLOWED
    }
  ];
  get filteredTabs() {
    return this.tabs.filter((tab: any) => {
      return checkRolePermission(tab.permission);
    });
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
