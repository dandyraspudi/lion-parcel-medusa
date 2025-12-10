<template>
  <div class="flex flex-col overflow-hidden p-4 w-full bg-white">
    <!-- <Breadcrumb class="my-4" /> -->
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
import { FlagsPermissionCourierManagement } from "@/feature-flags/flags-permission-courier-management";
@Options({
  components: {},
})
export default class CourierManagement extends Vue {
  get currentRoute() {
    return this.$route.name;
  }
  // Tabs
  get tabs() {
    const tab = [
      {
        name: "courier-list",
        title: "Management Kurir",
        permission: FlagsPermissionCourierManagement.permission_courier_management_enable,
      },
      {
        name: "courier-list-approval",
        title: "Management Kurir Approval",
        permission: FlagsPermissionCourierManagement.permission_courier_management_approval,
      },
    ];
    return tab;
  }
  get availableTabs() {
    return this.tabs.filter((tab) => tab.permission.isEnabled());
  }

  changeTabs(value: string) {
    this.$router.push({
      name: value,
    });
  }

  beforeMount() {
    this.handleTab();
  }

  handleTab() {
    if(this.availableTabs.length) this.changeTabs(this.availableTabs[0].name);
  }

  isTabActive(name: string) {
    return name === this.$route.name;
  }
}
</script>
