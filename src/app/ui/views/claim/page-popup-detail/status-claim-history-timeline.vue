<template>
  <Timeline :value="sortingArray" align="left" class="customized-timeline my-2">
    <template #marker="slotProps">
      <span
        class="custom-marker shadow-2"
        :style="{
          backgroundColor: iconBackgroundColor(slotProps.item.claimStatus)
        }"
      >
        <Icons :name="iconTimeline(slotProps.item.claimStatus)" />
      </span>
    </template>
    <template #content="slotProps">
      <div class="font-montserrat text-14px font-semibold">
        {{ formatDate(slotProps.item.claimCreatedAt) }}
      </div>
      <div class="font-montserrat font-normal pb-4 text-13px">
        <div id="tnc" v-sanitize-html="slotProps.item.claimDescription"></div>
      </div>
    </template>
  </Timeline>
</template>
<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import Timeline from "primevue/timeline";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import { ClaimDetailData } from "@/domain/entities/Claim";

class Props {
  dataDetailClaim = prop<ClaimDetailData>({
    type: ClaimDetailData,
    required: true
  });
}

@Options({
  components: { Timeline }
})
export default class StatusClaimHistoryTimeline extends Vue.with(Props) {
  iconTimeline(status: string) {
    let icon = "";
    switch (status) {
      case "Paid":
        icon = "check-white";
        break;
      case "Reject":
        icon = "x-white";
        break;
      case "Approve":
        icon = "task-white";
        break;
      case "Pending":
        icon = "exclamation-white";
        break;
      case "Working":
        icon = "time-white";
        break;
      case "New":
        icon = "shield-white";
        break;
      default:
        icon = "check-white";
        break;
    }
    return icon;
  }
  iconBackgroundColor(status: any) {
    let color = "";
    switch (status) {
      case "Paid":
      case "Reject":
        color = "#B82025";
        break;
      case "Approve":
        color = "#D4D5D8";
        break;
      case "Pending":
        color = "#D4D5D8";
        break;
      case "Working":
        color = "#D4D5D8";
        break;
      case "New":
        color = "#D4D5D8";
        break;
      default:
        color = "#B82025";
        break;
    }
    return color;
  }
  formatDate(date: any) {
    return formatDate(date);
  }
  get sortingArray() {
    return this.dataDetailClaim.claimHistory.reverse();
  }
}
</script>
<style>
.p-timeline-event-opposite {
  margin-left: -49.5vw;
}
.custom-marker {
  display: flex;
  width: 2rem;
  height: 2rem;
  align-items: center;
  justify-content: center;
  color: #fff;
  border-radius: 8px;
  z-index: 1;
}
.p-timeline.p-timeline-vertical .p-timeline-event-connector {
  width: 2px;
  margin-top: 6px;
  margin-bottom: 6px;
}
#tnc a {
  text-decoration-line: underline;
  color: #b82025;
  font-weight: 600;
}
</style>
