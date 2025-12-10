<template>
  <PageDetailLazyLoad v-if="isLoading" :onBack="goBack" />
  <DetailLayout
    v-if="isError && !isLoading"
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    title="Instant Booking Shipment"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="getDetail"
  />
  <CreateInstantBooking
    v-if="detailData.ibIsFinish && !isError && !isLoading"
  />
  <DetailInstantBooking
    v-if="!detailData.ibIsFinish && !isError && !isLoading"
  />
</template>
<script lang="ts">
import { InstantBookingController } from "@/app/ui/controllers/InstantBookingController";
import { defineAsyncComponent } from "@vue/runtime-core";
import { Options, Vue } from "vue-class-component";

const DetailLayout = defineAsyncComponent({
  loader: () => import("@/app/ui/layout/detail-layout.vue")
});

const CreateInstantBooking = defineAsyncComponent({
  loader: () =>
    import("@/app/ui/views/shipment/booking/instant-booking/create.vue")
});

const DetailInstantBooking = defineAsyncComponent({
  loader: () =>
    import("@/app/ui/views/shipment/booking/instant-booking/detail.vue")
});

@Options({
  components: {
    DetailLayout,
    CreateInstantBooking,
    DetailInstantBooking
  }
})
export default class InstantBookingPage extends Vue {
  mounted() {
    this.getDetail();
  }

  // detail
  getDetail() {
    return InstantBookingController.getDetail();
  }

  get detailData() {
    return InstantBookingController.instantBookingDetail;
  }

  get isLoading() {
    return InstantBookingController.isLoading;
  }

  get isError() {
    return InstantBookingController.isError;
  }

  get errorCause() {
    return InstantBookingController.errorCause;
  }

  goBack() {
    this.$router.push(`/booking`);
  }
}
</script>
