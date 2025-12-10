<template>
  <div class="py-8 space-y-6 overflow-auto">
    <div class="flex flex-col md:flex-row gap-x-4 space-y-2 md:space-y-0">
      <DatePicker
        @selected="onSelectDatePicker"
        v-model="filterDate"
        :max-date="new Date()"
        class="w-full md:w-1/2 lg:w-3/12"
      />
      <LpButton
        textColor="white"
        title="Download Detail"
        iconLeft="download-new"
        iconV2
        small
        customClass="w-full md:w-50"
        @click="downloadSummary"
      />
    </div>
    <OverallSummary v-if="reRenderComponent" />
  </div>
  <WidgetDownload />
</template>
<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import OverallSummary from "./components/overall-summary.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { DownloadSummaryCodRequest } from "@/data/payload/api/DashboardRequests";
import { getHubData } from "@/app/infrastructures/misc/Cookies";

@Options({
  components: {
    OverallSummary,
  },
})

export default class ReportPicShuttle extends Vue {
  reRenderComponent = true;
  onSelectDatePicker() {
    this.reRenderComponent = false;
    this.$nextTick(() => {
      this.reRenderComponent = true;
    });
  }

  created() {
    DashboardController.setFilterDateCodDashboard(new Date());
  }

  get filterDate() {
    return DashboardController.filterDateCodDashboard;
  }

  set filterDate(newValue: Date) {
    DashboardController.setFilterDateCodDashboard(newValue);
  }

  downloadSummary() {
    const filter = new DownloadSummaryCodRequest({
      filterDate: this.$moment(this.filterDate).format("YYYY-MM-DD"),
      cityCode: this.accountType === "pos" ? "" : this.cityCodes,
      hubId: getHubData()?.hubId || 0
    });

    DashboardController.getSummaryDownload({
      type: "pic",
      filter: filter,
      version: "v2"
    });
  }

  get dataProfile() {
    return AccountController.accountData;
  }

  get accountType() {
    return this.dataProfile.account_type_detail.type;
  }

  get cityCodes() {
    const cities = this.dataProfile.account_location_list?.map(
      item => item.city_code
    );
    return cities?.join(",");
  }
}
</script>
