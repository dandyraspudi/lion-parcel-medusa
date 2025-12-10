<template>
  <div class="overflow-auto">
    <HeaderTitle 
      :shipmentBookingDetailDataProps="shipmentBookingDetailData"
      @cancelationSuccess="getDetail"
    ></HeaderTitle>
    <HeaderInformation
      :shipmentBookingDetailDataProps="shipmentBookingDetailData"
    ></HeaderInformation>
    <DetailBarang :shipmentBookingDetailDataProps="shipmentBookingDetailData"></DetailBarang>
    <DetailPengiriman :shipmentBookingDetailDataProps="shipmentBookingDetailData"></DetailPengiriman>

    <hr />

    <DetailPayment
      :shipmentBookingDetailDataProps="shipmentBookingDetailData"
    ></DetailPayment>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import HeaderTitle from "./components/header-title.vue";
import DetailBarang from "./components/detail-barang.vue";
import HeaderInformation from "./components/header-information.vue";
import DetailPengiriman from "./components/detail-pengiriman.vue";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import DetailPayment from "./components/detail-payment.vue";
import { SttDetailRequest } from "@/data/payload/api/BookingRequest";

@Options({
  components: {
    HeaderTitle,
    DetailBarang,
    HeaderInformation,
    DetailPengiriman,
    DetailPayment,
  }
})

export default class DetailBookingV2 extends Vue {

  get id(): number {
    return Number(0);
  }

  get isAuth(): any {
    return this.$route?.meta?.isAuth;
  }

  mounted() {
    this.getDetail();
  }

  async getDetail() {
    await ShipmentBookingController.getSttDetail(
      new SttDetailRequest({
        isAuth: this.isAuth
      })
    );
  }

  // Handle Get
  get shipmentBookingDetailData() {
    return ShipmentBookingController.shipmentBookingDetail;
  }
  get isLoading() {
    return ShipmentBookingController.isLoading;
  }
  get isError() {
    return ShipmentBookingController.isError;
  }
  get errorCause() {
    return ShipmentBookingController.isErrorCause;
  }
}
</script>

<style scoped>

</style>

