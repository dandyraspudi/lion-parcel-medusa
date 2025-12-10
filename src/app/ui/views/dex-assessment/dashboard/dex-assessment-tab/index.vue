<template>
  <div
    class="balance-list bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full font-montserrat"
  >
    <div class="overflow-auto pb-8" style="height: calc(100vh / var(--viewport-scale));">
      <div class="flex flex-col gap-4">
        <div class="mt-8 flex flex-wrap items-center justify-between">
          <Title :label="title" />
          <div class="flex flex-wrap items-center gap-4">
            <time-range-picker
              :startDate="filter.startDate"
              :endDate="filter.endDate"
              @select="setDateRange"
              :default="$t('hari ini')"
              isCloseDateAfterSelect
              :leftPosition="false"
              :maxDate="new Date()"
            />
          </div>
        </div>

        <!-- summary ticket dex -->
        <Card class="mr-1">
          <div class="p-4 flex flex-col gap-4">
            <div class="flex flex-row gap-4 justify-between items-center">
              <Title label="Ringkasan Tiket DEX" />
              <lp-button
                icon="download-new"
                outline
                small
                @click="() => onDownload('summary-ticket/download')"
              />
            </div>
            <SectionTotalTicket
              v-if="reRenderComponent"
              title="Total Tiket DEX"
              type="all"
              :loading="dashboardData.loading"
            />

            <!-- donut chart -->
            <div class="grid grid-cols-4 gap-4 mr-1">
              <template v-for="chart in donutChartData" :key="chart">
                <SectionPercentageDonutChart
                  :data="chart"
                  :loading="dashboardData.loading"
                />
              </template>
            </div>
          </div>
        </Card>

        <!-- fake dex -->
        <SectionFakeDex v-if="reRenderComponent" />

        <!-- summary ticket dex cs -->
        <Card class="mr-1">
          <div class="p-4 flex flex-col gap-4">
            <div class="flex flex-row gap-4 justify-between items-center">
              <Title label="Ringkasan Tiket Dex CS" />
              <lp-button
                icon="download-new"
                outline
                small
                @click="() => onDownload('summary-ticket-cs/download')"
              />
            </div>
            <SectionTotalTicket
              v-if="reRenderComponent"
              title="Total Tiket Antrian & Assign CS L1"
              type="l1"
              :loading="dashboardData.loading"
            />
            <SectionTotalTicket
              v-if="reRenderComponent"
              title="Total Tiket Antrian & Assign CS L2"
              type="l2"
              :loading="dashboardData.loading"
            />
          </div>

          <div class="p-4 grid grid-cols-2 gap-4">
            <div v-for="item in backlogType" :key="item">
              <SectionBacklog
                v-if="reRenderComponent"
                :title="
                  `Backlog Tiket Diassign & Antrian untuk CS ${capitalize(
                    item
                  )} Per Hari`
                "
                :type="item"
              />
            </div>
          </div>
        </Card>

        <SectionAttempt v-if="reRenderComponent" />

        <!-- breakdown ticket dex -->
        <SectionBreakdownTicketDex v-if="reRenderComponent" />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { Options, Vue } from "vue-class-component";
import SectionTotalTicket from "../components/section-total-ticket.vue";
import SectionPercentageDonutChart from "../components/section-percentage-donut-chart.vue";
import SectionFakeDex from "../components/section-fake-dex.vue";
import SectionAttempt from "../components/section-attempt.vue";
import SectionBacklog from "../components/section-backlog.vue";
import SectionBreakdownTicketDex from "../components/section-breakdown-ticket-dex.vue";
import { ApiRequestList, OptionsClass } from "@/domain/entities/MainApp";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import formatDateNumber from "@/app/infrastructures/misc/common-library/FormatDateNumber";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import Checkbox from "primevue/checkbox";
import { donutChartData } from "../components/misc";
import capitalize from "lodash/capitalize";

@Options({
  components: {
    SectionTotalTicket,
    SectionPercentageDonutChart,
    SectionFakeDex,
    SectionBreakdownTicketDex,
    Checkbox,
    SectionBacklog,
    SectionAttempt
  }
})
export default class DexAssesmentTab extends Vue {
  get title(): string {
    return (
      DexAssessmentController.dashboardTabs.find(
        e => e.path === DexAssessmentController.dashboardCurrentTabActive
      )?.title || ""
    );
  }

  // date
  get filter() {
    return DexAssessmentController.filter;
  }
  reRenderComponent = true;
  onSelectDatePicker() {
    this.reRenderComponent = false;
    this.$nextTick(() => {
      this.reRenderComponent = true;
    });
  }

  async setDateRange(value: any[]) {
    DexAssessmentController.setStartDate(value[0]);
    DexAssessmentController.setEndDate(value[1]);

    const valid = value[0] && value[1];
    if (valid) {
      this.onSelectDatePicker();
      this.fetchData();
    }
  }

  dashboardData: ResponsePayloadV2 = new ResponsePayloadV2();
  async fetchData() {
    const { startDate, endDate } = this.filter;

    try {
      this.dashboardData.loading = true;
      const {
        data: summaryTicketPercentage
      } = await DexAssessmentController.getSummaryTicketPercentage(
        new ApiRequestList({
          startDate: formatDateNumber(startDate),
          endDate: formatDateNumber(endDate)
        })
      );
      this.onMappingSummaryTicketPercentage(summaryTicketPercentage);
    } catch (error) {
      this.dashboardData.message = parsingErrorResponse(error).type;
    } finally {
      this.dashboardData.loading = false;
    }
  }
  onMappingSummaryTicketPercentage(data: any): void {
    for (const [key] of Object.entries(data)) {
      this.donutChartData.forEach((e: any, i: number) => {
        if (e.key === key) {
          this.onMappingDonutChartValue(data, i);
          this.onMappingDonutChartDetail(data, i);

          /* total ticket */
          const total = this.donutChartData[i].total;
          if (total) {
            this.donutChartData[i].total.value = data[total.key];
          }

          const percentage = this.donutChartData[i].percentage;
          if (percentage) {
            this.donutChartData[i].percentage.value = data[percentage.key];
          }
          /* end total ticket */
        }
      });
    }
  }
  onMappingDonutChartValue(data: any, i: number): void {
    /* donut chart */
    if (this.donutChartData[i].data) {
      const tempData = [];
      const donutData: any = this.donutChartData[i].dataKey;

      for (const item of donutData) {
        tempData.push(data[item]);
      }

      this.donutChartData[i].data = tempData;
    }
    /* end donut chart */
  }
  onMappingDonutChartDetail(data: any, i: number): void {
    /* detail donut chart */
    if (this.donutChartData[i].detail) {
      const detail: any = this.donutChartData[i].detail;

      detail.forEach((item: any, index: number) => {
        this.donutChartData[i].detail[index] = {
          ...detail[index],
          value: data[item.key],
          percentage: new OptionsClass({
            ...item.percentage,
            value: data[item.percentage.key]
          })
        };
      });
    }
    /* end detail donut chart */
  }

  // donut chart
  donutChartData: any[] = donutChartData;

  backlogType = ["l1", "l2"];
  capitalize(value: string) {
    return capitalize(value);
  }

  onDownload(endpoint: string) {
    DexAssessmentController.getDownload(endpoint);
  }
}
</script>
