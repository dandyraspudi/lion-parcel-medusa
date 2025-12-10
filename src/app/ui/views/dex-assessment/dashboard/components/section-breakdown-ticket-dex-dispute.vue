<template>
  <Card class="mr-1">
    <div class="p-4 flex flex-col gap-4">
      <div class="flex flex-row gap-4 justify-between items-center">
        <Title label="Breakdown Tiket DEX Sanggah L2" />
        <div class="flex flex-row items-center gap-4 w-1/2">
          <custom-dropdown
            placeholder="Pilih Alasan DEX"
            :value="totalReasonValue"
            class="w-1/3"
          >
            <div class="px-2 py-2 space-y-2">
              <div
                v-for="(reason, index) in reasonData"
                :key="index"
                class="p-field-checkbox mt-1 flex flex-row"
              >
                <Checkbox
                  name="reason-dex"
                  :id="index"
                  :value="reason.value"
                  v-model="filter.reasonCode"
                  @change="onFetchSummaryBreakdownTicketDex"
                />
                <label :for="String(index)" class="ml-2.5">
                  {{ reason.value }} - {{ reason.name }}
                </label>
              </div>
            </div>
          </custom-dropdown>
          <SelectCity
            status="active"
            placeholder="Ketik atau pilih 3LC"
            v-model="filter.city"
            @change="onFetchSummaryBreakdownTicketDex"
            class="w-1/3"
          />
          <lp-button icon="download-new" outline small @click="onDownload" />
        </div>
      </div>
      <SectionTableExpand
        showOrderFilter
        title="Top 10 Konsol Tiket DEX Sanggah L2 Terbanyak"
        ref="table-expand"
      />

      <SectionSummaryByReason ref="by-reason" groupBy="dispute" />
      <SectionTicketPerDay ref="total-ticket" ticketType="dispute" />
    </div>
  </Card>
</template>

<script lang="ts">
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { Options, Vue } from "vue-class-component";
import SectionTableExpand from "../components/section-table-expand.vue";
import { OptionsClass } from "@/domain/entities/MainApp";
import { PodDexController } from "@/app/ui/controllers/PodDexController";
import { ReasonListDex } from "@/data/payload/api/PodDexRequest";
import { ReasonData } from "@/domain/entities/PodDex";
import Checkbox from "primevue/checkbox";
import SectionSummaryByReason from "../components/section-summary-by-reason.vue";
import SectionTicketPerDay from "../components/section-ticket-per-day.vue";

@Options({
  components: {
    SectionTableExpand,
    Checkbox,
    SectionSummaryByReason,
    SectionTicketPerDay
  }
})
export default class SectionBreakdownTicketDexDispute extends Vue {
  mounted(): void {
    this.fetchReason();
    Object.assign(this.filter, { orderBy: new OptionsClass() });
  }

  get filter() {
    return DexAssessmentController.filter;
  }

  // reason
  async fetchReason() {
    await PodDexController.getReasonList(
      new ReasonListDex({
        statusCode: "DEX",
        reasonStatus: "active"
      })
    );
  }
  get reasonData(): OptionsClass[] {
    return PodDexController.reasonList.map(
      (key: ReasonData) =>
        new OptionsClass({
          name: key.reasonDescription,
          value: key.reasonCode
        })
    );
  }
  get totalReasonValue(): string {
    if (this.filter.reasonCode.length) {
      return `${this.filter.reasonCode.length} Alasan DEX`;
    }
    return "";
  }

  onFetchSummaryBreakdownTicketDex() {
    this.filter.clickFilter = true;
    this.fetchSummaryTopDex();
    this.fetchTotalTicketPerDay();
  }

  async fetchTotalTicketPerDay() {
    const refs: any = this.$refs["total-ticket"];
    if (refs) {
      refs.fetchData();
    }
  }

  async fetchSummaryTopDex() {
    const refs: any = this.$refs["table-expand"];
    const byReasonRefs: any = this.$refs["by-reason"];
    if (refs) {
      refs.fetchSummaryTopDex("partner");
      byReasonRefs.fetchData();
    }
  }

  onDownload() {
    DexAssessmentController.filter.type = "dispute";
    DexAssessmentController.getDownload("summary-breakdown-download");
  }
}
</script>
