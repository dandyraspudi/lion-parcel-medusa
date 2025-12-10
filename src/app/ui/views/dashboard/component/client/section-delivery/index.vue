<template>
  <div>
    <Title :label="title" />
    <delivery-status-card />
    <div class="flex gap-x-4 flex-row flex-nowrap mt-4">
      <delivery-detail-card v-if="!isSenderAccount" class="w-5/12" />
      <delivery-distribution-per-product-card class="responsive-distribution-card" />
      <delivery-per-route-card v-if="!isSenderAccount" class="w-3/12" />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import DeliveryStatusCard from "@/app/ui/views/dashboard/component/client/section-delivery/delivery-status-card.vue";
import DeliveryDetailCard from "@/app/ui/views/dashboard/component/client/section-delivery/delivery-detail-card.vue";
import DeliveryDistributionPerProductCard from "@/app/ui/views/dashboard/component/client/section-delivery/delivery-distribution-per-product-card.vue";
import DeliveryPerRouteCard from "@/app/ui/views/dashboard/component/client/section-delivery/delivery-per-route-card.vue";
import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Constants";
import { AccountController } from "@/app/ui/controllers/AccountController";
@Options({
  components: {
    DeliveryPerRouteCard,
    DeliveryDistributionPerProductCard,
    DeliveryDetailCard,
    DeliveryStatusCard
  }
})
export default class SectionDeliveryDashboard extends Vue {
  get isSenderAccount() {
    return IS_SENDER_ACCOUNT;
  }
  get title() {
    if (AccountController.accountData.isPosAccount) {
      return "Informasi Paket";
    }
    return "Pengiriman";
  }
}
</script>
<style scoped>
.responsive-distribution-card {
  @apply w-4/12;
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
