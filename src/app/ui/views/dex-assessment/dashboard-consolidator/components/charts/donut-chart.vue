<template>
  <Card class="mr-1">
    <div class="p-4 flex flex-col gap-4">
      <div class="grid justify-items-center">
        <TooltipV2
          :text="title"
          :description="tooltip"
          :fontSize="14"
          fontWeight="semibold"
        />
      </div>
      <div class="grid justify-items-center">
        <skeleton v-if="loading" height="5rem" width="8rem" />
        <DonutChart
          v-else
          :chartSeries="dataCharts.series"
          :chartColor="dataCharts.color"
          isShowTotal
          chartTitle="STT"
          chartHeight="150"
          chartWidth="150"
          size="50%"
        />
        <div class="flex gap-3">
          <template v-for="item in dataCharts.detail" :key="item">
            <div class="flex flex-col gap-1">
              <div class="flex flex-wrap items-center gap-1">
                <bullet-point :style="`color: ${item.color}`" class="w-2" />
                <skeleton v-if="loading" height="2rem" width="7rem" />
                <div
                  v-else
                  class="text-12px text-gray-lp-800 font-medium capitalize"
                >
                  {{ item.origin }}
                </div>
              </div>
              <div class="flex flex-row items-center gap-1">
                <skeleton v-if="loading" height="2rem" width="1.5rem" />
                <div
                  v-else
                  class="text-14px text-black-lp-300 font-semibold"
                >
                  {{ formatDecimal(item.percentage) }}%
                </div>
                <skeleton v-if="loading" height="2rem" width="2.5rem" />
                <div
                  v-else
                  class="text-14px text-gray-lp-800 font-medium capitalize"
                >
                  ({{ formatDecimal(item.value) }} Tiket)
                </div>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </Card>
</template>

<script lang="ts">
import { Vue, prop } from "vue-class-component";
import { formatPriceWithoutCurrency } from "@/app/infrastructures/misc/Utils";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { ApiRequestList } from "@/domain/entities/MainApp";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { sourceDex, attemptDex } from "./data";
import { SummaryTicket } from "@/domain/entities/DexAssessment";

class Props {
  typeChart = prop<string>({
    default: "",
    type: String,
  });
  title = prop<string>({
    default: "",
    type: String,
  });
  tooltip = prop<string>({
    default: "",
    type: String,
  });
}

export default class DonutChart extends Vue.with(Props) {
  mounted() {
    this.fetchData();
  }

  get dataCharts() {
    return this.typeChart === "source-dex" ? sourceDex : attemptDex;
  }

  loading = false;
  isError = false;
  errorMessage = "";
  async fetchData() {
    this.loading = true;
    this.isError = false;
    try {
      const { data } = await DexAssessmentController.getDashboardConsole(
        new ApiRequestList({
          endpoint: this.typeChart,
          startDate: DexAssessmentController.filter.startDate
            ? new Date(
                DexAssessmentController.filter.startDate
              ).toLocaleDateString("fr-CA")
            : "",
          endDate: DexAssessmentController.filter.endDate
            ? new Date(
                DexAssessmentController.filter.endDate
              ).toLocaleDateString("fr-CA")
            : "",
        })
      );

      this.typeChart === "source-dex"
        ? this.setValueSourceDex(data)
        : this.setValueAttemptDex(data);
    } catch (error) {
      this.isError = true;
      this.errorMessage = parsingErrorResponse(error).type;
    } finally {
      this.loading = false;
    }
  }

  setValueSourceDex(data: SummaryTicket) {
    sourceDex.series = [data.sourceDexDriverApp, data.sourceDexGenesis];
    sourceDex.detail[0].value = data.sourceDexDriverApp;
    sourceDex.detail[1].value = data.sourceDexGenesis;

    sourceDex.detail[0].percentage = data.percentageSourceDexDriverApp;
    sourceDex.detail[1].percentage = data.percentageSourceDexGenesis;
  }

  setValueAttemptDex(data: SummaryTicket) {
    attemptDex.series = [
      data.totalDexOneAttempt,
      data.totalDexSecondAttempt,
      data.totalDexMoreThanEqThirdAttempt,
    ];
    attemptDex.detail[0].value = data.totalDexOneAttempt;
    attemptDex.detail[1].value = data.totalDexSecondAttempt;
    attemptDex.detail[2].value = data.totalDexMoreThanEqThirdAttempt;

    attemptDex.detail[0].percentage = data.percentageDexOneAttempt;
    attemptDex.detail[1].percentage = data.percentageDexSecondAttempt;
    attemptDex.detail[2].percentage = data.percentageDexMoreThanEqThirdAttempt;
  }

  formatDecimal(value: number) {
    return formatPriceWithoutCurrency(value);
  }
}
</script>
