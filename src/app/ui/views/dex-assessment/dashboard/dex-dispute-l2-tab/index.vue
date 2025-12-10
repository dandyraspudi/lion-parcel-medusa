<template>
  <div
    class="balance-list bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full font-montserrat"
  >
    <div class="overflow-auto pb-8" style="height: calc(100vh / var(--viewport-scale))">
      <div class="flex flex-col gap-4">
        <div class="mt-8 flex flex-wrap items-center justify-between">
          <Title :label="title" />
          <div class="flex flex-wrap items-center gap-4">
            <time-range-picker
              :startDate="filter.startDate"
              :endDate="filter.endDate"
              @select="setDateRange"
              default="hari ini"
              isCloseDateAfterSelect
              :leftPosition="false"
              :maxDate="new Date()"
            />
          </div>
        </div>

        <!-- total dex -->
        <Card class="mr-1">
          <div class="p-4 flex flex-col gap-4">
            <div class="flex flex-row gap-4 justify-between items-center">
              <Title label="Ringkasan Tiket DEX Sanggah L2" />
              <lp-button
                icon="download-new"
                outline
                small
                @click="() => onDownload('summary-ticket-cs/download')"
              />
            </div>
            <SectionTotalTicket
              title="Total Tiket DEX Sanggah L2"
              :loading="dashboardData.loading"
              ref="total-ticket-dispute"
              type="dispute"
            />
            <SectionBacklog
              title="Backlog Tiket DEX Sanggah L2 Per Hari"
              type="dispute"
              ref="backlog-dispute"
            />
            <SectionTotalTicket
              title="Persentase Tiket DEX Sanggah L2"
              :loading="dashboardData.loading"
              ref="percentage-ticket-dispute"
              type="percentage-dispute"
              :showSubData="false"
              leftClass="w-full"
            />
          </div>
        </Card>
        <SectionBreakdownTicketDexDispute ref="breakdown-ticket" />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { Options, Vue } from "vue-class-component";
import SectionTotalTicket from "../components/section-total-ticket.vue";
import SectionBacklog from "../components/section-backlog.vue";
import SectionBreakdownTicketDexDispute from "../components/section-breakdown-ticket-dex-dispute.vue";
@Options({
  components: {
    SectionBacklog,
    SectionTotalTicket,
    SectionBreakdownTicketDexDispute
  }
})
export default class DexDisputeL2Tab extends Vue {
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

  async setDateRange(value: any[]) {
    const totalTicketDispute: any = this.$refs["total-ticket-dispute"];
    const percentageTicketDispute: any = this.$refs[
      "percentage-ticket-dispute"
    ];
    const backlogDispute: any = this.$refs["backlog-dispute"];
    const breakdownTicket: any = this.$refs["breakdown-ticket"];
    DexAssessmentController.setStartDate(value[0]);
    DexAssessmentController.setEndDate(value[1]);
    const validDate = value[0] && value[1];
    if (validDate) {
      totalTicketDispute.fetchData();
      percentageTicketDispute.fetchData();
      backlogDispute.fetchData();
      breakdownTicket.onFetchSummaryBreakdownTicketDex();
    }
  }

  dashboardData: ResponsePayloadV2 = new ResponsePayloadV2();

  onDownload(endpoint: string) {
    DexAssessmentController.filter.type = "dispute";
    DexAssessmentController.getDownload(endpoint);
  }
}
</script>
