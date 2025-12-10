<template>
  <div>
    <Title label="Klaim" />
    <div class="responsive-container">
      <claim-detail-card
        :class="
          `${
            checkActiveSectionDashboard('rejected_reason') ? 'responsive-detail-width' : 'w-full'
          }`
        "
      />
      <claim-rejected-reason-card
        v-if="checkActiveSectionDashboard('rejected_reason')"
        class="responsive-reason-width"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import ClaimDetailCard from "@/app/ui/views/dashboard/component/client/section-claim/claim-detail-card.vue";
import ClaimRejectedReasonCard from "@/app/ui/views/dashboard/component/client/section-claim/claim-rejected-reason-card.vue";

@Options({
  components: {
    ClaimRejectedReasonCard,
    ClaimDetailCard
  }
})
export default class SectionClaimDashboard extends Vue {
  checkActiveSectionDashboard(section: string) {
    const configCorporateDashboard =
      process.env.VUE_APP_CONFIG_CORPORATE_DASHBOARD;
    if (!configCorporateDashboard) return false;
    return configCorporateDashboard.includes(section);
  }
}
</script>
<style scoped>
.responsive-container {
  @apply flex flex-row gap-x-4 mt-4;

  @media (max-width: 599px) {
    @apply flex-col gap-y-4;
  }

  @media (max-width: 700px) {
    @apply flex-col gap-y-4;
  }

  @media (max-width: 975px) {
    @apply flex-col gap-y-4;
  }
}
.responsive-detail-width {
  @apply w-9/12;
  @media (max-width: 599px) {
    @apply w-full;
  }

  @media (max-width: 700px) {
    @apply w-full;
  }

  @media (max-width: 975px) {
    @apply w-full;
  }
}
.responsive-reason-width {
  @apply w-3/12;
  @media (max-width: 599px) {
    @apply w-full;
  }

  @media (max-width: 700px) {
    @apply w-full;
  }

  @media (max-width: 975px) {
    @apply w-full;
  }
}
</style>
