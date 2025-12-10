<template>
  <div
    :class="
      `${
        isLoadMore ? 'overflow-auto' : 'overflow-hidden'
      } flex-grow space-y-3 pb-32`
    "
  >
    <h3 class="text-16px font-semibold text-black-lp-300">
      Incoming STT
    </h3>
    <div class="space-y-6">
      <LayoutCard
        :data="incomingReceivedConsoleData"
        backgroundColor="bg-green-lp-500"
        iconColor="text-green-lp-400"
      />
      <LayoutCard
        :data="incomingNotFinishedConsoleData"
        backgroundColor="bg-green-lp-500"
        iconColor="text-green-lp-400"
      />
    </div>
    <h3 class="text-16px font-semibold text-black-lp-300 pt-6">
      Transit STT
    </h3>
    <div class="space-y-6">
      <LayoutCard
        :data="transitUndeliveredConsoleData"
        backgroundColor="bg-yellow-lp-400"
        iconColor="text-yellow-lp-500"
      />
      <LayoutCard
        :data="transitUnfinishedConsoleData"
        backgroundColor="bg-yellow-lp-400"
        iconColor="text-yellow-lp-500"
      />
    </div>
    <h3 class="text-16px font-semibold text-black-lp-300 pt-6">
      Outgoing STT
    </h3>
    <div class="space-y-6">
      <LayoutCard
        :data="outgoingReceivedConsoleData"
        backgroundColor="bg-red-lp-1100"
        iconColor="text-red-lp-100"
      />
      <LayoutCard
        :data="outgoingNotFinishedConsoleData"
        backgroundColor="bg-red-lp-1100"
        iconColor="text-red-lp-100"
      />
    </div>
  </div>
  <div
    v-if="!isLoadMore"
    class="w-full bg-gradient-to-t from-gray-lp-700 absolute bottom-0 pb-6 flex justify-center items-center"
    style="padding-top: 8rem;"
  >
    <LpButton
      title="Muat Lebih Banyak"
      textColor="white"
      rounded
      fontWeight="semibold"
      :textSize="14"
      @click="onLoadMore"
    />
  </div>
</template>

<script lang="ts">
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { DashboardConsoleRequest } from "@/data/payload/api/DashboardRequests";
import { DashboardData } from "@/domain/entities/Dashboard";
import groupBy from "lodash/groupBy";
import { Vue, Options } from "vue-class-component";
import { dashboardConsoleData } from "../../module/card-data";
import LayoutCard from "./layout-card.vue";

@Options({
  components: {
    LayoutCard
  }
})
export default class DashboardConsole extends Vue {
  mounted() {
    DashboardController.setDashboardConsoleData();
    this.getDashboardConsoleData();
  }

  get activeMenu() {
    return DashboardController.activeMenuTabs.main;
  }
  getData(time: number, item: DashboardData) {
    const { name } = this.$route;

    return new Promise(
      resolve =>
        name === "dashboard" &&
        this.activeMenu === "all-stt" &&
        setTimeout(() => {
          resolve(
            DashboardController.getDashboardConsoleData(
              new DashboardConsoleRequest({
                cache: true,
                type: item.type,
                lastStatus: item.status
              })
            )
          );
        }, time)
    );
  }

  async getDashboardConsoleData() {
    const data = dashboardConsoleData.filter(item => item.status);
    for await (const [index, item] of data.entries()) {
      await this.getData(index ? 500 : 0, item);
    }
  }
  get dashboardConsoleData() {
    return groupBy(DashboardController.dashboardConsoleData, item => item.type);
  }
  countTotalSttByGroup(data: DashboardData[]) {
    data[0]["totalStt"] = data.reduce(
      (a, item: any, idx) => (idx ? a + item["totalStt"] : 0),
      0
    );
    data[0]["loading"] = data.findIndex(item => item.loading === false) < 0;
  }
  get incomingReceivedConsoleData(): DashboardData[] {
    const data = [...this.dashboardConsoleData["incoming-received"]];
    this.countTotalSttByGroup(data);
    return data;
  }
  get incomingNotFinishedConsoleData(): DashboardData[] {
    const data = [...this.dashboardConsoleData["incoming-not-finished"]];
    this.countTotalSttByGroup(data);
    return data;
  }
  get transitUndeliveredConsoleData(): DashboardData[] {
    const data = [...this.dashboardConsoleData["transit_undelivered"]];
    this.countTotalSttByGroup(data);
    return data;
  }
  get transitUnfinishedConsoleData(): DashboardData[] {
    const data = [...this.dashboardConsoleData["transit_unfinished"]];
    this.countTotalSttByGroup(data);
    return data;
  }
  get outgoingReceivedConsoleData(): DashboardData[] {
    const data = [...this.dashboardConsoleData["outgoing-received"]];
    this.countTotalSttByGroup(data);
    return data;
  }
  get outgoingNotFinishedConsoleData(): DashboardData[] {
    const data = [...this.dashboardConsoleData["outgoing-not-finished"]];
    this.countTotalSttByGroup(data);
    return data;
  }
  // load more
  isLoadMore = false;
  onLoadMore() {
    this.isLoadMore = !this.isLoadMore;
  }
}
</script>
