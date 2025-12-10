<template>
  <div
    class="pt-8 bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative w-full"
  >
    <Breadcrumb />
    <DetailLayout
      scrollSidebar
      customClass="px-0"
      :onBack="goBack"
      :title="getTitle"
      :loading="isLoading"
      :error="isError"
      :errorType="errorCause"
      :onTryAgain="getDetail"
    >
      <template #data>
        <DetailDeliverySection :detailData="detailData" />
        <div class="py-3 pr-6">
          <hr />
        </div>
        <DetailBagging :detailData="detailData" />
      </template>
      <template #sub-data>
        <LpButton
          customClass="px-12 py-2.5 text-red-lp-100"
          :title="$t('Ubah')"
          @click="goToEdit($route.params.id)"
          iconLeft="pencil-alt"
          outline
        />
        <DataWrapper
          :label="$t('bagging.createdBaggingDate')"
          :value="convertCreatedAt"
          :caption="detailData.baggingCreatedBy"
        />
        <div class="py-3">
          <hr />
        </div>
        <DataWrapper :label="$t('Print Bagging')">
          <LpButton
            @click="printManifest"
            class="mt-3 w-48"
            flat
            dense
            iconLeft="printer"
            :title="$t('Print PDF')"
          />
          <LpButton
            @click="printPdf"
            class="w-48"
            flat
            iconLeft="invoice"
            dense
            title="Print Label"
          />
        </DataWrapper>
      </template>
    </DetailLayout>

    <!-- print manifest -->
    <PrintManifest ref="printManifest" />
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import CreateUpdate from "@/app/ui/components/data-wrapper/create-update.vue";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import DetailDeliverySection from "./detail-delivery-section.vue";
import DetailBagging from "./detail-bagging-section.vue";
import OverlayPanel from "primevue/overlaypanel";
import Book from "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue";
import { formatDate } from "@/app/infrastructures/misc/Utils";
import { BaggingController } from "@/app/ui/controllers/BaggingController";
import PrintManifest from "../modules/print.vue";
import { BaggingData } from "@/domain/entities/Bagging";

@Options({
  components: {
    DetailLayout,
    CreateUpdate,
    Title,
    DetailDeliverySection,
    DetailBagging,
    OverlayPanel,
    Book,
    PrintManifest
  },
  computed: {
    getTitle() {
      return `${this.detailData.bagVendorNo || this.detailData.bagNumber}`;
    }
  }
})
export default class Detail extends Vue {
  // Get Data
  created() {
    this.getDetail();
  }

  refs: any = "";
  mounted() {
    this.refs = this.$refs;
  }

  get id(): number {
    return Number(this.$route.params.id);
  }

  // route navigation
  goBack() {
    const path =
      (this.$route.meta as any)["parent-path"] || this.$route.matched[0].path;
    this.$router.push(path);
  }

  getDetail() {
    BaggingController.getDetailBagging(this.id);
  }

  get detailData() {
    return BaggingController.baggingDetail;
  }

  get convertCreatedAt() {
    return formatDate(this.detailData.baggingDate);
  }

  get isLoading() {
    return BaggingController.isLoadingDetail;
  }
  get isError() {
    return BaggingController.isError;
  }
  get errorCause() {
    return BaggingController.errorCause;
  }

  goToEdit() {
    this.$router.push(`${this.$route.path}/edit`);
  }

  // handle print
  printManifest() {
    const data = this.detailData;
    this.refs.printManifest.printManifest(data);
  }
  printPdf() {
    const labelData = new BaggingData({
      bagId: this.id,
      bagCode: this.detailData.bagNumber,
      bagPartnerId: 0,
      bagPartnerCode: "",
      bagPartnerName: this.detailData.partnerName,
      bagOriginCityCode: this.detailData.originCity.slice(0, 3),
      bagOriginCityName: this.detailData.originCity.substring(
        6,
        this.detailData.originCity.length
      ),
      bagOriginTransitCityCode: "",
      bagOriginTransitCityName: "",
      bagDestinationCityCode: this.detailData.destinationCity.slice(0, 3),
      bagDestinationCityName: this.detailData.destinationCity.substring(
        6,
        this.detailData.destinationCity.length
      ),
      bagTotalStt: this.detailData.totalStt,
      bagTotalGrossWeight: this.detailData.totalGrossWeight,
      bagTotalVolumeWeight: this.detailData.totalVolumeWeight,
      bagTotalChargeableWeight: this.detailData.totalBagChargeableWeight,
      bagTotalPiece: this.detailData.totalPiece,
      bagCreatedAt: new Date(this.detailData.baggingDate).toISOString(),
      bagCreatedBy: 0,
      bagCreatedName: "",
      bagCustomGrossWeight: this.detailData.totalBagGrossWeight,
      bagCustomVolumeWeight: this.detailData.totalBagVolumeWeight,
      userType: ""
    });
    this.refs.printManifest.printLabel(labelData, this.detailData.bagVendorNo);
  }
}
</script>
