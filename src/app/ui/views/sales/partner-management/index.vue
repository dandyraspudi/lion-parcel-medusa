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
import { flags } from "@/feature-flags";

@Options({
  components: {}
})
export default class Client extends Vue {
  // Tabs
  tabs = [
    { name: "consolidator", title: "Consolidator", isShow: true },
    { name: "sub-consolidator", title: "Sub Consolidator", isShow: true },
    { name: "pos", title: "POS", isShow: true },
    {
      name: "hub",
      title: "Hub",
      isShow: flags.feature_show_hide_hub_list.isEnabled()
    }
  ];

  get filteredTabs() {
    return this.tabs.filter((tab: any) => {
      return tab.isShow;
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
