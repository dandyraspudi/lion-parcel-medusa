<template>
  <div>
    <Title label="Performa Pengiriman" />
    <div class="responsive-container">
      <delivery-performance-summary-card class="responsive-summary" />
      <delivery-performance-detail-card class="responsive-detail" />
      <delivery-performance-per-route-card class="responsive-per-route" />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import DeliveryPerformanceSummaryCard from "@/app/ui/views/dashboard/component/client/section-delivery-performance/delivery-performance-summary-card.vue";
import DeliveryPerformanceDetailCard from "@/app/ui/views/dashboard/component/client/section-delivery-performance/delivery-performance-detail-card.vue";
import DeliveryPerformancePerRouteCard from "@/app/ui/views/dashboard/component/client/section-delivery-performance/delivery-performance-per-route-card.vue";

@Options({
  components: {
    DeliveryPerformancePerRouteCard,
    DeliveryPerformanceDetailCard,
    DeliveryPerformanceSummaryCard
  }
})
export default class SectionDeliveryPerformanceDashboard extends Vue {}
</script>
<style scoped>
.responsive-container {
  @apply flex gap-x-4 flex-row flex-nowrap mt-4;
  @media (max-width: 599px) {
    @apply flex-col gap-y-3 pb-4;
  }

  @media (max-width: 700px) {
    @apply flex-col gap-y-3 pb-4;
  }

  @media (max-width: 975px) {
    @apply flex-col gap-y-3 pb-4;
  }
}
.responsive-summary {
  @apply w-4/12;
  @media (max-width: 599px) {
    @apply w-full;
  }

  @media (max-width: 975px) {
    @apply w-full;
  }

}
.responsive-detail {
  @apply w-5/12;
  @media (max-width: 599px) {
    @apply w-full;
  }

  @media (max-width: 975px) {
    @apply w-full;
  }
}
.responsive-per-route {
  @apply w-3/12;
  @media (max-width: 599px) {
    @apply w-full;
  }

  @media (max-width: 975px) {
    @apply w-full;
  }
}
</style>
