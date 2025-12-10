<template>
  <div class="py-4 grid grid-cols-5 gap-4">
    <Card>
      <div class="flex flex-row p-4">
        <img
          src="@/app/ui/assets/svg/summary-dex-not-match.svg"
          class="max-w-none w-16"
          alt="total-dex"
        />
        <div class="pl-4 flex flex-col pt-3">
          <div
            class="font-semibold text-12px text-gray-lp-600 whitespace-nowrap"
          >
            Tiket Tidak Sesuai
          </div>
          <div class="text-20px font-semibold">
            {{ data.ticketInvalid }}
          </div>
        </div>
      </div>
    </Card>
    <Card
      @click="() => onClickSummary('requested')"
      :class="`${isRequestedActive ? 'bg-red-lp-100' : ''}`"
    >
      <div class="flex flex-row p-4 cursor-pointer">
        <img
          src="@/app/ui/assets/svg/summary-dispute-requested.svg"
          class="max-w-none w-16"
          alt="total-dex"
        />
        <div class="pl-4 flex flex-col pt-3">
          <div
            :class="
              `font-semibold text-12px ${
                isRequestedActive ? 'text-white' : 'text-gray-lp-600'
              } whitespace-nowrap`
            "
          >
            Pengajuan Sanggah
          </div>
          <div
            :class="
              `text-20px font-semibold ${isRequestedActive ? 'text-white' : ''}`
            "
          >
            {{ data.ticketDisputeRequested }}/{{ data.ticketInvalid }}
          </div>
        </div>
      </div>
    </Card>
    <Card
      @click="() => onClickSummary('approved')"
      :class="`${isApprovedActive ? 'bg-red-lp-100' : ''}`"
    >
      <div class="flex flex-row p-4 cursor-pointer">
        <img
          src="@/app/ui/assets/svg/summary-dispute-approved.svg"
          class="max-w-none w-16"
          alt="total-dex"
        />
        <div class="pl-4 flex flex-col pt-3">
          <div
            :class="
              `font-semibold text-12px ${
                isApprovedActive ? 'text-white' : 'text-gray-lp-600'
              } whitespace-nowrap`
            "
          >
            Sanggah Disetujui
          </div>
          <div
            :class="
              `text-20px font-semibold ${isApprovedActive ? 'text-white' : ''}`
            "
          >
            {{ data.ticketDisputeApproved }}/{{ data.ticketInvalid }}
          </div>
        </div>
      </div>
    </Card>
    <Card
      @click="() => onClickSummary('rejected')"
      :class="`${isRejectedActive ? 'bg-red-lp-100' : ''}`"
    >
      <div class="flex flex-row p-4 cursor-pointer">
        <img
          src="@/app/ui/assets/svg/summary-dispute-rejected.svg"
          class="max-w-none w-20"
          alt="total-dex"
        />
        <div class="pl-4 flex flex-col pt-3">
          <div
            :class="
              `font-semibold text-12px ${
                isRejectedActive ? 'text-white' : 'text-gray-lp-600'
              } whitespace-nowrap`
            "
          >
            Sanggah Tidak Disetujui
          </div>
          <div
            :class="
              `text-20px font-semibold ${isRejectedActive ? 'text-white' : ''}`
            "
          >
            {{ data.ticketDisputeRejected }}/{{ data.ticketInvalid }}
          </div>
        </div>
      </div>
    </Card>
    <Card
      @click="() => onClickSummary('accepted')"
      :class="`${isAcceptedActive ? 'bg-red-lp-100' : ''}`"
    >
      <div class="flex flex-row p-4 cursor-pointer">
        <img
          src="@/app/ui/assets/svg/summary-dispute-accept.svg"
          class="max-w-none w-16"
          alt="total-dex"
        />
        <div class="pl-4 flex flex-col pt-3">
          <div
            :class="
              `font-semibold text-12px ${
                isAcceptedActive ? 'text-white' : 'text-gray-lp-600'
              } whitespace-nowrap`
            "
          >
            Terima DEX
          </div>
          <div
            :class="
              `text-20px font-semibold ${isAcceptedActive ? 'text-white' : ''}`
            "
          >
            {{ data.ticketDisputeAccepted }}/{{ data.ticketInvalid }}
          </div>
        </div>
      </div>
    </Card>
  </div>
</template>

<script lang="ts">
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { RequestDexAssessmentL1 } from "@/domain/entities/DexAssessment";
import { Vue, prop } from "vue-class-component";
class Props {
  data = prop<any>({
    default: []
  });
  roleType = prop<string>({
    default: ""
  });
}
export default class SummaryConsole extends Vue.with(Props) {
  get isAgentDexL1() {
    return this.roleType === "Agent DEX L1";
  }
  get isAgentDexL2() {
    return this.roleType === "Agent DEX L2";
  }
  get statusDisputePartner() {
    return DexAssessmentController.filter.statusDisputePartner;
  }
  get isRequestedActive() {
    return this.statusDisputePartner === "requested";
  }
  get isApprovedActive() {
    return this.statusDisputePartner === "approved";
  }
  get isRejectedActive() {
    return this.statusDisputePartner === "rejected";
  }
  get isAcceptedActive() {
    return this.statusDisputePartner === "accepted";
  }
  onClickSummary(status: string) {
    if (status === this.statusDisputePartner) {
      DexAssessmentController.setStatusDisputePartner("");
    } else {
      DexAssessmentController.setStatusDisputePartner(status);
    }
    DexAssessmentController.setFirstPage();
    DexAssessmentController.setIsFirstLanding(true);
    DexAssessmentController.setInfiniteScroll(false);
    DexAssessmentController.getDexAssessmentList(
      new RequestDexAssessmentL1({
        page: 1,
        limit: DexAssessmentController.dexAssessmentList.pagination.limit,
        q: DexAssessmentController.search,
        ticketTypes: DexAssessmentController.ticketTypes,
        startAssignedPartnerDate: DexAssessmentController.filter.startDate ? new Date(DexAssessmentController.filter.startDate).toLocaleDateString("fr-CA") : "",
        endAssignedPartnerDate: DexAssessmentController.filter.endDate ? new Date(DexAssessmentController.filter.endDate).toLocaleDateString("fr-CA") : "",
        statusFollowup: DexAssessmentController.filter.statusFollowup,
        statusDisputePartner: DexAssessmentController.filter.statusDisputePartner,
        reasonCode: DexAssessmentController.filter.reasonCode
      })
    );
  }
}
</script>
