<template>
  <div class="gap-y-8 flex flex-col">
    <Title label="Informasi Tiket DEX" />
    <DataWrapper label="Status Final Assesmen">
      <p
        v-if="!data.daStatus"
        class="rounded-full text-14px capitalized font-semibold px-2 py-0 w-1/5 text-center mt-1"
        style="background: #ebecf0"
      >
        -
      </p>
      <div v-else class="flex flex-row gap-x-2 items-center mt-1">
        <ChipsV2
          :label="
            data.daStatus?.toLowerCase() === 'invalid' ? 'inactive' : 'active'
          "
          :title="
            data.daStatus?.toLowerCase() === 'invalid'
              ? 'Tidak Sesuai'
              : 'Sesuai'
          "
        />
        <div class="text-gray-lp-600 italic text-12px">
          {{ data.daStatusDexAssessBy }}
        </div>
      </div>
    </DataWrapper>
    <DataWrapper label="Status Sanggah">
      <p
        v-if="!data.daStatusDisputePartner"
        class="rounded-full text-14px capitalized font-semibold px-2 py-0 w-1/5 text-center mt-1"
        style="background: #ebecf0"
      >
        -
      </p>
      <ChipsV2
        v-else
        class="mt-1"
        :label="statusDisputePartner(data.daStatusDisputePartner).label"
        :title="statusDisputePartner(data.daStatusDisputePartner).title"
      />
    </DataWrapper>
    <DataWrapper label="Tiket ID" :value="data.daTicketNo" />
    <DataWrapper label="Nama CS L1" :value="data.daAssignedL1Name" />
    <DataWrapper
      label="Ditugaskan ke L1"
      :value="formatDate(data.daAssignedL1Date)"
    />
    <DataWrapper
      label="Diselesaikan ke L1"
      :value="formatDate(data.daFinishedL1Date)"
    />
    <DataWrapper label="Nama CS L2" :value="data.daAssignedL2Name" />
    <DataWrapper
      label="Ditugaskan ke L2"
      :value="formatDate(data.daAssignedL2Date)"
    />
    <DataWrapper
      label="Diselesaikan ke L2"
      :value="formatDate(data.daFinishedL2Date)"
    />
    <DataWrapper label="Nama Konsol" :value="data.daAssignedPartnerName" />
    <DataWrapper
      label="Sanggah Konsol"
      :value="formatDate(data.daAssignedPartnerDate)"
    />
    <DataWrapper
      label="Nama CS L2 Sanggah"
      :value="data.daAssignedL2DisputeName"
    />
    <DataWrapper
      label="Ditugaskan ke L2 Sanggah"
      :value="formatDate(data.daAssignedL2DisputeDate)"
    />
    <DataWrapper
      label="Diselesaikan ke L2 Sanggah"
      :value="formatDate(data.daFinishedL2DisputeDate)"
    />
  </div>
</template>
<script lang="ts">
import { DexAssessmentData } from "@/domain/entities/DexAssessment";
import { Options, prop, Vue } from "vue-class-component";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";

class Props {
  data = prop<any>({
    default: new DexAssessmentData()
  });
}
@Options({
  components: {}
})
export default class DEXTicketInformationSection extends Vue.with(Props) {
  formatDate(date: string): string {
    return date ? formatDate(date) : "";
  }

  statusDisputePartner(status: string) {
    let text = { label: "", title: "" };
    switch (status.toLowerCase()) {
      case "accepted":
      case "approved":
        text = { label: "active", title: "Disetujui" };
        break;
      case "requested":
        text = { label: "waiting", title: "Pengajuan" };
        break;
      case "rejected":
        text = { label: "inactive", title: "Tidak Disetujui" };
        break;
      default:
        text = { label: "", title: "" };
        break;
    }
    return text;
  }
}
</script>
