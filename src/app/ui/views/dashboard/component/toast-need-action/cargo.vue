<template>
  <Card
    @click="totalData === 0 ? null : goToDetailDashboard()"
    :customClass="
      ` rounded-md border mb-4 border-gray-lp-400 ${
        !isLoadingDashboard || detailData.total
          ? 'cursor-pointer'
          : 'cursor-not-allowed'
      }`
    "
    :isShadow="false"
    :isDisabled="!totalData"
  >
    <div class="flex flex-col px-5 py-3 items-end text-right">
      <Spinner class="loader h-8" color="#B82025" v-if="isLoadingDashboard" />
      <p class="text-red-lp-300 font-montserrat font-bold text-2xl" v-else>
        {{ formatPriceWithoutCurrency(totalData) || 0 }} STT
      </p>
      <p
        class="text-gray-lp-300 font-montserrat font-normal text-xs whitespace-nowrap"
      >
        {{ title }}
      </p>
    </div>
  </Card>
</template>

<script lang="ts">
import { prop, Vue } from "vue-class-component";
import { formatPriceWithoutCurrency } from "@/app/infrastructures/misc/Utils";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { DashboardData } from "@/domain/entities/Dashboard";
import { QueryParamsEntities2 } from "@/domain/entities/MainApp";

class Props {
  endKey = prop<string>({
    default: "",
    type: String
  });
  title = prop<string>({
    default: "",
    type: String
  });
  status = prop<string>({
    default: "",
    type: String
  });
  lastStatus = prop<string>({
    default: "",
    type: String
  });
}

export default class Cargo extends Vue.with(Props) {
  mounted() {
    this.getDashboard();
    DashboardController.setResetDashboarDetailList();
  }

  cardData = new DashboardData({
    title: this.title,
    detailTitle: "On Process",
    status: "",
    endpoint: "current-stt",
    type: "outgoing",
    fromOutside: `update-${this.status}`
  });

  async getDashboard() {
    const data = await DashboardController.getCutOffConsoleOutgoingStt();
    if (data) {
      DashboardController.fetchDashboardDetailList({
        status: !this.isCycleTwo
          ? `${this.lastStatus}1`
          : `${this.lastStatus}2`,
        type: this.cardData.type,
        tab: String(this.cardData.endpoint),
        posCode: this.cardData.posCode,
        isOutside: true
      });
    }
  }
  get isLoadingDashboard() {
    return DashboardController.isLoading;
  }
  get totalData() {
    return DashboardController.dashboardDetailList.pagination.allTotalData;
  }
  get detailData() {
    return DashboardController.dashboardDetailData;
  }

  get isCycleTwo() {
    const cycleTwoStart = new Date(
      this.cutOffConsoleOutgoingSttData[1]?.start
    ).getTime();
    const cycleTwoEnd = new Date(
      this.cutOffConsoleOutgoingSttData[1]?.end
    ).getTime();

    const currentTime = Date.now();

    return currentTime > cycleTwoStart && currentTime <= cycleTwoEnd;
  }

  get cutOffConsoleOutgoingSttData() {
    return DashboardController.cutOffConsoleOutgoingSttData.filter(
      key => key.endKey === this.endKey
    );
  }

  formatPriceWithoutCurrency(value: number) {
    return formatPriceWithoutCurrency(value);
  }

  newPath = "";
  get query() {
    return {
      from: this.cardData.endpoint,
      title: this.cardData.detailTitle + " " + this.cardData.title,
      type: this.cardData.type,
      status: !this.isCycleTwo ? `${this.lastStatus}1` : `${this.lastStatus}2`,
      fromOutside: this.cardData.fromOutside
    };
  }
  goToDetailDashboard() {
    this.newPath = `/dashboard/detail?${
      new QueryParamsEntities2(this.query).queryString
    }`;
    window.open(this.newPath, "_blank");
  }
}
</script>
