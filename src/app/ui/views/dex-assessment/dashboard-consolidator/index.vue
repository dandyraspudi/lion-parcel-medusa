<template>
  <div
    class="balance-list bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full font-montserrat"
  >
    <div class="py-6 text-20px border-b border-gray-lp-400">
      <Title :label="title" />
    </div>
    <div class="overflow-auto py-8 space-y-4" style="height: calc(100vh / var(--viewport-scale));">
      <div class="flex flex-wrap items-center justify-between">
        <Title label="Ringkasan DEX" />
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
          <LpButton
            textColor="white"
            title="Download Data"
            @click="onDownload"
          />
        </div>
      </div>

      <SectionSttDex v-if="reRenderComponent" />
      <SectionDisputeDex v-if="reRenderComponent" />
      <div class="grid grid-cols-3 gap-4">
        <SectionRtsDex v-if="reRenderComponent" />
        <SectionDexFromSourceDex v-if="reRenderComponent" />
        <SectionPercentageDexAttempt v-if="reRenderComponent" />
      </div>
      <SectionTotalDexBasedOnReason v-if="reRenderComponent" />
      <SectionTotalCourierInvalidDex v-if="reRenderComponent" />
      <SectionCourierDex v-if="reRenderComponent" />
      <SectionTotalDexPerDay v-if="reRenderComponent" />
      <SectionTotalDexBasedOnTimeRange v-if="reRenderComponent" />
    </div>
  </div>

  <WidgetDownload />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import SectionSttDex from "./components/section-stt-dex.vue";
import SectionDisputeDex from "./components/section-dispute-dex.vue";
import SectionRtsDex from "./components/section-percentage-rts-dex.vue";
import SectionDexFromSourceDex from "./components/section-dex-from-source-dex.vue";
import SectionPercentageDexAttempt from "./components/section-percentage-dex-attempt.vue";
import SectionTotalDexBasedOnReason from "./components/section-total-dex-based-on-reason.vue";
import SectionTotalCourierInvalidDex from "./components/section-total-courier-invalid-dex.vue";
import SectionCourierDex from "./components/section-courier-dex.vue";
import SectionTotalDexPerDay from "./components/section-total-dex-per-day.vue";
import SectionTotalDexBasedOnTimeRange from "./components/section-total-dex-based-on-time-range.vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ApiRequestList } from "@/domain/entities/MainApp";
import {
  formatDateNumber,
  parsingErrorResponse
} from "@/app/infrastructures/misc/Utils";
import { ReportController } from "@/app/ui/controllers/ReportController";

@Options({
  components: {
    SectionSttDex,
    SectionDisputeDex,
    SectionRtsDex,
    SectionDexFromSourceDex,
    SectionPercentageDexAttempt,
    SectionTotalDexBasedOnReason,
    SectionTotalCourierInvalidDex,
    SectionCourierDex,
    SectionTotalDexPerDay,
    SectionTotalDexBasedOnTimeRange
  }
})
export default class DashboardConsole extends Vue {
  created(): void {
    DexAssessmentController.onResetFilter();
    DexAssessmentController.setStartDate(new Date().toDateString());
    DexAssessmentController.setEndDate(new Date().toDateString());
  }

  get title(): string {
    return String(this.$route.meta.title || "");
  }

  reRenderComponent = false;
  get filter() {
    return DexAssessmentController.filter;
  }
  async setDateRange(value: any[]) {
    DexAssessmentController.onResetFilter();
    DexAssessmentController.setStartDate(value[0]);
    DexAssessmentController.setEndDate(value[1]);

    const valid = value[0] && value[1];
    if (valid) {
      this.reRenderComponent = false;
      this.$nextTick(() => {
        this.reRenderComponent = true;
      });
    }
  }

  // download
  async onDownload() {
    const { startDate, endDate } = DexAssessmentController.filter;

    try {
      MainAppController.showLoading();
      await DexAssessmentController.getDashboardConsole(
        new ApiRequestList({
          startDate: formatDateNumber(startDate),
          endDate: formatDateNumber(endDate),
          endpoint: "download"
        })
      );

      ReportController.onGetListDownloadReport();
      ReportController.setOpenDownloadRequest(true);
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, "Download Gagal!", () => {
          this.onDownload();
          MainAppController.closeErrorMessage();
        })
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  beforeRouteLeave(_: any, __: any, next: any) {
    next();
    DexAssessmentController.onResetFilter();
  }
}
</script>
