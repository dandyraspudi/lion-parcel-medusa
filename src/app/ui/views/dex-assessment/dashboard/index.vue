<template>
  <div class="flex flex-col overflow-hidden pt-4 w-full bg-white">
    <div class="flex gap-x-6 text-20px border-b border-gray-lp-400">
      <button
        v-for="tab in tabs"
        :key="tab.path"
        @click="changeTabs(tab.path)"
        :class="
          `pb-4 font-semibold hover:text-red-lp-100 focus:outline-none ${
            isTabActive(tab.path)
              ? 'text-red-lp-100 border-b-2 border-red-lp-100'
              : 'text-gray-lp-600'
          }`
        "
      >
        {{ tab.name }}
      </button>
    </div>
    <router-view />
  </div>

  <WidgetDownload />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";

@Options({
  components: {}
})
export default class BulkBooking extends Vue {
  created(): void {
    DexAssessmentController.onResetFilter();
    DexAssessmentController.setStartDate(new Date().toDateString());
    DexAssessmentController.setEndDate(new Date().toDateString());
  }
  // Tabs
  get tabs() {
    return DexAssessmentController.dashboardTabs;
  }
  changeTabs(value: string) {
    DexAssessmentController.onResetFilter();
    DexAssessmentController.setDashboardCurrentTabActive(value);
    this.$router.push({
      name: value
    });
  }
  isTabActive(path: string) {
    return path === this.$route.name;
  }
}
</script>
